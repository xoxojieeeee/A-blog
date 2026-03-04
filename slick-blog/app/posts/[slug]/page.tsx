import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostSlugs, getPostBySlug } from '@/lib/posts';
import { markdownToHtml } from '@/lib/markdown';

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const slug = params.slug;

  try {
    const { data, content } = getPostBySlug(slug);
    const html = await markdownToHtml(content);

    const title = String(data.title ?? slug);
    const date = String(data.date ?? '');
    const excerpt = String(data.excerpt ?? '');
    const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];

    return (
      <article className="py-10">
        <Link href="/" className="text-sm text-black/60 dark:text-white/60 hover:underline underline-offset-4">
          ← Back
        </Link>

        <header className="mt-6 max-w-[760px]">
          <p className="text-xs uppercase tracking-widest text-black/50 dark:text-white/50">{date}</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight [font-family:var(--font-display)]">
            {title}
          </h1>
          {excerpt ? (
            <p className="mt-4 text-base md:text-lg leading-relaxed text-black/70 dark:text-white/70 [font-family:var(--font-body)]">
              {excerpt}
            </p>
          ) : null}

          {tags.length ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map((t) => (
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
          ) : null}
        </header>

        <div className="mt-10">
          <div
            className="prose prose-zinc dark:prose-invert max-w-[760px]
                       prose-headings:[font-family:var(--font-display)]
                       prose-p:[font-family:var(--font-body)]
                       prose-li:[font-family:var(--font-body)]
                       prose-a:text-black dark:prose-a:text-white
                       prose-a:underline-offset-4"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </article>
    );
  } catch {
    notFound();
  }
}
