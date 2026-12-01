import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from datetime import timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit


FEED_URL = "https://medium.com/feed/@ruskinbk"
CONTENT_NAMESPACE = "{http://purl.org/rss/1.0/modules/content/}encoded"
OUTPUT_PATH = Path(__file__).resolve().parents[1] / "js" / "medium-articles-data.js"


class FirstParagraphParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.paragraphs = []
        self.current_paragraph = None

    def handle_starttag(self, tag, attrs):
        if tag == "p" and self.current_paragraph is None:
            self.current_paragraph = []

    def handle_endtag(self, tag):
        if tag == "p" and self.current_paragraph is not None:
            self.paragraphs.append(" ".join(self.current_paragraph))
            self.current_paragraph = None

    def handle_data(self, data):
        if self.current_paragraph is not None:
            self.current_paragraph.append(data)


def article_description(item):
    content = item.findtext(CONTENT_NAMESPACE) or item.findtext("description") or ""
    parser = FirstParagraphParser()
    parser.feed(content)
    if not parser.paragraphs:
        return ""
    return re.sub(r"\s+", " ", parser.paragraphs[0]).strip()


def clean_article_url(raw_url):
    parts = urlsplit(raw_url.strip())
    hostname = (parts.hostname or "").lower()
    if parts.scheme != "https" or not (
        hostname == "medium.com" or hostname.endswith(".medium.com")
    ):
        raise ValueError(f"Unexpected Medium article URL: {raw_url}")

    query = urlencode(
        [
            (key, value)
            for key, value in parse_qsl(parts.query, keep_blank_values=True)
            if key.lower() != "source"
        ]
    )
    return urlunsplit((parts.scheme, parts.netloc, parts.path, query, parts.fragment))


def parse_article(item):
    title = (item.findtext("title") or "").strip()
    raw_url = (item.findtext("link") or "").strip()
    raw_date = (item.findtext("pubDate") or "").strip()
    if not title or not raw_url or not raw_date:
        raise ValueError("A Medium feed article is missing its title, link, or date.")

    published_at = parsedate_to_datetime(raw_date)
    if published_at is None:
        raise ValueError(f"Invalid publication date for Medium article: {title}")
    if published_at.tzinfo is None:
        published_at = published_at.replace(tzinfo=timezone.utc)

    return {
        "title": title,
        "url": clean_article_url(raw_url),
        "publishedAt": published_at.astimezone(timezone.utc)
        .isoformat()
        .replace("+00:00", "Z"),
        "description": article_description(item),
    }


def main():
    request = urllib.request.Request(
        FEED_URL,
        headers={"User-Agent": "Mozilla/5.0 (compatible; MediumArticlesUpdater/1.0)"},
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        feed = ET.fromstring(response.read())

    channel = feed.find("channel")
    if channel is None:
        raise ValueError("The Medium feed has no channel element.")

    articles = []
    seen_urls = set()
    for item in channel.findall("item"):
        article = parse_article(item)
        if article["url"] not in seen_urls:
            seen_urls.add(article["url"])
            articles.append(article)

    if not articles:
        raise ValueError("The Medium feed did not contain any articles.")

    serialized = json.dumps(articles, ensure_ascii=True, indent=2)
    output = (
        "window.mediumArticlesData = "
        + serialized.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
        + ";\n"
    )
    OUTPUT_PATH.write_text(output, encoding="utf-8")
    print(f"Updated {len(articles)} Medium articles in {OUTPUT_PATH.name}.")


if __name__ == "__main__":
    main()
