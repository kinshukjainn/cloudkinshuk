"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Download,
  BookOpen,
  Github,
  Linkedin,
  Mail,
  Twitter,
  Code2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Cloud,
  Database,
  HardDrive,
  Globe,
  ShieldCheck,
  Zap,
  Boxes,
  BrainCircuit,
  Terminal,
  KeyRound,
  ChartNoAxesCombined,
  Workflow,
  GraduationCap,
  BriefcaseBusiness,
  UserRound,
  Search,
  X,
  FolderOpen,
  CalendarDays,
  CheckCircle2,
  Layers3,
} from "lucide-react";

/* ── TYPES ──────────────────────────────────────────────── */
type SocialLink = {
  platform: string;
  url: string;
  icon: React.ElementType;
};

type Certification = {
  title: string;
  issuer: string;
  issued: string;
  logo: string;
  skills: string[];
  verifyUrl: string;
};

type Project = {
  title: string;
  year: string;
  status: string;
  type: string;
  images: string[];
  description: string[];
  technologies: string[];
  links: { live: string | null; repo: string | null };
};

// Dates use YYYY-MM (e.g. 2026-12). A null end date means an ongoing role.
type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  companyFullName?: string;
  employmentType: string;
  location?: string;
  startDate: string;
  endDate: string | null;
  description?: string;
  highlightsTitle?: string;
  highlights?: string[];
  skills?: string[];
  links?: {
    label: string;
    href: string;
    external?: boolean;
    download?: boolean;
  }[];
};

/* ── CONFIGURATION ──────────────────────────────────────── */
const CONFIG = {
  personal: {
    email: "kinshuk25jan04@gmail.com",
    location: "Ghaziabad, UP, India",
    bio: [
      "I build secure software and cloud-native systems.",
      "Electrical Engineering graduate working across full-stack development, AWS infrastructure, and AI-powered applications.",
      "I have completed my graduation in Electrical Engineering, where I learned how systems work, how they fail, and how they evolve. Alongside that, I have been exploring cloud technologies, building small projects that could someday scale, experimenting with infrastructure, and understanding how technology connects people.",
    ],
  },
  // Add a new object here for each job, internship or promotion.
  // Use a unique id. Set endDate to null for a current position.
  // The timeline automatically sorts entries by start date (newest first).
  experience: [
    {
      id: "upptcl-internship",
      role: "Electrical Engineering Intern",
      company: "UPPTCL",
      companyFullName: "Uttar Pradesh Power Transmission Corporation Limited",
      employmentType: "Internship",
      startDate: "2025-07",
      endDate: "2025-08",
      description:
        "Gained practical exposure to high-voltage power transmission infrastructure and the operation of electrical substations in Uttar Pradesh.",
      highlightsTitle: "Key areas of exposure",
      highlights: [
        "Operation, monitoring and maintenance of 132 kV and 220 kV extra-high-voltage substations.",
        "Substation layouts, single-line diagrams (SLDs), and power flow through key electrical equipment.",
        "The role of transmission networks in delivering bulk electrical power from generating stations and interstate networks to distribution substations.",
      ],
      skills: [
        "Power systems",
        "EHV substations",
        "Single-line diagrams",
        "Transmission networks",
      ],
      links: [
        { label: "Read internship experience", href: "/blogs/upptcl-exp" },
      ],
    },
  ] as ExperienceEntry[],
  social: [
    {
      platform: "Github",
      url: "https://github.com/kinshukjainn",
      icon: Github,
    },
    {
      platform: "Linkedin",
      url: "https://linkedin.com/in/kinshukjainn/",
      icon: Linkedin,
    },
    {
      platform: "@kinshuk25jan04",
      url: "mailto:kinshuk25jan04@gmail.com",
      icon: Mail,
    },
    {
      platform: "@realkinshuk004",
      url: "http://x.com/realkinshuk004",
      icon: Twitter,
    },
  ] as SocialLink[],
  skills: {
    "Cloud & DevOps": [
      "AWS (Amazon Web Services)",
      "AWS Amplify",
      "Amazon S3",
      "Amazon Lambda",
      "Amazon Route 53",
      "Amazon Bedrock",
      "AWS IAM",
      "Docker",
    ],
    "Frontend & Build": [
      "Vite / React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Icons",
      "Lucide React",
      "React Router DOM",
    ],
    "Database & Authentication": [
      "NeonDB",
      "Supabase",
      "PostgreSQL",
      "SQL",
      "Clerk",
    ],
    "AI Tools I use": ["Gemini", "Claude", "ChatGPT"],
    "Version Control & Tools": ["Git Terminal", "VS Code"],
  },
  projects: [
    {
      title: "Kosha: Personal Cloud Storage",
      year: "2026",
      status: "Live",
      type: "Cloud Storage Platform",
      images: ["/koshaimageone.png", "/koshasigninpage.png"],
      description: [
        "Kosha is a personal cloud storage platform built with React, TypeScript, Tailwind CSS, and Next.js as the framework, and NeonDB, AWS S3, Clerk Auth on the backend. It allows users to upload, manage, and organize their files in a secure and user-friendly interface.",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "React icons",
        "Lucide react",
        "Amazon S3",
        "Amazon Amplify",
        "Neon DB",
        "Clerk Auth",
      ],
      links: {
        live: "https://kosha.cloudkinshuk.in",
        repo: "https://github.com/kinshukjainn/pvtcldstrg",
      },
    },
    {
      title: "Mscada: AI-Powered Fault Detection",
      year: "2025-26",
      status: "Completed",
      type: "AI Tool",
      images: [],
      description: [
        "An AI-powered Fault Detection System designed to identify and analyze faults in power transmission lines and transformers. Enhances reliability in power grid monitoring by leveraging machine learning models to predict equipment failures.",
        "Built with Next.js 16 and integrated with OpenAI’s 120B-parameter open-weight model. Processes real-time sensor data and historical patterns to detect anomalies.",
      ],
      technologies: [
        "Next.js 16",
        "TypeScript",
        "Tailwind CSS",
        "React icons",
        "Plotly.js",
        "Amazon Bedrock",
        "Amazon Route53",
        "Amazon Amplify",
        "AWS Lambda",
      ],
      links: { live: null, repo: "https://github.com/kinshukjainn/m-scada" },
    },
    {
      title: "Opaque: Personal Password Manager",
      year: "2025-26",
      status: "Live",
      type: "Security Tool",
      images: ["/opaqueimageone.png", "/opaquedashboard.png"],
      description: [
        "Opaque is a password vault designed around end-to-end encryption and a separation between authentication and decryption. Its architecture keeps the master key in the browser and is intended to prevent the server from reading stored credentials.",
      ],
      technologies: [
        "Next.js 16",
        "TypeScript",
        "Tailwind CSS",
        "React icons",
        "clerk auth",
        "Neondb",
        "SQL",
        "Amazon Route53",
        "Amazon Amplify",
      ],
      links: {
        live: "https://opaque.cloudkinshuk.in",
        repo: "https://github.com/kinshukjainn/opaque",
      },
    },
  ] as Project[],
  education: {
    degree: "Bachelor of Technology",
    field: "Electrical Engineering",
    institution: "JSS Academy of Technical Education",
    location: "Noida, Uttar Pradesh",
    period: "2022 - 2026",
    description:
      "B.Tech graduate in Electrical Engineering, passionate about cloud computing and software development. Built practical skills through self-learning, focusing on the convergence of traditional engineering and modern cloud technologies.",
  },
};

