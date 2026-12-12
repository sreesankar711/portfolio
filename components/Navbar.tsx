import { navLinks, profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="z-50 border-b border-line bg-paper lg:sticky lg:top-0">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-360 flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12"
      >
        <a
          href="#top"
          aria-label="Back to top"
          className="font-display text-2xl font-semibold"
        >
          S<span className="text-accent">.</span>
        </a>
        <ul className="order-last flex w-full flex-wrap gap-x-5 gap-y-3 text-sm lg:order-0 lg:w-auto">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className="hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-5">
          <ThemeToggle />
          <a href={profile.resumeUrl} download className="text-sm underline">
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
