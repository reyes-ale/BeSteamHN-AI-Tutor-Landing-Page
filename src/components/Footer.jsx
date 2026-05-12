import logo from '../assets/logo.png';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';

export default function Footer({ t }) {
  const cols = [
    {
      title: t.footer.product,
      items: [
        t.footer.links.courses,
        t.footer.links.aiTutor,
        t.footer.links.workshops,
        t.footer.links.roadmap,
      ],
    },
    {
      title: t.footer.company,
      items: [
        t.footer.links.about,
        t.footer.links.team,
        t.footer.links.vision,
        t.footer.links.contact,
      ],
    },
    {
      title: t.footer.resources,
      items: [
        t.footer.links.docs,
        t.footer.links.community,
        t.footer.links.blog,
        t.footer.links.support,
      ],
    },
  ];

  return (
    <footer className="relative pt-20 pb-10 bg-gradient-to-b from-cream to-blue-50/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-blue-100">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="BeSteamHN"
                className="w-12 h-12 rounded-xl ring-2 ring-white shadow-soft"
              />
              <div>
                <div className="font-display font-extrabold text-ink text-lg leading-none tracking-tight">
                  BESTEAMHN
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-blue-600 font-semibold mt-1">
                  AI Tutor
                </div>
              </div>
            </div>
            <p className="mt-5 text-ink-soft max-w-sm text-pretty">
              {t.footer.tagline}
            </p>

            <div className="mt-6 flex items-center gap-2">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 rounded-full bg-white ring-1 ring-blue-100 text-ink-soft hover:bg-blue-600 hover:text-white hover:ring-blue-600 shadow-soft flex items-center justify-center transition"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {cols.map((col) => (
              <div key={col.title}>
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                  {col.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm font-medium text-ink-soft hover:text-blue-600 transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-ink-soft">
          <div className="flex items-center gap-2">
            <span>© 2026 BeSteamHN.</span>
            <span>{t.footer.rights}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>{t.footer.madeIn}</span>
            <Heart size={14} className="text-blue-500 fill-blue-500" />
            <span className="text-base">🇭🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
