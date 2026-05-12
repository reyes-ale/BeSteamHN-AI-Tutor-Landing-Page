import { useState, useEffect } from 'react';
import { translations } from './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import About from './components/About';
import Features from './components/Features';
import Vision from './components/Vision';
import Team from './components/Team';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  // Update html lang attribute for accessibility
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-cream text-ink font-body overflow-x-hidden">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero t={t} />
        <OurStory t={t} />
        <About t={t} />
        <Features t={t} />
        <Vision t={t} />
        <Team t={t} />
        <CTA t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
