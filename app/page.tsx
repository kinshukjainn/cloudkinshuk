import Image from "next/image";
import Link from "next/link";
import PixelName from "./components/PixelName";

// Rebuilds this page at most once a day, so the year in the footer stays right.
export const revalidate = 86400;

/* ---------- Content ---------- */

const EMAIL = "kinshuk25jan04@gmail.com";
const RESUME = "/myresumekinshuk.pdf";

type Job = {
  role: string;
  company: string;
  companyUrl?: string;
  type: string;
  dates: string;
  summary: string[];
  skills?: string[];
  highlightsTitle?: string;
  highlights?: string[];
  link?: { label: string; href: string };
};

type Project = {
  name: string;
  type: string;
  year: string;
  status: "Live" | "Completed" | "Completing";
  description: string[];
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
};

const jobs: Job[] = [
  {
    role: "Client Service Engineer I",
    company: "Thales",
    companyUrl: "https://www.thalesgroup.com",
    type: "contract via TeamLease",
    dates: "Nov 2026 – Present",
    summary: [
      "I work on the customer side of Thales data-security products, helping customers and partners who rely on encryption and cryptographic key management to protect sensitive data.",
      "So far that has meant getting hands-on with hardware security modules (HSMs), public key infrastructure, digital signatures, SSL/TLS certificates and the TLS handshake, and the encryption and decryption workflows built on top of them.",
    ],
    skills: [
      "Hardware security modules (HSM)",
      "Public key infrastructure (PKI)",
      "Digital signatures",
      "SSL/TLS certificates",
      "TLS handshake",
      "Encryption and decryption",
    ],
  },
  {
    role: "Electrical Engineering Intern",
    company: "Uttar Pradesh Power Transmission Corporation Limited (UPPTCL)",
    type: "internship",
    dates: "Jul – Aug 2025",
    summary: [
      "Practical exposure to high-voltage power transmission infrastructure and the operation of electrical substations across Uttar Pradesh.",
    ],
    highlightsTitle: "What I worked around",
    highlights: [
      "Operation, monitoring and maintenance of 132 kV and 220 kV extra-high-voltage substations.",
      "Substation layouts, single-line diagrams (SLDs), and power flow through key electrical equipment.",
      "How transmission networks carry bulk power from generating stations and interstate networks to distribution substations.",
    ],
    link: { label: "Read about the internship", href: "/blogs/upptcl-exp" },
  },
];

const projects: Project[] = [
  {
    name: "Opaque",
    type: "Personal password manager",
    year: "2025–26",
    status: "Live",
    description: [
      "A password vault built around end-to-end encryption, with authentication kept separate from decryption. The master key stays in the browser, so the server only ever stores encrypted vault data it cannot read.",
    ],
    technologies: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Clerk",
      "Neon (PostgreSQL)",
      "SQL",
      "Amazon Route 53",
      "AWS Amplify",
    ],
    liveUrl: "https://opaque.cloudkinshuk.in",
    repoUrl: "https://github.com/kinshukjainn/opaque",
  },
  {
    name: "Kosha",
    type: "Personal cloud storage",
    year: "2026",
    status: "Live",
    description: [
      "A private cloud drive for uploading, organising and managing files. Files live in Amazon S3, metadata in Neon, and access is gated by Clerk authentication.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Amazon S3",
      "Neon (PostgreSQL)",
      "Clerk",
      "AWS Amplify",
    ],
    liveUrl: "https://kosha.cloudkinshuk.in",
    repoUrl: "https://github.com/kinshukjainn/pvtcldstrg",
  },
  {
    name: "Mscada",
    type: "AI-powered fault detection",
    year: "2025–26",
    status: "Completed",
    description: [
      "A fault-detection system for power transmission lines and transformers. It reads real-time sensor data alongside historical patterns to flag anomalies and predict equipment failures before they take down part of the grid.",
      "Built with Next.js 16 and OpenAI's open-weight 120B model served through Amazon Bedrock, with AWS Lambda for compute and Plotly.js for the charts.",
    ],
    technologies: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Plotly.js",
      "Amazon Bedrock",
      "AWS Lambda",
      "Amazon Route 53",
      "AWS Amplify",
    ],
    repoUrl: "https://github.com/kinshukjainn/m-scada",
  },
  {
    name: "Writingpad (Open Source)",
    type: "Markdown-based note-taking app",
    year: "2026",
    status: "Completing",
    description: [
      "A local-first Markdown notebook that runs entirely in the browser, with no account and no backend. It has a live split preview, wiki-style links with backlinks, full-text search with tags, and a version history with line-by-line diffs.",
      "Built with Next.js 16, React 19 and TypeScript. Notes are saved in IndexedDB and can be locked with a passphrase, which encrypts them with AES-256-GCM through the browser's Web Crypto API. Open source under the Apache 2.0 license.",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "IndexedDB",
      "Web Crypto API",
      "react-markdown",
    ],
    repoUrl: "https://github.com/kinshukjainn/writingpad",
  },
];

