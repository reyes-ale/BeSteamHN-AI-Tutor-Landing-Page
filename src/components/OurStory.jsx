import { MapPin, Users, BookOpen, Rocket, Globe2, Zap, Star, Heart, Brain, Smile } from 'lucide-react';

const TIMELINE_ICONS = ['✨', '📚', '🌎', '🚀'];

const STAT_ICONS = [Users, BookOpen, MapPin, Globe2];
const STAT_COLORS = [
  { text: 'text-blue-600', bg: 'bg-blue-50', blob: 'bg-blue-100' },
  { text: 'text-indigo-600', bg: 'bg-indigo-50', blob: 'bg-indigo-100' },
  { text: 'text-sky-600', bg: 'bg-sky-50', blob: 'bg-sky-100' },
  { text: 'text-cyan-600', bg: 'bg-cyan-50', blob: 'bg-cyan-100' },
];

const VALUE_ICONS = [Smile, Zap, Star, Heart, Brain];
const VALUE_COLORS = [
  'from-amber-400 to-orange-400',
  'from-blue-500 to-cyan-500',
  'from-sky-400 to-blue-500',
  'from-rose-400 to-pink-400',
  'from-emerald-500 to-teal-400',
];

const WHO_CARDS = [
  { Icon: BookOpen, gradient: 'from-blue-500 to-blue-600', ring: 'ring-blue-100' },
  { Icon: Users, gradient: 'from-indigo-500 to-blue-600', ring: 'ring-indigo-100' },
  { Icon: Rocket, gradient: 'from-sky-400 to-blue-500', ring: 'ring-sky-100' },
  { Icon: Globe2, gradient: 'from-sky-400 to-blue-500', ring: 'ring-sky-100' },
];

const PHOTO_SRCS = ['/img/workshop1.jpg', '/img/workshop2.jpg', '/img/workshop3.jpg'];
const PHOTO_BG = ['bg-blue-800', 'bg-indigo-800', 'bg-sky-800'];
const COMMUNITY_ICONS = ['🏫', '🏠', '👦', '🌿'];