const CERTIFICATIONS: Certification[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "September 2026",
    logo: "/aws.jpg",
    skills: ["Cloud Concepts", "AWS Core Services", "Billing & Pricing"],
    verifyUrl:
      "https://www.credly.com/badges/f42e01a4-b2d6-4069-8038-db78a81c81b5/public_url",
  },
];

/* ── TECHNOLOGY LOGOS ────────────────────────────────────── */
// Brand artwork comes from the public Devicon, Simple Icons and AWS Labs GitHub repositories.
// Lucide icons provide service-specific graphics and a fallback if a logo fails.
const devicon = (path: string) =>
  `https://raw.githubusercontent.com/devicons/devicon/master/icons/${path}.svg`;
const awsIcon = (path: string) =>
  `https://raw.githubusercontent.com/awslabs/aws-icons-for-plantuml/main/dist/${path}.png`;
const simpleIcon = (name: string) =>
  `https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/${name}.svg`;
type TechVisual = {
  logo?: string;
  Icon: React.ElementType;
  color: string;
  light?: boolean;
  mono?: boolean;
};
const visuals: Record<string, TechVisual> = {
  aws: {
    logo: devicon("amazonwebservices/amazonwebservices-original-wordmark"),
    Icon: Cloud,
    color: "text-[#9a5200]",
    light: true,
  },
  amplify: {
    logo: awsIcon("FrontEndWebMobile/Amplify"),
    Icon: Workflow,
    color: "text-[#9a5200]",
  },
  s3: {
    logo: awsIcon("Storage/SimpleStorageService"),
    Icon: HardDrive,
    color: "text-[#28733b]",
  },
  lambda: {
    logo: awsIcon("Compute/Lambda"),
    Icon: Zap,
    color: "text-[#9a5200]",
  },
  route53: {
    logo: awsIcon("NetworkingContentDelivery/Route53"),
    Icon: Globe,
    color: "text-[#6842a6]",
  },
  bedrock: {
    logo: awsIcon("ArtificialIntelligence/Bedrock"),
    Icon: BrainCircuit,
    color: "text-[#17619a]",
  },
  iam: {
    logo: awsIcon("SecurityIdentityCompliance/IdentityandAccessManagement"),
    Icon: ShieldCheck,
    color: "text-[#a63850]",
  },
  docker: {
    logo: devicon("docker/docker-original"),
    Icon: Boxes,
    color: "text-[#17619a]",
  },
  vite: {
    logo: devicon("vitejs/vitejs-original"),
    Icon: Zap,
    color: "text-[#6842a6]",
  },
  react: {
    logo: devicon("react/react-original"),
    Icon: Code2,
    color: "text-[#08788b]",
  },
  next: {
    logo: devicon("nextjs/nextjs-original"),
    Icon: Code2,
    color: "text-[#202122]",
    light: true,
  },
  typescript: {
    logo: devicon("typescript/typescript-original"),
    Icon: Code2,
    color: "text-[#17619a]",
  },
  tailwind: {
    logo: devicon("tailwindcss/tailwindcss-original"),
    Icon: Code2,
    color: "text-[#08788b]",
  },
  reacticons: {
    logo: devicon("react/react-original"),
    Icon: Code2,
    color: "text-[#08788b]",
  },
  lucide: { Icon: Zap, color: "text-[#a63850]" },
  router: {
    logo: devicon("reactrouter/reactrouter-original"),
    Icon: Workflow,
    color: "text-[#a63850]",
    light: true,
  },
  neon: {
    logo: simpleIcon("neon"),
    Icon: Database,
    color: "text-[#207552]",
    mono: true,
  },
  supabase: {
    logo: devicon("supabase/supabase-original"),
    Icon: Database,
    color: "text-[#207552]",
  },
  postgres: {
    logo: devicon("postgresql/postgresql-original"),
    Icon: Database,
    color: "text-[#17619a]",
  },
  sql: { Icon: Database, color: "text-[#17619a]" },
  clerk: {
    logo: simpleIcon("clerk"),
    Icon: KeyRound,
    color: "text-[#6842a6]",
    mono: true,
  },
  gemini: {
    logo: simpleIcon("googlegemini"),
    Icon: BrainCircuit,
    color: "text-[#17619a]",
    mono: true,
  },
  claude: {
    logo: simpleIcon("claude"),
    Icon: BrainCircuit,
    color: "text-[#9a5200]",
    mono: true,
  },
  chatgpt: {
    logo: simpleIcon("openai"),
    mono: true,
    Icon: BrainCircuit,
    color: "text-[#207552]",
  },
  git: {
    logo: devicon("git/git-original"),
    Icon: Terminal,
    color: "text-[#9a5200]",
  },
  vscode: {
    logo: devicon("vscode/vscode-original"),
    Icon: Code2,
    color: "text-[#17619a]",
  },
  plotly: {
    logo: devicon("plotly/plotly-original"),
    Icon: ChartNoAxesCombined,
    color: "text-[#6842a6]",
    light: true,
  },
};

