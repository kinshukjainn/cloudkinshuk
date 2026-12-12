"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Download,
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
  Check,
  Layers3,
  ArrowDown,
  ArrowUp,
  ArrowRight,
  Sparkles,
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

  experience: [
    {
      id: "teamlease-thales",
      role: "Client Service Engineer-I",
      company: "Teamlease (Working for Thales)",
      employmentType: "Working as Contractor in Thales",
      startDate: "2026-11",
      endDate: null,
      description:
        "Gained practical exposure to HSM's , PKI , digital signatures , certficates SSL , Cryptography , encryption and decryption ",
      highlightsTitle: "Expierience",
      highlights: ["Expierence is comming soon"],
      skills: [
        "HSM",
        "Cryptography",
        "Encryption/Decryption",
        "PKI",
        "Digital Signature",
        "SSL Certificate",
        "TSL Handshake",
      ],
    },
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

/* ── DESIGN TOKENS ─────────────────────────────────────────
   Palette modelled on nodejs.org (dark): deep navy surfaces, Node green
   accents and high-contrast text. Every text colour here passes WCAG AA
   on the page background.
     page      #0d121c   card   #111824   code   #0a0e15
     border    #232b38   strong #2f3846
     heading   #ffffff   body   #c9d1d9   muted  #9aa4b2
     green-600 #417e38 (buttons)  green-400 #84ba64 (links)  green-300 #99cc7d */
const CONTAINER = "mx-auto w-full min-w-0 max-w-6xl px-4 sm:px-6 lg:px-8";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84ba64]";
const LINK = `inline-flex items-center gap-1 rounded-sm font-medium text-[#84ba64] underline-offset-4 transition-colors hover:text-[#99cc7d] hover:underline ${FOCUS}`;

// Honeycomb pattern used behind the hero and contact block (static, no animation).
const HEX_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='41.569' height='72' viewBox='0 0 41.569 72'><path d='M20.785 0L41.569 12V36L20.785 48L0 36V12ZM20.785 48V72' fill='none' stroke='rgba(255,255,255,0.07)' stroke-width='1'/></svg>",
)}")`;

function HexBackdrop({ at = "65% 45%" }: { at?: string }) {
  const mask = `radial-gradient(ellipse 60% 60% at ${at}, #000 15%, transparent 72%)`;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: HEX_PATTERN,
          backgroundSize: "41.569px 72px",
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 42% 48% at ${at}, rgba(95,160,78,0.17), transparent 70%)`,
        }}
      />
    </div>
  );
}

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

/* ── CODE PANEL (nodejs.org-style tabbed snippet) ─────────── */
type Lang = "ts" | "sh";
type CodeFile = { label: string; language: string; lang: Lang; code: string };
type TokenKind =
  | "plain"
  | "comment"
  | "keyword"
  | "string"
  | "number"
  | "fn"
  | "prop"
  | "punct"
  | "prompt"
  | "command"
  | "flag";

const TOKEN_CLASS: Record<TokenKind, string> = {
  plain: "text-[#d5dce6]",
  comment: "text-[#7f8ba0]",
  keyword: "text-[#b4a7f5]",
  string: "text-[#a8d89a]",
  number: "text-[#f5b97a]",
  fn: "text-[#7dc8f5]",
  prop: "text-[#e6edf3]",
  punct: "text-[#8b96a8]",
  prompt: "text-[#84ba64]",
  command: "text-[#7dc8f5]",
  flag: "text-[#f5b97a]",
};
const TS_KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "const",
  "let",
  "return",
  "new",
  "await",
  "async",
  "function",
  "type",
  "true",
  "false",
  "null",
]);

function tokenize(
  line: string,
  lang: Lang,
): { text: string; kind: TokenKind }[] {
  if (lang === "sh") {
    if (line.trimStart().startsWith("#"))
      return [{ text: line, kind: "comment" }];
    const match = line.match(/^(\s*)\$(\s+)(\S+)(.*)$/);
    if (!match) return [{ text: line, kind: "plain" }];
    const rest = match[4]
      .split(/(\s+)/)
      .filter(Boolean)
      .map((text) => ({
        text,
        kind: (text.startsWith("-")
          ? "flag"
          : /^["']/.test(text)
            ? "string"
            : "plain") as TokenKind,
      }));
    return [
      { text: match[1], kind: "plain" },
      { text: "$", kind: "prompt" },
      { text: match[2], kind: "plain" },
      { text: match[3], kind: "command" },
      ...rest,
    ];
  }
  const tokens: { text: string; kind: TokenKind }[] = [];
  const pattern =
    /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(line))) {
    const [text, comment, string, number, word, space] = m;
    if (comment) tokens.push({ text, kind: "comment" });
    else if (string) tokens.push({ text, kind: "string" });
    else if (number) tokens.push({ text, kind: "number" });
    else if (word) {
      const next = line.slice(pattern.lastIndex).match(/^\s*(\S)/)?.[1];
      const kind: TokenKind = TS_KEYWORDS.has(word)
        ? "keyword"
        : next === ":"
          ? "prop"
          : next === "("
            ? "fn"
            : "plain";
      tokens.push({ text, kind });
    } else if (space) tokens.push({ text, kind: "plain" });
    else tokens.push({ text, kind: "punct" });
  }
  return tokens;
}

function CodePanel({
  files,
  label,
  minLines = 0,
}: {
  files: CodeFile[];
  label: string;
  minLines?: number;
}) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const baseId = useId();
  const file = files[active] ?? files[0];
  const lines = file.code.split("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(file.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-[#2a3341] bg-[#0a0e15] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      {files.length > 1 && (
        <div
          role="tablist"
          aria-label={label}
          className="flex gap-6 overflow-x-auto border-b border-[#232b38] px-4 [scrollbar-width:none]"
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            const step = event.key === "ArrowRight" ? 1 : -1;
            const next = (active + step + files.length) % files.length;
            setActive(next);
            document.getElementById(`${baseId}-tab-${next}`)?.focus();
          }}
        >
          {files.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.label}
                id={`${baseId}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative shrink-0 rounded-sm py-3 text-sm font-semibold transition-colors ${FOCUS} ${
                  selected
                    ? "text-[#84ba64]"
                    : "text-[#e6edf3] hover:text-white"
                }`}
              >
                {item.label}
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#84ba64]"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
      <div
        id={`${baseId}-panel`}
        role={files.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={
          files.length > 1 ? `${baseId}-tab-${active}` : undefined
        }
        tabIndex={0}
        className={`overflow-x-auto py-4 ${FOCUS} focus-visible:outline-offset-[-2px]`}
        style={{
          minHeight: minLines ? `calc(${minLines} * 1.5rem + 2rem)` : undefined,
        }}
      >
        <pre className="font-mono text-[13px] leading-6">
          <code className="block min-w-max">
            {lines.map((line, i) => (
              <span key={i} className="flex">
                <span
                  aria-hidden="true"
                  className="w-12 shrink-0 select-none pr-4 text-right text-[#4f5b6d]"
                >
                  {i + 1}
                </span>
                <span className="whitespace-pre pr-6">
                  {tokenize(line, file.lang).map((token, j) => (
                    <span key={j} className={TOKEN_CLASS[token.kind]}>
                      {token.text}
                    </span>
                  ))}
                  {line === "" && " "}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-[#232b38] px-4 py-2.5">
        <span className="text-sm text-[#c9d1d9]">{file.language}</span>
        <button
          type="button"
          onClick={copy}
          className={`inline-flex items-center gap-1.5 rounded-md border border-[#2f3846] bg-[#161d28] px-2.5 py-1.5 text-xs font-medium text-[#e6edf3] transition-colors hover:border-[#3d4757] hover:bg-[#1c2532] ${FOCUS}`}
        >
          {copied ? (
            <Check aria-hidden="true" className="size-3.5 text-[#84ba64]" />
          ) : (
            <Code2 aria-hidden="true" className="size-3.5" />
          )}
          <span aria-live="polite">
            {copied ? "Copied" : "Copy to clipboard"}
          </span>
        </button>
      </div>
    </div>
  );
}

