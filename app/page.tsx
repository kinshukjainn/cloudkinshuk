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
    status:
      "Completed an internship at UPPTCL (Uttar Pradesh Power Transmission Corporation Limited), where I gained hands-on experience in power systems and transmission network operations.",
  },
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
      "PostgresSQL",
      "SQL",
      "Clerk",
    ],
    "AI Tools I use": ["Gemini", "Claude", "Chat GPT"],
    "Version Control & Tools": ["Git Terminal", "VS Code"],
  },
  projects: [
    {
      title: "Kosha : Your Personal Cloud Storage Platform",
      year: "2026",
      status: "Live",
      type: "Cloud Storage Platform",
      images: ["/koshaimageone.png", "/koshasigninpage.png"],
      description: [
        "Kosha is a personal cloud storage platform built with React, TypeScript, Tailwind CSS, and Nextjs as the framework, and NeonDB, AWS S3, Clerk Auth on the backend. It allows users to upload, manage, and organize their files in a secure and user-friendly interface.",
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
      title: "Mscada : AI-Powered Fault Detection System",
      year: "2025-26",
      status: "Completed",
      type: "AI Tool",
      images: [],
      description: [
        "An AI-powered Fault Detection System designed to identify and analyze faults in power transmission lines and transformers. Enhances reliability in power grid monitoring by leveraging machine learning models to predict equipment failures.",
        "Built with Next.js 16 and integrated with Open AI OSS Model 120b parameters. Processes real-time sensor data and historical patterns to detect anomalies.",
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
      title: "Opaque : Your personal Password manager",
      year: "2025-26",
      status: "Live",
      type: "Security Tool",
      images: ["/opaqueimageone.png", "/opaquedashboard.png"],
      description: [
        "Opaque is a modern, end-to-end encrypted password vault engineered for absolute privacy. By strictly separating authentication from decryption, your master key never leaves your browser's local memory. Say goodbye to cloud vulnerabilities and hello to a private ecosystem where the server remains a blind gatekeeper never a reader.",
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
    color: "text-[#f6b86b]",
    light: true,
  },
  amplify: {
    logo: awsIcon("FrontEndWebMobile/Amplify"),
    Icon: Workflow,
    color: "text-[#ffad66]",
  },
  s3: {
    logo: awsIcon("Storage/SimpleStorageService"),
    Icon: HardDrive,
    color: "text-[#9bda90]",
  },
  lambda: {
    logo: awsIcon("Compute/Lambda"),
    Icon: Zap,
    color: "text-[#ffb36b]",
  },
  route53: {
    logo: awsIcon("NetworkingContentDelivery/Route53"),
    Icon: Globe,
    color: "text-[#c4b5fd]",
  },
  bedrock: {
    logo: awsIcon("ArtificialIntelligence/Bedrock"),
    Icon: BrainCircuit,
    color: "text-[#9dd7ff]",
  },
  iam: {
    logo: awsIcon("SecurityIdentityCompliance/IdentityandAccessManagement"),
    Icon: ShieldCheck,
    color: "text-[#fda4af]",
  },
  docker: {
    logo: devicon("docker/docker-original"),
    Icon: Boxes,
    color: "text-[#60a5fa]",
  },
  vite: {
    logo: devicon("vitejs/vitejs-original"),
    Icon: Zap,
    color: "text-[#c4b5fd]",
  },
  react: {
    logo: devicon("react/react-original"),
    Icon: Code2,
    color: "text-[#67e8f9]",
  },
  next: {
    logo: devicon("nextjs/nextjs-original"),
    Icon: Code2,
    color: "text-[#f4f4f5]",
    light: true,
  },
  typescript: {
    logo: devicon("typescript/typescript-original"),
    Icon: Code2,
    color: "text-[#60a5fa]",
  },
  tailwind: {
    logo: devicon("tailwindcss/tailwindcss-original"),
    Icon: Code2,
    color: "text-[#67e8f9]",
  },
  reacticons: {
    logo: devicon("react/react-original"),
    Icon: Code2,
    color: "text-[#67e8f9]",
  },
  lucide: { Icon: Zap, color: "text-[#fda4af]" },
  router: {
    logo: devicon("reactrouter/reactrouter-original"),
    Icon: Workflow,
    color: "text-[#fda4af]",
    light: true,
  },
  neon: {
    logo: simpleIcon("neon"),
    Icon: Database,
    color: "text-[#6ee7b7]",
    mono: true,
  },
  supabase: {
    logo: devicon("supabase/supabase-original"),
    Icon: Database,
    color: "text-[#6ee7b7]",
  },
  postgres: {
    logo: devicon("postgresql/postgresql-original"),
    Icon: Database,
    color: "text-[#93c5fd]",
  },
  sql: { Icon: Database, color: "text-[#93c5fd]" },
  clerk: {
    logo: simpleIcon("clerk"),
    Icon: KeyRound,
    color: "text-[#c4b5fd]",
    mono: true,
  },
  gemini: {
    logo: simpleIcon("googlegemini"),
    Icon: BrainCircuit,
    color: "text-[#93c5fd]",
    mono: true,
  },
  claude: {
    logo: simpleIcon("claude"),
    Icon: BrainCircuit,
    color: "text-[#fdba74]",
    mono: true,
  },
  chatgpt: {
    logo: simpleIcon("openai"),
    mono: true,
    Icon: BrainCircuit,
    color: "text-[#a7f3d0]",
  },
  git: {
    logo: devicon("git/git-original"),
    Icon: Terminal,
    color: "text-[#fdba74]",
  },
  vscode: {
    logo: devicon("vscode/vscode-original"),
    Icon: Code2,
    color: "text-[#60a5fa]",
  },
  plotly: {
    logo: devicon("plotly/plotly-original"),
    Icon: ChartNoAxesCombined,
    color: "text-[#c4b5fd]",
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
  if (key.includes("cloud")) return { Icon: Cloud, color: "text-[#93c5fd]" };
  return { Icon: Code2, color: "text-[#a1a1aa]" };
}

function TechnologyIcon({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const { logo, Icon, color, light, mono } = techVisual(name);
  return (
    <span
      aria-hidden="true"
      className={`grid size-6 shrink-0 place-items-center rounded-full ${light && logo && !failed ? "bg-zinc-100" : ""}`}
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

function Tags({ items }: { items: string[] }) {
  return (
    <ul role="list" className="flex min-w-0 flex-wrap items-start gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full border-0 bg-[#242422] py-1.5 pl-2 pr-3 text-[13px] font-medium leading-snug text-zinc-200"
        >
          <TechnologyIcon name={item} />
          <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ title, id }: { title: string; id: string }) {
  return (
    <h2
      id={id}
      className="mb-8 text-center text-[clamp(1.85rem,3.2vw,2.5rem)] header-font font-semibold leading-tight tracking-[-0.035em] text-zinc-100 sm:mb-12"
    >
      {title}
    </h2>
  );
}

/* A single button component keeps every action the same height, padding and icon alignment.
   All styles are direct Tailwind utilities, not custom CSS variables. */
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
  const content = (
    <>
      <Icon
        aria-hidden="true"
        className="size-[20px] shrink-0"
        strokeWidth={3}
      />
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
    </>
  );
  const className = `inline-flex min-h-12 w-full min-w-0 items-center justify-center gap-2 rounded-2xl px-4 py-2 text-center text-sm font-bold leading-snug transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 motion-safe:active:scale-[0.98] ${primary ? "bg-[#e9b978] text-[#17130d] hover:bg-[#f5cc96]" : "border border-[#3b3a37] bg-[#20201e] text-zinc-100 hover:border-[#68635a] hover:bg-[#2a2926]"}`;
  if (external || download) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download || undefined}
        className={className}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

function ProjectBanner({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const galleryId = useId();
  const total = images.length;
  if (!total) return null;
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);
  return (
    <div
      role="region"
      aria-label={`${title} previews`}
      aria-roledescription={total > 1 ? "carousel" : undefined}
      className="w-full min-w-0"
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
        className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#30302d]"
      >
        {!failed.includes(images[index]) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={images[index]}
            src={images[index]}
            alt={`${title} preview ${index + 1}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed((items) => [...items, images[index]])}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="grid h-full place-content-center justify-items-center gap-2 px-4 text-center text-sm text-zinc-400">
            <Code2 aria-hidden="true" className="size-8" strokeWidth={3} />
            Preview unavailable
          </div>
        )}
      </div>
      {total > 1 && (
        <div className="mt-3 flex min-w-0 flex-wrap items-center justify-between gap-2">
          <div
            className="flex min-w-0 items-center gap-1"
            aria-label="Select preview"
          >
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                aria-controls={galleryId}
                onClick={() => setIndex(i)}
                className="grid size-11 shrink-0 place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <span
                  className={`h-1.5 w-5 rounded-full transition-colors ${index === i ? "bg-[#e9b978]" : "bg-zinc-700"}`}
                />
              </button>
            ))}
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <span
              aria-live="polite"
              className="mr-1 text-xs tabular-nums text-zinc-400"
            >
              {index + 1} / {total}
            </span>
            <button
              type="button"
              aria-label="Previous image"
              aria-controls={galleryId}
              onClick={prev}
              className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[#3b3a37] bg-[#20201e] text-zinc-100 transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              aria-controls={galleryId}
              onClick={next}
              className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[#3b3a37] bg-[#20201e] text-zinc-100 transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const isLive = project.status.toLowerCase() === "live";
  const hasImages = project.images.length > 0;
  const titleId = useId();
  return (
    <article
      aria-labelledby={titleId}
      className="grid w-full min-w-0 gap-x-10 gap-y-6 py-9 first:pt-0 last:pb-0 sm:py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start"
    >
      <div className={`min-w-0 ${hasImages ? "" : "lg:col-span-2"}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-medium text-zinc-400">
          {!hasImages && (
            <BrainCircuit
              aria-hidden="true"
              className="size-5 shrink-0 text-[#e9b978]"
              strokeWidth={1.6}
            />
          )}
          <span>{project.type}</span>
          <span
            aria-hidden="true"
            className="size-1 shrink-0 rounded-full bg-zinc-600"
          />
          <span className="tabular-nums">{project.year}</span>
          <span
            className={`inline-flex items-center gap-1.5 ${isLive ? "text-emerald-300" : "text-zinc-400"}`}
          >
            <span
              aria-hidden="true"
              className={`size-1.5 shrink-0 rounded-full ${isLive ? "bg-emerald-400" : "bg-zinc-500"}`}
            />
            {project.status}
          </span>
        </div>
        <h3
          id={titleId}
          className="mt-3 max-w-[48ch] text-[clamp(1.4rem,2.5vw,1.95rem)] font-semibold leading-[1.25] tracking-[-0.025em] text-zinc-100 [overflow-wrap:anywhere]"
        >
          {project.title}
        </h3>
        <div className="mt-4 max-w-[75ch] space-y-3 text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
          {project.description.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
      {hasImages && (
        <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <ProjectBanner images={project.images} title={project.title} />
        </div>
      )}
      <div
        className={`min-w-0 ${hasImages ? "lg:col-start-1" : "lg:col-span-2"}`}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.09em] text-zinc-400">
          Technologies
        </p>
        <Tags items={project.technologies} />
        <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-2.5 min-[380px]:max-w-[24rem] min-[380px]:grid-cols-2">
          {project.links.live && (
            <ActionButton
              href={project.links.live}
              icon={ExternalLink}
              primary
              external
            >
              Live project
            </ActionButton>
          )}
          {project.links.repo && (
            <ActionButton href={project.links.repo} icon={Github} external>
              GitHub repo
            </ActionButton>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [profileOk, setProfileOk] = useState(true);
  const [tagline, ...bio] = CONFIG.personal.bio;
  return (
    <div className="min-h-screen bg-[#10100f] text-zinc-200 antialiased selection:bg-[#e9b978] selection:text-[#17130d]">
      <div className=" bg-linear-to-b from-green-900 to-[#10100f]">
        <header className="mx-auto grid w-full max-w-[1160px] min-w-0 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-16 md:grid-cols-[minmax(0,1fr)_200px] lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16 lg:px-10 lg:py-20">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-emerald-400"
              />
              Open to opportunities
            </div>
            <h1 className="mt-4 text-[clamp(2.5rem,6vw,4.5rem)] header-font font-semibold leading-[1.06] tracking-[-0.05em] text-zinc-50 [overflow-wrap:anywhere]">
              Kinshuk Jain
            </h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-zinc-400 sm:text-base">
              <MapPin
                aria-hidden="true"
                className="size-[18px] shrink-0 text-[#e9b978]"
              />
              {CONFIG.personal.location}
            </p>
            <div className="mt-6 max-w-[72ch] space-y-3">
              <p className="text-[clamp(1.25rem,2.4vw,1.7rem)] font-medium leading-snug tracking-[-0.02em] text-zinc-100">
                {tagline}
              </p>
              {bio.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[1.75] text-zinc-300 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-7 grid w-full max-w-[24rem] grid-cols-1 gap-2.5 min-[440px]:grid-cols-2">
              <ActionButton
                href="/myresumekinshuk.pdf"
                icon={Download}
                primary
                download
              >
                Download Resume
              </ActionButton>
              <ActionButton href="/blogs" icon={BookOpen}>
                Read my Blogs
              </ActionButton>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {CONFIG.social.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.platform}
                    title={s.platform}
                    className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[#3b3a37] bg-[#20201e] text-white transition-colors hover:bg-[#302b23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={2.3}
                    />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="row-start-1 w-full max-w-[152px] sm:max-w-[176px] md:row-start-auto md:max-w-none">
            <div className="aspect-square overflow-hidden rounded-2xl border border-[#534638] bg-[#20201e]">
              {profileOk ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/profile.jpg"
                  alt="Kinshuk Jain"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                  onError={() => setProfileOk(false)}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="grid h-full place-items-center text-zinc-500"
                >
                  <UserRound className="size-25" strokeWidth={2.5} />
                </div>
              )}
            </div>
          </div>
        </header>
      </div>

      <main className="mx-auto w-full max-w-[1160px] min-w-0 px-4 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-10">
        <div className="space-y-16 sm:space-y-24">
          <section aria-labelledby="projects-heading" className="min-w-0">
            <SectionHeading title="Projects" id="projects-heading" />
            <div className="divide-y divide-[#30302d]">
              {CONFIG.projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </section>

          <section aria-labelledby="skills-heading" className="min-w-0">
            <SectionHeading title="Skills & Tools" id="skills-heading" />
            <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
              {Object.entries(CONFIG.skills).map(([category, skills], i) => (
                <article
                  key={category}
                  className={`min-w-0 rounded-2xl border border-[#30302d] bg-[#181816] p-5 sm:p-6 ${i === 4 ? "md:col-span-2 lg:col-span-3" : i === 3 ? "lg:col-span-3" : "lg:col-span-2"}`}
                >
                  <h3 className="mb-4 text-lg font-semibold leading-snug tracking-tight text-zinc-100 [overflow-wrap:anywhere]">
                    {category}
                  </h3>
                  <Tags items={skills} />
                </article>
              ))}
            </div>
          </section>

          <div className="grid min-w-0 items-stretch gap-16 lg:grid-cols-2 lg:gap-10">
            <section
              aria-labelledby="experience-heading"
              className="flex min-w-0 flex-col"
            >
              <SectionHeading title="Experience" id="experience-heading" />
              <article className="flex min-w-0 flex-1 flex-col border-t border-[#30302d] pt-6">
                <div className="flex items-center gap-3 text-sm font-medium text-zinc-400">
                  <BriefcaseBusiness
                    aria-hidden="true"
                    className="size-6 shrink-0 text-[#e9b978]"
                    strokeWidth={1.7}
                  />
                  Internship
                </div>
                <h3 className="mt-3 text-[clamp(1.25rem,2vw,1.55rem)] font-semibold leading-snug tracking-tight text-zinc-100 [overflow-wrap:anywhere]">
                  UPPTCL — Uttar Pradesh Power Transmission Corporation Limited
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Jul 2025 – Aug 2025
                </p>
                <p className="mt-4 text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
                  Gained practical exposure to the operation, monitoring, and
                  maintenance of 132 kV and 220 kV extra-high-voltage (EHV)
                  substations, understanding their role in transmitting bulk
                  electrical power from generating stations and the interstate
                  transmission network to distribution substations across Uttar
                  Pradesh. Studied substation layouts, single-line diagrams
                  (SLDs), and power flow through key equipment.
                </p>
                <div className="mt-auto w-full max-w-[24rem] pt-6">
                  <div className="grid grid-cols-1 min-[380px]:grid-cols-2">
                    <ActionButton href="/blogs/upptcl-exp" icon={ArrowUpRight}>
                      Read more
                    </ActionButton>
                  </div>
                </div>
              </article>
            </section>
            <section
              aria-labelledby="education-heading"
              className="flex min-w-0 flex-col"
            >
              <SectionHeading title="Education" id="education-heading" />
              <article className="flex min-w-0 flex-1 flex-col border-t border-[#30302d] pt-6">
                <div className="flex items-center gap-3 text-sm font-medium text-zinc-400">
                  <GraduationCap
                    aria-hidden="true"
                    className="size-6 shrink-0 text-[#e9b978]"
                    strokeWidth={1.7}
                  />
                  Degree
                </div>
                <h3 className="mt-3 text-[clamp(1.25rem,2vw,1.55rem)] font-semibold leading-snug tracking-tight text-zinc-100 [overflow-wrap:anywhere]">
                  {CONFIG.education.institution}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {CONFIG.education.location} · {CONFIG.education.period}
                </p>
                <p className="mt-4 text-base font-medium leading-relaxed text-zinc-200">
                  {CONFIG.education.degree} in {CONFIG.education.field}
                </p>
                <p className="mt-2 text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
                  {CONFIG.education.description}
                </p>
                <div className="mt-auto grid w-full min-w-0 grid-cols-1 gap-2.5 pt-6 min-[520px]:grid-cols-2">
                  <ActionButton
                    href="/2200910200015.pdf"
                    icon={Download}
                    download
                  >
                    Download PDC
                  </ActionButton>
                  <ActionButton
                    href="/degreecertificate.pdf"
                    icon={Download}
                    download
                  >
                    DigiLocker verified PDC
                  </ActionButton>
                </div>
              </article>
            </section>
          </div>

          <section aria-labelledby="certifications-heading" className="min-w-0">
            <SectionHeading
              title="Certifications"
              id="certifications-heading"
            />
            <div className="grid gap-4">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.verifyUrl}
                  className="grid min-w-0 items-start gap-5 rounded-2xl border border-[#30302d] bg-[#181816] p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-6 lg:grid-cols-[auto_minmax(0,1fr)_190px] lg:items-center"
                >
                  {cert.logo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cert.logo}
                      alt={`${cert.issuer} logo`}
                      loading="lazy"
                      className="size-20 rounded-xl object-cover sm:size-24"
                    />
                  )}
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold leading-snug tracking-tight text-zinc-100 [overflow-wrap:anywhere]">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {cert.issuer} · Issued {cert.issued}
                    </p>
                    <div className="mt-4">
                      <Tags items={cert.skills} />
                    </div>
                  </div>
                  <div className="w-full min-w-0 max-w-[13rem] sm:col-start-2 lg:col-start-auto">
                    <ActionButton
                      href={cert.verifyUrl}
                      icon={ArrowUpRight}
                      external
                    >
                      Verify credential
                    </ActionButton>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
        <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-[#30302d] pt-6 text-sm leading-relaxed text-zinc-400 sm:mt-24">
          <span>Kinshuk Jain © {new Date().getFullYear()}</span>
          <span>Hand-coded · No templates</span>
        </footer>
      </main>
    </div>
  );
}
