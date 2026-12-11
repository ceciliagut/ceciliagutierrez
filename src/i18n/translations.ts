export type Locale = "en" | "es";

export const translations = {
  en: {
    meta: {
      title: "Cecilia Gutierrez — Personal Website",
      description: "Cecilia Gutierrez — Senior Fullstack Engineer at N26, artist, and writer. Based in Barcelona, from Uruguay.",
    },
    nav: {
      about: "About",
      work: "Visual art",
      writing: "Written art",
      mentoring: "Mentoring",
      connect: "Connect",
    },
    hero: {
      location: "",
      greeting: "Hey, I'm",
      tagline: "",
      taglineItalic: "",
      scroll: "scroll",
    },
    about: {
      label: "About",
      heading: "A note,",
      headingAccent: "from me",
      p1: `Born in Uruguay, living in Barcelona. I'm an artist and an engineer. All with the same mindset: a creative mind needs a framework to grow and reach its full potential.`,
      p2: `There's nothing more <em>generous, human, and valuable</em> than being who you are, embracing all your facets.`,
      p3: `Here, I lend you my lenses to see the world through my eyes.`,
    },
    gallery: {
      label: "",
      heading: "Visual",
      headingAccent: "art",
      categories: {
        all: "All",
        charcoal: "Charcoal",
        pastel: "Pastel",
        digital: "Digital",
        oil: "Oil",
      },
      viewArtwork: "View artwork",
      watchProcess: "Watch process",
      backToGallery: "Back to gallery",
    },
    writing: {
      label: "",
      heading: "Written",
      headingAccent: "art",
      medium: "An archive of writings on engineering. Only in English.",
      substack: "New writings. Only in Spanish.",
      latestPosts: "Latest posts",
      readMore: "Read post",
      subscribe: "Subscribe",
      subscribeDescription: "Get new posts delivered to your inbox.",
    },
    podcast: {
      label: "Podcast",
      description: "I had the pleasure of being the first guest on",
      descriptionEnd: ", by Lucila De Vido. Only in Spanish.",
    },
    mentoring: {
      label: "Mentoring",
      heading: "Ready to grow together?",
      headingAccent: "",
      description: "I mentor through",
      org: "Mujeres IT",
      descriptionEnd: ", the largest Women in Tech community born in Uruguay.",
      book: "Book a session",
      bookDescription: "Schedule a free mentoring session directly.",
    },
    connect: {
      label: "Connect",
      heading: "Say",
      headingAccent: "hello",
      description: "",
      footer: "© {year} Cecilia Gutierrez",
    },
  },
  es: {
    meta: {
      title: "Cecilia Gutierrez — Sitio Personal",
      description: "Cecilia Gutierrez — Senior Fullstack Engineer en N26, artista y escritora. Vive en Barcelona, de Uruguay.",
    },
    nav: {
      about: "Sobre mí",
      work: "Arte visual",
      writing: "Arte escrito",
      mentoring: "Mentorías",
      connect: "Contacto",
    },
    hero: {
      location: "",
      greeting: "Hola, soy",
      tagline: "",
      taglineItalic: "",
      scroll: "scroll",
    },
    about: {
      label: "Sobre mí",
      heading: "Una nota,",
      headingAccent: "de mi parte",
      p1: `Nacida en Uruguay, viviendo en Barcelona. Soy artista e ingeniera. Todo con el mismo mindset: una mente creativa necesita un marco para crecer y llegar a su mayor potencial.`,
      p2: `No hay nada más <em>generoso, humano y valioso</em> que ser quien sos integrando todas tus facetas.`,
      p3: `Acá te presto mis lentes para ver el mundo a través de mis ojos.`,
    },
    gallery: {
      label: "",
      heading: "Arte",
      headingAccent: "visual",
      categories: {
        all: "Todo",
        charcoal: "Carboncillo",
        pastel: "Pastel",
        digital: "Digital",
        oil: "Óleo",
      },
      viewArtwork: "Ver obra",
      watchProcess: "Ver proceso",
      backToGallery: "Volver a la galería",
    },
    writing: {
      label: "",
      heading: "Arte",
      headingAccent: "escrito",
      medium: "Un archivo de escritos sobre ingeniería. Solo en inglés.",
      substack: "Nuevos escritos. Solo en español.",
      latestPosts: "Publicaciones recientes",
      readMore: "Leer publicacion",
      subscribe: "Suscribirse",
      subscribeDescription: "Recibe nuevas publicaciones en tu correo.",
    },
    podcast: {
      label: "Podcast",
      description: "Tuve el placer de ser la primera invitada del podcast",
      descriptionEnd: ", de Lucila De Vido. Solo en español.",
    },
    mentoring: {
      label: "Mentorías",
      heading: "Crezcamos en equipo",
      headingAccent: "",
      description: "Soy mentora a través de",
      org: "Mujeres IT",
      descriptionEnd: ", la comunidad de Mujeres en Tecnología más grande nacida en Uruguay.",
      book: "Agendar sesión",
      bookDescription: "Agendá una sesión de mentoría gratuita directamente.",
    },
    connect: {
      label: "Contacto",
      heading: "Decí",
      headingAccent: "hola",
      description: "",
      footer: "© {year} Cecilia Gutierrez",
    },
  },
} as const;

export const socialLinks = [
  { icon: "email", href: "mailto:ceciliainesgutierrez@gmail.com", display: "ceciliainesgutierrez@gmail.com", external: false },
  { icon: "linkedin", href: "https://www.linkedin.com/in/gutierrez-cecilia/", display: "gutierrez-cecilia", external: true },
  { icon: "instagram", href: "https://www.instagram.com/cecigutierrezrod/", display: "@cecigutierrezrod", external: true },
] as const;

// Use a structural type so both locales are assignable
export type Translations = {
  meta: { title: string; description: string };
  nav: { about: string; work: string; writing: string; mentoring: string; connect: string };
  hero: { location: string; greeting: string; tagline: string; taglineItalic: string; scroll: string };
  about: { label: string; heading: string; headingAccent: string; p1: string; p2: string; p3: string };
  gallery: { label: string; heading: string; headingAccent: string; categories: { all: string; charcoal: string; pastel: string; digital: string; oil: string }; viewArtwork: string; watchProcess: string; backToGallery: string };
  writing: { label: string; heading: string; headingAccent: string; medium: string; substack: string; latestPosts: string; readMore: string; subscribe: string; subscribeDescription: string };
  podcast: { label: string; description: string; descriptionEnd: string };
  mentoring: { label: string; heading: string; headingAccent: string; description: string; org: string; descriptionEnd: string; book: string; bookDescription: string };
  connect: { label: string; heading: string; headingAccent: string; description: string; footer: string };
};
