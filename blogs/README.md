# Blog content

The blog is rendered by the existing root `index.html`. Keep each post's content in this folder; the homepage only loads the index and displays the selected post.

## Add a post

1. Copy `posts/_template.html` to a descriptive filename, such as `posts/first-build-log.html`.
2. Write the article in that HTML file. Use normal HTML elements (`p`, `h2`, `ul`, `blockquote`, `pre`, `code`, `a`, and `img`).
3. Add an object to `posts.json`:

```json
[
  {
    "slug": "first-build-log",
    "title": "A first build log",
    "date": "2026-12-18",
    "description": "A short one-sentence preview for the blog index.",
    "tags": ["hardware", "notes"],
    "readingTime": "4 min read",
    "file": "first-build-log.html"
  }
]
```

Use a unique URL-friendly `slug`. The `file` value is the filename inside `posts/`, not a path. Newer posts should appear first in the array.

## Notes

- The site keeps its existing dark/light theme automatically.
- Article HTML is authored by you and inserted into the page as content. Only add files you trust.
- Images can be stored in `images/` at the site root and referenced from an article with a relative path such as `../../images/example.png`.
- The blog works on GitHub Pages as static files; no server or build step is needed.
