"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* ── TYPES ──────────────────────────────────────────────── */
type SocialLink = { label: string; handle: string; url: string };

type Certification = {
  title: string;
  issuer: string;
  issued: string;
  skills: string[];
  verifyUrl: string;
};

type Project = {
  name: string;
  type: string;
  year: string;
  status: "Live" | "Completed";
  description: string[];
  technologies: string[];
  links: { live: string | null; repo: string | null };
};

// Dates use YYYY-MM (e.g. 2026-11). A null end date means an ongoing role.
type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  companyFullName?: string;
  companyUrl?: string;
  via?: string; // employer of record for contract roles
  employmentType: string;
  location?: string;
  startDate: string;
  endDate: string | null;
  summary: string[];
  highlightsTitle?: string;
  highlights?: string[];
  skills?: string[];
  links?: { label: string; href: string; download?: boolean }[];
};

/* ── CONFIGURATION ──────────────────────────────────────── */
const CONFIG = {
  personal: {
    name: "Kinshuk Jain",
    email: "kinshuk25jan04@gmail.com",
    location: "Ghaziabad, India",
    timezone: "IST (UTC+05:30)",
    avatar: "/profile.jpg",
    resume: "/myresumekinshuk.pdf",
    blog: "/blogs",
    focus: ["HSM", "PKI", "key management", "cloud security"],
    stack: ["AWS", "Next.js", "TypeScript", "PostgreSQL"],
  },

  social: [
    {
      label: "GitHub",
      handle: "kinshukjainn",
      url: "https://github.com/kinshukjainn",
    },
    {
      label: "LinkedIn",
      handle: "kinshukjainn",
      url: "https://linkedin.com/in/kinshukjainn/",
    },
    {
      label: "X",
      handle: "@realkinshuk004",
      url: "https://x.com/realkinshuk004",
    },
  ] satisfies SocialLink[],

  experience: [
    {
      id: "thales",
      role: "Client Service Engineer I",
      company: "Thales",
      companyUrl: "https://www.thalesgroup.com",
      via: "TeamLease",
      employmentType: "Contract",
      startDate: "2026-11",
      endDate: null,
      summary: [
        "I work on the customer side of Thales data-security products, helping customers and partners who rely on encryption and cryptographic key management to protect sensitive data.",
        "So far that has meant getting hands-on with hardware security modules (HSMs), public key infrastructure, digital signatures, SSL/TLS certificates and the TLS handshake, and the encryption and decryption workflows built on top of them.",
      ],
      skills: [
        "hardware security modules (HSM)",
        "public key infrastructure (PKI)",
        "digital signatures",
        "SSL/TLS certificates",
        "TLS handshake",
        "encryption and decryption",
      ],
    },
    {
      id: "upptcl",
      role: "Electrical Engineering Intern",
      company: "UPPTCL",
      companyFullName: "Uttar Pradesh Power Transmission Corporation Limited",
      employmentType: "Internship",
      startDate: "2025-07",
      endDate: "2025-08",
      summary: [
        "Practical exposure to high-voltage power transmission infrastructure and the operation of electrical substations across Uttar Pradesh.",
      ],
      highlightsTitle: "What I worked around",
      highlights: [
        "Operation, monitoring and maintenance of 132 kV and 220 kV extra-high-voltage substations.",
        "Substation layouts, single-line diagrams (SLDs), and power flow through key electrical equipment.",
        "How transmission networks carry bulk power from generating stations and interstate networks to distribution substations.",
      ],
      links: [
        { label: "Read about the internship", href: "/blogs/upptcl-exp" },
      ],
    },
  ] satisfies ExperienceEntry[],

  projects: [
    {
      name: "Opaque",
      type: "personal password manager",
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
      links: {
        live: "https://opaque.cloudkinshuk.in",
        repo: "https://github.com/kinshukjainn/opaque",
      },
    },
    {
      name: "Kosha",
      type: "personal cloud storage",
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
      links: {
        live: "https://kosha.cloudkinshuk.in",
        repo: "https://github.com/kinshukjainn/pvtcldstrg",
      },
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
      links: { live: null, repo: "https://github.com/kinshukjainn/m-scada" },
    },
  ] satisfies Project[],

  skills: [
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
      items: [
        "AWS",
        "Amplify",
        "S3",
        "Lambda",
        "Route 53",
        "Bedrock",
        "Docker",
      ],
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
  ],

  education: {
    degree: "B.Tech in Electrical Engineering",
    institution: "JSS Academy of Technical Education",
    location: "Noida",
    period: "2022–2026",
    description:
      "Studying how electrical systems work, fail and evolve shaped how I think about software. Outside the syllabus I taught myself cloud computing and web development, which is where the projects above came from.",
    documents: [
      {
        label: "Provisional degree certificate (PDF)",
        href: "/2200910200015.pdf",
      },
      {
        label: "DigiLocker-verified copy (PDF)",
        href: "/degreecertificate.pdf",
      },
    ],
  },

  certifications: [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      issued: "September 2026",
      skills: ["cloud concepts", "core AWS services", "billing and pricing"],
      verifyUrl:
        "https://www.credly.com/badges/f42e01a4-b2d6-4069-8038-db78a81c81b5/public_url",
    },
  ] satisfies Certification[],
};

