/*import { useState, useRef, useEffect } from "react";

TESTANDO
const menuLinks = [
  { label: "Início", href: "#" },
  { label: "Política", href: "#" },
  { label: "Economia", href: "#" },
  { label: "Entretenimento", href: "#" },
  { label: "Ciência", href: "#" },
  { label: "Sobre", href: "#" },
];*/
const members = ["Mirella Sousa", "Ana Carolina", "Nicoly Monteiro", "Guilherme Rodrigues", "Marielly Fulana", "Nicolas Talvez"];

export default function Navbar() {
/*const [menuOpen, setMenuOpen] = useState<boolean>(false);
const menuRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  function handleClickOutside(e: MouseEvent) {
    if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
      setMenuOpen(false);
    }
  }
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);*/
  return (
    <header className="bg-red-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col items-center gap-2">
        <h1 className="text-4xl font-black tracking-widest uppercase">
          Fake News
        </h1>
        <p className="text-red-300 text-sm">
          {members.join(" • ")}
        </p>
        <p className="text-red-400 text-xs">
          O portal de notícias que você não deve acreditar
        </p>
      </div>
    </header>
  );
}

/*
<div ref={menuRef} className="relative max-w-6xl mx-auto px-4 pb-3">
  <button
    onClick={() => setMenuOpen(!menuOpen)}
    className="flex items-center gap-2 text-white text-xs font-bold tracking-widest uppercase hover:text-red-200 transition-colors"
  >
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
    Menu
  </button>

  {menuOpen && (
    <ul className="absolute top-full left-4 bg-red-900 border border-white/10 min-w-48 z-50">
      {menuLinks.map((link) => (
        <li key={link.label}>
          
            href={link.href}
            className="block px-5 py-3 text-sm font-medium border-b border-white/10 hover:bg-white/10 transition-colors"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )}
</div>*/