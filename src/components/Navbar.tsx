"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "كيف يعمل؟", href: "#how-it-works" },
    { label: "المستويات", href: "#levels" },
    { label: "المكافآت", href: "#rewards" },
    { label: "الشركاء", href: "#partners" },
  ];

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0D0700]/95 backdrop-blur-md border-b border-[#C8860A]/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C8860A] to-[#E8A422] flex items-center justify-center text-[#0D0700] font-black text-lg pulse-glow">
            ر
          </div>
          <span className="text-2xl font-black gradient-text tracking-wide">رَحّال</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#F5E6C8]/70 hover:text-[#F5C842] transition-colors font-medium text-sm"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#download" className="btn-primary text-sm py-2 px-5">
            <span>حمّل التطبيق</span>
            <span>⬇</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#F5C842] text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0D0700]/98 backdrop-blur-md border-t border-[#C8860A]/20 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#F5E6C8]/80 hover:text-[#F5C842] transition-colors font-medium py-1"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#download" className="btn-primary text-sm text-center justify-center">
            حمّل التطبيق
          </a>
        </div>
      )}
    </nav>
  );
}
