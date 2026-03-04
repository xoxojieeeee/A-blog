export default function AboutPage() {
  return (
    <div className="py-10">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight [font-family:var(--font-display)]">About</h1>
      <p className="mt-4 text-base leading-relaxed text-black/70 dark:text-white/70 max-w-prose [font-family:var(--font-body)]">
        This is a clean blog starter focused on readability: good fonts, good spacing, and simple markdown posts.
        Edit the branding, add posts, and deploy.
      </p>

      <div className="mt-8 rounded-2xl border border-black/5 dark:border-white/10 p-6 bg-black/[0.02] dark:bg-white/[0.03]">
        <p className="text-sm text-black/70 dark:text-white/70 [font-family:var(--font-body)]">
          Posts live in <span className="font-mono">content/posts</span>. Each post is a <span className="font-mono">.md</span> file with frontmatter.
        </p>
      </div>
    </div>
  );
}
