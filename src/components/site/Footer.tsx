import { PROFILE } from "../../data/profile";
import { useEffect, useState } from "react";

export function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#ffae00] text-black font-bold shadow-xl hover:scale-105 transition-transform"
    >
      ↑
    </button>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#00013b] text-white py-10 mt-20">
      <div className="container mx-auto px-4 grid gap-8 md:grid-cols-3">
        <div>
          <div className="text-lg font-bold">About</div>
          <p className="mt-2 text-white/70">
            Backend developer focused on scalable systems, secure APIs, and robust data layers.
          </p>
        </div>
        <div>
          <div className="text-lg font-bold">Quick links</div>
          <ul className="mt-2 space-y-1 text-white/80">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#skills" className="hover:text-white">Skills</a></li>
            <li><a href="#education" className="hover:text-white">Education</a></li>
            <li><a href="#work" className="hover:text-white">Work</a></li>
            <li><a href="#experience" className="hover:text-white">Experience</a></li>
          </ul>
        </div>
        <div>
          <div className="text-lg font-bold">Contact</div>
          <div className="mt-2 space-y-1 text-white/80">
            <div>{PROFILE.phone}</div>
            <div>{PROFILE.email}</div>
            <div>{PROFILE.location}</div>
          </div>
        </div>
      </div>
      <div className="mt-10 text-center text-white/60">
        Designed with love by {PROFILE.name}
      </div>
      <ScrollTop />
    </footer>
  );
}
