import { AlertCircle, Heart } from 'lucide-react';

export default function About({ t }) {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow + title */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            <span className="w-8 h-px bg-blue-300" />
            {t.about.eyebrow}
          </div>
          <h2 className="mt-4 font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
            {t.about.title}
          </h2>
        </div>

        {/* Two cards */}
        <div className="mt-16 grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Problem */}
          <div className="group relative bg-white rounded-3xl p-8 lg:p-10 ring-1 ring-blue-100 shadow-soft hover:shadow-soft-lg transition-all duration-500 overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-blue-100 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 ring-1 ring-blue-200 text-blue-600">
                <AlertCircle size={24} />
              </div>
              <div className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                {t.about.problem}
              </div>
              <p className="mt-3 text-lg lg:text-xl text-ink leading-relaxed font-medium text-pretty">
                {t.about.problemText}
              </p>
            </div>
          </div>

          {/* Solution */}
          <div className="group relative bg-gradient-to-br from-sky-100 via-blue-50 to-cream rounded-3xl p-8 lg:p-10 ring-1 ring-sky-200/60 shadow-soft hover:shadow-soft-lg transition-all duration-500 overflow-hidden md:translate-y-8">
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-indigo-200 rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" />
            <div className="relative">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white ring-1 ring-sky-200 text-sky-500 shadow-soft">
                <Heart size={24} />
              </div>
              <div className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-sky-500">
                {t.about.solution}
              </div>
              <p className="mt-3 text-lg lg:text-xl text-ink leading-relaxed font-medium text-pretty">
                {t.about.solutionText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