/* ── SHARED COMPONENTS ─────────────────────────────────── */
function TechnologyIcon({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const { logo, Icon, color, light, mono } = techVisual(name);
  return (
    <span
      aria-hidden="true"
      className={`grid size-5 shrink-0 place-items-center rounded ${light && logo && !failed ? "bg-neutral-100" : "bg-transparent"}`}
    >
      {logo && !failed ? (
        // Remote SVG/PNG brand marks are served as-is, so no remotePatterns config is needed.
        <Image
          src={logo}
          alt=""
          width={16}
          height={16}
          unoptimized
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`size-3.5 object-contain ${mono ? "brightness-0 invert" : ""}`}
        />
      ) : (
        <Icon className={`size-3.5 ${color}`} strokeWidth={2} />
      )}
    </span>
  );
}

type ButtonVariant = "glow" | "solid" | "outline" | "link";
const BUTTON_STYLES: Record<ButtonVariant, string> = {
  // The "Get Node.js®" button: tinted green with a soft glow.
  glow: "min-h-12 justify-center rounded-md border border-[#3e7a35] bg-[linear-gradient(180deg,rgba(95,160,78,0.28),rgba(65,126,56,0.14))] px-5 py-3 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_40px_-12px_rgba(95,160,78,0.6)] hover:border-[#5fa04e] hover:bg-[linear-gradient(180deg,rgba(95,160,78,0.38),rgba(65,126,56,0.2))]",
  // The "Windows Installer (.msi)" download button.
  solid:
    "min-h-11 justify-center rounded-md bg-[#417e38] px-4 py-2.5 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:bg-[#4b9141]",
  outline:
    "min-h-11 justify-center rounded-md border border-[#2f3846] bg-[#0d121c]/70 px-4 py-2.5 font-semibold text-white hover:border-[#4a5566] hover:bg-[#151c27]",
  link: "min-h-11 px-0.5 py-2 font-medium text-[#84ba64] underline-offset-4 hover:text-[#99cc7d] hover:underline",
};