export default function OurStory({ t }) {
  return (
    <section id="our-story" className="overflow-hidden">

      {/* ── QUIÉNES SOMOS ── */}
      <div className="relative py-24 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 -left-40 w-[30rem] h-[30rem] bg-blue-200/25 rounded-full blur-3xl animate-blob" />
          <div className="absolute bottom-10 -right-40 w-[28rem] h-[28rem] bg-indigo-200/25 rounded-full blur-3xl animate-blob [animation-delay:-6s]" />
          <div className="absolute inset-0 dotted-bg opacity-30" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                <span className="w-8 h-px bg-blue-300" />
                {t.ourStory.eyebrow}
              </div>
              <h2 className="mt-4 font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
                {t.ourStory.whoTitle}
              </h2>
              <p className="mt-6 text-lg text-ink-soft leading-relaxed">
                {t.ourStory.whoText1}
              </p>
              <p className="mt-4 text-lg text-ink-soft leading-relaxed">
                {t.ourStory.whoText2}
              </p>
              <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 ring-1 ring-blue-200 text-sm font-semibold text-blue-700">
                <MapPin size={15} />
                {t.ourStory.location}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {WHO_CARDS.map(({ Icon, gradient, ring }, i) => (
                <div
                  key={i}
                  className={`group bg-white rounded-2xl p-5 ring-1 ${ring} shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
                  >
                    <Icon size={22} />
                  </div>
                  <div className="mt-4 font-display font-bold text-ink leading-tight">
                    {t.ourStory.whoCards[i].label}
                  </div>
                  <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">
                    {t.ourStory.whoCards[i].desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ── CÓMO COMENZAMOS ── */}
      <div className="relative py-24 lg:py-32 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 overflow-hidden">
        <div className="absolute inset-0 dotted-bg opacity-10" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              <span className="w-8 h-px bg-blue-300/50" />
              {t.ourStory.howEyebrow}
              <span className="w-8 h-px bg-blue-300/50" />
            </div>
            <h2 className="mt-4 font-display font-extrabold tracking-tight text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              {t.ourStory.howTitle}
            </h2>
            <p className="mt-5 text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
              {t.ourStory.howText}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
            {t.ourStory.communities.map((com, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-4 ring-1 ring-white/20 hover:bg-white/15 transition-colors"
              >
                <span className="text-2xl">{COMMUNITY_ICONS[i]}</span>
                <span className="font-semibold text-white text-sm">{com}</span>
              </div>
            ))}
          </div>

          {/* Photos grid — add your photos to public/img/ as workshop1.jpg, workshop2.jpg, workshop3.jpg */}
          <div className="grid sm:grid-cols-3 gap-5">
            {t.ourStory.photos.map((caption, i) => (
              <div
                key={i}
                className={`relative h-64 sm:h-72 rounded-2xl overflow-hidden group ring-2 ring-white/20 ${PHOTO_BG[i]}`}
              >
                <img
                  src={PHOTO_SRCS[i]}
                  alt={caption}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-semibold leading-snug drop-shadow">{caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── LÍNEA DE TIEMPO ── */}
      <div className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              <span className="w-8 h-px bg-blue-300" />
              {t.ourStory.timelineEyebrow}
              <span className="w-8 h-px bg-blue-300" />
            </div>
            <h2 className="mt-4 font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl leading-[1.05]">
              {t.ourStory.timelineTitle}
            </h2>
          </div>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-5 bottom-5 w-px bg-gradient-to-b from-blue-300 via-indigo-400 to-sky-300 hidden md:block" />

            <div className="space-y-10">
              {t.ourStory.timeline.map((item, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div
                    key={i}
                    className={`relative flex flex-col ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}
                  >
                    {/* Card */}
                    <div className={`w-full md:w-[calc(50%-2.5rem)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <div
                        className={`group bg-white rounded-2xl p-6 ring-1 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 ${
                          item.future
                            ? 'ring-dashed ring-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50'
                            : 'ring-blue-100/80'
                        }`}
                      >
                        <div className={`flex items-center gap-2.5 mb-3 ${isLeft ? 'md:flex-row-reverse md:justify-start' : ''}`}>
                          <span className="text-xl">{TIMELINE_ICONS[i]}</span>
                          <span
                            className={`font-mono font-bold text-sm px-2.5 py-0.5 rounded-full ${
                              item.future ? 'bg-indigo-100 text-indigo-600' : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {item.year}
                          </span>
                          {item.future && (
                            <span className="text-xs font-bold uppercase tracking-wide text-sky-600 bg-sky-100 px-2 py-0.5 rounded-full">
                              {t.ourStory.soon}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-extrabold text-ink text-lg leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-ink-soft leading-relaxed">{item.desc}</p>
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="hidden md:flex relative w-20 flex-shrink-0 items-center justify-center z-10">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-lg shadow-glow-blue ring-4 ring-white">
                        {TIMELINE_ICONS[i]}
                      </div>
                    </div>

                    {/* Spacer */}
                    <div className="hidden md:block w-[calc(50%-2.5rem)]" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── PROPÓSITO AI TUTOR ── */}
      <div className="relative py-24 lg:py-32 bg-gradient-to-b from-slate-50/60 to-white overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 -z-10" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              <span className="w-8 h-px bg-indigo-300" />
              {t.ourStory.purposeEyebrow}
              <span className="w-8 h-px bg-indigo-300" />
            </div>
            <h2 className="mt-4 font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance max-w-3xl mx-auto">
              {t.ourStory.purposeTitle}
            </h2>
            <p className="mt-5 text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
              {t.ourStory.purposeText}
            </p>
          </div>

          {/* Value cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-14">
            {t.ourStory.values.map((label, i) => {
              const Icon = VALUE_ICONS[i];
              return (
                <div
                  key={i}
                  className="group flex flex-col items-center text-center bg-white rounded-2xl p-6 ring-1 ring-blue-50 shadow-soft hover:shadow-soft-lg hover:-translate-y-2 transition-all duration-500"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${VALUE_COLORS[i]} flex items-center justify-center text-white shadow-soft group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
                  >
                    <Icon size={24} />
                  </div>
                  <p className="mt-4 font-display font-bold text-ink text-sm leading-tight">{label}</p>
                </div>
              );
            })}
          </div>

          {/* Quote block */}
          <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 dotted-bg opacity-10" />
            <div className="absolute text-[14rem] font-display font-black text-white/5 leading-none -top-10 left-2 select-none pointer-events-none">
              "
            </div>
            <blockquote className="relative text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white leading-tight text-balance max-w-3xl mx-auto">
              {t.ourStory.quote}
            </blockquote>
            <p className="mt-5 text-blue-200 font-medium text-sm tracking-wide">— BesteamHN AI Tutor</p>
          </div>
        </div>
      </div>

      {/* ── IMPACTO ── */}
      <div className="relative py-24 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              <span className="w-8 h-px bg-blue-300" />
              {t.ourStory.impactEyebrow}
              <span className="w-8 h-px bg-blue-300" />
            </div>
            <h2 className="mt-4 font-display font-extrabold tracking-tight text-ink text-4xl sm:text-5xl leading-[1.05]">
              {t.ourStory.impactTitle}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.ourStory.impactStats.map((s, i) => {
              const Icon = STAT_ICONS[i];
              const c = STAT_COLORS[i];
              return (
                <div
                  key={i}
                  className="group relative bg-white rounded-3xl p-8 text-center ring-1 ring-blue-100/60 shadow-soft hover:shadow-soft-lg hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                >
                  <div className={`absolute -top-12 -right-12 w-28 h-28 ${c.blob} rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />
                  <div
                    className={`relative inline-flex items-center justify-center w-14 h-14 rounded-2xl ${c.bg} ${c.text} mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
                  >
                    <Icon size={24} />
                  </div>
                  <div className={`font-display font-black text-5xl ${c.text} leading-none`}>{s.num}</div>
                  <p className="mt-3 text-sm font-semibold text-ink-soft leading-tight">{s.label}</p>
                </div>
              );
            })}
          </div>

          {/* Closing quote */}
          <div className="mt-16 text-center">
            <p className="text-xl sm:text-2xl font-display font-bold text-ink text-balance max-w-2xl mx-auto leading-snug">
              {t.ourStory.finalQuote}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-blue-600 font-semibold text-sm">
              <span>🇭🇳</span>
              <span>Tegucigalpa, Honduras</span>
              <span className="text-blue-300 font-bold">→</span>
              <span>🌍</span>
              <span>{t.ourStory.world}</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