/* ── DESIGN TOKENS ─────────────────────────────────────────
   Terminal-dark palette. Every text colour passes WCAG AA on the page.
     page     #0b0e14   panel   #0f131a   border  #1f2630
     heading  #f3f6f9   body    #b6c0cc   muted   #8a96a5
     accent   #7ee787 (links, initials)   amber  #e3b341 (status) */
const FOCUS =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const LINK = `text-[#7ee787] underline decoration-[#7ee787]/40 underline-offset-[3px] transition-colors hover:text-[#a5f3b0] hover:decoration-[#a5f3b0] ${FOCUS}`;
const MUTED = "text-[#8a96a5]";
const STRONG = "font-semibold text-[#e6edf3]";

/* ── HELPERS ───────────────────────────────────────────── */
const monthYear = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(value: string) {
  const date = new Date(`${value}-01T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? value : monthYear.format(date);
}

function period(entry: ExperienceEntry) {
  return `${formatDate(entry.startDate)} – ${entry.endDate ? formatDate(entry.endDate) : "present"}`;
}

function sortedExperience(): ExperienceEntry[] {
  return [...CONFIG.experience].sort((a, b) => {
    const currentFirst =
      Number(b.endDate === null) - Number(a.endDate === null);
    return currentFirst || b.startDate.localeCompare(a.startDate);
  });
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Joins items as "a, b and c".
function listJoin(items: React.ReactNode[]) {
  return items.map((item, i) => (
    <React.Fragment key={i}>
      {i > 0 && (i === items.length - 1 ? " and " : ", ")}
      {item}
    </React.Fragment>
  ));
}

/* ── PRIMITIVES ────────────────────────────────────────── */
function TextLink({
  href,
  children,
  download = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  download?: boolean;
  className?: string;
}) {
  const classes = `${LINK} ${className}`;
  if (/^https?:\/\//i.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (download || href.startsWith("mailto:") || href.startsWith("#")) {
    return (
      <a href={href} download={download || undefined} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-8 pt-14"
    >
      <h2
        id={`${id}-title`}
        className="group flex items-baseline gap-2 text-xl font-bold tracking-tight text-[#f3f6f9]"
      >
        {title}
        <a
          href={`#${id}`}
          aria-label={`Link to section: ${title}`}
          className={` text-base font-normal text-[#5b6675] opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 ${FOCUS}`}
        >
          #
        </a>
      </h2>
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

function Meta({ children }: { children: React.ReactNode }) {
  return <p className={` text-[13px] leading-6 ${MUTED}`}>{children}</p>;
}

/* ── HEADER ────────────────────────────────────────────── */
function Avatar() {
  const [ok, setOk] = useState(true);
  const initials = CONFIG.personal.name
    .split(" ")
    .map((word) => word[0])
    .join("");
  return (
    <div className="relative mx-auto size-24 overflow-hidden rounded-full bg-[#151a22] ring-1 ring-[#2a3340] ring-offset-4 ring-offset-[#0b0e14]">
      {ok ? (
        <Image
          src={CONFIG.personal.avatar}
          alt={CONFIG.personal.name}
          fill
          sizes="96px"
          priority
          onError={() => setOk(false)}
          className="object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="grid h-full place-items-center  text-2xl font-semibold text-[#7ee787]"
        >
          {initials}
        </span>
      )}
    </div>
  );
}

function Header({ current }: { current?: ExperienceEntry }) {
  const { name } = CONFIG.personal;
  const cert = CONFIG.certifications[0];
  return (
    <header id="top" className="text-center">
      <Avatar />
      <h1 className="mt-7 text-[28px] font-extrabold uppercase leading-tight tracking-[0.08em] text-[#f3f6f9] sm:text-4xl">
        {name.split(" ").map((word, i) => (
          <React.Fragment key={word}>
            {i > 0 && " "}
            <span className="text-[#7ee787]">{word[0]}</span>
            {word.slice(1)}
          </React.Fragment>
        ))}
      </h1>
      <p className={`mx-auto mt-4 max-w-xl text-[15px] leading-7 ${MUTED}`}>
        {current && (
          <>
            {current.role.replace(/\s+I+$/, "")} at {current.company},{" "}
          </>
        )}
        Electrical Engineering graduate
        {cert && (
          <>, {cert.title.replace(/^AWS Certified /, "AWS-certified ")}</>
        )}
        , and builder of security-first software.
      </p>
    </header>
  );
}

function Nav() {
  const items = [
    ["now", "now"],
    ["projects", "projects"],
    ["earlier", "earlier"],
    ["stack", "stack"],
    ["education", "education"],
    ["contact", "contact"],
  ] as const;
  return (
    <nav aria-label="Sections" className="mt-8">
      <ul className="flex flex-wrap justify-center gap-x-1 gap-y-1  text-[13px]">
        {items.map(([id, label], i) => (
          <li key={id} className="flex items-center gap-x-1">
            {i > 0 && (
              <span aria-hidden="true" className="text-[#3a4452]">
                /
              </span>
            )}
            <a
              href={`#${id}`}
              className={`px-1 text-[#8a96a5] transition-colors hover:text-[#7ee787] ${FOCUS}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Whoami({ current }: { current?: ExperienceEntry }) {
  const { focus, stack, location, timezone, resume } = CONFIG.personal;
  const rows: [string, React.ReactNode][] = [
    ...(current
      ? ([["role", `${current.role} · ${current.company}`]] as [
          string,
          React.ReactNode,
        ][])
      : []),
    ["focus", focus.join(" · ")],
    ["stack", stack.join(" · ")],
    ["based", `${location} · ${timezone}`],
    [
      "resume",
      <TextLink key="resume" href={resume} download>
        {resume.replace(/^\//, "")}
      </TextLink>,
    ],
  ];
  return (
    <div className="mt-10 overflow-x-auto rounded-md border border-[#1f2630] bg-[#0f131a] px-5 py-4  text-[13px] leading-6">
      <p className={MUTED}>
        <span aria-hidden="true" className="text-[#7ee787]">
          ${" "}
        </span>
        whoami
      </p>
      <dl className="mt-2 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3">
        {rows.map(([key, value]) => (
          <React.Fragment key={key}>
            <dt className="text-[#6e7a8a]">{key}</dt>
            <dd className="break-words text-[#e6edf3]">{value}</dd>
          </React.Fragment>
        ))}
      </dl>
    </div>
  );
}

function Intro() {
  const { email, blog } = CONFIG.personal;
  return (
    <div className="mt-10 space-y-5">
      <p>
        I work on the security side of software: how data gets encrypted, who
        holds the keys, and how two machines decide to trust each other. Right
        now that means hardware security modules, PKI and key management at
        Thales. Before that it was 132 kV substations, and in between, a few
        apps of my own on AWS.
      </p>
      <p>
        I write about what I build on my <TextLink href={blog}>blog</TextLink>.
        You can also find me on{" "}
        {listJoin(
          CONFIG.social.map((s) => (
            <TextLink key={s.label} href={s.url}>
              {s.label}
            </TextLink>
          )),
        )}
        , or email me at <TextLink href={`mailto:${email}`}>{email}</TextLink>.
      </p>
    </div>
  );
}

/* ── SECTIONS ──────────────────────────────────────────── */
function CurrentRole({ entry }: { entry: ExperienceEntry }) {
  const company = entry.companyUrl ? (
    <TextLink href={entry.companyUrl}>{entry.company}</TextLink>
  ) : (
    entry.company
  );
  return (
    <Section
      id="now"
      title={`${entry.role.replace(/\s+I+$/, "")} at ${entry.company}`}
    >
      <Meta>
        {period(entry)} · {company} · {entry.employmentType.toLowerCase()}
        {entry.via && <> via {entry.via}</>}
      </Meta>
      {entry.summary.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      {!!entry.skills?.length && (
        <p className={`text-[15px] leading-7 ${MUTED}`}>
          <span className={STRONG}>Focus areas:</span> {entry.skills.join(", ")}
          .
        </p>
      )}
    </Section>
  );
}

function Projects() {
  const projects = CONFIG.projects;
  const live = projects.filter((p) => p.status === "Live").length;
  return (
    <Section id="projects" title="Things I've built">
      <p>
        {projects.length} side projects, {live} of them live in production, all
        deployed on AWS. Security comes first in each one: what the server is
        allowed to see, and what it is not.
      </p>
      {projects.map((project) => {
        const isLive = project.status === "Live";
        return (
          <article
            key={project.name}
            id={`project-${slug(project.name)}`}
            aria-labelledby={`project-${slug(project.name)}-title`}
            className="scroll-mt-8 border-l-2 border-[#1f2630] pl-5 transition-colors hover:border-[#7ee787]/60"
          >
            <h3
              id={`project-${slug(project.name)}-title`}
              className="text-lg font-semibold text-[#f3f6f9]"
            >
              {project.name}
              <span className="font-normal text-[#8a96a5]">
                , {project.type}
              </span>
            </h3>
            <Meta>
              {project.year} ·{" "}
              <span className={isLive ? "text-[#7ee787]" : "text-[#e3b341]"}>
                <span aria-hidden="true">● </span>
                {project.status.toLowerCase()}
              </span>
            </Meta>
            <div className="mt-3 space-y-4">
              {project.description.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <p className={`mt-3 text-[15px] leading-7 ${MUTED}`}>
              <span className={STRONG}>Built with</span>{" "}
              {project.technologies.join(", ")}.
            </p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
              {project.links.live && (
                <TextLink href={project.links.live}>
                  {new URL(project.links.live).host} ↗
                </TextLink>
              )}
              {project.links.repo && (
                <TextLink href={project.links.repo}>
                  source on GitHub ↗
                </TextLink>
              )}
            </p>
          </article>
        );
      })}
    </Section>
  );
}

function Earlier({ entries }: { entries: ExperienceEntry[] }) {
  if (!entries.length) return null;
  return (
    <Section id="earlier" title="Before Thales">
      {entries.map((entry) => (
        <article
          key={entry.id}
          id={`experience-${entry.id}`}
          aria-labelledby={`experience-${entry.id}-title`}
          className="scroll-mt-8 space-y-4"
        >
          <div>
            <h3
              id={`experience-${entry.id}-title`}
              className="text-lg font-semibold text-[#f3f6f9]"
            >
              {entry.role}, {entry.company}
            </h3>
            <Meta>
              {period(entry)} · {entry.employmentType.toLowerCase()}
              {entry.companyFullName && <> · {entry.companyFullName}</>}
            </Meta>
          </div>
          {entry.summary.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          {!!entry.highlights?.length && (
            <div>
              {entry.highlightsTitle && (
                <p className={STRONG}>{entry.highlightsTitle}:</p>
              )}
              <ul className="mt-2 space-y-2">
                {entry.highlights.map((item, i) => (
                  <li key={i} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className="absolute left-0  text-[#7ee787]"
                    >
                      –
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {entry.links?.map((link) => (
            <p key={link.href}>
              <TextLink href={link.href} download={link.download}>
                {link.label} →
              </TextLink>
            </p>
          ))}
        </article>
      ))}
    </Section>
  );
}

function Stack() {
  return (
    <Section id="stack" title="Tools I work with">
      {CONFIG.skills.map(({ group, items }) => (
        <p key={group}>
          <span className={STRONG}>{group}.</span> {items.join(", ")}.
        </p>
      ))}
    </Section>
  );
}

function Education() {
  const edu = CONFIG.education;
  return (
    <Section id="education" title="Education">
      <p>
        I hold a {edu.degree} from {edu.institution}, {edu.location} (
        {edu.period}). {edu.description}
      </p>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
        {edu.documents.map((doc) => (
          <TextLink key={doc.href} href={doc.href} download>
            {doc.label}
          </TextLink>
        ))}
      </p>
    </Section>
  );
}

function Certifications() {
  if (!CONFIG.certifications.length) return null;
  return (
    <Section
      id="certifications"
      title={
        CONFIG.certifications.length === 1 ? "Certification" : "Certifications"
      }
    >
      {CONFIG.certifications.map((cert) => (
        <div key={cert.verifyUrl}>
          <h3 className="text-lg font-semibold text-[#f3f6f9]">{cert.title}</h3>
          <Meta>
            {cert.issuer} · issued {cert.issued}
          </Meta>
          <p className="mt-3">
            Covers {listJoin(cert.skills)}.{" "}
            <TextLink href={cert.verifyUrl}>Verify on Credly ↗</TextLink>
          </p>
        </div>
      ))}
    </Section>
  );
}

function Contact() {
  const { email, resume } = CONFIG.personal;
  return (
    <Section id="contact" title="Get in touch">
      <p>
        The quickest way to reach me is email at{" "}
        <TextLink href={`mailto:${email}`}>{email}</TextLink>. I&apos;m happy to
        talk about applied cryptography, PKI, cloud security, or anything
        I&apos;ve built here. My{" "}
        <TextLink href={resume} download>
          resume
        </TextLink>{" "}
        has the short version.
      </p>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto mt-20 w-full max-w-[42rem] border-t border-[#1f2630] px-5 py-8 sm:px-6">
      <div
        className={`flex flex-wrap items-center justify-between gap-3  text-[13px] ${MUTED}`}
      >
        <p>
          © {new Date().getFullYear()} {CONFIG.personal.name} · hand-coded, no
          templates
        </p>
        <a href="#top" className={LINK}>
          back to top ↑
        </a>
      </div>
    </footer>
  );
}

/* ── PAGE ──────────────────────────────────────────────── */
export default function Home() {
  const entries = sortedExperience();
  const current = entries.find((entry) => entry.endDate === null);
  const earlier = entries.filter((entry) => entry !== current);

  return (
    <div className="min-h-screen bg-[#0b0e14] text-[#b6c0cc] antialiased scheme-dark selection:bg-[#7ee787] selection:text-[#0b0e14]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#7ee787] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#0b0e14]"
      >
        Skip to content
      </a>
      <main
        id="main"
        className="mx-auto w-full max-w-[42rem] px-5 pt-14 text-[17px] leading-8 sm:px-6 sm:pt-20"
      >
        <Header current={current} />
        <Nav />
        <Whoami current={current} />
        <Intro />
        {current && <CurrentRole entry={current} />}
        <Projects />
        <Earlier entries={earlier} />
        <Stack />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
