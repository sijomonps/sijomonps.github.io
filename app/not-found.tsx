import ThemeToggle from "./components/common/ThemeToggle";

const sections = [
  ["Works", "/#works"],
  ["About", "/#about"],
  ["Gallery", "/#highlights"],
  ["Skills", "/#skills"],
  ["Education", "/#education"],
  ["Contact", "/#contact"],
];

export default function NotFound() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6 py-20 sm:px-12">
      <div className="flex w-full items-center justify-between">
        <p className="font-mono text-sm tracking-widest text-foreground/60">404</p>
        <ThemeToggle />
      </div>
      <h1 className="mt-3 font-display text-6xl font-bold uppercase sm:text-8xl">Page not found</h1>
      <p className="mt-4 text-lg text-foreground/80">The page may have moved. You can return home or go straight to a section.</p>
      {/* Normal links resolve from any missing URL served by GitHub Pages. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="mt-8 rounded-full bg-foreground px-5 py-3 font-semibold text-background focus-visible:outline focus-visible:outline-offset-4">
        Back to homepage
      </a>
      <nav aria-label="Portfolio sections" className="mt-8">
        <ul className="flex flex-wrap gap-x-5 gap-y-3">
          {sections.map(([label, href]) => (
            <li key={href}><a href={href} className="underline underline-offset-4 hover:text-foreground">{label}</a></li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
