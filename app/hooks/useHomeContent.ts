type NavItem = {
  label: string;
  href: string;
};

type TechArea = {
  category: string;
  items: string[];
};

type CurrentTech = {
  name: string;
  icon: string;
  description: string;
};

type ContactMethod = {
  label: string;
  href: string;
  description: string;
  icon: string;
};

type Project = {
  title: string;
  description: string;
  status: string;
  highlight: string;
  images: string[];
};

type CompletedProject = {
  title: string;
  description: string;
  status: string;
  image: string;
};

type HomeContent = {
  navItems: NavItem[];
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  stackAreas: TechArea[];
  about: string[];
  currentTechs: CurrentTech[];
  contactMethods: ContactMethod[];
  focusItems: string[];
  projects: Project[];
  completedProjects: CompletedProject[];
};

export function useHomeContent(): HomeContent {
  return {
    navItems: [
      { label: "Home", href: "#home" },
      { label: "Sobre", href: "#sobre" },
      { label: "Projetos", href: "#projetos" },
      { label: "Stack", href: "#stack" },
    ],
    hero: {
      title: "Construindo sistemas reais com foco em qualidade e impacto.",
      subtitle: "Full Stack Engineer",
      description:
        "Desenvolvimento de aplicações modernas, automações, bots inteligentes e integrações com foco em performance e arquitetura limpa.",
    },
    stackAreas: [
      { category: "Linguagens", items: ["JavaScript", "TypeScript", "C#", "Java", "HTML", "CSS"] },
      { category: "Frontend", items: ["React", "Next.js", "Electron", "Tailwind"] },
      { category: "Backend", items: ["Node.js", "NestJS", "MySQL", "SQLite", "APIs"] },
    ],
    about: [
      "Sou um desenvolvedor focado em construir produtos digitais com boa base técnica, UX objetiva e manutenção simples.",
      "Atuo entre frontend, backend e automações, com preferência por interfaces rápidas, integrações bem estruturadas e código escalável.",
    ],
    currentTechs: [
      { name: "Next.js", icon: "nextjs", description: "Aplicações web com App Router e foco em performance." },
      { name: "React", icon: "react", description: "Interfaces reativas e componentes escaláveis." },
      { name: "TypeScript", icon: "typescript", description: "Tipagem para manter previsibilidade e segurança." },
      { name: "Tailwind CSS", icon: "tailwind", description: "Estilo rápido, consistente e responsivo." },
      { name: "Node.js", icon: "nodejs", description: "APIs, automações e integração com serviços." },
      { name: "Electron", icon: "electron", description: "Ferramentas desktop e aplicações híbridas." },
    ],
    contactMethods: [
      {
        label: "WhatsApp",
        href: "https://wa.me/5531972070080",
        description: "Fala comigo em tempo real.",
        icon: "whatsapp",
      },
      {
        label: "Email",
        href: "mailto:spedrocardosomonteiro9@gmail.com",
        description: "Para propostas e mensagens formais.",
        icon: "email",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/pedro-henrique-cardoso-monteiro-a2095124b",
        description: "Conexão profissional e networking.",
        icon: "linkedin",
      },
    ],
    focusItems: ["Electron Apps", "System Architecture", "Desktop Systems", "Mobile Apps", "API Integrations", "Automation"],
    projects: [
      {
        title: "AprovalA",
        description: "Plataforma educacional modular com gamificação, progressão e arquitetura escalável.",
        status: "Online",
        highlight: "Aprendizado em escala",
        images: [
          "/projects/aprovala.svg",
          "/projects/aprovala-2.svg",
          "/projects/aprovala-3.svg",
        ],
      },
      {
        title: "Discord AI",
        description: "Sistema avançado de automação com IA, voz e gerenciamento inteligente para comunidades.",
        status: "Running",
        highlight: "Automação inteligente",
        images: [
          "/projects/discord-ai.svg",
          "/projects/discord-ai-2.svg",
          "/projects/discord-ai-3.svg",
        ],
      },
      {
        title: "Electron SSH",
        description: "Aplicação desktop focada em monitoramento remoto e conexões SSH integradas.",
        status: "Monitoring",
        highlight: "Controle desktop",
        images: [
          "/projects/electron-ssh.svg",
          "/projects/electron-ssh-2.svg",
          "/projects/electron-ssh-3.svg",
        ],
      },
    ],
    completedProjects: [
      {
        title: "Landing Institucional",
        description: "Página de apresentação com foco em conversão, performance e identidade visual consistente.",
        status: "Finalizado",
        image: "/projects/landing-institucional.svg",
      },
      {
        title: "Painel de Operações",
        description: "Dashboard interno para acompanhamento de métricas, rotinas e status de times.",
        status: "Finalizado",
        image: "/projects/painel-operacoes.svg",
      },
      {
        title: "Automação de Leads",
        description: "Pipeline automatizado para captação, qualificação e organização de contatos.",
        status: "Finalizado",
        image: "/projects/automacao-leads.svg",
      },
    ],
  };
}
