import { Globe2, Sparkles, Zap } from 'lucide-react';

const ICONS = [Globe2, Sparkles, Zap];

export default function Vision({ t }) {
  return (
    <section id="vision" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Decorative orbit rings */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="w-[120%] aspect-square rounded-full border border-blue-200/40" />
      </div>
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="w-[90%] aspect-square rounded-full border border-indigo-200/40" />
      </div>
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="w-[60%] aspect-square rounded-full border border-sky-200/40" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
          <span className="w-8 h-px bg-blue-300" />
          {t.vision.eyebrow}
          <span className="w-8 h-px bg-blue-300" />
        </div>

        {/* Floating planet */}
        <div className="relative inline-block mt-8 mb-8">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-300 via-sky-200 to-indigo-400 shadow-soft-lg animate-float relative overflow-hidden">
            <div className="absolute inset-0 dotted-bg opacity-30" />
            <div className="absolute top-3 left-4 w-6 h-3 bg-white/40 rounded-full blur-sm" />
            <div className="absolute bottom-5 right-3 w-4 h-4 bg-white/30 rounded-full blur-sm" />
          </div>
          <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-amber-200 shadow-soft animate-float-slow" />
          <div className="absolute -bottom-2 -left-4 w-5 h-5 rounded-full bg-emerald-300 shadow-soft animate-float [animation-delay:-2s]" />
        </div>

        <h2 className="font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
          {t.vision.title}
        </h2>
        <p className="mt-6 text-lg lg:text-xl text-ink-soft text-pretty max-w-3xl mx-auto leading-relaxed">
          {t.vision.text}
        </p>

        {/* Pillars */}
        <div className="mt-16 grid sm:grid-cols-3 gap-5 lg:gap-6 text-left">
          {t.vision.pillars.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <div
                key={p.label}
                className="group glass rounded-2xl p-6 ring-1 ring-white/80 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-200 to-indigo-300 text-white shadow-soft group-hover:rotate-6 transition-transform">
                  <Icon size={22} />
                </div>
                <div className="mt-5 font-display font-bold text-xl text-ink">
                  {p.label}
                </div>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
