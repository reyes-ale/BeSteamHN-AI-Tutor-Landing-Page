import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA({ t }) {
  return (
    <section id="cta" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800 p-10 sm:p-14 lg:p-20 text-center shadow-soft-lg">
          {/* Decorative blobs */}
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl animate-blob" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl animate-blob [animation-delay:-5s]" />
          <div className="absolute inset-0 dotted-bg opacity-20" />

          {/* Floating sparkles */}
          <div className="absolute top-10 right-12 text-white/40 animate-float">
            <Sparkles size={32} />
          </div>
          <div className="absolute bottom-12 left-12 text-white/30 animate-float-slow">
            <Sparkles size={24} />
          </div>

          <div className="relative">
            <h2 className="font-display font-extrabold tracking-tight text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
              {t.cta.title}
            </h2>
            <p className="mt-5 text-lg lg:text-xl text-white/90 max-w-2xl mx-auto text-pretty">
              {t.cta.subtitle}
            </p>

            <a
              href="#home"
              className="mt-10 group inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-blue-700 bg-white rounded-full shadow-soft-lg hover:scale-[1.04] active:scale-[0.98] transition-all"
            >
              <Sparkles size={18} />
              {t.cta.button}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <p className="mt-5 text-sm text-white/70 font-medium">
              {t.cta.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
