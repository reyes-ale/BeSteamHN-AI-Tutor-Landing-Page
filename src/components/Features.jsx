import { Bot, BookOpen, Trophy, Map, Shield } from 'lucide-react';

const ICONS = [Bot, BookOpen, Trophy, Map, Shield];

const ACCENTS = [
  {
    bg: 'from-blue-100 to-blue-50',
    ring: 'ring-blue-200',
    icon: 'text-blue-600',
    glow: 'bg-blue-200',
  },
  {
    bg: 'from-sky-100 to-sky-50',
    ring: 'ring-sky-200',
    icon: 'text-sky-500',
    glow: 'bg-sky-200',
  },
  {
    bg: 'from-indigo-100 to-indigo-50',
    ring: 'ring-indigo-200',
    icon: 'text-indigo-500',
    glow: 'bg-indigo-200',
  },
  {
    bg: 'from-sky-100 to-cyan-50',
    ring: 'ring-sky-200',
    icon: 'text-sky-500',
    glow: 'bg-sky-200',
  },
  {
    bg: 'from-blue-100 via-indigo-100 to-sky-50',
    ring: 'ring-blue-200',
    icon: 'text-blue-600',
    glow: 'bg-blue-200',
  },
];

export default function Features({ t }) {
  return (
    <section
      id="features"
      className="relative py-24 lg:py-32 bg-gradient-to-b from-cream via-blue-50/30 to-cream overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-50 -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            <span className="w-8 h-px bg-blue-300" />
            {t.features.eyebrow}
            <span className="w-8 h-px bg-blue-300" />
          </div>
          <h2 className="mt-4 font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
            {t.features.title}
          </h2>
          <p className="mt-5 text-lg text-ink-soft text-pretty">
            {t.features.subtitle}
          </p>
        </div>

        {/* Bento grid */}
        <div className="mt-16 grid md:grid-cols-6 gap-5 lg:gap-6 auto-rows-fr">
          {t.features.items.map((item, i) => {
            const Icon = ICONS[i];
            const accent = ACCENTS[i];
            const span =
              i === 0
                ? 'md:col-span-3'
                : i === 1
                ? 'md:col-span-3'
                : i === 2
                ? 'md:col-span-2'
                : i === 3
                ? 'md:col-span-2'
                : 'md:col-span-2';

            return (
              <div
                key={item.tag}
                className={`group relative bg-white rounded-3xl p-7 lg:p-8 ring-1 ring-blue-100/60 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 overflow-hidden ${span}`}
              >
                {/* glow */}
                <div
                  className={`absolute -top-20 -right-20 w-48 h-48 ${accent.glow} rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-700`}
                />

                <div className="relative h-full flex flex-col">
                  <div className="flex items-start justify-between">
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${accent.bg} ring-1 ${accent.ring} ${accent.icon} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
                    >
                      <Icon size={24} />
                    </div>
                    <span className="font-mono text-xs font-bold text-ink-soft/40 tracking-wider">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display font-extrabold text-2xl text-ink tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-ink-soft leading-relaxed text-pretty">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
