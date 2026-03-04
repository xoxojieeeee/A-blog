import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 dark:border-white/10 bg-white/70 dark:bg-zinc-950/60 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-black dark:text-white">
          Slick Blog
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="/about" className="text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white">
            About
          </Link>
          <Link href="/tags/reflection" className="text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white">
            Tags
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
