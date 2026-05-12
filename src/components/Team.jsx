import { Linkedin, Github, Mail } from 'lucide-react';
import teamPhoto from '../assets/team.jpeg';

const MEMBERS = [
  {
    name: 'Alejandra Reyes',
    short: 'Alejandra',
    initials: 'AR',
    roleKey: 'alejandra',
    gradient: 'from-blue-300 via-indigo-200 to-sky-200',
    accent: 'blue',
  },
  {
    name: 'Hector Rivera',
    short: 'Hector',
    initials: 'HR',
    roleKey: 'hector',
    gradient: 'from-sky-300 via-blue-200 to-indigo-200',
    accent: 'sky',
  },
  {
    name: 'Mia Elvir',
    short: 'Mia',
    initials: 'ME',
    roleKey: 'mia',
    gradient: 'from-sky-300 via-blue-200 to-cyan-200',
    accent: 'sky',
  },
  {
    name: 'Sebastian Castillo',
    short: 'Sebastian',
    initials: 'SC',
    roleKey: 'sebastian',
    gradient: 'from-emerald-300 via-sky-200 to-blue-300',
    accent: 'emerald',
  },
];

export default function Team({ t }) {
  return (
    <section
      id="team"
      className="relative py-24 lg:py-32 bg-gradient-to-b from-cream via-blue-50/30 to-cream"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            <span className="w-8 h-px bg-blue-300" />
            {t.team.eyebrow}
          </div>
          <h2 className="mt-4 font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
            {t.team.title}
          </h2>
          <p className="mt-5 text-lg text-ink-soft text-pretty max-w-2xl">
            {t.team.subtitle}
          </p>
        </div>

        {/* Group photo + cards */}
        <div className="mt-16 grid lg:grid-cols-12 gap-8">
          {/* Group photo */}
          <div className="lg:col-span-5">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-blue-400 to-indigo-400 rounded-[2rem] blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[2rem] p-3 shadow-soft-lg ring-1 ring-blue-100">
                <img
                  src={teamPhoto}
                  alt="BeSteamHN team"
                  className="w-full h-auto rounded-[1.5rem] object-cover"
                />
                <div className="px-3 py-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] font-bold text-blue-600">
                      The team · 2026
                    </div>
                    <div className="mt-1 font-display font-bold text-ink">
                      Tegucigalpa, Honduras 🇭🇳
                    </div>
                  </div>
                  <div className="text-3xl">✨</div>
                </div>
              </div>
            </div>
          </div>

          {/* Member cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {MEMBERS.map((m) => (
              <article
                key={m.name}
                className="group relative bg-white rounded-3xl p-6 ring-1 ring-blue-100 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 overflow-hidden"
              >
                {/* Gradient strip */}
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${m.gradient}`}
                />

                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="relative">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${m.gradient} flex items-center justify-center text-white font-display font-extrabold text-xl shadow-soft group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
                    >
                      {m.initials}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 ring-2 ring-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-lg text-ink leading-tight truncate">
                      {m.name}
                    </h3>
                    <p className="text-sm text-ink-soft font-medium mt-0.5">
                      {t.team.roles[m.roleKey]}
                    </p>
                  </div>
                </div>

                {/* Socials */}
                <div className="mt-5 flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                  {[Linkedin, Github, Mail].map((Icon, i) => (
                    <button
                      key={i}
                      className="w-8 h-8 rounded-full bg-blue-50 text-ink-soft hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
                      aria-label="social"
                    >
                      <Icon size={14} />
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
