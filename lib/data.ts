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

// Ponto de arquitetura/decisão técnica exibido na grade abaixo do projeto.
export type ProjectHighlight = {
  title: string;
  description: string;
};

export type Project = {
  title: string;
  description: string;
  image: string; // poster do vídeo / fallback quando não há vídeo
  video?: string; // opcional: demo em vídeo (mp4), autoplay mudo em loop
  href: string; // demo do app do usuário (/login)
  adminHref?: string; // demo do painel da empresa (/admin)
  tags: string[];
  highlights?: ProjectHighlight[]; // opcional: "Architecture & technical decisions"
  demo?: { email: string; password: string }; // credenciais de demonstração
};

// Enquanto a lista estiver vazia, a seção Work exibe um empty state.
// Os destaques do TaskFlow descrevem só o que está implementado no repositório.
export const projects: Project[] = [
  {
    title: "TaskFlow",
    description:
      "A multi-tenant task manager that gives each company an isolated workspace to organize its teams' work. It ships as two apps: an admin panel, where the company manages its people and departments, and a day-to-day app, where teams plan tasks on a drag-and-drop Kanban board with comments, attachments, live notifications and progress metrics. Built as a Turborepo monorepo, spec-first, with automated tests on both the API and the web app.",
    image: "/images/work/task/demo-TASK-img.png",
    video: "/images/work/task/demo-TASK.mp4",
    href: "https://demo-task-flow.vercel.app/login",
    adminHref: "https://demo-task-flow.vercel.app/admin",
    tags: [
      "TypeScript",
      "Next.js",
      "React",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "RabbitMQ",
      "Turborepo",
    ],
    highlights: [
      {
        title: "Multi-tenant isolation",
        description:
          "Each company is its own tenant, with its data scoped by company. Users and company admins authenticate through separate JWT strategies that reject each other's tokens.",
      },
      {
        title: "Real-time updates",
        description:
          "The Kanban board and notification bells update live over Server-Sent Events, streamed by NestJS and proxied by Next.js route handlers, so changes made by automations show up without a refresh.",
      },
      {
        title: "Messaging with RabbitMQ",
        description:
          "Emails, notifications and automation runs are processed asynchronously. Failed notifications and runs are retried after a delay via dead-lettering, with an attempt cap so a poison message can't stall the queue.",
      },
      {
        title: "Automation engine",
        description:
          "Rules bound to board columns react when a task enters, leaves or stays too long in a column, then move it, complete it or email its assignee. The board publishes domain events and doesn't depend on the engine.",
      },
      {
        title: "Modular NestJS backend",
        description:
          "Domain modules built on a shared layer of guards, interceptors and decorators, with Prisma on PostgreSQL, scheduled jobs and a versioned REST API documented with Swagger.",
      },
      {
        title: "Next.js BFF",
        description:
          "Sessions live in httpOnly cookies: Server Components fetch data on the server, and route handlers act as a BFF that proxies mutations and event streams to the API. The team app and the admin panel are separate realms, each with its own login.",
      },
    ],
    demo: { email: "guest@taskflow.com.br", password: "guest" },
  },
];
