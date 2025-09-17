import { PROFILE } from "../../data/profile";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [elev, setElev] = useState(false);

  useEffect(() => {
    const onScroll = () => setElev(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-shadow bg-white/80 backdrop-blur ${
        elev ? "shadow-lg" : "shadow-none"
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="font-extrabold tracking-tight text-[#002057]">
          {PROFILE.name}
        </a>
        <nav className="hidden md:flex items-center gap-6 text-[#002057] font-medium">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#011aff]">
              {l.label}
            </a>
          ))}
        </nav>
        <button
          className="md:hidden p-2 rounded-md hover:bg-slate-100"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-white">
          <nav className="container mx-auto px-4 py-3 grid gap-3">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-2"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
