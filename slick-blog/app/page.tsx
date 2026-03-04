import PostCard from '@/components/PostCard';
import { getAllPosts, getAllTags } from '@/lib/posts';
import Link from 'next/link';

export default function HomePage() {
  const posts = getAllPosts();
  const tags = getAllTags();
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="py-10">
      <section className="grid gap-6 md:grid-cols-12 items-start">
        <div className="md:col-span-7">
          <p className="text-xs uppercase tracking-widest text-black/50 dark:text-white/50">Typography-first</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight [font-family:var(--font-display)]">
            A slick blog that feels calm to read.
          </h1>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-black/70 dark:text-white/70 max-w-prose [font-family:var(--font-body)]">
            Built around spacing and beautiful fonts. Posts are just markdown files, so writing stays simple.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {tags.slice(0, 8).map((t) => (
              <Link
                key={t}
                href={`/tags/${t}`}
                className="rounded-full border border-black/10 dark:border-white/10 px-3 py-1.5 text-sm
                           text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white
                           hover:border-black/20 dark:hover:border-white/20 bg-black/[0.02] dark:bg-white/[0.03]"
              >
                #{t}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          {featured ? (
            <div>
              <p className="text-xs uppercase tracking-widest text-black/50 dark:text-white/50 mb-3">Featured</p>
              <PostCard post={featured} />
            </div>
          ) : null}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-xl font-semibold tracking-tight [font-family:var(--font-display)]">Latest posts</h2>
          <p className="text-sm text-black/60 dark:text-white/60">{posts.length} total</p>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {rest.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
          {posts.length <= 1 ? (
            <div className="rounded-2xl border border-black/5 dark:border-white/10 p-8 text-sm text-black/70 dark:text-white/70">
              Add more posts in <code className="px-1 py-0.5 rounded bg-black/[0.04] dark:bg-white/[0.06]">content/posts</code>.
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