const skills = [
  {
    group: "Security",
    items: [
      "HSMs",
      "PKI",
      "digital signatures",
      "SSL/TLS certificates",
      "TLS handshake",
      "symmetric and asymmetric encryption",
      "AWS IAM",
    ],
  },
  {
    group: "Cloud",
    items: ["AWS", "Amplify", "S3", "Lambda", "Route 53", "Bedrock", "Docker"],
  },
  {
    group: "Frontend",
    items: [
      "Next.js",
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
    ],
  },
  {
    group: "Data and auth",
    items: ["PostgreSQL", "SQL", "Neon", "Supabase", "Clerk"],
  },
  {
    group: "Everyday tools",
    items: ["Git", "VS Code", "Claude", "Gemini", "ChatGPT"],
  },
];

const facts = [
  { label: "Focus", value: "HSM, PKI, key management, cloud security" },
  { label: "Stack", value: "AWS, Next.js, TypeScript, PostgreSQL" },
  { label: "Based in", value: "Ghaziabad, India (IST, UTC+05:30)" },
];

/* ---------- Styles ---------- */

// Change the page width here. Layouts follow the width of this column, not the
// screen, so any value works (the old page used max-w-3xl).
const SHELL = "mx-auto w-full max-w-5xl px-6 lg:px-8";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400";

// Radius steps down with size: panels 3xl, buttons and tags full.
const PANEL = "rounded-3xl border border-black bg-gray-800";
const LINK = `rounded-md text-blue-400 underline decoration-blue-400/40 underline-offset-4 transition-colors hover:text-blue-300 hover:decoration-blue-300 ${FOCUS}`;

const BUTTON = `inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${FOCUS}`;
const PRIMARY = `${BUTTON} bg-white text-slate-950 hover:bg-slate-200`;
const TINTED = `${BUTTON} bg-blue-400/15 text-blue-300 ring-1 ring-inset ring-blue-400/40 hover:bg-blue-400/25 hover:text-blue-200`;
const SOFT = `${BUTTON} bg-gray-700 text-white hover:bg-gray-600`;

/* ---------- Shared pieces ---------- */

const ICONS = {
  external: "M7 17 17 7M9 7h8v8",
  download: "M12 4v11M7 10.5l5 5 5-5M5 20h14",
  mail: "M5.5 5.5h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM4 7.5l8 6 8-6",
  forward: "M5 12h14M13 6l6 6-6 6",
  up: "M12 19V5M6 11l6-6 6 6",
} as const;

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

// Picks the right kind of link: another site, a download, or a page here.
function SmartLink({
  href,
  className = LINK,
  download = false,
  children,
}: {
  href: string;
  className?: string;
  download?: boolean;
  children: React.ReactNode;
}) {
  if (/^https?:/.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("/") && !download) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} download={download || undefined} className={className}>
      {children}
    </a>
  );
}

function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-4 pt-16 @3xl:pt-20"
    >
      <h2
        id={`${id}-title`}
        className="text-2xl font-bold tracking-tight text-white @3xl:text-[1.75rem]"
      >
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-[65ch] leading-7">{intro}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

