import { readdir, readFile, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';

const dir = new URL('../posts/', import.meta.url);
const files = (await readdir(dir)).filter(name => name.endsWith('.html')).sort().reverse();
const posts = [];
for (const name of files) {
  const fileUrl = new URL(name, dir);
  let html = await readFile(fileUrl, 'utf8');
  const editHref = `../editor.html?edit=posts/${name}`;
  if (!html.includes(`?edit=posts/${name}`)) {
    const editLink = `<a href="${editHref}">Edit</a>`;
    const withEdit = html.includes('</nav>') ? html.replace('</nav>', `${editLink}</nav>`) : html.replace('</header>', `<nav>${editLink}</nav></header>`);
    if (withEdit !== html) { html = withEdit; await writeFile(fileUrl, html); }
  }
  const meta = key => html.match(new RegExp(`<meta\\s+name=["']${key}["']\\s+content=["']([^"']*)["']`, 'i'))?.[1] || '';
  const title = meta('post-title') || html.match(/<h1>(.*?)<\/h1>/i)?.[1] || basename(name, '.html');
  const summary = meta('description') || html.match(/<p class="lead">(.*?)<\/p>/i)?.[1] || '';
  const date = meta('post-date') || html.match(/<p class="eyebrow">(.*?) · NOTE<\/p>/i)?.[1] || '';
  posts.push({slug:basename(name, '.html'), title, date, summary, file:`posts/${name}`});
}
await writeFile(new URL('index.json', dir), JSON.stringify(posts, null, 2) + '\n');
