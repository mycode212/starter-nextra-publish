// scripts/gen-rss.js
const { promises: fs } = require('fs');
const path = require('path');
const RSS = require('rss');
const matter = require('gray-matter');

const SITE_URL = 'https://cooking-menus.netlify.app';
const FEED_PATH = path.join(process.cwd(), 'public', 'feed.xml');
const POSTS_DIR = path.join(process.cwd(), 'pages', 'posts');
// Batasi item di feed agar ringan (sesuaikan kebutuhan)
const MAX_ITEMS = 200;

function toArrayCategories(tagsLike) {
  if (!tagsLike) return [];
  if (Array.isArray(tagsLike)) return tagsLike;
  // dukung "tag: 'a, b, c'" atau "tags: 'a,b,c'"
  return String(tagsLike)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function toValidDate(d) {
  const dt = new Date(d);
  return isNaN(dt.getTime()) ? new Date() : dt;
}

async function ensureDirExists(filePath) {
  const dir = path.dirname(filePath);
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch {}
}

async function generate() {
  const feed = new RSS({
    title: 'Your Name',
    site_url: SITE_URL + '/',
    feed_url: SITE_URL + '/feed.xml',
  });

  // Ambil daftar file .md / .mdx saja
  const names = await fs.readdir(POSTS_DIR);
  const mdFiles = names.filter(
    (n) =>
      !n.startsWith('index.') &&
      (n.endsWith('.md') || n.endsWith('.mdx'))
  );

  const allPosts = [];

  // Baca SEKUENSIAL untuk jaga memori
  for (const name of mdFiles) {
    const full = path.join(POSTS_DIR, name);
    let content;
    try {
      content = await fs.readFile(full, 'utf8');
    } catch (e) {
      // Lewati file yang gagal dibaca
      continue;
    }

    let frontmatter;
    try {
      frontmatter = matter(content).data || {};
    } catch {
      frontmatter = {};
    }

    const slug = name.replace(/\.mdx?$/i, '');
    const title = frontmatter.title || slug;
    const date = toValidDate(frontmatter.date);
    const description =
      frontmatter.description ||
      (content.slice(0, 240).replace(/\s+/g, ' ') + '…');
    const categories =
      toArrayCategories(frontmatter.tag || frontmatter.tags);
    const author = frontmatter.author || 'Unknown';

    allPosts.push({
      title,
      url: new URL(`/posts/${slug}`, SITE_URL).href,
      date,
      description,
      categories,
      author,
    });
  }

  // Sort terbaru dulu, lalu batasi agar feed tidak terlalu besar
  allPosts
    .sort((a, b) => b.date - a.date)
    .slice(0, MAX_ITEMS)
    .forEach((post) => feed.item(post));

  await ensureDirExists(FEED_PATH);
  await fs.writeFile(FEED_PATH, feed.xml({ indent: true }), 'utf8');
}

generate().catch((err) => {
  console.error('[gen-rss] failed:', err);
  process.exit(1);
});
