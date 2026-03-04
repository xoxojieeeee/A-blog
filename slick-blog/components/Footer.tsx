export default function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-black/60 dark:text-white/60 flex flex-col gap-2">
        <p>© {new Date().getFullYear()} Slick Blog</p>
        <p className="max-w-prose">Typography-first blog template. Clean, calm, and built for reading.</p>
      </div>
    </footer>
  );
}
