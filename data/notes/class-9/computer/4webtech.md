# Concepts of Web Technology
Web technology refers to the various tools, techniques, and processes used in the communication between web browsers and web servers. It encompasses the languages, protocols, and applications that enable the internet to function and allow users to access information, interact with services, and share content online. Essentially, it's the backbone of how websites work and how you experience the internet.

Key components of web technology include:

- Web Browsers: Software applications like Google Chrome, Mozilla Firefox, or Microsoft Edge that allow users to access and view websites.
- Web Servers: Computers that store website files (HTML, CSS, images) and deliver them to web browsers upon request.
- Web Languages: Programming languages like HTML, CSS, and JavaScript that are used to create and style web pages, and add interactivity.
- Protocols: Rules for communication over the internet, such as HTTP (Hypertext Transfer Protocol) and HTTPS (HTTP Secure).

## Web Development Life Cycle (WDLC)
The Web Development Life Cycle (WDLC) is a structured approach to building a website. It helps ensure that a website is developed efficiently, meets its objectives, and is maintained effectively. The typical stages include:

- Information Gathering: Understanding the purpose, target audience, and content requirements of the website.
- Planning: Defining the sitemap, wireframes, and technologies to be used.
- Design: Creating the visual layout, user interface (UI), and user experience (UX) elements.
Content Creation: Writing and optimizing text, images, and videos for the website.
- Development: Writing the actual code (HTML, CSS, JavaScript) to build the website functionalities.
- Testing: Checking for bugs, responsiveness, and functionality across different browsers and devices.
- Deployment: Launching the website to a live server, making it accessible to users.
- Maintenance: Regularly updating content, fixing issues, and monitoring performance.

## Concept of UI/UX: Wireframe and Wireframe Design
User Interface (UI): The UI is everything a user interacts with on a website or application. It includes the visual elements like buttons, icons, text fields, images, and the layout of the page. A good UI is visually appealing, clear, and easy to navigate.

User Experience (UX): The UX refers to the overall feeling a user has when interacting with a website or application. It's about how easy and pleasant it is to use, whether it meets the user's needs, and if it provides a meaningful and relevant experience. A good UX makes a website intuitive, efficient, and enjoyable.

Wireframe: A wireframe is a basic visual guide that represents the skeletal framework of a website or application. It's like a blueprint that shows the layout of content and functionalities on a page. Wireframes are typically black and white and focus on:

- The main groups of content.
- The structure and layout of the page.
- The basic user interface elements (buttons, menus, input fields).

Wireframe Design: Wireframe design is the process of creating these visual blueprints. It's an early stage in the design process that helps designers and stakeholders visualize the structure and flow of a website before any visual design elements (colors, fonts, images) are added. This helps in identifying potential usability issues and making design decisions early on, saving time and resources.

## HTML: Introduction, HTML Tags, and Structure of HTML
HTML (HyperText Markup Language) is the standard markup language used to create web pages. It provides the structure and content of a web page, telling the browser what to display. HTML is not a programming language; it's a markup language that uses a series of elements to define the structure of a document.

HTML Tags: HTML documents are made up of HTML elements, which are represented by tags. Most HTML tags come in pairs: an opening tag and a closing tag. For example, `<p>` is the opening tag for a paragraph, and `</p>` is the closing tag. The content goes between these tags.

Some tags are "empty" or "self-closing" tags, meaning they don't have a closing tag because they don't enclose any content. Examples include `<br>` (for a line break) and `<img>` (for an image).

Structure of HTML: Every HTML document follows a basic structure:

> <!DOCTYPE html>
> <html>
> <head>
>    <title>Page Title</title>
> </head>
> <body>
>    <!-- Content of the web page goes here -->
>    <h1>This is a Heading</h1>
>    <p>This is a paragraph.</p>
> </body>
> </html>

- `<!DOCTYPE html>`: Declares the document type and version of HTML.
- `<html>`: The root element of an HTML page.
- `<head>`: Contains meta-information about the HTML document, such as the title of the page that appears in the browser tab.
- `<title>`: Specifies the title of the web page.
- `<body>`: Contains all the visible content of the web page, like headings, paragraphs, images, links, tables, etc.

