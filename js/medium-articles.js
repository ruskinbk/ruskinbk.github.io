(() => {
    const articleList = document.getElementById('medium-articles');
    if (!articleList) return;

    const pinnedArticles = [
        {
            title: 'You Are Just the Witnesser of Noise and Silence',
            url: 'https://ruskinbk.medium.com/you-are-just-the-witnesser-of-noise-and-silence-610a0e6a8cb8',
            publishedAt: new Date('2026-02-05T07:09:52Z'),
            description: 'A reflection on observing thoughts and emotions without being carried away by them.',
            pinned: true
        },
        {
            title: 'Why Are We Here?',
            url: 'https://ruskinbk.medium.com/what-is-the-purpose-of-being-human-0b861a29f684',
            publishedAt: new Date('2026-01-20T00:00:00Z'),
            description: 'An exploration of purpose and the questions that quietly shape human life.',
            pinned: true
        }
    ];
    const dateFormatter = new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
    });

    const parseArticle = (item) => {
        const title = typeof item?.title === 'string' ? item.title.trim() : '';
        const rawUrl = typeof item?.url === 'string' ? item.url.trim() : '';
        const rawDate = typeof item?.publishedAt === 'string' ? item.publishedAt : '';

        if (!title || !rawUrl || !rawDate) {
            throw new Error('A Medium feed article is missing its title, link, or publication date.');
        }

        const url = new URL(rawUrl);
        if (
            url.protocol !== 'https:' ||
            (url.hostname !== 'medium.com' && !url.hostname.endsWith('.medium.com'))
        ) {
            throw new Error(`Unexpected Medium article URL: ${rawUrl}`);
        }
        url.searchParams.delete('source');

        const publishedAt = new Date(rawDate);
        if (Number.isNaN(publishedAt.getTime())) {
            throw new Error(`Invalid publication date for Medium article: ${title}`);
        }

        const description = typeof item.description === 'string'
            ? item.description.replace(/\s+/g, ' ').trim()
            : '';

        return { title, url: url.href, publishedAt, description, pinned: false };
    };

    const createArticleCard = (article) => {
        const card = document.createElement('article');
        card.className = 'blog-card';

        const badge = document.createElement('span');
        badge.className = 'blog-badge';
        badge.append(article.pinned ? 'Pinned · ' : '');
        const publishedDate = document.createElement('time');
        publishedDate.dateTime = article.publishedAt.toISOString();
        publishedDate.textContent = dateFormatter.format(article.publishedAt);
        badge.append(publishedDate);

        const title = document.createElement('h3');
        title.textContent = article.title;

        const link = document.createElement('a');
        link.className = 'blog-link';
        link.href = article.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.append('Read on Medium ');
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '→';
        link.append(arrow);

        card.append(badge, title);
        if (article.description) {
            const description = document.createElement('p');
            description.textContent = article.description.length > 220
                ? `${article.description.slice(0, 217).trimEnd()}...`
                : article.description;
            card.append(description);
        }
        card.append(link);
        return card;
    };

    const loadArticles = async () => {
        const data = window.mediumArticlesData;
        if (!Array.isArray(data)) {
            throw new Error('The generated Medium articles data is unavailable.');
        }

        const feedArticles = data.map(parseArticle);
        if (!feedArticles.length) {
            throw new Error('The Medium feed did not contain any articles.');
        }

        const seenUrls = new Set();
        const articles = [...pinnedArticles, ...feedArticles].filter(article => {
            if (seenUrls.has(article.url)) return false;
            seenUrls.add(article.url);
            return true;
        });

        articleList.replaceChildren(...articles.map(createArticleCard));
        articleList.setAttribute('aria-busy', 'false');
    };

    loadArticles().catch(error => {
        console.error('Unable to load Medium articles:', error);
        const message = document.createElement('p');
        message.className = 'medium-article-state';
        message.setAttribute('role', 'alert');
        message.textContent = 'Unable to load Medium articles right now. Please try again later or visit the Medium profile above.';
        articleList.replaceChildren(message);
        articleList.setAttribute('aria-busy', 'false');
    });
})();