// A job, a degree or a certificate, with its dates beside it on wide screens.
function Entry({
  dates,
  title,
  subtitle,
  children,
}: {
  dates: string;
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`${PANEL} grid gap-x-8 gap-y-2 p-5 @xl:p-7 @3xl:grid-cols-[10rem_minmax(0,1fr)]`}
    >
      <p className="text-sm leading-7 text-slate-400">{dates}</p>
      <div className="min-w-0">
        <h3 className="text-xl leading-7 font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-400">{subtitle}</p>
        <div className="mt-4 max-w-[68ch] space-y-4 leading-7">{children}</div>
      </div>
    </article>
  );
}

// Tags sit into the panel and buttons sit on top of it, so they don't look alike.
function Tags({ label, items }: { label: string; items: string[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-gray-900/70 px-3 py-1 text-[13px] leading-5 text-slate-300"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

const STATUS_COLORS: Record<Project["status"], string> = {
  Live: "bg-emerald-400/10 text-emerald-400",
  Completing: "bg-sky-400/10 text-sky-400",
  Completed: "bg-amber-400/10 text-amber-400",
};

/* ---------- Sections ---------- */

function Hero() {
  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
        <div className="flex min-w-0 items-center gap-4">
          <Image
            src="/profile.jpg"
            alt="Kinshuk Jain"
            width={64}
            height={64}
            className="size-16 shrink-0 rounded-full object-cover ring-1 ring-black"
          />
          <p className="text-sm leading-6 text-slate-400">
            Client Service Engineer at Thales
          </p>
        </div>

        <nav aria-label="Main" className="flex flex-wrap gap-2">
          <SmartLink href="/blogs" className={SOFT}>
            Blog
          </SmartLink>
          <SmartLink href="https://github.com/kinshukjainn" className={SOFT}>
            GitHub
          </SmartLink>
          <SmartLink href="https://x.com/realkinshuk004" className={SOFT}>
            X
          </SmartLink>
        </nav>
      </div>

      <PixelName className="mt-16 sm:mt-20" />

      <p className="mt-12 max-w-[24em] text-[clamp(1.5rem,1.1rem+2vw,2.5rem)] leading-tight font-medium tracking-tight text-balance text-white sm:mt-14">
        I work on the security side of software: how data gets encrypted, who
        holds the keys, and how two machines decide to trust each other.
      </p>

      <p className="mt-6 max-w-[62ch] text-lg leading-8 text-slate-400">
        Right now that means hardware security modules, PKI and key management
        at Thales. Before that it was 132 kV substations, and in between, a few
        apps of my own on AWS. I write about what I build on my{" "}
        <SmartLink href="/blogs">blog</SmartLink>.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <SmartLink href={`mailto:${EMAIL}`} className={PRIMARY}>
          <Icon name="mail" /> Email me
        </SmartLink>
        <SmartLink href={RESUME} download className={SOFT}>
          <Icon name="download" /> Download resume
        </SmartLink>
      </div>

      <dl className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-black bg-black @3xl:grid-cols-3">
        {facts.map(({ label, value }) => (
          <div key={label} className="bg-gray-800 px-5 py-4 @xl:px-7 @xl:py-5">
            <dt className="text-sm leading-6 text-slate-400">{label}</dt>
            <dd className="mt-0.5 leading-7 text-slate-200">{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-5">
        {jobs.map((job) => (
          <Entry
            key={job.role}
            dates={job.dates}
            title={job.role}
            subtitle={
              <>
                {job.companyUrl ? (
                  <SmartLink href={job.companyUrl}>{job.company}</SmartLink>
                ) : (
                  job.company
                )}
                , {job.type}
              </>
            }
          >
            {job.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {job.skills && (
              <Tags
                label={`Skills used at ${job.company}`}
                items={job.skills}
              />
            )}

            {job.highlights && (
              <div>
                <p className="text-sm font-semibold text-white">
                  {job.highlightsTitle}
                </p>
                <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-slate-500">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {job.link && (
              <SmartLink href={job.link.href} className={SOFT}>
                {job.link.label} <Icon name="forward" />
              </SmartLink>
            )}
          </Entry>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Four side projects, all deployed on AWS. Two are live in production, and one is deployed but still being completed. Security comes first in each one: what the server is allowed to see, and what it is not."
    >
      <div className="grid gap-5 @3xl:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className={`${PANEL} flex min-w-0 flex-col p-5 @xl:p-7`}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
              <span className="text-slate-400">{project.year}</span>
              <span
                className={`flex items-center gap-2 rounded-full px-3 py-1 leading-5 font-medium ${STATUS_COLORS[project.status]}`}
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                {project.status}
              </span>
            </div>

            <h3 className="mt-3 text-xl leading-7 font-semibold text-white">
              {project.name}
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              {project.type}
            </p>

            <div className="mt-4 mb-5 space-y-4 leading-7">
              {project.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <Tags
              label={`Built with, ${project.name}`}
              items={project.technologies}
            />

            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {project.liveUrl && (
                <SmartLink href={project.liveUrl} className={TINTED}>
                  {project.liveUrl.replace("https://", "")}
                  <Icon name="external" />
                </SmartLink>
              )}
              {project.repoUrl && (
                <SmartLink href={project.repoUrl} className={SOFT}>
                  Source on GitHub <Icon name="external" />
                </SmartLink>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-px overflow-hidden rounded-3xl border border-black bg-black @xl:grid-cols-2 @3xl:grid-cols-3">
        {skills.map((skill) => (
          // The first group is the longest, so it takes two columns.
          <div
            key={skill.group}
            className="bg-gray-800 px-5 py-4 @xl:px-7 @xl:py-5 @xl:first:col-span-2"
          >
            <dt className="font-semibold text-white">{skill.group}</dt>
            <dd className="mt-1 leading-7">{skill.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education and certification">
      <div className="space-y-5">
        <Entry
          dates="2022–2026"
          title="B.Tech in Electrical Engineering"
          subtitle="JSS Academy of Technical Education, Noida"
        >
          <p>
            Studying how electrical systems work, fail and evolve shaped how I
            think about software. Outside the syllabus I taught myself cloud
            computing and web development, which is where the projects above
            came from.
          </p>
          <div className="flex flex-wrap gap-2">
            <SmartLink href="/2200910200015.pdf" download className={SOFT}>
              <Icon name="download" /> Provisional degree certificate (PDF)
            </SmartLink>
            <SmartLink href="/degreecertificate.pdf" download className={SOFT}>
              <Icon name="download" /> DigiLocker-verified copy (PDF)
            </SmartLink>
          </div>
        </Entry>

        <Entry
          dates="Sep 2026"
          title="AWS Certified Cloud Practitioner"
          subtitle="Amazon Web Services"
        >
          <p>
            Covers cloud concepts, core AWS services, and billing and pricing.
          </p>
          <SmartLink
            href="https://www.credly.com/badges/f42e01a4-b2d6-4069-8038-db78a81c81b5/public_url"
            className={SOFT}
          >
            Verify on Credly <Icon name="external" />
          </SmartLink>
        </Entry>
      </div>
    </Section>
  );
}

function Contact() {
  const [user, domain] = EMAIL.split("@");
  return (
    <Section id="contact" title="Contact">
      <div className={`${PANEL} p-5 @xl:p-7`}>
        <a
          href={`mailto:${EMAIL}`}
          className={`rounded-md text-[clamp(1.125rem,0.7rem+2.2vw,1.875rem)] leading-snug font-medium tracking-tight text-white underline decoration-slate-500 decoration-1 underline-offset-8 transition-colors hover:decoration-blue-400 ${FOCUS}`}
        >
          {user}
          <wbr />@{domain}
        </a>
        <p className="mt-5 max-w-[65ch] leading-7">
          The quickest way to reach me is email. I&apos;m happy to talk about
          applied cryptography, PKI, cloud security, or anything I&apos;ve built
          here. My{" "}
          <SmartLink href={RESUME} download>
            resume
          </SmartLink>{" "}
          has the short version.
        </p>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className={`${SHELL} mt-16 pb-10`}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-700 pt-6 text-sm leading-6 text-slate-400">
        <p>
          © {new Date().getFullYear()} Kinshuk Jain. Hand-coded, no templates.
        </p>
        <a href="#top" className={SOFT}>
          Back to top <Icon name="up" />
        </a>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip bg-gray-900 text-slate-300 antialiased scheme-dark selection:bg-blue-400/30 selection:text-white"
    >
      <main className={`${SHELL} pt-10 sm:pt-16`}>
        {/* Layouts inside respond to this box, not to the screen. */}
        <div className="@container">
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
