import Link from 'next/link';
import { getAllPosts, getAllTags } from '@/lib/posts';

export default function TagPage({ params }: { params: { tag: string } }) {
  const tag = decodeURIComponent(params.tag);
  const posts = getAllPosts().filter((p) => (p.tags ?? []).includes(tag));
  const allTags = getAllTags();

  return (
    <div className="py-10">
      <Link href="/" className="text-sm text-black/60 dark:text-white/60 hover:underline underline-offset-4">
        ← Back
      </Link>

      <h1 className="mt-6 text-3xl md:text-4xl font-semibold tracking-tight [font-family:var(--font-display)]">
        #{tag}
      </h1>

      <div className="mt-4 flex flex-wrap gap-2">
        {allTags.map((t) => (
          <Link
            key={t}
            href={`/tags/${t}`}
            className={`rounded-full border px-3 py-1.5 text-sm
              ${t === tag
                ? 'border-black/20 dark:border-white/20 text-black dark:text-white'
                : 'border-black/10 dark:border-white/10 text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:border-black/20 dark:hover:border-white/20'
              } bg-black/[0.02] dark:bg-white/[0.03]`}
          >
            #{t}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/posts/${p.slug}`}
            className="rounded-2xl border border-black/5 dark:border-white/10 p-6 hover:shadow-soft hover:border-black/10 dark:hover:border-white/20"
          >
            <p className="text-xs text-black/50 dark:text-white/50">{p.datePretty}</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-white/70 line-clamp-3">{p.excerpt}</p>
          </Link>
        ))}

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-black/5 dark:border-white/10 p-8 text-sm text-black/70 dark:text-white/70">
            No posts found for this tag yet.
          </div>
        ) : null}
      </div>
    </div>
  );
}