function techVisual(name: string): TechVisual {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (key.includes("amplify")) return visuals.amplify;
  if (key.includes("amazons3")) return visuals.s3;
  if (key.includes("lambda")) return visuals.lambda;
  if (key.includes("route53")) return visuals.route53;
  if (key.includes("bedrock")) return visuals.bedrock;
  if (key.includes("awsiam")) return visuals.iam;
  if (key.startsWith("aws")) return visuals.aws;
  if (key.includes("docker")) return visuals.docker;
  if (key.includes("vite")) return visuals.vite;
  if (key.startsWith("nextjs")) return visuals.next;
  if (key === "typescript") return visuals.typescript;
  if (key === "tailwindcss") return visuals.tailwind;
  if (key === "reacticons") return visuals.reacticons;
  if (key === "lucidereact") return visuals.lucide;
  if (key === "reactrouterdom") return visuals.router;
  if (key === "react") return visuals.react;
  if (key === "neondb") return visuals.neon;
  if (key === "supabase") return visuals.supabase;
  if (key.startsWith("postgres")) return visuals.postgres;
  if (key === "sql") return visuals.sql;
  if (key.startsWith("clerk")) return visuals.clerk;
  if (key === "gemini") return visuals.gemini;
  if (key === "claude") return visuals.claude;
  if (key === "chatgpt") return visuals.chatgpt;
  if (key === "gitterminal") return visuals.git;
  if (key === "vscode") return visuals.vscode;
  if (key === "plotlyjs") return visuals.plotly;
  if (key.includes("cloud")) return { Icon: Cloud, color: "text-[#17619a]" };
  return { Icon: Code2, color: "text-[#54595d]" };
}

function TechnologyIcon({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const { logo, Icon, color } = techVisual(name);
  return (
    <span
      aria-hidden="true"
      className="grid size-6 shrink-0 place-items-center"
    >
      {logo && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="size-[18px] object-contain"
        />
      ) : (
        <Icon className={`size-4 ${color}`} strokeWidth={1.8} />
      )}
    </span>
  );
}

/* ── EDITORIAL DESIGN SYSTEM ────────────────────────────── */
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2458a6]";
const prose =
  "text-base leading-[1.8] text-[#202122] sm:text-[17px] [overflow-wrap:anywhere]";