function ActionButton({
  href,
  children,
  icon: Icon,
  variant = "link",
  external = false,
  download = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ElementType;
  variant?: ButtonVariant;
  external?: boolean;
  download?: boolean;
  className?: string;
}) {
  const classes = `group inline-flex min-w-0 max-w-full items-center gap-2 text-sm leading-snug transition-colors duration-150 motion-reduce:transition-none ${FOCUS} ${BUTTON_STYLES[variant]} ${className}`;
  const TrailingIcon = external
    ? ArrowUpRight
    : download
      ? null
      : href.startsWith("#")
        ? ArrowDown
        : ArrowRight;
  const content = (
    <>
      {Icon && Icon !== TrailingIcon && (
        <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
      )}
      <span className="min-w-0 break-words">{children}</span>
      {TrailingIcon && (
        <TrailingIcon
          aria-hidden="true"
          className="size-4 shrink-0 opacity-80 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
          strokeWidth={2}
        />
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </>
  );
  return external ||
    download ||
    href.startsWith("mailto:") ||
    href.startsWith("#") ? (
    <a
      href={href}
      className={classes}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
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
    <div className="mb-10 max-w-3xl min-w-0">
      <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#84ba64]">
        <Icon aria-hidden="true" className="size-3.5" strokeWidth={2.2} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 scroll-mt-24 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-7 text-[#aab4c3] sm:text-lg sm:leading-8">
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
          className={`inline-flex min-w-0 max-w-full items-center gap-1.5 break-words rounded-md border border-[#262f3d] bg-[#111824] text-[13px] font-medium leading-relaxed text-[#d5dce6] ${logos ? "py-1 pl-1.5 pr-2.5" : "px-2.5 py-1"}`}
        >
          {logos && <TechnologyIcon name={item} />}
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

// Select-style chip, echoing the "v26.15.0 LTS / Windows / fnm" selectors on nodejs.org.
function Chip({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "green" | "blue";
}) {
  const tones = {
    neutral: "border-[#2f3846] bg-[#0a0e15] text-white",
    green: "border-[#3e7a35] bg-[#417e38]/20 text-[#c2e4b0]",
    blue: "border-[#245b8f] bg-[#0b4a80]/30 text-[#a9d2f7]",
  };
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/* ── DATA HELPERS ──────────────────────────────────────── */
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

// The same source of truth powers the hero, the code panel and the career timeline.
function getExperienceEntries(): ExperienceEntry[] {
  return [...CONFIG.experience].sort((a, b) => {
    const currentFirst =
      Number(b.endDate === null) - Number(a.endDate === null);
    return currentFirst || b.startDate.localeCompare(a.startDate);
  });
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

const GROUPS = [
  {
    key: "Cloud & DevOps",
    label: "Cloud & DevOps",
    alias: "cloud",
    Icon: Cloud,
  },
  {
    key: "Frontend & Build",
    label: "Frontend",
    alias: "frontend",
    Icon: Code2,
  },
  {
    key: "Database & Authentication",
    label: "Data & Auth",
    alias: "data",
    Icon: Database,
  },
  { key: "AI Tools I use", label: "AI tools", alias: "ai", Icon: BrainCircuit },
  {
    key: "Version Control & Tools",
    label: "Developer tools",
    alias: "tools",
    Icon: Terminal,
  },
] as const;
type SkillGroup = (typeof GROUPS)[number]["key"];

function heroSnippets(): CodeFile[] {
  const current = getExperienceEntries().find(
    (entry) => entry.endDate === null,
  );
  const edu = CONFIG.education;
  const q = (value: string) => JSON.stringify(value);
  const shortName = (skill: string) =>
    skill.replace(/\s*\(.*?\)\s*/g, "").trim();
  const github = CONFIG.social.find((s) => s.url.includes("github"))?.url;
  const linkedin = CONFIG.social.find((s) => s.url.includes("linkedin"))?.url;
  const x = CONFIG.social.find((s) => s.url.includes("x.com"))?.url;

  return [
    {
      label: "About me",
      language: "TypeScript",
      lang: "ts",
      code: [
        "// whoami.ts",
        'import { engineer } from "@kinshuk/profile";',
        "",
        "const kinshuk = engineer({",
        `  name: "Kinshuk Jain",`,
        current ? `  role: ${q(current.role)},` : null,
        current ? `  company: ${q(current.company)},` : null,
        `  location: ${q(CONFIG.personal.location)},`,
        `  degree: ${q(`B.Tech, ${edu.field}`)},`,
        '  focus: ["cloud", "security", "full-stack"],',
        "});",
        "",
        "// building secure, cloud-native systems",
        "kinshuk.ship();",
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
    },
    {
      label: "Experience",
      language: "TypeScript",
      lang: "ts",
      code: [
        "// experience.ts (newest first)",
        "export const experience = [",
        ...getExperienceEntries().flatMap((entry) => [
          "  {",
          `    role: ${q(entry.role)},`,
          `    company: ${q(entry.company)},`,
          `    period: ${q(`${formatExperienceDate(entry.startDate)} – ${entry.endDate ? formatExperienceDate(entry.endDate) : "Present"}`)},`,
          "  },",
        ]),
        "];",
      ].join("\n"),
    },
    {
      label: "Tech stack",
      language: "TypeScript",
      lang: "ts",
      code: [
        "// stack.ts",
        "export const stack = {",
        ...GROUPS.map(({ key, alias }) => {
          const skills = CONFIG.skills[key];
          const shown = skills
            .slice(0, 3)
            .map((s) => q(shortName(s)))
            .join(", ");
          const more =
            skills.length > 3 ? ` // +${skills.length - 3} more` : "";
          return `  ${alias}: [${shown}],${more}`;
        }),
        "};",
        "",
        "// the full, searchable list is further down",
      ].join("\n"),
    },
    {
      label: "Projects",
      language: "TypeScript",
      lang: "ts",
      code: [
        "// projects.ts",
        "export const projects = [",
        ...CONFIG.projects.map(
          (p) =>
            `  { name: ${q(projectName(p))}, status: ${q(p.status)}, year: ${q(p.year)} },`,
        ),
        "];",
        "",
        `// ${CONFIG.projects.filter((p) => p.status === "Live").length} of ${CONFIG.projects.length} are live right now`,
      ].join("\n"),
    },
    {
      label: "Contact",
      language: "Shell",
      lang: "sh",
      code: [
        "# Say hello",
        `$ mail ${CONFIG.personal.email}`,
        "",
        "# Follow the work",
        github ? `$ open ${github}` : null,
        linkedin ? `$ open ${linkedin}` : null,
        x ? `$ open ${x}` : null,
        "",
        "# Grab the resume",
        "$ curl -O /myresumekinshuk.pdf",
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
    },
  ];
}

function projectSnippet(project: Project): CodeFile {
  const q = (value: string) => JSON.stringify(value);
  const stackLines: string[] = [];
  for (let i = 0; i < project.technologies.length; i += 3) {
    stackLines.push(
      `    ${project.technologies
        .slice(i, i + 3)
        .map(q)
        .join(", ")},`,
    );
  }
  return {
    label: `${projectId(project)}.config.ts`,
    language: "TypeScript",
    lang: "ts",
    code: [
      `// ${projectId(project)}.config.ts`,
      "export const project = {",
      `  name: ${q(projectName(project))},`,
      `  type: ${q(project.type)},`,
      `  status: ${q(project.status)},`,
      `  year: ${q(project.year)},`,
      "  stack: [",
      ...stackLines,
      "  ],",
      project.links.repo ? `  repo: ${q(project.links.repo)},` : null,
      "};",
    ]
      .filter((line): line is string => line !== null)
      .join("\n"),
  };
}

/* ── HERO ──────────────────────────────────────────────── */
function Hero() {
  const [profileOk, setProfileOk] = useState(true);
  const [tagline, summary] = CONFIG.personal.bio;
  const currentRole = getExperienceEntries().find(
    (entry) => entry.endDate === null,
  );
  const liveCount = CONFIG.projects.filter((p) => p.status === "Live").length;

  return (
    <header id="profile-top" className="relative isolate scroll-mt-24">
      <HexBackdrop />
      <div className={`${CONTAINER} pb-16 pt-6 sm:pb-20 sm:pt-8 lg:pb-28`}>
        {currentRole && (
          <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 rounded-md bg-[#417e38] px-3 py-2 text-sm leading-relaxed text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <span className="rounded bg-[#2b5525] px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider">
              Now
            </span>
            <span className="min-w-0">
              Working as{" "}
              <strong className="font-semibold">{currentRole.role}</strong> at{" "}
              {currentRole.company}.
            </span>
            <a
              href={`#experience-${currentRole.id}`}
              className={`rounded-sm font-semibold underline underline-offset-4 hover:no-underline ${FOCUS} focus-visible:outline-white`}
            >
              View role
            </a>
          </p>
        )}

        <div className="mt-12 grid min-w-0 items-center gap-12 sm:mt-16 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-[#1c2532] ring-1 ring-[#2f3846] ring-offset-2 ring-offset-[#0d121c]">
                {profileOk ? (
                  <Image
                    src="/profile.jpg"
                    alt="Kinshuk Jain"
                    fill
                    sizes="56px"
                    loading="eager"
                    fetchPriority="high"
                    onError={() => setProfileOk(false)}
                    className="object-cover"
                  />
                ) : (
                  <span className="grid h-full place-items-center text-[#9aa4b2]">
                    <UserRound
                      aria-hidden="true"
                      className="size-7"
                      strokeWidth={1.5}
                    />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  Electrical Engineering graduate
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-[#9aa4b2]">
                  <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                  {CONFIG.personal.location}
                </p>
              </div>
            </div>

            <h1 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Kinshuk Jain
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#e6edf3] sm:text-xl sm:leading-9">
              {tagline} <span className="text-[#c9d1d9]">{summary}</span>
            </p>

            <div className="mt-9 grid max-w-md gap-3">
              <ActionButton
                href="/myresumekinshuk.pdf"
                icon={Download}
                variant="glow"
                download
                className="text-base"
              >
                Download resume
              </ActionButton>
              <a
                href="#projects-heading"
                className={`flex flex-col items-center justify-center rounded-md border border-[#2f3846] bg-[#0d121c]/70 px-4 py-3 text-center transition-colors hover:border-[#4a5566] hover:bg-[#151c27] ${FOCUS}`}
              >
                <span className="text-base font-semibold text-white">
                  Explore my work
                </span>
                <span className="mt-0.5 text-xs font-medium text-[#aab4c3]">
                  {CONFIG.projects.length} projects · {liveCount} live in
                  production
                </span>
              </a>
            </div>

            <div className="mt-7 max-w-md">
              <ul
                aria-label="Social profiles"
                className="flex flex-wrap justify-center gap-2.5"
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
                        title={label}
                        aria-label={
                          external ? `${label} (opens in a new tab)` : label
                        }
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className={`grid size-11 place-items-center rounded-md border border-[#2a3341] bg-[#0d121c] text-[#d5dce6] transition-colors hover:border-[#3e7a35] hover:bg-[#121a14] hover:text-white ${FOCUS}`}
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-[18px]"
                          strokeWidth={1.8}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-center text-sm leading-relaxed text-[#9aa4b2]">
                Find me on GitHub, LinkedIn and X, or{" "}
                <a href={`mailto:${CONFIG.personal.email}`} className={LINK}>
                  send an email
                </a>
                .
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <CodePanel
              files={heroSnippets()}
              label="Profile snippets"
              minLines={14}
            />
            <p className="mt-5 text-center text-sm leading-relaxed text-[#c9d1d9]">
              Learn more about how I build things in my{" "}
              <Link href="/blogs" className={LINK}>
                blog posts
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ── ABOUT ─────────────────────────────────────────────── */
function About() {
  const [, , ...bio] = CONFIG.personal.bio;
  const stats = [
    {
      value: CONFIG.projects.length,
      label: "Projects built",
      Icon: FolderOpen,
    },
    {
      value: CONFIG.projects.filter((p) => p.status === "Live").length,
      label: "Live in production",
      Icon: Globe,
    },
    {
      value: CERTIFICATIONS.length,
      label: CERTIFICATIONS.length === 1 ? "Certification" : "Certifications",
      Icon: ShieldCheck,
    },
  ];
  return (
    <section
      aria-labelledby="about-heading"
      className="border-t border-[#1f2733] py-16 sm:py-20"
    >
      <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading
            title="Engineering, from circuits to the cloud"
            id="about-heading"
            icon={Sparkles}
            eyebrow="About"
          />
          <div className="-mt-4 space-y-4">
            {bio.map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-8 text-[#c9d1d9] sm:text-lg sm:leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <ul className="grid min-w-0 grid-cols-1 gap-3 self-end sm:grid-cols-3 lg:grid-cols-1">
          {stats.map(({ value, label, Icon }) => (
            <li
              key={label}
              className="flex items-center gap-4 rounded-lg border border-[#232b38] bg-[#111824] px-5 py-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-md border border-[#3e7a35] bg-[#417e38]/15 text-[#99cc7d]">
                <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-2xl font-semibold leading-none tabular-nums text-white">
                  {String(value).padStart(2, "0")}
                </p>
                <p className="mt-1.5 text-sm text-[#aab4c3]">{label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── PROJECTS ──────────────────────────────────────────── */
function fileName(path: string) {
  return path.split("/").pop() || path;
}

function ProjectPreview({
  images,
  title,
  host,
}: {
  images: string[];
  title: string;
  host: string | null;
}) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const baseId = useId();
  const total = images.length;
  if (!total) return null;
  const current = images[index];
  const go = (step: number) => setIndex((i) => (i + step + total) % total);

  return (
    <figure
      aria-label={`${title} screenshots`}
      className="min-w-0 overflow-hidden rounded-lg border border-[#2a3341] bg-[#0a0e15] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
      onKeyDown={(event) => {
        if (total < 2) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
      }}
    >
      <div
        role="tablist"
        aria-label={`${title} screenshots`}
        className="flex gap-6 overflow-x-auto border-b border-[#232b38] px-4 [scrollbar-width:none]"
      >
        {images.map((image, i) => {
          const selected = i === index;
          return (
            <button
              key={image}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              onClick={() => setIndex(i)}
              className={`relative shrink-0 rounded-sm py-3 text-sm font-semibold transition-colors ${FOCUS} ${
                selected ? "text-[#84ba64]" : "text-[#e6edf3] hover:text-white"
              }`}
            >
              {fileName(image)}
              {selected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#84ba64]"
                />
              )}
            </button>
          );
        })}
      </div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        className="relative aspect-video bg-[#0a0e15]"
      >
        {failed.includes(current) ? (
          <div className="grid h-full place-content-center justify-items-center gap-2 text-sm text-[#9aa4b2]">
            <Code2 aria-hidden="true" className="size-5" />
            Preview unavailable
          </div>
        ) : (
          <Image
            key={current}
            src={current}
            alt={`${title} screenshot ${index + 1}`}
            fill
            sizes="(min-width: 1152px) 540px, (min-width: 1024px) 46vw, 100vw"
            onError={() =>
              setFailed((items) =>
                items.includes(current) ? items : [...items, current],
              )
            }
            className="object-contain"
          />
        )}
      </div>
      <figcaption className="flex min-w-0 items-center justify-between gap-3 border-t border-[#232b38] px-4 py-2">
        <span className="min-w-0 truncate text-sm text-[#c9d1d9]">
          {host ?? "Screenshots"}
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <span
            aria-live="polite"
            className="mr-1 font-mono text-xs tabular-nums text-[#9aa4b2]"
          >
            {index + 1} / {total}
          </span>
          {total > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                aria-controls={`${baseId}-panel`}
                onClick={() => go(-1)}
                className={`grid size-9 place-items-center rounded-md border border-[#2f3846] bg-[#161d28] text-[#e6edf3] transition-colors hover:bg-[#1c2532] ${FOCUS}`}
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                aria-controls={`${baseId}-panel`}
                onClick={() => go(1)}
                className={`grid size-9 place-items-center rounded-md border border-[#2f3846] bg-[#161d28] text-[#e6edf3] transition-colors hover:bg-[#1c2532] ${FOCUS}`}
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

const PROJECT_ICONS = [HardDrive, BrainCircuit, ShieldCheck];

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  const Icon = PROJECT_ICONS[index] ?? FolderOpen;
  const titleId = useId();
  const live = project.status === "Live";
  const host = project.links.live ? new URL(project.links.live).host : null;

  return (
    <article
      id={projectId(project)}
      aria-labelledby={titleId}
      className="grid min-w-0 scroll-mt-24 items-start gap-8 border-t border-[#1f2733] pt-12 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-12"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-md border border-[#3e7a35] bg-[#417e38]/15 text-[#99cc7d]">
            <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9aa4b2]">
            Project {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3
          id={titleId}
          className="mt-5 break-words text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl"
        >
          {project.title}
        </h3>

        <dl className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#c9d1d9]">
          <div className="flex items-center gap-2">
            <dt>Year</dt>
            <dd>
              <Chip>{project.year}</Chip>
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <dt>Type</dt>
            <dd>
              <Chip>{project.type}</Chip>
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <dt>Status</dt>
            <dd>
              <Chip tone={live ? "green" : "blue"}>
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${live ? "bg-[#84ba64]" : "bg-[#6cb0ef]"}`}
                />
                {project.status}
              </Chip>
            </dd>
          </div>
        </dl>

        <div className="mt-5 space-y-4 break-words text-base leading-7 text-[#c9d1d9]">
          {project.description.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <p className="mb-3 mt-7 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9aa4b2]">
          Built with
        </p>
        <Tags items={project.technologies} />

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {project.links.live && (
            <ActionButton
              href={project.links.live}
              icon={ExternalLink}
              variant="solid"
              external
            >
              Open {projectName(project)}
            </ActionButton>
          )}
          {project.links.repo && (
            <ActionButton
              href={project.links.repo}
              icon={Github}
              variant={project.links.live ? "outline" : "solid"}
              external
            >
              Source code
            </ActionButton>
          )}
        </div>
      </div>

      <div className="min-w-0">
        {project.images.length > 0 ? (
          <ProjectPreview
            images={project.images}
            title={project.title}
            host={host}
          />
        ) : (
          <CodePanel
            files={[projectSnippet(project)]}
            label={`${project.title} config`}
          />
        )}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="border-t border-[#1f2733] py-16 sm:py-20"
    >
      <SectionHeading
        title="Selected projects"
        id="projects-heading"
        icon={FolderOpen}
        eyebrow="Portfolio"
        description="A collection of applications exploring cloud infrastructure, security and applied AI."
      />
      <div className="grid min-w-0 gap-12">
        {CONFIG.projects.map((project, index) => (
          <ProjectEntry key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

/* ── EXPERIENCE ────────────────────────────────────────── */
function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const current = entry.endDate === null;
  const titleId = useId();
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
    <li className="group relative min-w-0 pb-8 pl-8 last:pb-0 sm:pl-10">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[7px] top-6 w-px bg-[#232b38] group-last:hidden"
      />
      <span
        aria-hidden="true"
        className={`absolute left-0 top-6 size-[15px] rounded-full border-2 ${
          current
            ? "border-[#84ba64] bg-[#417e38] shadow-[0_0_0_4px_rgba(95,160,78,0.18)]"
            : "border-[#4a5566] bg-[#0d121c]"
        }`}
      />

      <article
        id={`experience-${entry.id}`}
        aria-labelledby={titleId}
        className={`min-w-0 scroll-mt-24 rounded-lg border bg-[#111824] p-5 sm:p-7 ${
          current ? "border-[#2f4a2c]" : "border-[#232b38]"
        }`}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <Chip tone={current ? "green" : "neutral"}>
            {current ? (
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#84ba64]"
              />
            ) : (
              <CheckCircle2 aria-hidden="true" className="size-3.5" />
            )}
            {status}
          </Chip>
          <Chip tone="blue">{entry.employmentType}</Chip>
        </div>

        <h3
          id={titleId}
          className="mt-5 break-words text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl"
        >
          {entry.role}
        </h3>
        <p className="mt-1 break-words text-base font-semibold text-[#84ba64]">
          {entry.company}
        </p>
        {hasFullName && (
          <p className="mt-0.5 break-words text-sm leading-relaxed text-[#aab4c3]">
            {entry.companyFullName}
          </p>
        )}

        <div className="mt-4 flex min-w-0 flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#aab4c3]">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
            <time dateTime={entry.startDate}>
              {formatExperienceDate(entry.startDate)}
            </time>
            <span aria-hidden="true">–</span>
            {entry.endDate === null ? (
              <span className="text-[#99cc7d]">Present</span>
            ) : (
              <time dateTime={entry.endDate}>
                {formatExperienceDate(entry.endDate)}
              </time>
            )}
          </span>
          {entry.location && (
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 break-words">{entry.location}</span>
            </span>
          )}
        </div>

        {entry.description && (
          <p className="mt-5 break-words text-base leading-7 text-[#c9d1d9]">
            {entry.description}
          </p>
        )}
        {!!entry.highlights?.length && (
          <>
            <h4 className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9aa4b2]">
              {entry.highlightsTitle ?? "Key responsibilities & contributions"}
            </h4>
            <ul className="mt-3 list-disc space-y-2 break-words pl-5 text-base leading-7 text-[#c9d1d9] marker:text-[#84ba64]">
              {entry.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </>
        )}
        {!!entry.skills?.length && (
          <div className="mt-6">
            <Tags items={entry.skills} logos={false} />
          </div>
        )}
        {links.length > 0 && (
          <div className="mt-6 flex flex-col gap-1 border-t border-[#232b38] pt-3 sm:flex-row sm:flex-wrap sm:gap-5">
            {links.map((link, index) => (
              <ActionButton
                key={`${link.href}-${index}`}
                href={link.href}
                icon={link.download ? Download : undefined}
                external={link.external ?? /^https?:\/\//i.test(link.href)}
                download={link.download}
              >
                {link.label}
              </ActionButton>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}

function Experience() {
  const entries = getExperienceEntries();
  if (!entries.length) return null;
  return (
    <section
      aria-labelledby="experience-heading"
      className="border-t border-[#1f2733] py-16 sm:py-20"
    >
      <SectionHeading
        title="Experience"
        id="experience-heading"
        icon={BriefcaseBusiness}
        eyebrow="Career journey"
        description="Professional experience, internships and career milestones."
      />
      <ol className="min-w-0 max-w-4xl">
        {entries.map((entry) => (
          <ExperienceItem key={entry.id} entry={entry} />
        ))}
      </ol>
    </section>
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
    skills: CONFIG.skills[group.key] as string[],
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
  const filters = [
    { key: "all" as const, label: "All", Icon: Layers3, size: total },
    ...groups.map(({ key, label, Icon, skills }) => ({
      key,
      label,
      Icon,
      size: skills.length,
    })),
  ];

  return (
    <div className="min-w-0">
      <div className="min-w-0 overflow-hidden rounded-lg border border-[#2a3341] bg-[#0a0e15]">
        <div className="p-4 sm:p-5">
          <label
            htmlFor={searchId}
            className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9aa4b2]"
          >
            Find a technology
          </label>
          <div className="flex min-w-0 items-center gap-2 rounded-md border border-[#2f3846] bg-[#111824] pl-3.5 pr-1 transition-colors focus-within:border-[#5fa04e] focus-within:ring-1 focus-within:ring-[#5fa04e] motion-reduce:transition-none">
            <Search
              aria-hidden="true"
              className="size-4 shrink-0 text-[#9aa4b2]"
            />
            <input
              id={searchId}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or purpose…"
              className="min-h-12 w-full min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-[#8591a3]"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className={`grid size-10 shrink-0 place-items-center rounded-md text-[#c9d1d9] transition-colors hover:bg-white/5 hover:text-white ${FOCUS}`}
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>
        </div>
        <div
          role="group"
          aria-label="Technology filters"
          className="flex gap-6 overflow-x-auto border-t border-[#232b38] px-4 sm:px-5 [scrollbar-width:none]"
        >
          {filters.map(({ key, label, Icon, size }) => {
            const active = selected === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(key)}
                className={`relative inline-flex shrink-0 items-center gap-2 rounded-sm py-3.5 text-sm font-semibold transition-colors ${FOCUS} ${
                  active ? "text-[#84ba64]" : "text-[#e6edf3] hover:text-white"
                }`}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                {label}
                <span
                  className={`font-mono text-xs font-medium ${active ? "text-[#84ba64]" : "text-[#9aa4b2]"}`}
                >
                  {size}
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 rounded-full bg-[#84ba64]"
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-[#232b38] px-4 py-2.5 text-sm sm:px-5">
          <span className="text-[#c9d1d9]">Technology index</span>
          <span
            role="status"
            className="font-mono text-xs leading-5 tabular-nums text-[#9aa4b2]"
          >
            {count} of {total} technologies
          </span>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-6 min-w-0 rounded-lg border border-[#232b38] bg-[#111824] px-4 py-12 text-center sm:px-6">
          <p className="text-lg font-semibold text-white">
            No matching technologies.
          </p>
          <p className="mt-2 text-sm text-[#aab4c3]">
            Try another keyword or category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelected("all");
            }}
            className={`mt-5 inline-flex min-h-11 items-center justify-center rounded-md border border-[#2f3846] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#4a5566] hover:bg-[#151c27] ${FOCUS}`}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {results.map((group) => (
            <section key={group.key} className="min-w-0" aria-label={group.key}>
              <h3 className="mb-4 flex min-w-0 items-center gap-2.5 text-lg font-semibold text-white">
                <group.Icon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#84ba64]"
                />
                <span className="min-w-0 break-words">{group.key}</span>
                <span className="ml-auto rounded-md border border-[#2f3846] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-[#aab4c3]">
                  {group.skills.length}
                </span>
              </h3>
              <dl className="grid min-w-0 grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.skills.map((skill) => {
                  const references = projectReferences(skill);
                  return (
                    <div
                      key={skill}
                      className="flex min-w-0 flex-col rounded-lg border border-[#232b38] bg-[#111824] p-4 transition-colors hover:border-[#36414f] motion-reduce:transition-none sm:p-5"
                    >
                      <dt className="flex min-w-0 items-center gap-2.5 text-[15px] font-semibold leading-snug text-white">
                        <TechnologyIcon name={skill} />
                        <span className="min-w-0 break-words">{skill}</span>
                      </dt>
                      <dd className="mt-2 flex flex-1 flex-col break-words text-sm leading-6 text-[#aab4c3]">
                        {SKILL_PURPOSE[skill] ?? ""}
                        {references.length > 0 && (
                          <span className="mt-auto flex flex-wrap items-center gap-x-3 pt-3">
                            <span className="font-mono text-xs text-[#9aa4b2]">
                              Used in
                            </span>
                            {references.map((project) => (
                              <a
                                key={project.id}
                                href={`#${project.id}`}
                                className={`${LINK} min-h-8 text-sm`}
                              >
                                {project.name}
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="size-3.5 shrink-0"
                                />
                              </a>
                            ))}
                          </span>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function Skills() {
  return (
    <section
      aria-labelledby="skills-heading"
      className="border-t border-[#1f2733] py-16 sm:py-20"
    >
      <SectionHeading
        title="Skills & tools"
        id="skills-heading"
        icon={Layers3}
        eyebrow="Technology stack"
        description="Explore the tools I use and see how they connect to my projects."
      />
      <SkillsExplorer />
    </section>
  );
}

/* ── EDUCATION & CERTIFICATIONS ────────────────────────── */
function Education() {
  const edu = CONFIG.education;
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
      <article className="flex min-w-0 flex-1 flex-col rounded-lg border border-[#232b38] bg-[#111824] p-5 sm:p-7">
        <span className="grid size-11 shrink-0 place-items-center rounded-md border border-[#3e7a35] bg-[#417e38]/15 text-[#99cc7d]">
          <GraduationCap
            aria-hidden="true"
            className="size-5"
            strokeWidth={1.9}
          />
        </span>
        <h3 className="mt-5 break-words text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl">
          {edu.institution}
        </h3>
        <p className="mt-2 text-base font-semibold text-[#84ba64]">
          {edu.degree} in {edu.field}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#aab4c3]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {edu.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
            {edu.period}
          </span>
        </div>
        <p className="mt-4 break-words text-base leading-7 text-[#c9d1d9]">
          {edu.description}
        </p>
        <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row sm:flex-wrap">
          <ActionButton
            href="/2200910200015.pdf"
            icon={Download}
            variant="solid"
            download
          >
            Download PDC
          </ActionButton>
          <ActionButton
            href="/degreecertificate.pdf"
            icon={Download}
            variant="outline"
            download
          >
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
          <article
            key={cert.verifyUrl}
            className="flex min-w-0 flex-1 flex-col rounded-lg border border-[#232b38] bg-[#111824] p-5 sm:p-7"
          >
            {cert.logo && (
              <Image
                src={cert.logo}
                alt={`${cert.issuer} certification badge`}
                width={96}
                height={96}
                sizes="(min-width: 640px) 80px, 72px"
                className="size-[72px] shrink-0 rounded-md object-contain sm:size-20"
              />
            )}
            <h3 className="mt-5 break-words text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl">
              {cert.title}
            </h3>
            <p className="mt-2 font-mono text-xs leading-relaxed text-[#aab4c3]">
              {cert.issuer} · Issued {cert.issued}
            </p>
            <div className="mt-5">
              <Tags items={cert.skills} logos={false} />
            </div>
            <div className="mt-auto pt-7">
              <ActionButton
                href={cert.verifyUrl}
                icon={ShieldCheck}
                variant="outline"
                external
              >
                Verify credential
              </ActionButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ── CONTACT & FOOTER ──────────────────────────────────── */
function Contact() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden border-t border-[#1f2733]"
    >
      <HexBackdrop at="50% 50%" />
      <div className={`${CONTAINER} py-20 text-center sm:py-28`}>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#84ba64]">
          Get in touch
        </p>
        <h2
          id="contact-heading"
          className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
        >
          Let&apos;s connect.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-[#c9d1d9] sm:text-lg sm:leading-8">
          Get in touch to discuss my work, technology or new opportunities.
        </p>
        <div className="mx-auto mt-9 grid max-w-md gap-3 sm:max-w-lg sm:grid-cols-2">
          <ActionButton
            href={`mailto:${CONFIG.personal.email}`}
            icon={Mail}
            variant="glow"
          >
            Send an email
          </ActionButton>
          <ActionButton href="/blogs" variant="outline" className="min-h-12">
            Explore my writing
          </ActionButton>
        </div>
        <p className="mt-5 font-mono text-xs text-[#9aa4b2]">
          {CONFIG.personal.email}
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#1f2733] bg-[#0a0e15]">
      <div
        className={`${CONTAINER} flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between`}
      >
        <div>
          <p className="text-sm font-semibold text-white">
            © {new Date().getFullYear()} Kinshuk Jain
          </p>
          <p className="mt-1 font-mono text-xs text-[#9aa4b2]">
            Hand-coded · No templates
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {CONFIG.social
            .filter(({ url }) => !url.startsWith("mailto:"))
            .map(({ platform, url }) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-sm text-[#c9d1d9] transition-colors hover:text-white ${FOCUS}`}
              >
                {url.includes("github")
                  ? "GitHub"
                  : url.includes("linkedin")
                    ? "LinkedIn"
                    : "X"}
              </a>
            ))}
          <a href="#profile-top" className={LINK}>
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ── HOME ──────────────────────────────────────────────── */
export default function Home() {
  return (
    <div
      className={` relative isolate min-h-screen min-w-0 bg-[#0d121c] text-[#c9d1d9] antialiased scheme-dark selection:bg-[#417e38] selection:text-white`}
    >
      <main>
        <Hero />
        <div className={CONTAINER}>
          <About />
          <Projects />
          <Experience />
          <Skills />
          <div className="grid min-w-0 items-stretch gap-14 border-t border-[#1f2733] py-16 sm:py-20 lg:grid-cols-2 lg:gap-8">
            <Education />
            <Certifications />
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
