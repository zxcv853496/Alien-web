// Blog articles live as Markdown files in src/content/articles/.
// To add one, create <slug>.md with a front matter block like:
//
// ---
// title: 文章標題
// description: 列表上顯示的摘要
// date: 2026-12-11
// tags: 標籤一, 標籤二
// sticky: true        (optional, pins the article to the top)
// ---
//
// The file name (without .md) becomes the URL: /#/articles/<slug>

const files = import.meta.glob('../content/articles/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
});

const parseArticle = (path, raw) => {
    const id = path.split('/').pop().replace(/\.md$/, '');
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    const meta = {};
    let content = raw;

    if (match) {
        content = match[2];
        for (const line of match[1].split(/\r?\n/)) {
            const idx = line.indexOf(':');
            if (idx === -1) continue;
            meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
        }
    }

    return {
        id,
        title: meta.title || id,
        description: meta.description || '',
        date: meta.date || '',
        tags: meta.tags ? meta.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
        is_sticky: meta.sticky === 'true',
        content,
    };
};

export const articles = Object.entries(files)
    .map(([path, raw]) => parseArticle(path, raw))
    .sort((a, b) => {
        if (a.is_sticky !== b.is_sticky) return a.is_sticky ? -1 : 1;
        return b.date.localeCompare(a.date);
    });

export const getArticle = (id) => articles.find(a => a.id === id) || null;