## HTML Text Formatting Tags, Anchor, List, Table, Image Tag and their properties
HTML provides various tags to format text and include different types of content:

- Text Formatting Tags:
    - `<b>` or `<strong>`: Bold text
    - `<i>` or `<em>`: Italic text
    - `<u>` or `<ins>`: Underlined text
    - `<sup>`: Superscript text (e.g., `X<sup>2</sup>` for X2)
    - `<sub>`: Subscript text (e.g., `H<sub>2</sub>O` for H2O)
- Anchor Tag (`<a>`): Used to create hyperlinks, which link to other web pages or parts of the same page.
    - Property: `href` (specifies the URL of the linked page).
    - Example: `<a href="https://www.ruskinbk.com.np">Visit Readers Nepal</a>`
- List Tags:
    - Unordered List (`<ul>`): Creates a bulleted list. Each item is defined by `<li>` (list item).
    - Ordered List (`<ol>`): Creates a numbered or lettered list. Each item is defined by `<li>`.
Example:

> <ul>
>     <li>Apple</li>
>     <li>Banana</li>
> </ul>
> <ol>
>     <li>First Item</li>
>     <li>Second Item</li>
> </ol>
> Table Tags: Used to display data in rows and columns.
> <table>: Defines the table.
> <tr>: Defines a table row.
> <th>: Defines a table header cell.
> <td>: Defines a table data cell.

Example:

> <table border="1">
>     <tr>
>         <th>Name</th>
>         <th>Age</th>
>     </tr>
>     <tr>
>         <td>Ram</td>
>         <td>15</td>
>     </tr>
> </table>

- Image Tag (`<img>`): Used to embed images in a web page. It's a self-closing tag.
    - Properties: `src` (source of the image file), `alt` (alternative text for the image), `width`, `height`.
    - Example: `<img src="logo.png" alt="Readers Nepal Logo" width="100" height="50">`

## HTML Form and Div Tags
- Form Tag (`<form>`): Used to create an HTML form for user input. Forms can contain various input elements like text fields, checkboxes, radio buttons, and submit buttons.
    - Properties: `action` (specifies where to send the form data when submitted), `method` (HTTP method to use, e.g., GET or POST).
    - Example:

> <form action="/submit_form.php" method="post">
>     <label for="username">Username:</label><br>
>     <input type="text" id="username" name="username"><br>
>     <label for="password">Password:</label><br>
>     <input type="password" id="password" name="password"><br><br>
>     <input type="submit" value="Login">
> </form>

- Div Tag (`<div>`): A generic container for flow content. It's used to group block-level elements together to format them with CSS or manipulate them with JavaScript. It doesn't have any inherent visual representation on its own.
    - Example:

> <div style="background-color: lightblue; padding: 20px;">
>     <h2>Welcome to my website</h2>
>     <p>This is content inside a div.</p>
> </div>

## CSS: Introduction to CSS, Embedding CSS script in HTML, and Types of CSS
CSS (Cascading Style Sheets) is a style sheet language used for describing the presentation of a document written in HTML. CSS separates the content of a web page from its visual design, allowing for greater control over layout, colors, fonts, and other stylistic elements. This makes web design more efficient and consistent.

Embedding CSS script in HTML: There are three main ways to apply CSS to an HTML document:

1. Inline CSS: Applies styles directly to an individual HTML element using the style attribute. This is useful for unique styling but not recommended for large-scale styling as it mixes content and presentation.
Example: `<p style="color: blue; font-size: 16px;">This text is blue.</p>`

2. Internal CSS (or Embedded CSS): Defined within the `<style>` tags in the `<head>` section of an HTML document. This is useful for styling a single HTML page.
Example:

> <head>
>     <style>
>         h1 {
>             color: green;
>             text-align: center;
>         }
>         p {
>             font-family: Arial;
>         }
>     </style>
> </head>

3. External CSS: The most common and recommended method. Styles are defined in a separate .css file and linked to the HTML document using the `<link>` tag in the `<head>` section. This allows for consistent styling across multiple web pages and makes maintenance easier.
Example (in HTML file): `<link rel="stylesheet" type="text/css" href="styles.css">`
Example (in `styles.css` file):

> body {
>     background-color: lightgray;
> }
> h2 {
>     color: purple;
> }
