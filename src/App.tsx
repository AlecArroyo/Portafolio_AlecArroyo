import { useMemo, useState } from 'react';
import { Languages } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import FloatingNav, { type NavItem } from './FloatingNav';
import FloatingHeroShapes from './FloatingHeroShapes';
import PeckingBirds from './PeckingBirds';
import ProjectCarousel from './ProjectCarousel';
import ScrollSectionButton from './ScrollSectionButton';
import { translations, type Language } from './translations';

function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = window.localStorage.getItem('portfolio-lang');
    return saved === 'es' || saved === 'en' ? saved : 'en';
  });

  const t = translations[lang];

  const toggleLanguage = () => {
    setLang((prev) => {
      const next: Language = prev === 'en' ? 'es' : 'en';
      window.localStorage.setItem('portfolio-lang', next);
      return next;
    });
  };

  const navLinks: NavItem[] = useMemo(
    () => [
      { label: t.nav.home, href: '#home', sectionId: 'home' },
      { label: t.nav.projects, href: '#projects', sectionId: 'projects' },
      { label: t.nav.contact, href: '#contact', sectionId: 'contact' },
    ],
    [t.nav.home, t.nav.projects, t.nav.contact],
  );

  return (
    <>
      {/* Fixed Floating Pill Navbar con scroll-spy y transición líquida */}
      <FloatingNav items={navLinks} />

      {/* Botón circular clásico en la esquina inferior derecha para ir bajando por secciones */}
      <ScrollSectionButton
        sectionIds={['home', 'projects', 'contact']}
        downLabel={lang === 'es' ? 'Bajar a la siguiente sección' : 'Scroll to next section'}
        upLabel={lang === 'es' ? 'Volver al inicio' : 'Back to top'}
      />

      {/* Botón flotante de traducción en la esquina superior derecha */}
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={t.switchLangAria}
        title={t.switchLangAria}
        className="fixed top-4 right-3 md:top-5 md:right-6 z-50 inline-flex items-center gap-1.5 px-3 py-2 md:px-3.5 md:py-2.5 rounded-full bg-neutral-200/75 border border-neutral-200/90 backdrop-blur-md shadow-sm text-neutral-800 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 active:scale-95 transition-all duration-300 cursor-pointer font-Quicksand text-xs md:text-sm font-medium"
      >
        <Languages className="w-4 h-4" />
        <span>{lang === 'en' ? 'ES' : 'EN'}</span>
      </button>

      {/* Contenedor principal */}
      <main className="relative min-h-screen bg-neutral-50 font-Quicksand w-full overflow-x-hidden">
        {/* FULL-SCREEN HERO SECTION (basado en "Hero section mejora" con SVGs flotantes) */}
        <section
          id="home"
          className="relative min-h-screen w-full flex items-center justify-center pt-20 pb-12 overflow-hidden"
        >
          {/* Figuras SVG flotando y rotando lentamente en el fondo */}
          <FloatingHeroShapes />

          <div className="max-w-6xl w-full mx-auto relative z-10 px-5 sm:px-8 md:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="md:col-span-6 flex flex-col items-start">
              <h1 className="text-neutral-900 text-5xl sm:text-6xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight font-normal">
                {t.hero.greetingBefore}
                <span className="text-teal-600 font-Major-Mono">Alec</span>
                {t.hero.greetingAfter}
              </h1>

              <p className="text-neutral-600 text-base sm:text-lg leading-relaxed font-light mt-5 max-w-md">
                {t.hero.bioBeforeCountry}
                <span className="text-neutral-900 font-medium">{t.hero.country}</span>
                {t.hero.bioAfterCountry}
              </p>

              {/* Resume Button + Social Icons */}
              <div className="flex flex-wrap items-center gap-4 md:gap-5 mt-8 md:mt-12">
                <a href="/Alec_Arroyo_Software_Engineer_2026.pdf" download>
                  <button className="flex items-center text-white bg-neutral-900 px-6 py-2.5 md:px-8 font-medium rounded-full shadow-sm text-sm md:text-base hover:bg-teal-600 transition duration-300 ease-in-out hover:scale-105 cursor-pointer">
                    {t.hero.resume}
                    <span className="material-symbols-outlined ml-2 text-[20px]">download</span>
                  </button>
                </a>

                <div className="flex items-center gap-4">
                  <a
                    href="https://www.linkedin.com/in/alec-arroyo-badilla-developer"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin className="text-neutral-500 text-3xl hover:text-neutral-900 transition duration-300 ease-in-out hover:scale-105" />
                  </a>
                  <a
                    title="Email"
                    href="mailto:alec.arroyo@ucr.ac."
                    aria-label="Email"
                    className="flex items-center text-neutral-500 hover:text-neutral-900 transition duration-300 ease-in-out hover:scale-105"
                  >
                    <span className="material-symbols-outlined text-[26px]">mail</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Sharp Portrait with Editorial Offset Shadow (responsive on mobile & tablet, identical on lg desktop) */}
            <div className="flex md:col-span-6 justify-center md:justify-end pr-3 md:pr-4 pb-3 md:pb-0">
              <div className="relative w-full max-w-[300px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-none aspect-[540/520] lg:w-[540px] lg:h-[520px]">
                {/* Dos pajaritos SVG picoteando el borde superior de la foto (vuelan al hacer scroll) */}
                <PeckingBirds />

                <div className="w-full h-full relative group shadow-[14px_10px_4px_rgba(0,0,0,0.38)] md:shadow-[20px_15px_4px_rgba(0,0,0,0.44)] overflow-hidden bg-neutral-200">
                  <img
                    className="w-full h-full object-cover transition duration-500 ease-in-out group-hover:scale-105 group-hover:blur-xl"
                    src="https://i.postimg.cc/sD3J5x4N/53644.png"
                    alt="Alec Arroyo"
                  />

                  {/* Hover About Me Overlay */}
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500 p-10">
                    <div>
                      <p className="text-white text-center text-lg font-medium mb-2">
                        {t.hero.aboutTitle}
                      </p>
                      <p className="text-white/90 text-center text-sm font-light leading-relaxed">
                        {t.hero.aboutBio}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto relative z-10 px-5 sm:px-8 lg:px-10">
          {/* PROJECTS SECTION */}
          <section id="projects" className="min-h-screen flex flex-col justify-center pt-32 pb-28 md:pt-36 md:pb-32">
            <div className="text-center max-w-xl mx-auto mb-12">
              <h2 className="text-neutral-900 text-3xl md:text-4xl font-semibold tracking-tight">
                {t.projectsSection.title}
              </h2>
              <p className="text-neutral-500 text-sm md:text-base font-light mt-2">
                {t.projectsSection.subtitle}
              </p>
            </div>

            <ProjectCarousel projects={t.projects} labels={t.carouselLabels} />
          </section>

          {/* CONTACT FOOTER */}
          <footer
            id="contact"
            className="pt-16 pb-24 md:py-20 mt-12 border-t border-neutral-200 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left scroll-mt-24"
          >
            <div>
              <h2 className="text-neutral-900 text-2xl font-medium">{t.contact.title}</h2>
              <p className="text-neutral-500 text-sm mt-1">{t.contact.subtitle}</p>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="mailto:alec.arroyo@ucr.ac."
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-white text-sm font-medium hover:bg-teal-600 transition duration-300"
              >
                <span className="material-symbols-outlined text-base">mail</span>
                {t.contact.emailButton}
              </a>
              <a
                href="https://www.linkedin.com/in/alec-arroyo-badilla-developer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:border-neutral-400 transition duration-300"
              >
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}

export default App;
