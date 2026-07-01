// Source of truth for the projects section. Cards render from this list.

export interface Project {
  key: string;
  category: string; // green mono label above the title
  title: string; // mono heading, e.g. "Cines.QueVerHoy"
  description: string; // Spanish copy
  tech: string[]; // chips
  repo?: string;
  demoUrl: string;
}

export const projects: Project[] = [
  {
    key: "cines",
    category: "WEB APP · SCRAPER",
    title: "Cines.QueVerHoy",
    description:
      "Scrapea la cartelera de Cinépolis y muestra qué películas ver hoy, con horarios por sala y filtro por cine.",
    tech: ["FastAPI", "Python", "React"],
    demoUrl: "https://cines.marioaraya.com",
  },
  {
    key: "timer",
    category: "PWA",
    title: "Timer.HIIT",
    description:
      "Timer de intervalos HIIT/Tabata instalable. Funciona offline, pensado para entrenar sin depender de la señal.",
    tech: ["Preact", "Vite", "PWA"],
    demoUrl: "https://timer.marioaraya.com",
  },
  {
    key: "vgradio",
    category: "AUDIO · BACKEND",
    title: "VGRadio",
    description:
      "Radio de música de videojuegos con backend en Go y cliente web. Streaming continuo por estación.",
    tech: ["Go", "Web Audio", "Docker"],
    demoUrl: "https://vgradio.marioaraya.com",
  },
  {
    key: "cuerdas",
    category: "PWA · MUSIC",
    title: "Cuerdas",
    description:
      "Afinador y utilidades para guitarra. Mobile-first, offline, sin cuentas ni fricción.",
    tech: ["Svelte 5", "Vite", "PWA"],
    demoUrl: "https://cuerdas.marioaraya.com",
  },
  {
    key: "ferias",
    category: "PWA",
    title: "FeriasLibres.CL",
    description:
      "Encuentra ferias libres cercanas por comuna y día en Chile. Datos abiertos, interfaz mobile-first.",
    tech: ["PWA", "Mobile-first", "Chile"],
    demoUrl: "https://ferias.marioaraya.com",
  },
];
