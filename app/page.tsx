"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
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
  ArrowDown,
  ArrowUp,
  ArrowRight,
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
  // Use YYYY-MM for all dates. Current roles appear first, newest first.
  // Optional details can be omitted until you have something to share.
  experience: [
    // {
    //   id: "thales-company",
    //   role: "Client Service Engineer-I",
    //   company: "Thales",
    //   employmentType: "Full-time",
    //   startDate: "2026-11",
    //   endDate: null,
    //   // Add description, highlights, skills and links when available.
    // },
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
  ] satisfies ExperienceEntry[],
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
    color: "text-orange-300",
    light: true,
  },
  amplify: {
    logo: awsIcon("FrontEndWebMobile/Amplify"),
    Icon: Workflow,
    color: "text-orange-300",
  },
  s3: {
    logo: awsIcon("Storage/SimpleStorageService"),
    Icon: HardDrive,
    color: "text-green-300",
  },
  lambda: {
    logo: awsIcon("Compute/Lambda"),
    Icon: Zap,
    color: "text-orange-300",
  },
  route53: {
    logo: awsIcon("NetworkingContentDelivery/Route53"),
    Icon: Globe,
    color: "text-violet-300",
  },
  bedrock: {
    logo: awsIcon("ArtificialIntelligence/Bedrock"),
    Icon: BrainCircuit,
    color: "text-blue-300",
  },
  iam: {
    logo: awsIcon("SecurityIdentityCompliance/IdentityandAccessManagement"),
    Icon: ShieldCheck,
    color: "text-rose-300",
  },
  docker: {
    logo: devicon("docker/docker-original"),
    Icon: Boxes,
    color: "text-blue-300",
  },
  vite: {
    logo: devicon("vitejs/vitejs-original"),
    Icon: Zap,
    color: "text-violet-300",
  },
  react: {
    logo: devicon("react/react-original"),
    Icon: Code2,
    color: "text-cyan-300",
  },
  next: {
    logo: devicon("nextjs/nextjs-original"),
    Icon: Code2,
    color: "text-neutral-200",
    light: true,
  },
  typescript: {
    logo: devicon("typescript/typescript-original"),
    Icon: Code2,
    color: "text-blue-300",
  },
  tailwind: {
    logo: devicon("tailwindcss/tailwindcss-original"),
    Icon: Code2,
    color: "text-cyan-300",
  },
  reacticons: {
    logo: devicon("react/react-original"),
    Icon: Code2,
    color: "text-cyan-300",
  },
  lucide: { Icon: Zap, color: "text-rose-300" },
  router: {
    logo: devicon("reactrouter/reactrouter-original"),
    Icon: Workflow,
    color: "text-rose-300",
    light: true,
  },
  neon: {
    logo: simpleIcon("neon"),
    Icon: Database,
    color: "text-emerald-300",
    mono: true,
  },
  supabase: {
    logo: devicon("supabase/supabase-original"),
    Icon: Database,
    color: "text-emerald-300",
  },
  postgres: {
    logo: devicon("postgresql/postgresql-original"),
    Icon: Database,
    color: "text-blue-300",
  },
  sql: { Icon: Database, color: "text-blue-300" },
  clerk: {
    logo: simpleIcon("clerk"),
    Icon: KeyRound,
    color: "text-violet-300",
    mono: true,
  },
  gemini: {
    logo: simpleIcon("googlegemini"),
    Icon: BrainCircuit,
    color: "text-blue-300",
    mono: true,
  },
  claude: {
    logo: simpleIcon("claude"),
    Icon: BrainCircuit,
    color: "text-orange-300",
    mono: true,
  },
  chatgpt: {
    logo: simpleIcon("openai"),
    mono: true,
    Icon: BrainCircuit,
    color: "text-emerald-300",
  },
  git: {
    logo: devicon("git/git-original"),
    Icon: Terminal,
    color: "text-orange-300",
  },
  vscode: {
    logo: devicon("vscode/vscode-original"),
    Icon: Code2,
    color: "text-blue-300",
  },
  plotly: {
    logo: devicon("plotly/plotly-original"),
    Icon: ChartNoAxesCombined,
    color: "text-violet-300",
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
  if (key.includes("cloud")) return { Icon: Cloud, color: "text-blue-300" };
  return { Icon: Code2, color: "text-neutral-200" };
}

/* ── SHARED COMPONENTS ─────────────────────────────────── */

