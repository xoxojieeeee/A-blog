import Link from 'next/link';
import type { PostMeta } from '@/lib/posts';

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group block rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-zinc-950
                 p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] hover:shadow-soft hover:border-black/10 dark:hover:border-white/20"
    >
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="text-xs text-black/50 dark:text-white/50">{post.datePretty}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-black dark:text-white group-hover:underline underline-offset-4">
            {post.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70 line-clamp-3">
            {post.excerpt}
          </p>

          {post.tags?.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-black/10 dark:border-white/10 px-2.5 py-1 text-xs
                             text-black/60 dark:text-white/60 bg-black/[0.02] dark:bg-white/[0.03]"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <span className="shrink-0 rounded-full border border-black/10 dark:border-white/10 px-3 py-1.5 text-xs
                         text-black/60 dark:text-white/60 bg-black/[0.02] dark:bg-white/[0.03]">
          Read
        </span>
      </div>
    </Link>
  );
}