function ActionButton({
  href,
  children,
  icon: Icon,
  primary = false,
  external = false,
  download = false,
}: {
  href: string;
  children: React.ReactNode;
  icon: React.ElementType;
  primary?: boolean;
  external?: boolean;
  download?: boolean;
}) {
  const className = `inline-flex  min-w-0 w-full items-center justify-center gap-2  border px-4 py-1.5 text-center text-sm font-bold leading-snug transition-colors ${focus} ${primary ? " bg-gray-800 text-white hover:bg-gray-700 active:bg-[#153a6c]" : "border-[#a2a9b1] bg-gray-200 text-[#202122] hover:border-[#72777d] hover:bg-[#eaecf0] active:bg-[#eaecf0]"}`;
  const content = (
    <>
      <Icon
        aria-hidden="true"
        className="size-[17px] shrink-0"
        strokeWidth={2.9}
      />
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
    </>
  );
  return external || download ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

function SectionHeading({
  title,
  id,
  icon: Icon,
}: {
  title: string;
  id: string;
  icon: React.ElementType;
}) {
  return (
    <div className="mb-5 flex items-center gap-2.5 border-b border-[#a2a9b1] pb-2 sm:mb-6">
      <Icon
        aria-hidden="true"
        className="size-5 shrink-0 text-[#2458a6]"
        strokeWidth={1.7}
      />
      <h2
        id={id}
        className="min-w-0 font-serif text-[27px] font-normal leading-tight text-[#202122] sm:text-[30px] [overflow-wrap:anywhere]"
      >
        {title}
      </h2>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex min-w-0 flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex max-w-full items-center gap-1 rounded-full bg-[#f1f3f5] py-1 pl-1.5 pr-2.5 text-[13px] leading-snug text-[#202122]"
        >
          <TechnologyIcon name={item} />
          <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── PROJECT PREVIEWS ───────────────────────────────────── */
function ProjectBanner({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const galleryId = useId();
  const total = images.length;
  if (!total) return null;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);
  return (
    <figure
      aria-label={`${title} screenshots`}
      className="min-w-0"
      onKeyDown={(event) => {
        if (total < 2) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          prev();
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          next();
        }
      }}
    >
      <div
        id={galleryId}
        className="aspect-video overflow-hidden border border-[#c8ccd1] bg-[#f8f9fa]"
      >
        {failed.includes(images[index]) ? (
          <div className="grid h-full place-content-center justify-items-center gap-2 text-sm text-[#54595d]">
            <Code2 aria-hidden="true" className="size-7" />
            Preview unavailable
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={images[index]}
            src={images[index]}
            alt={`${title} screenshot ${index + 1}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed((items) => [...items, images[index]])}
            className="h-full w-full object-contain"
          />
        )}
      </div>
      <figcaption className="mt-1 flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-[#eaecf0] pb-1 text-[13px] leading-relaxed text-[#54595d]">
        <span aria-live="polite">
          Project preview {index + 1} of {total}
        </span>
        {total > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous screenshot"
              aria-controls={galleryId}
              onClick={prev}
              className={`grid size-11 place-items-center rounded-md hover:bg-[#eaecf0] ${focus}`}
            >
              <ChevronLeft className="size-5" />
            </button>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show screenshot ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                aria-controls={galleryId}
                onClick={() => setIndex(i)}
                className={`grid size-9 place-items-center rounded-md hover:bg-[#eaecf0] ${focus}`}
              >
                <span
                  className={`h-1.5 w-4 rounded-full ${i === index ? "bg-[#2458a6]" : "bg-[#72777d]"}`}
                />
              </button>
            ))}
            <button
              type="button"
              aria-label="Next screenshot"
              aria-controls={galleryId}
              onClick={next}
              className={`grid size-11 place-items-center rounded-md hover:bg-[#eaecf0] ${focus}`}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </figcaption>
    </figure>
  );
}

function projectName(project: Project) {
  return project.title.split(":")[0].trim();
}
function projectId(project: Project) {
  return (
    projectName(project)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "project"
  );
}
const PROJECT_ICONS = [HardDrive, BrainCircuit, ShieldCheck];

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  const Icon = PROJECT_ICONS[index] ?? FolderOpen;
  const titleId = useId();
  return (
    <article
      id={projectId(project)}
      aria-labelledby={titleId}
      className="min-w-0 scroll-mt-24 py-8 first:pt-0 last:pb-0 sm:py-10"
    >
      <div className="flex min-w-0 items-start gap-3">
        <Icon
          aria-hidden="true"
          className="mt-0.5 size-6 shrink-0 text-[#2458a6]"
          strokeWidth={1.65}
        />
        <div className="min-w-0 flex-1">
          <h3
            id={titleId}
            className="text-xl font-semibold leading-snug text-[#202122] sm:text-[23px] [overflow-wrap:anywhere]"
          >
            {project.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#54595d]">
            <span>{project.type}</span>
            <span aria-hidden="true" className="text-[#72777d]">
              ·
            </span>
            <span>{project.year}</span>
            <span
              className={`inline-flex items-center gap-1.5 ${project.status === "Live" ? "text-[#246b42]" : "text-[#54595d]"}`}
            >
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${project.status === "Live" ? "bg-[#246b42]" : "bg-[#72777d]"}`}
              />
              {project.status}
            </span>
          </div>
        </div>
      </div>
      <div className={`mt-4 space-y-2 ${prose}`}>
        {project.description.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      {project.images.length > 0 && (
        <div className="mt-5">
          <ProjectBanner images={project.images} title={project.title} />
        </div>
      )}
      <div className="mt-5">
        <p className="mb-2 text-sm font-semibold text-[#202122]">Built with</p>
        <Tags items={project.technologies} />
      </div>
      <div className="mt-5 flex w-full flex-col gap-2 min-[440px]:flex-row min-[440px]:flex-wrap min-[440px]:[&>a]:w-auto min-[440px]:[&>a]:max-w-full">
        {project.links.live && (
          <ActionButton
            href={project.links.live}
            icon={ExternalLink}
            primary
            external
          >
            Open project
          </ActionButton>
        )}
        {project.links.repo && (
          <ActionButton href={project.links.repo} icon={Github} external>
            Source code
          </ActionButton>
        )}
      </div>
    </article>
  );
}

/* ── TECHNOLOGY EXPLORER ────────────────────────────────── */
// Descriptions identify the tool's purpose, not a self-assessed proficiency level.
const SKILL_PURPOSE: Record<string, string> = {
  "AWS (Amazon Web Services)": "Cloud infrastructure and services",
  "AWS Amplify": "Web application hosting and deployment",
  "Amazon S3": "Object storage",
  "Amazon Lambda": "Serverless compute",
  "Amazon Route 53": "DNS and domain routing",
  "Amazon Bedrock": "Generative AI services",
  "AWS IAM": "Identity and access management",
  Docker: "Application containerization",
  "Vite / React": "Frontend development",
  "Next.js": "Full-stack web framework",
  TypeScript: "Typed JavaScript",
  "Tailwind CSS": "Utility-first styling",
  "React Icons": "Application icon library",
  "Lucide React": "Interface icon library",
  "React Router DOM": "Client-side routing",
  NeonDB: "Serverless PostgreSQL database",
  Supabase: "Backend and database platform",
  PostgreSQL: "Relational database engine",
  SQL: "Database queries",
  Clerk: "Application authentication",
  Gemini: "AI-assisted workflows",
  Claude: "AI-assisted workflows",
  ChatGPT: "AI-assisted workflows",
  "Git Terminal": "Command-line version control",
  "VS Code": "Code editing and development",
};
const GROUPS = [
  { key: "Cloud & DevOps", label: "Cloud & DevOps", Icon: Cloud },
  { key: "Frontend & Build", label: "Frontend", Icon: Code2 },
  { key: "Database & Authentication", label: "Data & Auth", Icon: Database },
  { key: "AI Tools I use", label: "AI tools", Icon: BrainCircuit },
  { key: "Version Control & Tools", label: "Developer tools", Icon: Terminal },
] as const;

type SkillGroup = (typeof GROUPS)[number]["key"];
function skillKey(name: string) {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (key.startsWith("nextjs")) return "nextjs";
  if (key.startsWith("clerk")) return "clerk";
  if (key === "awslambda" || key === "amazonlambda") return "lambda";
  if (key === "awsamplify" || key === "amazonamplify") return "amplify";
  return key;
}
function projectReferences(skill: string) {
  return CONFIG.projects.flatMap((project) =>
    project.technologies.some(
      (technology) => skillKey(technology) === skillKey(skill),
    )
      ? [{ id: projectId(project), name: projectName(project) }]
      : [],
  );
}

function SkillsExplorer() {
  const [selected, setSelected] = useState<SkillGroup | "all">("all");
  const [search, setSearch] = useState("");
  const searchId = useId();
  const groups = GROUPS.map((group) => ({
    ...group,
    skills: CONFIG.skills[group.key],
  }));
  const total = groups.reduce((sum, group) => sum + group.skills.length, 0);
  const query = search.toLowerCase().trim();
  const results = groups
    .filter((group) => selected === "all" || group.key === selected)
    .map((group) => ({
      ...group,
      skills: group.skills.filter((skill) =>
        `${skill} ${SKILL_PURPOSE[skill] ?? ""}`.toLowerCase().includes(query),
      ),
    }))
    .filter((group) => group.skills.length > 0);
  const count = results.reduce((sum, group) => sum + group.skills.length, 0);
  const filterClass = (active: boolean) =>
    `inline-flex  max-w-full items-center gap-1.5 rounded-[31px] border px-3 py-1 text-left text-sm leading-snug transition-colors ${focus} ${active ? "border-[#2458a6] bg-[#eef3fb] font-semibold text-[#194783]" : "border-[#c8ccd1] bg-white text-[#54595d] hover:bg-[#f8f9fa] hover:text-[#202122]"}`;
  return (
    <div className="min-w-0">
      <p className={`${prose} mb-4`}>
        An index of the technologies I use, organized by field. Project
        references show where individual technologies appear in my work.
      </p>
      <label
        htmlFor={searchId}
        className="mb-1.5 block text-sm font-semibold text-[#202122]"
      >
        Find a technology
      </label>
      <div className="flex min-w-0 items-center pr-2 gap-2 rounded-[3px] bg-blue-800 px-3">
        <Search
          aria-hidden="true"
          strokeWidth={3.5}
          className="size-[18px] shrink-0 text-white"
        />

        <input
          id={searchId}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or purpose…"
          className="min-h-12 min-w-0 flex-1 bg-gray-200 pl-3 mr-2 text-base text-[#202122] outline-none placeholder:text-[#72777d]"
        />

        {search && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setSearch("")}
            className={`grid size-11 shrink-0 place-items-center rounded-[3px] hover:bg-[#eaecf0] ${focus}`}
          >
            <X className="size-4" />
          </button>
        )}
      </div>
      <div
        aria-label="Technology filters"
        role="group"
        className="mt-3 flex min-w-0 flex-wrap gap-1.5"
      >
        <button
          type="button"
          aria-pressed={selected === "all"}
          onClick={() => setSelected("all")}
          className={filterClass(selected === "all")}
        >
          <Layers3 aria-hidden="true" className="size-4 shrink-0" /> All (
          {total})
        </button>
        {groups.map(({ key, label, Icon, skills }) => (
          <button
            key={key}
            type="button"
            aria-pressed={selected === key}
            onClick={() => setSelected(key)}
            className={filterClass(selected === key)}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {label} ({skills.length})
            </span>
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#a2a9b1] pb-2 text-sm text-[#54595d]">
        <span className="font-medium">Technology index</span>
        <span aria-live="polite" className="tabular-nums">
          {count} of {total} technologies
        </span>
      </div>
      {results.length === 0 ? (
        <div className="py-6 text-base text-[#54595d]">
          <p>No matching technologies.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelected("all");
            }}
            className={`mt-2 min-h-11 text-[#2458a6] underline underline-offset-2 ${focus}`}
          >
            Reset filters
          </button>
        </div>
      ) : (
        results.map((group) => (
          <section key={group.key} className="mt-5 min-w-0">
            <h3 className="flex items-center gap-2 border-b border-[#c8ccd1] bg-[#f8f9fa] px-2 py-2 text-base font-semibold leading-snug text-[#202122]">
              <group.Icon
                aria-hidden="true"
                className="size-4 shrink-0 text-[#54595d]"
              />
              {group.key}
            </h3>
            <dl className="divide-y divide-[#eaecf0]">
              {group.skills.map((skill) => {
                const references = projectReferences(skill);
                return (
                  <div
                    key={skill}
                    className="grid min-w-0 gap-1 px-2 py-3 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-5"
                  >
                    <dt className="flex min-w-0 items-start gap-2 text-[15px] font-semibold leading-relaxed text-[#202122]">
                      <TechnologyIcon name={skill} />
                      <span className="min-w-0 [overflow-wrap:anywhere]">
                        {skill}
                      </span>
                    </dt>
                    <dd className="min-w-0 pl-8 text-[15px] leading-relaxed text-[#54595d] sm:pl-0 [overflow-wrap:anywhere]">
                      {SKILL_PURPOSE[skill] ?? ""}
                      {references.length > 0 && (
                        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
                          <span>Used in:</span>
                          {references.map((project) => (
                            <a
                              key={project.id}
                              href={`#${project.id}`}
                              className={`text-[#2458a6] underline-offset-2 hover:underline ${focus}`}
                            >
                              {project.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>
        ))
      )}
    </div>
  );
}

/* ── EXPERIENCE ─────────────────────────────────────────── */
const experienceDateFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatExperienceDate(value: string) {
  // UTC keeps month labels consistent between server and browser.
  const date = new Date(`${value}-01T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? value
    : experienceDateFormatter.format(date);
}

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const current = entry.endDate === null;
  const titleId = useId();

  return (
    <li className="group relative min-w-0 pb-9 pl-6 last:pb-0 sm:pb-11 sm:pl-8">
      {/* One continuous timeline, stopping at the final role. */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-3 h-full w-px bg-[#c8ccd1] group-last:hidden"
      />
      <span
        aria-hidden="true"
        className={`absolute -left-[5px] top-2 size-[11px] rounded-full border-2 border-[#ffffff] ${current ? "bg-[#2458a6]" : "bg-[#72777d]"}`}
      />
      <article aria-labelledby={titleId} className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#54595d]">
          <span>{entry.employmentType}</span>
          {current ? (
            <span className="inline-flex items-center gap-1.5 text-[#2458a6]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#2458a6]"
              />
              Current role
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#246b42]">
              <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0" />
              {entry.employmentType.toLowerCase() === "internship"
                ? "Completed internship"
                : "Previous role"}
            </span>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h3
            id={titleId}
            className="min-w-0 text-xl font-semibold leading-snug tracking-tight text-[#202122] [overflow-wrap:anywhere] sm:text-[23px]"
          >
            {entry.role}
          </h3>
          <span className="inline-flex min-w-0 flex-wrap items-center gap-1.5 text-sm text-[#54595d] sm:text-sm">
            <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
            <time dateTime={entry.startDate}>
              {formatExperienceDate(entry.startDate)}
            </time>
            <span aria-hidden="true">–</span>
            {entry.endDate === null ? (
              "Present"
            ) : (
              <time dateTime={entry.endDate}>
                {formatExperienceDate(entry.endDate)}
              </time>
            )}
          </span>
        </div>
        <p className="mt-2 text-[15px] font-semibold leading-relaxed text-[#2458a6] [overflow-wrap:anywhere]">
          {entry.company}
        </p>
        {entry.companyFullName && (
          <p className="mt-0.5 text-sm leading-relaxed text-[#54595d] [overflow-wrap:anywhere]">
            {entry.companyFullName}
          </p>
        )}
        {entry.location && (
          <p className="mt-2 flex items-start gap-1.5 text-sm text-[#54595d]">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {entry.location}
            </span>
          </p>
        )}
        {entry.description && (
          <p className={`mt-4 ${prose}`}>{entry.description}</p>
        )}
        {!!entry.highlights?.length && (
          <>
            <h4 className="mt-5 text-sm font-semibold text-[#202122]">
              {entry.highlightsTitle ?? "Key responsibilities & contributions"}
            </h4>
            <ul
              className={`mt-3 list-outside list-disc space-y-2 pl-5 marker:text-[#2458a6] ${prose}`}
            >
              {entry.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </>
        )}
        {!!entry.skills?.length && (
          <ul
            aria-label="Skills and areas of learning"
            className="mt-5 flex min-w-0 flex-wrap gap-1.5"
          >
            {entry.skills.map((skill) => (
              <li
                key={skill}
                className="max-w-full rounded-full bg-[#f8f9fa] px-3 py-1.5 text-[13px] text-[#202122] [overflow-wrap:anywhere]"
              >
                {skill}
              </li>
            ))}
          </ul>
        )}
        {!!entry.links?.length && (
          <div className="mt-5 flex min-w-0 flex-col gap-2 min-[440px]:flex-row min-[440px]:flex-wrap">
            {entry.links.map((link, index) => (
              <div
                key={`${link.href}-${index}`}
                className="w-full min-w-0 max-w-full min-[440px]:w-auto"
              >
                <ActionButton
                  href={link.href}
                  icon={link.download ? Download : ArrowUpRight}
                  external={link.external ?? /^https?:\/\//i.test(link.href)}
                  download={link.download}
                >
                  {link.label}
                </ActionButton>
              </div>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}

function Experience() {
  // Copy before sorting, so CONFIG remains unchanged.
  // Fixed-width ISO month strings sort in chronological order.
  const entries = [...CONFIG.experience].sort((a, b) =>
    b.startDate.localeCompare(a.startDate),
  );

  if (!entries.length) return null;

  return (
    <section
      aria-labelledby="experience-heading"
      className="min-w-0 scroll-mt-20"
    >
      <SectionHeading
        title="Experience"
        id="experience-heading"
        icon={BriefcaseBusiness}
      />
      <ol className="ml-2 min-w-0 sm:ml-3">
        {entries.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </ol>
    </section>
  );
}

function Education() {
  const edu = CONFIG.education;
  return (
    <section
      aria-labelledby="education-heading"
      className="min-w-0 scroll-mt-20"
    >
      <SectionHeading
        title="Education"
        id="education-heading"
        icon={GraduationCap}
      />
      <article className="min-w-0">
        <h3 className="text-xl font-semibold leading-snug tracking-tight text-[#202122]">
          {edu.institution}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#54595d]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-4" />
            {edu.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4" />
            {edu.period}
          </span>
        </div>
        <p className="mt-4 font-medium text-[#202122]">
          {edu.degree} in {edu.field}
        </p>
        <p className={`mt-2 ${prose}`}>{edu.description}</p>
        <div className="mt-5 flex flex-col gap-2 min-[520px]:flex-row min-[520px]:flex-wrap min-[520px]:[&>a]:w-auto min-[520px]:[&>a]:max-w-full">
          <ActionButton href="/2200910200015.pdf" icon={Download} download>
            Download PDC
          </ActionButton>
          <ActionButton href="/degreecertificate.pdf" icon={Download} download>
            DigiLocker verified PDC
          </ActionButton>
        </div>
      </article>
    </section>
  );
}

function Certifications() {
  return (
    <section
      aria-labelledby="certifications-heading"
      className="min-w-0 scroll-mt-20"
    >
      <SectionHeading
        title="Certifications"
        id="certifications-heading"
        icon={ShieldCheck}
      />
      <div className="divide-y divide-[#c8ccd1]">
        {CERTIFICATIONS.map((cert) => (
          <article
            key={cert.verifyUrl}
            className="flex min-w-0 flex-col items-start gap-4 py-5 first:pt-0 last:pb-0 sm:flex-row sm:gap-5"
          >
            {cert.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={cert.logo}
                alt={`${cert.issuer} certification badge`}
                loading="lazy"
                className="size-20 shrink-0 rounded-md object-contain"
              />
            )}
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold leading-snug text-[#202122] sm:text-xl">
                {cert.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#54595d]">
                {cert.issuer} · Issued {cert.issued}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cert.skills.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#f8f9fa] px-3 py-1.5 text-[13px] text-[#202122]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-4 w-full min-[440px]:w-fit">
                <ActionButton
                  href={cert.verifyUrl}
                  icon={ArrowUpRight}
                  external
                >
                  Verify credential
                </ActionButton>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ── ARTICLE CONTENTS ───────────────────────────────────── */
function ContentsLinks() {
  const sections = [
    ...(CONFIG.experience.length
      ? [{ id: "experience-heading", label: "Experience" }]
      : []),
    { id: "projects-heading", label: "Projects" },
    { id: "skills-heading", label: "Skills & tools" },
    { id: "education-heading", label: "Education" },
    { id: "certifications-heading", label: "Certifications" },
  ];
  return (
    <ol className="space-y-1 text-md leading-relaxed">
      <li>
        <a
          href="#profile-top"
          className={`block min-h-11 py-2 font-semibold text-gray-700  ${focus}`}
        >
          Overview
        </a>
      </li>
      {sections.map((section, i) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className={`flex  items-baseline px-2 py-1 bg-blue-200 border-l-4 border-blue-800   gap-2  text-gray-800  ${focus}`}
          >
            <span
              aria-hidden="true"
              className="w-4 shrink-0 tabular-nums font-bold text-blue-800"
            >
              {i + 1}
            </span>
            <span className="min-w-0">{section.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const [profileOk, setProfileOk] = useState(true);
  const [tagline, ...bio] = CONFIG.personal.bio;
  return (
    <div className="min-h-screen bg-white text-[#202122] [color-scheme:light] selection:bg-[#dbeafe] selection:text-[#202122]">
      <div className="mx-auto grid w-full max-w-[1080px] min-w-0 gap-x-10 px-4 pb-8 pt-7 sm:px-8 sm:pt-12 xl:grid-cols-[160px_minmax(0,760px)] xl:gap-x-12">
        <aside className="hidden min-w-0 xl:block">
          <nav
            aria-label="Page contents"
            className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto border-r border-[#eaecf0] pr-4"
          >
            <h2 className="bg-blue-200  px-2 py-2 border-l-4 border-blue-800 text-sm font-bold">
              Contents
            </h2>
            <ContentsLinks />
          </nav>
        </aside>
        <main
          id="profile-top"
          className="mx-auto w-full min-w-0 max-w-[760px] scroll-mt-24 [overflow-wrap:anywhere]"
        >
          <header>
            <p className="mb-2 text-sm text-[#54595d]">
              Personal portfolio <span aria-hidden="true">/</span> Engineering
              &amp; technology
            </p>
            <h1 className="border-b border-[#a2a9b1] pb-3 font-serif text-[clamp(2.25rem,6vw,3rem)] font-normal leading-tight text-[#202122]">
              Kinshuk Jain
            </h1>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#eaecf0] pb-2">
              <p className="flex min-w-0 items-center gap-1.5 text-sm leading-relaxed text-[#54595d]">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                {CONFIG.personal.location}
              </p>
              <div
                aria-label="Social profiles"
                className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0"
              >
                {CONFIG.social.map(({ platform, url, icon: Icon }) => (
                  <a
                    key={platform}
                    href={url}
                    target={url.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      url.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={platform}
                    title={platform}
                    className={`inline-flex min-h-11 items-center gap-1.5 text-sm text-[#2458a6] underline-offset-2 hover:underline ${focus}`}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4 shrink-0"
                      strokeWidth={1.8}
                    />
                    <span>
                      {Icon === Mail
                        ? "Email"
                        : Icon === Twitter
                          ? "X"
                          : platform === "Github"
                            ? "GitHub"
                            : "LinkedIn"}
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-6 grid min-w-0 items-start gap-5 sm:grid-cols-[minmax(0,1fr)_176px] sm:gap-6">
              <div className="min-w-0">
                <p className="mb-3 text-[19px] font-bold leading-relaxed text-[#202122] sm:text-xl">
                  {tagline}
                </p>
                <div className={`space-y-3 ${prose}`}>
                  {bio.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <figure className="row-start-1 w-[144px] max-w-full border border-[#c8ccd1] bg-[#f8f9fa] p-1.5 sm:row-start-auto sm:w-full">
                <div className="aspect-square w-full overflow-hidden bg-[#eaecf0]">
                  {profileOk ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src="/profile.jpg"
                      alt="Kinshuk Jain"
                      fetchPriority="high"
                      onError={() => setProfileOk(false)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-[#72777d]">
                      <UserRound
                        aria-hidden="true"
                        className="size-12"
                        strokeWidth={1.5}
                      />
                    </div>
                  )}
                </div>
                <figcaption className="px-1 pt-2 text-[13px] leading-snug text-[#54595d]">
                  Kinshuk Jain
                </figcaption>
              </figure>
            </div>
            <div className="mt-5 flex flex-col gap-2 min-[440px]:flex-row min-[440px]:flex-wrap min-[440px]:[&>a]:w-auto min-[440px]:[&>a]:max-w-full">
              <ActionButton
                href="/myresumekinshuk.pdf"
                icon={Download}
                primary
                download
              >
                Download resume
              </ActionButton>
              <ActionButton href="/blogs" icon={BookOpen}>
                Read my blogs
              </ActionButton>
            </div>
          </header>
          <details className="mt-7 border-y border-[#c8ccd1] bg-[#f8f9fa] px-3 xl:hidden">
            <summary
              className={`min-h-11 cursor-pointer py-3 text-sm font-semibold text-[#202122] ${focus}`}
            >
              Contents
            </summary>
            <nav
              aria-label="Page contents"
              className="border-t border-[#eaecf0] pb-2"
            >
              <ContentsLinks />
            </nav>
          </details>
          <div className="mt-9 space-y-10 sm:mt-12 sm:space-y-14 [&_h2]:scroll-mt-24">
            <Experience />
            <section aria-labelledby="projects-heading" className="min-w-0">
              <SectionHeading
                title="Projects"
                id="projects-heading"
                icon={FolderOpen}
              />
              <div className="divide-y divide-[#c8ccd1]">
                {CONFIG.projects.map((project, index) => (
                  <ProjectEntry
                    key={project.title}
                    project={project}
                    index={index}
                  />
                ))}
              </div>
            </section>
            <section aria-labelledby="skills-heading" className="min-w-0">
              <SectionHeading
                title="Skills & tools"
                id="skills-heading"
                icon={Layers3}
              />
              <SkillsExplorer />
            </section>
            <Education />
            <Certifications />
          </div>
          <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#a2a9b1] pt-5 text-sm leading-relaxed text-[#54595d] sm:mt-16">
            <span>Kinshuk Jain © {new Date().getFullYear()}</span>
            <a
              href="#profile-top"
              className={`min-h-11 py-2 text-[#2458a6] hover:underline ${focus}`}
            >
              Back to top
            </a>
            <span className="w-full text-xs">Hand-coded · No templates</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