// Shared static Tailwind utilities (no custom CSS or CSS variables).
const BUTTON_BASE =
  "group inline-flex min-h-11 min-w-0 max-w-full items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-center text-sm font-semibold leading-snug transition-colors duration-150 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8ccff]";
const BUTTON_DARK =
  "border border-white/10 bg-transparent text-neutral-100 hover:border-white/20 hover:bg-white/5 active:bg-white/10";
const BUTTON_PRIMARY =
  "border border-[#285c92] bg-[#164777] text-white hover:bg-[#205b96] active:bg-[#12385e]";
// Backgrounds belong to reading surfaces, not the image galleries or outer sections.
const CARD_SURFACE = "min-w-0 rounded-xl border border-white/10 bg-[#101010]";
const SMALL_SURFACE = "min-w-0 rounded-xl";
const ICON_BUTTON =
  "grid size-11 shrink-0 place-items-center rounded-lg text-neutral-100 transition-colors hover:bg-white/10 active:bg-white/5 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8ccff]";
const ACCENT_ICON = "grid shrink-0 place-items-center text-[#a8ccff]";
const TEXT_LINK =
  "group inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 rounded-md px-1 py-2 text-sm font-semibold leading-snug text-[#b1d5ff] transition-colors hover:text-white hover:underline underline-offset-4 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8ccff]";
const LINK_ARROW =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none";

// Small, one-time transitions. No looping effects or scroll-linked movement.
const revealVariants: Variants = {
  hidden: { opacity: 0.96, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: "easeOut" },
  },
};

function useReveal() {
  const reducedMotion = useReducedMotion();
  return {
    variants: revealVariants,
    initial: reducedMotion ? (false as const) : "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: "some" as const },
  };
}

function TechnologyIcon({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const { logo, Icon, color, light, mono } = techVisual(name);
  return (
    <span
      aria-hidden="true"
      className={`grid size-6 shrink-0 place-items-center rounded-md ${light && logo && !failed ? "bg-neutral-100" : "bg-transparent"}`}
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
          className={`size-4 object-contain ${mono ? "brightness-0 invert" : ""}`}
        />
      ) : (
        <Icon className={`size-4 ${color}`} strokeWidth={1.8} />
      )}
    </span>
  );
}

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
  const buttonClassName = primary
    ? `${BUTTON_BASE} ${BUTTON_PRIMARY} w-full sm:w-auto`
    : `${TEXT_LINK} w-fit`;
  const TrailingIcon = external
    ? ArrowUpRight
    : href.startsWith("#")
      ? ArrowDown
      : ArrowRight;
  const content = (
    <>
      {Icon !== TrailingIcon && (
        <Icon
          aria-hidden="true"
          className="size-4 shrink-0"
          strokeWidth={1.8}
        />
      )}
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
      <TrailingIcon
        aria-hidden="true"
        className={LINK_ARROW}
        strokeWidth={1.8}
      />
    </>
  );
  return external ||
    download ||
    href.startsWith("mailto:") ||
    href.startsWith("#") ? (
    <a
      href={href}
      className={buttonClassName}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={buttonClassName}>
      {content}
    </Link>
  );
}

