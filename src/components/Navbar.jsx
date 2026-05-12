import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Navbar({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#our-story', label: t.nav.historia },
    { href: '#features', label: t.nav.features },
    { href: '#vision', label: t.nav.vision },
    { href: '#team', label: t.nav.team },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 ${
            scrolled
              ? 'glass-strong shadow-soft border border-white/60'
              : 'bg-transparent'
          }`}
        >
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-indigo-400 rounded-xl blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
              <img
                src={logo}
                alt="BeSteamHN"
                className="relative w-10 h-10 rounded-xl ring-2 ring-white shadow-soft"
              />
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-extrabold text-ink leading-none text-lg tracking-tight">
                BESTEAMHN
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-blue-600 font-semibold mt-0.5">
                AI Tutor
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-4 py-2 text-sm font-medium text-ink-soft hover:text-ink rounded-full hover:bg-blue-50 transition-all"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language toggle */}
            <div className="relative flex items-center bg-white/80 backdrop-blur ring-1 ring-blue-100 rounded-full p-1 shadow-soft">
              <div
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-blue-500 to-blue-600 shadow-glow-blue transition-transform duration-500 ease-out ${
                  lang === 'es' ? 'translate-x-[calc(100%+8px)]' : 'translate-x-0'
                }`}
              />
              <button
                onClick={() => setLang('en')}
                className={`relative z-10 px-3 py-1 text-xs font-bold rounded-full transition-colors flex items-center gap-1 ${
                  lang === 'en' ? 'text-white' : 'text-ink-soft'
                }`}
                aria-label="English"
              >
                <span>🇺🇸</span>
                <span>EN</span>
              </button>
              <button
                onClick={() => setLang('es')}
                className={`relative z-10 px-3 py-1 text-xs font-bold rounded-full transition-colors flex items-center gap-1 ${
                  lang === 'es' ? 'text-white' : 'text-ink-soft'
                }`}
                aria-label="Español"
              >
                <span>🇪🇸</span>
                <span>ES</span>
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-full hover:bg-blue-50 transition"
              aria-label="Menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            open ? 'max-h-96 mt-3 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="glass-strong rounded-2xl shadow-soft border border-white/60 p-4 space-y-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-ink-soft hover:text-ink hover:bg-blue-50 rounded-xl transition"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
