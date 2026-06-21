import { useEffect, useState } from "react";
import { profile } from "../data/profile";

const links = [
  { href: "#about", label: "Tentang" },
  { href: "#skills", label: "Skill" },
  { href: "#projects", label: "Proyek" },
  { href: "#contact", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-navy/90 backdrop-blur border-b border-cyan/10" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="text-mono text-orange text-sm border border-orange/40 px-2 py-0.5">
            &lt;/&gt;
          </span>
          <span className="text-display font-semibold text-paper tracking-tight">
            {profile.name}
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-mono text-sm text-ink-dim">
          {links.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-orange transition-colors flex items-baseline gap-1.5"
              >
                <span className="text-cyan/60 text-xs"></span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-paper w-9 h-9 flex flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`block h-px w-6 bg-current transition-transform ${
              open ? "translate-y-[3px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-transform ${
              open ? "-translate-y-[3px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {open && (
        <ul className="md:hidden bg-navy-2 border-t border-cyan/10 px-5 py-4 flex flex-col gap-4 text-mono text-sm">
          {links.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-ink hover:text-orange"
              >
                <span className="text-cyan/60 text-xs"></span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
