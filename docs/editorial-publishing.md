# Editorial publishing guide

## Adding an Intelligence article

1. Create `content/intelligence/your-slug.mdx`.
2. Add YAML frontmatter validated by `articleFrontmatterSchema` in `src/lib/validation/article.ts`.
3. Set `draft: true` while writing.
4. Set `draft: false` to publish.
5. Use `sample: true` for demonstration content (excluded from sitemap RSS production indexing via metadata).
6. Never invent CVEs, research findings, authors or source references.

### Required frontmatter

- `title`, `slug`, `description`, `excerpt`
- `author`, `publishedAt`, `category`
- `tags` — must use slugs from `src/config/taxonomy.ts`

### Optional

- `updatedAt`, `featured`, `image`, `imageAlt`, `sources`, `seoTitle`, `seoDescription`
- `series`, `seriesTitle`, `seriesOrder`, `seriesPart` for multi-article research series

## Reading time

Generated automatically from article body via `reading-time`.

## Draft exclusion

Drafts are excluded from:

- `/intelligence` listings and article routes
- RSS (`/feed.xml`)
- Search API / search page
- Sitemap entries