function SectionHeading({
  title,
  id,
  icon: Icon,
  eyebrow,
  description,
}: {
  title: string;
  id: string;
  icon: React.ElementType;
  eyebrow: string;
  description?: string;
}) {
  return (
    <div className="mb-4 min-w-0 sm:mb-5">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium text-[#b8c7e9]">
        <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />{" "}
        {eyebrow}
      </div>
      <h2
        id={id}
        className="scroll-mt-28 text-2xl font-semibold leading-tight tracking-tight text-neutral-50 sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-2xl text-sm leading-[1.7] text-neutral-200 [overflow-wrap:anywhere] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function Tags({ items, logos = true }: { items: string[]; logos?: boolean }) {
  return (
    <ul className="flex min-w-0 flex-wrap gap-2" aria-label="Related skills">
      {items.map((item) => (
        <li
          key={item}
          className={`inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full bg-[#1c1c1c] text-xs font-medium leading-[1.7] text-neutral-200 [overflow-wrap:anywhere] ${logos ? "py-0.5 px-2" : "px-3 py-1"}`}
        >
          {logos && <TechnologyIcon name={item} />}
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── PROJECTS ──────────────────────────────────────────── */
function ProjectBanner({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const galleryId = useId();
  const reducedMotion = useReducedMotion();
  const total = images.length;
  if (!total) return null;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);
  return (
    <figure
      aria-label={`${title} screenshots`}
      className={`${SMALL_SURFACE} w-full overflow-hidden`}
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
        className="aspect-video overflow-hidden rounded-xl bg-black/30"
      >
        {failed.includes(images[index]) ? (
          <div className="grid h-full place-content-center justify-items-center gap-2 text-sm text-neutral-200">
            <Code2 aria-hidden="true" className="size-5" />
            Preview unavailable
          </div>
        ) : (
          <motion.img
            initial={reducedMotion ? false : { opacity: 0.6 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            key={images[index]}
            src={images[index]}
            alt={`${title} screenshot ${index + 1}`}
            loading="lazy"
            decoding="async"
            onError={() =>
              setFailed((items) =>
                items.includes(images[index])
                  ? items
                  : [...items, images[index]],
              )
            }
            className="h-full w-full object-contain"
          />
        )}
      </div>
      <figcaption className="flex min-w-0 flex-wrap items-center justify-between gap-1 px-1 py-2">
        <span
          aria-live="polite"
          className="text-xs font-medium tabular-nums text-neutral-200"
        >
          Preview {index + 1} / {total}
        </span>
        {total > 1 && (
          <div className="flex min-w-0 max-w-full flex-wrap items-center justify-end gap-0.5 sm:gap-1">
            <button
              type="button"
              aria-label="Previous screenshot"
              aria-controls={galleryId}
              onClick={prev}
              className={ICON_BUTTON}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show screenshot ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                aria-controls={galleryId}
                onClick={() => setIndex(i)}
                className="grid size-11 place-items-center rounded-md hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#91c8ff]"
              >
                <span
                  className={`h-1.5 rounded-full transition-all motion-reduce:transition-none ${i === index ? "w-4 bg-[#8dbdff]" : "w-2 bg-neutral-500"}`}
                />
              </button>
            ))}
            <button
              type="button"
              aria-label="Next screenshot"
              aria-controls={galleryId}
              onClick={next}
              className={ICON_BUTTON}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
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
  const live = project.status === "Live";
  const reveal = useReveal();
  return (
    <motion.article
      {...reveal}
      id={projectId(project)}
      aria-labelledby={titleId}
      className={`grid min-w-0 scroll-mt-28 items-start gap-4 border-b border-white/10 pb-6 last:border-b-0 last:pb-0 sm:gap-5 ${project.images.length ? "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]" : ""}`}
    >
      <div className={`${CARD_SURFACE} p-4 sm:p-5 lg:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className={`${ACCENT_ICON} size-10 sm:size-11`}>
              <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-neutral-200">
                {project.type}
              </p>
              <p className="mt-0.5 text-sm font-medium text-neutral-200">
                {project.year}
              </p>
            </div>
          </div>
          <span
            className={`inline-flex max-w-full shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${live ? "bg-emerald-400/15 text-emerald-200" : "bg-[#1c1c1c] text-neutral-200"}`}
          >
            <span
              aria-hidden="true"
              className={`size-2 rounded-full ${live ? "bg-green-300" : "bg-neutral-400"}`}
            />
            {project.status}
          </span>
        </div>
        <div className="mt-4 min-w-0">
          <h3
            id={titleId}
            className="text-xl font-semibold leading-tight tracking-tight text-neutral-50 [overflow-wrap:anywhere] sm:text-2xl"
          >
            {project.title}
          </h3>
          <div
            className={`mt-3 space-y-3 text-base leading-[1.7] text-neutral-200 [overflow-wrap:anywhere] ${project.images.length ? "" : "max-w-3xl"}`}
          >
            {project.description.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="mb-2 text-xs font-semibold text-neutral-200">
            Built with
          </p>
          <Tags items={project.technologies} />
          <div className="mt-5 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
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
        </div>
      </div>
      {project.images.length > 0 && (
        <ProjectBanner images={project.images} title={project.title} />
      )}
    </motion.article>
  );
}

/* ── TECHNOLOGY EXPLORER ───────────────────────────────── */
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
  const reveal = useReveal();
  const groups = GROUPS.map((group) => ({
    ...group,
    skills: CONFIG.skills[group.key],
  }));
  const total = groups.reduce((sum, group) => sum + group.skills.length, 0);
  const query = search.trim().toLowerCase();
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
  return (
    <div className="min-w-0">
      <div className={`${CARD_SURFACE} p-4 sm:p-5 lg:p-6`}>
        <label
          htmlFor={searchId}
          className="mb-2.5 block text-sm font-semibold text-neutral-100"
        >
          Find a technology
        </label>
        <div className="flex min-w-0 items-center gap-2 rounded-md border border-[#555555] bg-[#0a0a0a] px-3 focus-within:border-[#91c8ff] focus-within:ring-1 focus-within:ring-[#91c8ff]">
          <Search
            aria-hidden="true"
            className="size-5 shrink-0 text-neutral-200"
          />
          <input
            id={searchId}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name or purpose…"
            className="min-h-12 min-w-0 w-full flex-1 bg-transparent text-base text-neutral-100 outline-none placeholder:text-neutral-300 [&::-webkit-search-cancel-button]:hidden"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearch("")}
              className={ICON_BUTTON}
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          )}
        </div>
        <div
          role="group"
          aria-label="Technology filters"
          className="mt-3 grid min-w-0 grid-cols-1 gap-2 min-[360px]:grid-cols-2 md:flex md:flex-wrap"
        >
          <button
            type="button"
            aria-pressed={selected === "all"}
            onClick={() => setSelected("all")}
            className={`${BUTTON_BASE} ${selected === "all" ? "border border-[#546e9c] bg-[#202d48] text-[#e0e5ff]" : BUTTON_DARK}`}
          >
            <Layers3
              aria-hidden="true"
              className="size-4 shrink-0"
              strokeWidth={3}
            />{" "}
            All ({total})
          </button>
          {groups.map(({ key, label, Icon, skills }) => (
            <button
              key={key}
              type="button"
              aria-pressed={selected === key}
              onClick={() => setSelected(key)}
              className={`${BUTTON_BASE} ${selected === key ? "border border-[#546e9c] bg-[#202d48] text-[#e0e5ff]" : BUTTON_DARK}`}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {label} ({skills.length})
              </span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-3 text-xs text-neutral-200">
          <span>Technology index</span>
          <span role="status" className="tabular-nums">
            {count} of {total} technologies
          </span>
        </div>
      </div>
      {results.length === 0 ? (
        <div className={`${CARD_SURFACE} mt-5 px-4 py-10 text-center sm:px-6`}>
          <p className="text-lg font-medium text-neutral-100">
            No matching technologies.
          </p>
          <p className="mt-2 text-sm text-neutral-200">
            Try another keyword or category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelected("all");
            }}
            className={`${BUTTON_BASE} ${BUTTON_DARK} mt-5`}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          {results.map((group) => (
            <motion.section key={group.key} {...reveal} className="min-w-0">
              <h3 className="mb-3 flex min-w-0 items-center gap-2.5 text-base font-semibold text-neutral-100 sm:text-lg">
                <group.Icon
                  aria-hidden="true"
                  className="size-5 shrink-0 text-neutral-200"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {group.key}
                </span>
                <span className="ml-auto text-xs font-normal tabular-nums text-neutral-200">
                  {group.skills.length}
                </span>
              </h3>
              <dl className="grid min-w-0 grid-cols-1 items-stretch gap-2.5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
                {group.skills.map((skill) => {
                  const references = projectReferences(skill);
                  return (
                    <div
                      key={skill}
                      className={`${CARD_SURFACE} flex flex-col p-4 transition-colors hover:border-white/20 motion-reduce:transition-none sm:p-5`}
                    >
                      <dt className="flex min-w-0 items-center gap-2.5 text-sm font-semibold leading-[1.7] text-neutral-100">
                        <TechnologyIcon name={skill} />
                        <span className="min-w-0 [overflow-wrap:anywhere]">
                          {skill}
                        </span>
                      </dt>
                      <dd className="mt-1.5 flex flex-1 flex-col text-sm leading-[1.7] text-neutral-200 [overflow-wrap:anywhere]">
                        {SKILL_PURPOSE[skill] ?? ""}
                        {references.length > 0 && (
                          <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                            <span className="text-xs text-neutral-200">
                              Used in
                            </span>
                            {references.map((project) => (
                              <a
                                key={project.id}
                                href={`#${project.id}`}
                                className={TEXT_LINK}
                              >
                                {project.name}
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className={LINK_ARROW}
                                />
                              </a>
                            ))}
                          </div>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </motion.section>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── EXPERIENCE ────────────────────────────────────────── */
const experienceDateFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatExperienceDate(value: string) {
  const date = new Date(`${value}-01T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? value
    : experienceDateFormatter.format(date);
}

// The same source of truth powers the hero and career timeline.
function getExperienceEntries(): ExperienceEntry[] {
  return [...CONFIG.experience].sort((a, b) => {
    const currentFirst =
      Number(b.endDate === null) - Number(a.endDate === null);
    return currentFirst || b.startDate.localeCompare(a.startDate);
  });
}

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const current = entry.endDate === null;
  const titleId = useId();
  const reveal = useReveal();
  const isInternship = entry.employmentType.toLowerCase() === "internship";
  const status = current
    ? "Current position"
    : isInternship
      ? "Completed internship"
      : "Previous position";
  const hasFullName =
    entry.companyFullName &&
    entry.companyFullName.trim().toLowerCase() !==
      entry.company.trim().toLowerCase();
  const links = (entry.links ?? []).filter(
    (link) => link.label.trim() && link.href.trim() && link.href !== "#",
  );

  return (
    <li className="group relative min-w-0 pb-5 pl-5 last:pb-0 sm:pb-6 sm:pl-8">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-8 w-px bg-white/15 group-last:hidden"
      />
      <span
        aria-hidden="true"
        className={`absolute -left-1.5 top-8 size-3 rounded-full ring-4 ring-[#101010] ${
          current ? "bg-emerald-400" : "bg-neutral-500"
        }`}
      />

      <motion.article
        {...reveal}
        id={`experience-${entry.id}`}
        aria-labelledby={titleId}
        className={`${CARD_SURFACE} scroll-mt-28 p-4 sm:p-5 lg:p-6 ${
          current ? "ring-1 ring-emerald-400/25" : ""
        }`}
      >
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <span
            className={`inline-flex max-w-full items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
              current
                ? "bg-emerald-400/10 text-emerald-200"
                : "bg-white/5 text-neutral-200"
            }`}
          >
            {current ? (
              <span
                aria-hidden="true"
                className="relative flex size-2 shrink-0"
              >
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
            ) : (
              <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0" />
            )}
            {status}
          </span>
          <span className="max-w-full rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-neutral-200 [overflow-wrap:anywhere]">
            {entry.employmentType}
          </span>
        </div>

        <div className="mt-5 flex min-w-0 items-start gap-3 sm:gap-4">
          <span className={`${ACCENT_ICON} size-10 sm:size-11`}>
            <BriefcaseBusiness
              aria-hidden="true"
              className="size-5"
              strokeWidth={1.8}
            />
          </span>
          <div className="min-w-0 flex-1">
            <h3
              id={titleId}
              className="text-xl font-semibold leading-snug tracking-tight text-neutral-50 [overflow-wrap:anywhere] sm:text-2xl"
            >
              {entry.role}
            </h3>
            <p className="mt-1.5 text-base font-medium text-[#a8ccff] [overflow-wrap:anywhere] sm:text-lg">
              {entry.company}
            </p>
            {hasFullName && (
              <p className="mt-1 text-sm leading-[1.7] text-neutral-200 [overflow-wrap:anywhere]">
                {entry.companyFullName}
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 flex min-w-0 flex-col gap-2 text-sm text-neutral-200 sm:flex-row sm:flex-wrap sm:gap-x-5">
          <span className="inline-flex flex-wrap items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
            <time dateTime={entry.startDate}>
              {formatExperienceDate(entry.startDate)}
            </time>
            <span>–</span>
            {entry.endDate === null ? (
              <span className="font-medium text-emerald-200">Present</span>
            ) : (
              <time dateTime={entry.endDate}>
                {formatExperienceDate(entry.endDate)}
              </time>
            )}
          </span>
          {entry.location && (
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {entry.location}
              </span>
            </span>
          )}
        </div>

        {entry.description && (
          <p className="mt-5 text-base leading-[1.7] text-neutral-200 [overflow-wrap:anywhere]">
            {entry.description}
          </p>
        )}
        {!!entry.highlights?.length && (
          <>
            <h4 className="mt-5 text-sm font-semibold text-neutral-100">
              {entry.highlightsTitle ?? "Key responsibilities & contributions"}
            </h4>
            <ul className="mt-2.5 list-disc space-y-2 pl-5 text-base leading-[1.7] text-neutral-200 marker:text-neutral-300 [overflow-wrap:anywhere]">
              {entry.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </>
        )}
        {!!entry.skills?.length && (
          <div className="mt-5">
            <Tags items={entry.skills} logos={false} />
          </div>
        )}
        {links.length > 0 && (
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            {links.map((link, index) => (
              <ActionButton
                key={`${link.href}-${index}`}
                href={link.href}
                icon={link.download ? Download : ArrowUpRight}
                external={link.external ?? /^https?:\/\//i.test(link.href)}
                download={link.download}
              >
                {link.label}
              </ActionButton>
            ))}
          </div>
        )}
      </motion.article>
    </li>
  );
}

function Experience() {
  const entries = getExperienceEntries();
  if (!entries.length) return null;

  return (
    <section aria-labelledby="experience-heading" className="min-w-0">
      <SectionHeading
        title="Experience"
        id="experience-heading"
        icon={BriefcaseBusiness}
        eyebrow="Career journey"
        description="Professional experience, internships and career milestones."
      />
      <ol className="ml-2 min-w-0">
        {entries.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </ol>
    </section>
  );
}

/* ── EDUCATION & CERTIFICATIONS ────────────────────────── */
function Education() {
  const edu = CONFIG.education;
  const reveal = useReveal();
  return (
    <section
      aria-labelledby="education-heading"
      className="flex min-w-0 flex-col"
    >
      <SectionHeading
        title="Education"
        id="education-heading"
        icon={GraduationCap}
        eyebrow="Academic background"
      />
      <motion.article
        {...reveal}
        className={`${CARD_SURFACE} flex flex-1 flex-col p-4 sm:p-5 lg:p-6`}
      >
        <span className={`${ACCENT_ICON} size-11`}>
          <GraduationCap
            aria-hidden="true"
            className="size-5"
            strokeWidth={1.7}
          />
        </span>
        <h3 className="mt-5 text-xl font-semibold leading-tight tracking-tight text-neutral-50 [overflow-wrap:anywhere] sm:text-2xl">
          {edu.institution}
        </h3>
        <p className="mt-2 text-base font-medium text-neutral-200">
          {edu.degree} in {edu.field}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-neutral-200">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {edu.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
            {edu.period}
          </span>
        </div>
        <p className="mt-4 text-base leading-[1.7] text-neutral-200 [overflow-wrap:anywhere]">
          {edu.description}
        </p>
        <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row sm:flex-wrap">
          <ActionButton href="/2200910200015.pdf" icon={Download} download>
            Download PDC
          </ActionButton>
          <ActionButton href="/degreecertificate.pdf" icon={Download} download>
            DigiLocker verified PDC
          </ActionButton>
        </div>
      </motion.article>
    </section>
  );
}

function Certifications() {
  const reveal = useReveal();
  return (
    <section
      aria-labelledby="certifications-heading"
      className="flex min-w-0 flex-col"
    >
      <SectionHeading
        title="Certifications"
        id="certifications-heading"
        icon={ShieldCheck}
        eyebrow="Credentials"
      />
      <div className="flex flex-1 flex-col gap-4">
        {CERTIFICATIONS.map((cert) => (
          <motion.article
            {...reveal}
            key={cert.verifyUrl}
            className="flex min-w-0 flex-1 flex-col items-start gap-3"
          >
            {cert.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={cert.logo}
                alt={`${cert.issuer} certification badge`}
                loading="lazy"
                decoding="async"
                className="size-20 shrink-0 rounded-lg object-contain sm:size-24"
              />
            )}
            <div
              className={`${CARD_SURFACE} flex w-full flex-1 flex-col p-4 sm:p-5 lg:p-6`}
            >
              <h3 className="text-xl font-semibold leading-tight tracking-tight text-neutral-50 [overflow-wrap:anywhere] sm:text-2xl">
                {cert.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-neutral-200">
                {cert.issuer} · Issued {cert.issued}
              </p>
              <div className="mt-4">
                <Tags items={cert.skills} logos={false} />
              </div>
              <div className="mt-auto pt-5">
                <ActionButton
                  href={cert.verifyUrl}
                  icon={ArrowUpRight}
                  external
                >
                  Verify credential
                </ActionButton>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Hero() {
  const reducedMotion = useReducedMotion();
  const [profileOk, setProfileOk] = useState(true);
  const [tagline, summary, ...bio] = CONFIG.personal.bio;
  const currentRole = getExperienceEntries().find(
    (entry) => entry.endDate === null,
  );
  const stats = [
    {
      value: CONFIG.projects.length,
      label: "Projects built",
      Icon: FolderOpen,
    },
    {
      value: CONFIG.projects.filter((project) => project.status === "Live")
        .length,
      label: "Live projects",
      Icon: Globe,
    },
    { value: CERTIFICATIONS.length, label: "Certification", Icon: ShieldCheck },
  ];
  return (
    <motion.header
      id="profile-top"
      className="min-w-0 scroll-mt-28"
      initial={reducedMotion ? false : { opacity: 0.96, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeOut" }}
    >
      <div className="grid min-w-0 items-center gap-6 md:grid-cols-[minmax(0,1fr)_160px] md:gap-8 lg:grid-cols-[minmax(0,1fr)_200px]">
        <div className="flex min-w-0 flex-col items-center text-center md:items-start md:text-left">
          <p className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#b8c7e9] md:justify-start">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[#91b6ee]"
            />{" "}
            Engineering &amp; technology
          </p>
          <h1 className="mt-3 max-w-full text-[clamp(2rem,6vw,3.75rem)] font-semibold leading-tight tracking-tight text-neutral-50 [overflow-wrap:anywhere]">
            Kinshuk Jain<span className="text-neutral-300">.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-lg font-medium leading-snug text-[#c0d9f7] sm:text-xl lg:text-2xl">
            {tagline}
          </p>
          <p className="mt-3 max-w-2xl text-base leading-[1.7] text-neutral-200 [overflow-wrap:anywhere]">
            {summary}
          </p>
          {currentRole && (
            <a
              href={`#experience-${currentRole.id}`}
              className="mt-5 inline-flex w-fit min-w-0 max-w-full items-center gap-3 rounded-lg border border-white/10 bg-[#101010] px-3 py-2.5 text-left transition-colors hover:bg-white/10 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#91c8ff]"
            >
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-400/10 text-emerald-300"
              >
                <BriefcaseBusiness className="size-4" strokeWidth={1.8} />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-200">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-emerald-400"
                  />
                  Currently working at {currentRole.company}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-neutral-100 [overflow-wrap:anywhere]">
                  {currentRole.role}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="ml-1 size-4 shrink-0 text-neutral-300"
              />
            </a>
          )}
          <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-neutral-200 md:justify-start">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {CONFIG.personal.location}
          </p>
          <div className="mt-6 flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
            <ActionButton
              href="/myresumekinshuk.pdf"
              icon={Download}
              primary
              download
            >
              Download resume
            </ActionButton>
            <ActionButton href="#projects-heading" icon={ArrowDown}>
              Explore my work
            </ActionButton>
            <ActionButton href="/blogs" icon={BookOpen}>
              Read my blogs
            </ActionButton>
          </div>
          <ul
            aria-label="Social profiles"
            className="mt-5 grid w-full min-w-0 grid-cols-1 gap-1 min-[340px]:grid-cols-2 sm:flex sm:w-auto sm:flex-wrap sm:justify-center md:justify-start"
          >
            {CONFIG.social.map(({ platform, url, icon: Icon }) => {
              const label =
                Icon === Mail
                  ? "Email"
                  : Icon === Twitter
                    ? "X"
                    : platform === "Github"
                      ? "GitHub"
                      : "LinkedIn";
              const external = !url.startsWith("mailto:");
              return (
                <li key={platform}>
                  <a
                    href={url}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={platform}
                    className={`${TEXT_LINK} justify-center md:justify-start`}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.8}
                    />
                    {label}
                    {external ? (
                      <ArrowUpRight aria-hidden="true" className={LINK_ARROW} />
                    ) : (
                      <ArrowRight aria-hidden="true" className={LINK_ARROW} />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <figure className="row-start-1 mx-auto w-32 max-w-full sm:w-36 md:row-start-auto md:w-full">
          <div className="rounded-full border border-white/15 p-1">
            <div className="aspect-square overflow-hidden rounded-full bg-black/20">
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
                <div className="grid h-full place-items-center text-neutral-200">
                  <UserRound
                    aria-hidden="true"
                    className="size-16"
                    strokeWidth={1.3}
                  />
                </div>
              )}
            </div>
          </div>
          <figcaption className="mt-3 text-center text-xs font-medium text-neutral-200">
            Electrical Engineering graduate
          </figcaption>
        </figure>
      </div>
      <div
        className={`${CARD_SURFACE} mt-6 grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0`}
      >
        {stats.map(({ value, label, Icon }) => (
          <div
            key={label}
            className="flex min-w-0 items-center gap-3 px-4 py-3 sm:px-4 sm:py-4"
          >
            <span className={`${ACCENT_ICON} size-11`}>
              <Icon aria-hidden="true" className="size-5" strokeWidth={2.4} />
            </span>
            <div className="min-w-0">
              <p className="text-xl font-semibold leading-none tabular-nums tracking-tight text-neutral-50">
                {String(value).padStart(2, "0")}
              </p>
              <p className="mt-1 text-sm text-neutral-200">{label}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 max-w-3xl text-center md:text-left">
        {bio.map((paragraph, i) => (
          <p
            key={i}
            className="text-base leading-[1.7] text-neutral-200 [overflow-wrap:anywhere]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </motion.header>
  );
}

/* ── HOME ──────────────────────────────────────────────── */
export default function Home() {
  const reveal = useReveal();
  return (
    <div className="relative isolate min-h-screen min-w-0 bg-black text-neutral-100 scheme-dark  selection:bg-[#355b89] selection:text-white">
      {/* A fixed decorative layer avoids mobile background-attachment issues. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-black bg-[url('/background.png')] bg-cover bg-center bg-no-repeat after:absolute after:inset-0 after:bg-black/70"
      />
      <main className="mx-auto w-full min-w-0 max-w-[1120px] px-4 pb-10 pt-7 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8 lg:pt-14">
        <Hero />
        <div className="mt-12 space-y-12 sm:mt-14 sm:space-y-14 lg:mt-16 lg:space-y-16">
          <section aria-labelledby="projects-heading" className="min-w-0">
            <SectionHeading
              title="Selected projects"
              id="projects-heading"
              icon={FolderOpen}
              eyebrow="Portfolio"
              description="A collection of applications exploring cloud infrastructure, security and applied AI."
            />
            <div className="grid min-w-0 gap-3 sm:gap-4">
              {CONFIG.projects.map((project, index) => (
                <ProjectEntry
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </section>
          <Experience />
          <section aria-labelledby="skills-heading" className="min-w-0">
            <SectionHeading
              title="Skills & tools"
              id="skills-heading"
              icon={Layers3}
              eyebrow="Technology stack"
              description="Explore the tools I use and see how they connect to my projects."
            />
            <SkillsExplorer />
          </section>
          <div className="grid min-w-0 items-stretch gap-10 lg:grid-cols-2 lg:gap-6">
            <Education />
            <Certifications />
          </div>
          <motion.section
            {...reveal}
            aria-labelledby="contact-heading"
            className={`${CARD_SURFACE} px-4 py-6 text-center sm:px-6 sm:py-8`}
          >
            <span className={`${ACCENT_ICON} mx-auto size-12`}>
              <Mail aria-hidden="true" className="size-6" strokeWidth={1.8} />
            </span>
            <h2
              id="contact-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-neutral-50 sm:text-3xl"
            >
              Let&apos;s connect.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-base leading-[1.7] text-neutral-200 [overflow-wrap:anywhere]">
              Get in touch to discuss my work, technology or new opportunities.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:flex-wrap">
              <ActionButton
                href={`mailto:${CONFIG.personal.email}`}
                icon={Mail}
                primary
              >
                Send an email
              </ActionButton>
              <ActionButton href="/blogs" icon={ArrowRight}>
                Explore my writing
              </ActionButton>
            </div>
          </motion.section>
        </div>
        <footer className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:flex-wrap sm:items-center border-t border-white/10 pt-6 text-sm text-neutral-200 sm:mt-14">
          <div>
            <p className="font-medium text-neutral-200">
              Kinshuk Jain © {new Date().getFullYear()}
            </p>
            <p className="mt-1 text-xs">Hand-coded · No templates</p>
          </div>
          <a href="#profile-top" className={TEXT_LINK}>
            Back to top
            <ArrowUp aria-hidden="true" className={LINK_ARROW} />
          </a>
        </footer>
      </main>
    </div>
  );
}
