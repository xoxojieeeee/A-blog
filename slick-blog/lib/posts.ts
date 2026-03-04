import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  datePretty: string;
  excerpt: string;
  tags?: string[];
};

const postsDir = path.join(process.cwd(), 'content', 'posts');

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export function getAllPosts(): PostMeta[] {
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.md'));
  const posts = files.map((file) => {
    const full = path.join(postsDir, file);
    const raw = fs.readFileSync(full, 'utf-8');
    const { data } = matter(raw);

    const slug = file.replace(/\.md$/, '');
    const title = String(data.title ?? slug);
    const date = String(data.date ?? '1970-01-01');
    const excerpt = String(data.excerpt ?? '');
    const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];

    return {
      slug,
      title,
      date,
      datePretty: formatDate(date),
      excerpt,
      tags,
    } satisfies PostMeta;
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}

export function getPostBySlug(slug: string) {
  const full = path.join(postsDir, `${slug}.md`);
  const raw = fs.readFileSync(full, 'utf-8');
  const { data, content } = matter(raw);
  return { data, content };
}

export function getAllTags(): string[] {
  const set = new Set<string>();
  for (const p of getAllPosts()) {
    for (const t of p.tags ?? []) set.add(t);
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}
