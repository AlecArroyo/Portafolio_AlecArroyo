import type { CarouselProject } from './ProjectCarousel';

export type Language = 'en' | 'es';

export type CarouselLabels = {
  problemTab: string;
  solutionTab: string;
  problemEyebrow: string;
  solutionEyebrow: string;
  liveDemo: string;
  noDemo: string;
  prevAria: string;
  nextAria: string;
};

type TranslationBundle = {
  nav: {
    home: string;
    projects: string;
    contact: string;
  };
  hero: {
    greetingBefore: string;
    greetingAfter: string;
    bioBeforeCountry: string;
    country: string;
    bioAfterCountry: string;
    resume: string;
    aboutTitle: string;
    aboutBio: string;
  };
  projectsSection: {
    title: string;
    subtitle: string;
  };
  carouselLabels: CarouselLabels;
  projects: CarouselProject[];
  contact: {
    title: string;
    subtitle: string;
    emailButton: string;
  };
  switchLangAria: string;
};

export const translations: Record<Language, TranslationBundle> = {
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      greetingBefore: 'Hi. ',
      greetingAfter: ' Here!',
      bioBeforeCountry: "I'm a 21-year-old software engineer from ",
      country: 'Costa Rica',
      bioAfterCountry:
        ". I'm a Full Stack Developer & UX/UI Designer. I like building user-friendly and scalable apps using technologies like Laravel, ASP.NET, MongoDB and React.",
      resume: 'Resume',
      aboutTitle: 'About Me',
      aboutBio:
        "Since I was a kid I've loved everything related to creating and designing. I always give my best in every project I'm working on.",
    },
    projectsSection: {
      title: 'Selected Work',
      subtitle: 'Real-world problems turned into scalable, user-friendly software.',
    },
    carouselLabels: {
      problemTab: 'The Problem',
      solutionTab: 'My Solution',
      problemEyebrow: 'The Problem',
      solutionEyebrow: 'The Solution',
      liveDemo: 'Live Demo →',
      noDemo: 'No Demo',
      prevAria: 'Previous project',
      nextAria: 'Next project',
    },
    projects: [
      {
        name: 'AsoWheel',
        problemTitle: 'Manual raffles, zero transparency.',
        problem:
          'Managing large-scale corporate raffles manually often leads to duplicate entries, lack of transparency when selecting winners, and complex handling of absent participants during live events.',
        solutionTitle: 'AsoWheel',
        solution:
          'Built an enterprise raffle platform with React, C#, ASP.NET, and JWT authentication featuring real-time participant management, automated winner selection, and seamless absentee tracking.',
        tags: ['React', 'C#', 'ASP.NET', 'JWT auth'],
        image: 'https://i.postimg.cc/HnRDhLCD/Captura-de-pantalla-2026-02-12-191546.png',
        liveDemoUrl: 'https://asowheel.netlify.app/',
        githubUrl: 'https://github.com/AlecArroyo/AsoWheel',
      },
      {
        name: 'Puramente',
        problemTitle: 'Repetitive classes, disengaged kids.',
        problem:
          'Traditional classroom tools struggle to keep students engaged, often lacking interactive feedback and motivation loops that encourage consistent learning.',
        solutionTitle: 'Puramente',
        solution:
          'Created an interactive web platform with Laravel, TypeScript, and Tailwind CSS that reimagines education through gamified learning experiences for students. Credentials: alecfer1204@gmail.com | Password: Alec1204!',
        tags: ['Laravel', 'Typescript', 'Tailwind CSS'],
        image: 'https://i.postimg.cc/pV7wxygM/Captura-de-pantalla-2025-10-06-100302.png',
        liveDemoUrl: 'https://puramente.vercel.app/',
        githubUrl: 'https://github.com/tallermulti2025-PM/PuraMente---Desarrollo',
      },
      {
        name: 'Community Service Tracking',
        problemTitle: 'Community hours lost on paper.',
        problem:
          'Recording and auditing university community service hours on paper logbooks is error-prone, slow to review, and difficult to track across multiple students and supervisors.',
        solutionTitle: 'Digital TCU Logbooks',
        solution:
          'Developed a cloud-backed web platform using ASP.NET, MongoDB, Axios, and Azure that digitizes activity logbooks, streamlines validation, and provides clear progress visibility.',
        tags: ['MongoDB', 'Azure', 'Axios', 'ASP.NET'],
        image: 'https://i.postimg.cc/P5WVnXD4/Captura-de-pantalla-2026-06-03-115649.png',
        liveDemoUrl: 'https://sitematizacion-tcu-782.netlify.app/',
        githubUrl: 'https://github.com/AlecArroyo/Sistematizacion_TCU',
      },
    ],
    contact: {
      title: "Let's work together",
      subtitle: 'Feel free to reach out for collaborations, opportunities, or just a quick hello.',
      emailButton: 'Email Me',
    },
    switchLangAria: 'Cambiar idioma a español',
  },
  es: {
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
    hero: {
      greetingBefore: 'Hola. ',
      greetingAfter: ' aquí!',
      bioBeforeCountry: 'Soy un ingeniero de software de 21 años de ',
      country: 'Costa Rica',
      bioAfterCountry:
        '. Soy Desarrollador Full Stack y Diseñador UX/UI. Me apasiona crear aplicaciones escalables y centradas en el usuario con tecnologías como Laravel, ASP.NET, MongoDB y React.',
      resume: 'Currículum',
      aboutTitle: 'Sobre mí',
      aboutBio:
        'Desde niño me ha apasionado todo lo relacionado con crear y diseñar. Siempre doy lo mejor de mí en cada proyecto en el que trabajo.',
    },
    projectsSection: {
      title: 'Proyectos Destacados',
      subtitle: 'Problemas reales convertidos en software escalable y fácil de usar.',
    },
    carouselLabels: {
      problemTab: 'El Problema',
      solutionTab: 'Mi Solución',
      problemEyebrow: 'El Problema',
      solutionEyebrow: 'La Solución',
      liveDemo: 'Ver Demo →',
      noDemo: 'Sin Demo',
      prevAria: 'Proyecto anterior',
      nextAria: 'Siguiente proyecto',
    },
    projects: [
      {
        name: 'AsoWheel',
        problemTitle: 'Rifas manuales, cero transparencia.',
        problem:
          'Gestionar rifas corporativas a gran escala de forma manual suele provocar registros duplicados, falta de transparencia al elegir ganadores y un manejo complejo de ausentes durante eventos en vivo.',
        solutionTitle: 'AsoWheel',
        solution:
          'Desarrollé una plataforma empresarial con React, C#, ASP.NET y autenticación JWT que ofrece gestión de participantes en tiempo real, selección automática de ganadores y control ágil de ausentes.',
        tags: ['React', 'C#', 'ASP.NET', 'JWT auth'],
        image: 'https://i.postimg.cc/HnRDhLCD/Captura-de-pantalla-2026-02-12-191546.png',
        liveDemoUrl: 'https://asowheel.netlify.app/',
        githubUrl: 'https://github.com/AlecArroyo/AsoWheel',
      },
      {
        name: 'Puramente',
        problemTitle: 'Clases repetitivas, niños aburridos.',
        problem:
          'Las herramientas educativas tradicionales suelen tener dificultades para mantener el interés estudiantil al carecer de retroalimentación interactiva y mecánicas que motiven el aprendizaje constante.',
        solutionTitle: 'Puramente',
        solution:
          'Creé una plataforma web interactiva con Laravel, TypeScript y Tailwind CSS que reinventa la educación mediante experiencias gamificadas para estudiantes. Credenciales: alecfer1204@gmail.com | Contraseña: Alec1204!',
        tags: ['Laravel', 'Typescript', 'Tailwind CSS'],
        image: 'https://i.postimg.cc/pV7wxygM/Captura-de-pantalla-2025-10-06-100302.png',
        liveDemoUrl: 'https://puramente.vercel.app/',
        githubUrl: 'https://github.com/tallermulti2025-PM/PuraMente---Desarrollo',
      },
      {
        name: 'Sistematización de TCU',
        problemTitle: 'Horas de TCU perdidas en papel.',
        problem:
          'Registrar y auditar horas de Trabajo Comunal Universitario en bitácoras físicas es propenso a errores, lento de revisar y difícil de supervisar entre múltiples estudiantes y coordinadores.',
        solutionTitle: 'Bitácoras Digitales de TCU',
        solution:
          'Construí una plataforma web en la nube con ASP.NET, MongoDB, Axios y Azure que digitaliza las bitácoras de actividades, agiliza la validación y brinda trazabilidad clara del avance.',
        tags: ['MongoDB', 'Azure', 'Axios', 'ASP.NET'],
        image: 'https://i.postimg.cc/P5WVnXD4/Captura-de-pantalla-2026-06-03-115649.png',
        liveDemoUrl: 'https://sitematizacion-tcu-782.netlify.app/',
        githubUrl: 'https://github.com/AlecArroyo/Sistematizacion_TCU',
      },
    ],
    contact: {
      title: 'Trabajemos juntos',
      subtitle: 'No dudes en escribirme para colaboraciones, oportunidades o simplemente saludar.',
      emailButton: 'Escríbeme',
    },
    switchLangAria: 'Switch language to English',
  },
};
