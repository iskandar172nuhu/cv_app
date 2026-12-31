import { useState, useEffect } from "react";
import { data } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["skills", "experience", "certifications"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-slate-950/90 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-white font-bold text-lg tracking-tight">
          <span className="gradient-text">IN</span>
          <span className="text-white ml-1 font-light">/ DevOps</span>
        </span>

        {/* Desktop */}
        <div className="hidden sm:flex items-center gap-8 text-sm">
          {links.map((s) => (
            <a key={s} href={`#${s}`} className="capitalize text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
              {s}
            </a>
          ))}
          <a
            href={`mailto:${data.email}`}
            className="px-5 py-2 bg-gradient-to-r from-sky-500 to-indigo-500 text-white rounded-full text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/25"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="sm:hidden text-gray-400 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden bg-slate-950/95 backdrop-blur-md px-6 pb-6 flex flex-col gap-4 text-sm">
          {links.map((s) => (
            <a key={s} href={`#${s}`} onClick={() => setMenuOpen(false)} className="capitalize text-gray-400 hover:text-white transition-colors">
              {s}
            </a>
          ))}
          <a href={`mailto:${data.email}`} className="px-5 py-2 bg-gradient-to-r from-sky-500 to-indigo-500 text-white rounded-full text-center font-medium">
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
