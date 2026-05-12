import { ArrowRight, BookOpen, Bot } from 'lucide-react';

export default function Hero({ t }) {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-32 w-[36rem] h-[36rem] bg-blue-200/50 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 -right-32 w-[32rem] h-[32rem] bg-indigo-200/50 rounded-full blur-3xl animate-blob [animation-delay:-4s]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-sky-100/60 rounded-full blur-3xl animate-blob [animation-delay:-8s]" />
        <div className="absolute inset-0 dotted-bg opacity-50" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 relative">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur ring-1 ring-blue-200 text-xs font-semibold text-blue-700 shadow-soft opacity-0 animate-fade-up"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
              </span>
              {t.hero.badge}
            </div>

            {/* Heading */}
            <h1
              className="mt-6 font-display font-extrabold tracking-tight text-ink text-balance leading-[1.05] text-5xl sm:text-6xl lg:text-7xl opacity-0 animate-fade-up"
              style={{ animationDelay: '0.2s' }}
            >
              {t.hero.title1}{' '}
              <span className="relative inline-block">
                <span className="gradient-text-pink">{t.hero.title2}</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <path
                    d="M2 8 Q 75 2 150 6 T 298 4"
                    stroke="url(#underline)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="underline" x1="0" x2="1">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#6366F1" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>{' '}
              {t.hero.title3}
            </h1>

            <p
              className="mt-7 text-lg lg:text-xl text-ink-soft max-w-xl text-pretty leading-relaxed opacity-0 animate-fade-up"
              style={{ animationDelay: '0.35s' }}
            >
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div
              className="mt-9 flex flex-wrap items-center gap-3 opacity-0 animate-fade-up"
              style={{ animationDelay: '0.5s' }}
            >
              <a
                href="#our-story"
                className="group inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-glow-blue hover:shadow-soft-lg hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                {t.hero.cta}
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#our-story"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-ink bg-white/80 backdrop-blur ring-1 ring-blue-100 rounded-full shadow-soft hover:bg-white hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                <BookOpen size={18} className="text-blue-500" />
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Right: vision card */}
          <div className="lg:col-span-5 relative">
            <div
              className="relative opacity-0 animate-fade-up"
              style={{ animationDelay: '0.4s' }}
            >
              {/* Floating AI chip */}
              <div className="absolute -top-4 -left-6 sm:-left-8 z-20 animate-float">
                <div className="glass-strong rounded-2xl shadow-soft-lg px-4 py-3 ring-1 ring-white/80 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-400 flex items-center justify-center text-white">
                    <Bot size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink leading-none">AI Tutor</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
                      <span className="text-[11px] text-ink-soft font-medium">Visión activa</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-2 -right-2 z-20 animate-float-slow">
                <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-2xl shadow-glow-blue px-4 py-3">
                  <div className="text-[10px] uppercase tracking-wider opacity-80 font-bold">Proyecto</div>
                  <div className="text-xs font-bold mt-0.5">Honduras 🇭🇳</div>
                </div>
              </div>

              {/* Main vision card */}
              <div className="relative bg-white rounded-3xl shadow-soft-lg ring-1 ring-blue-100 p-6 sm:p-7 overflow-hidden">
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-2xl opacity-60" />

                <div className="relative">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-2xl">
                      🎓
                    </div>
                    <div>
                      <div className="font-display font-bold text-ink">BesteamHN AI Tutor</div>
                      <div className="text-xs text-ink-soft">La visión del futuro educativo</div>
                    </div>
                  </div>

                  {/* Vision progress */}
                  <div className="mt-5">
                    <div className="flex justify-between text-xs font-medium text-ink-soft mb-2">
                      <span>En desarrollo</span>
                      <span className="font-bold text-blue-600">Honduras → Mundo</span>
                    </div>
                    <div className="h-2.5 bg-blue-50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full relative overflow-hidden"
                        style={{ width: '60%' }}
                      >
                        <div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"
                          style={{ backgroundSize: '200% 100%' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Pillars */}
                  <div className="mt-5 space-y-2">
                    {[
                      { emoji: '🤖', title: 'Tutor con IA', done: true },
                      { emoji: '🎮', title: 'Aprendizaje gamificado', done: true },
                      { emoji: '🌍', title: 'Expansión global', done: false, active: true },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-3 p-3 rounded-2xl border transition ${
                          item.active
                            ? 'bg-blue-50/70 border-blue-200'
                            : 'bg-cream/50 border-blue-50'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-xl bg-white shadow-soft flex items-center justify-center text-lg">
                          {item.emoji}
                        </div>
                        <div className="flex-1 text-sm font-semibold text-ink">{item.title}</div>
                        {item.done ? (
                          <div className="w-6 h-6 rounded-full bg-emerald-400 flex items-center justify-center text-white text-xs font-bold">
                            ✓
                          </div>
                        ) : (
                          <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                            Visión
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-5 flex items-center justify-between pt-4 border-t border-blue-50">
                    <div className="flex -space-x-2">
                      {[
                        'from-blue-300 to-blue-200',
                        'from-indigo-300 to-indigo-200',
                        'from-sky-300 to-sky-200',
                        'from-sky-300 to-sky-200',
                      ].map((g, i) => (
                        <div
                          key={i}
                          className={`w-7 h-7 rounded-full bg-gradient-to-br ${g} ring-2 ring-white`}
                        />
                      ))}
                    </div>
                    <div className="text-xs font-semibold text-ink-soft">
                      {t.hero.poweredBy}{' '}
                      <span className="text-blue-600 font-bold">Honduras 🇭🇳</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
