/**
 * Conteúdo do portfólio centralizado.
 * Edite aqui (texto, links, projetos, experiências) sem mexer nos componentes.
 */

export const site = {
  name: "Lucca Giovane Gomes",
  shortName: "Lucca Gomes",
  initials: "LG",
  role: "Full-Stack Developer & Tech Lead",
  location: "Londrina, Brazil",
  email: "contato.luccagomes@gmail.com",
  githubUrl: "https://github.com/LuccaGiovane",
  linkedinUrl: "https://www.linkedin.com/in/luccagiovane/",
  instagramUrl: "https://www.instagram.com/_luuuucca/",
  resumeFile: "/CV-LuccaGomes.pdf",
  photo: "/lucca.webp",
} as const;

// Abre o compose do Gmail em nova aba, com destinatário/assunto/corpo
// pré-preenchidos (mailto: dependeria de um cliente de email configurado).
export const emailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  site.email,
)}&su=${encodeURIComponent("Let's connect")}&body=${encodeURIComponent(
  "Hello Lucca,\n\n",
)}`;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

// Tecnologias agrupadas por área. Só texto, sem ícones nem indicadores de
// nível: a lista é longa e nem toda tecnologia tem marca (C#, CI/CD...), então
// ícones em parte dos itens deixariam a seção inconsistente.
export type SkillGroup = {
  label: string;
  items: string[];
};

export const stack: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React",
      "Vue.js",
      "Knockout.js",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "C#",
      ".NET",
      ".NET Framework",
      "Java",
      "Spring",
    ],
  },
  {
    label: "Database & ORM",
    items: ["PostgreSQL", "MySQL", "Prisma"],
  },
  {
    label: "Infrastructure & Tools",
    items: ["Docker", "RabbitMQ", "Git", "GitHub", "CI/CD"],
  },
  {
    label: "AI-Assisted Development",
    items: ["Claude", "AI-assisted coding and development workflows"],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[]; // responsabilidades, um item por linha da lista
  logo?: string; // imagem em /public; ausente => ícone genérico
};

export const experiences: Experience[] = [
  {
    role: "Full-Stack Developer & Tech Lead",
    company: "TARS, Londrina",
    period: "May 2025 – Present",
    highlights: [
      "Leading the rebuild of the company's internal platform using TypeScript, NestJS, Next.js and Prisma.",
      "Developing new features, process automations and integrations with external APIs.",
      "Configuring CI/CD pipelines to automate build and deployment workflows.",
      "Providing technical guidance to developers, helping troubleshoot problems and supporting technical and product decisions.",
      "Performing code reviews for Echofy, a product connecting clients with service operations.",
    ],
    logo: "/images/TARS_logo.jpg",
  },
  {
    role: "Backend Developer Intern",
    company: "CSG International, Londrina",
    period: "February 2022 – August 2023",
    highlights: [
      "Supported the development and implementation of the company's backend, with a focus on testing.",
      "Collaborated with the development team to identify and resolve technical issues and improve the usability of its projects.",
    ],
    logo: "/images/CSG_Logo.png",
  },
];

export type Project = {
  title: string;
  description: string;
  image: string; // poster do vídeo / fallback quando não há vídeo
  video?: string; // opcional: demo em vídeo (mp4), autoplay mudo em loop
  href: string; // demo do app do usuário (/login)
  adminHref?: string; // demo do painel da empresa (/admin)
  tags: string[];
  demo?: { email: string; password: string }; // credenciais de demonstração
};

// Enquanto a lista estiver vazia, a seção Work exibe um empty state.
export const projects: Project[] = [
  {
    title: "TaskFlow",
    description:
      "A collaborative, multi-tenant task manager for companies. Each company gets its own private space to manage its people, departments and roles, then plans work on a drag-and-drop Kanban board and keeps it moving with comments, file attachments, real-time notifications and progress metrics. It's really two products in one: an admin panel for whoever runs the company, and a focused day-to-day app for the team, with backlog, board, list and completed views for every project. Built as a NestJS + Next.js monorepo and developed spec-first, with every feature backed by automated tests.",
    image: "/images/work/task/demo-TASK-img.png",
    video: "/images/work/task/demo-TASK.mp4",
    href: "https://demo-task-flow.vercel.app/login",
    adminHref: "https://demo-task-flow.vercel.app/admin",
    tags: [
      "Next.js",
      "React",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "RabbitMQ",
      "Turborepo",
    ],
    demo: { email: "guest@taskflow.com.br", password: "guest" },
  },
];
