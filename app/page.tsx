import Image from "next/image";
import Link from "next/link";

/* ---------- Content ---------- */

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

/* ---------- Sections ---------- */

function Hero() {
  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Image
            src="/profile.jpg"
            alt="Kinshuk Jain"
            width={64}
            height={64}
            className="size-16 rounded-full object-cover ring-1 ring-slate-800"
          />
          <div>
            <h1 className="text-xl font-semibold text-white">Kinshuk Jain</h1>
            <p className="text-sm text-slate-400">
              Client Service Engineer at Thales
            </p>
          </div>
        </div>

        <nav className="flex gap-6 text-sm font-medium text-slate-300">
          <Link href="/blogs" className="hover:text-white">
            Blog
          </Link>
          <a
            href="https://github.com/kinshukjainn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://x.com/realkinshuk004"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            X
          </a>
        </nav>
      </div>

      <p className="mt-16 text-2xl leading-snug font-medium tracking-tight text-balance text-white sm:mt-24 sm:text-4xl sm:leading-tight">
        I work on the security side of software: how data gets encrypted, who
        holds the keys, and how two machines decide to trust each other.
      </p>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
        Right now that means hardware security modules, PKI and key management
        at Thales. Before that it was 132 kV substations, and in between, a few
        apps of my own on AWS. I write about what I build on my{" "}
        <Link
          href="/blogs"
          className="text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
        >
          blog
        </Link>
        .
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="mailto:kinshuk25jan04@gmail.com"
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-slate-200"
        >
          Email me
        </a>
        <a
          href="/myresumekinshuk.pdf"
          download
          className="rounded-full border border-slate-700 px-5 py-2.5 text-sm font-semibold text-white hover:border-slate-500 hover:bg-slate-900"
        >
          Download resume
        </a>
      </div>

      <dl className="mt-16 space-y-4 border-t border-slate-800 pt-10">
        <div className="grid gap-1 md:grid-cols-4 md:gap-8">
          <dt className="text-sm leading-7 text-slate-400">Focus</dt>
          <dd className="leading-7 text-slate-200 md:col-span-3">
            HSM, PKI, key management, cloud security
          </dd>
        </div>
        <div className="grid gap-1 md:grid-cols-4 md:gap-8">
          <dt className="text-sm leading-7 text-slate-400">Stack</dt>
          <dd className="leading-7 text-slate-200 md:col-span-3">
            AWS, Next.js, TypeScript, PostgreSQL
          </dd>
        </div>
        <div className="grid gap-1 md:grid-cols-4 md:gap-8">
          <dt className="text-sm leading-7 text-slate-400">Based in</dt>
          <dd className="leading-7 text-slate-200 md:col-span-3">
            Ghaziabad, India (IST, UTC+05:30)
          </dd>
        </div>
      </dl>
    </header>
  );
}

function Experience() {
  return (
    <section id="experience" className="mt-20 border-t border-slate-800 pt-10">
      <h2 className="text-lg font-semibold text-white">Experience</h2>

      <div className="mt-8 space-y-14">
        {jobs.map((job) => (
          <div key={job.role} className="grid gap-2 md:grid-cols-4 md:gap-8">
            <p className="text-sm leading-6 text-slate-400">{job.dates}</p>

            <div className="md:col-span-3">
              <h3 className="font-semibold text-white">{job.role}</h3>
              <p className="mt-1 text-sm text-slate-400">
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
                  >
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
                , {job.type}
              </p>

              <div className="mt-4 space-y-4 leading-7">
                {job.summary.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {job.skills && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              )}

              {job.highlights && (
                <div className="mt-5">
                  <p className="text-sm font-semibold text-white">
                    {job.highlightsTitle}
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 marker:text-slate-600">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {job.link && (
                <Link
                  href={job.link.href}
                  className="mt-5 inline-block text-sm font-medium text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
                >
                  {job.link.label}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mt-20 border-t border-slate-800 pt-10">
      <h2 className="text-lg font-semibold text-white">Projects</h2>

      <div className="mt-8 md:grid md:grid-cols-4 md:gap-8">
        <p className="leading-7 md:col-span-3 md:col-start-2">
          4 side projects, two of them live in production, all deployed on AWS.
          Security comes first in each one: what the server is allowed to see,
          and what it is not. And one project is deployed but still in
          completing stage
        </p>
      </div>

      <div className="mt-12 space-y-14">
        {projects.map((project) => (
          <article
            key={project.name}
            className="grid gap-2 md:grid-cols-4 md:gap-8"
          >
            <div className="flex items-center gap-3 text-sm leading-6 md:flex-col md:items-start md:gap-0">
              <span className="text-slate-400">{project.year}</span>
              {project.status === "Live" ? (
                <span className="flex items-center gap-2 text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-400"></span>
                  Live
                </span>
              ) : project.status === "Completing" ? (
                <span className="flex items-center gap-2 text-sky-400">
                  <span className="size-1.5 rounded-full bg-sky-400"></span>
                  Completing
                </span>
              ) : (
                <span className="flex items-center gap-2 text-amber-400">
                  <span className="size-1.5 rounded-full bg-amber-400"></span>
                  Completed
                </span>
              )}
            </div>

            <div className="md:col-span-3">
              <h3 className="font-semibold text-white">{project.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{project.type}</p>

              <div className="mt-4 space-y-4 leading-7">
                {project.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
                  >
                    {project.liveUrl.replace("https://", "")}
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
                  >
                    Source on GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mt-20 border-t border-slate-800 pt-10">
      <h2 className="text-lg font-semibold text-white">Skills</h2>

      <dl className="mt-8 space-y-4">
        {skills.map((skill) => (
          <div key={skill.group} className="grid gap-1 md:grid-cols-4 md:gap-8">
            <dt className="text-sm leading-7 text-slate-400">{skill.group}</dt>
            <dd className="leading-7 text-slate-200 md:col-span-3">
              {skill.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="mt-20 border-t border-slate-800 pt-10">
      <h2 className="text-lg font-semibold text-white">
        Education and certification
      </h2>

      <div className="mt-8 space-y-14">
        <div className="grid gap-2 md:grid-cols-4 md:gap-8">
          <p className="text-sm leading-6 text-slate-400">2022–2026</p>
          <div className="md:col-span-3">
            <h3 className="font-semibold text-white">
              B.Tech in Electrical Engineering
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              JSS Academy of Technical Education, Noida
            </p>
            <p className="mt-4 leading-7">
              Studying how electrical systems work, fail and evolve shaped how I
              think about software. Outside the syllabus I taught myself cloud
              computing and web development, which is where the projects above
              came from.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a
                href="/2200910200015.pdf"
                download
                className="text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
              >
                Provisional degree certificate (PDF)
              </a>
              <a
                href="/degreecertificate.pdf"
                download
                className="text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
              >
                DigiLocker-verified copy (PDF)
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-2 md:grid-cols-4 md:gap-8">
          <p className="text-sm leading-6 text-slate-400">Sep 2026</p>
          <div className="md:col-span-3">
            <h3 className="font-semibold text-white">
              AWS Certified Cloud Practitioner
            </h3>
            <p className="mt-1 text-sm text-slate-400">Amazon Web Services</p>
            <p className="mt-4 leading-7">
              Covers cloud concepts, core AWS services, and billing and pricing.
            </p>
            <a
              href="https://www.credly.com/badges/f42e01a4-b2d6-4069-8038-db78a81c81b5/public_url"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-medium text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
            >
              Verify on Credly
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mt-20 border-t border-slate-800 pt-10">
      <h2 className="text-lg font-semibold text-white">Contact</h2>

      <div className="mt-8 md:grid md:grid-cols-4 md:gap-8">
        <div className="md:col-span-3 md:col-start-2">
          <a
            href="mailto:kinshuk25jan04@gmail.com"
            className="text-xl font-medium tracking-tight text-white underline decoration-slate-700 underline-offset-8 hover:decoration-blue-400 sm:text-3xl"
          >
            kinshuk25jan04@gmail.com
          </a>
          <p className="mt-6 leading-7">
            The quickest way to reach me is email. I&apos;m happy to talk about
            applied cryptography, PKI, cloud security, or anything I&apos;ve
            built here. My{" "}
            <a
              href="/myresumekinshuk.pdf"
              download
              className="text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400"
            >
              resume
            </a>{" "}
            has the short version.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-slate-400">
        <p>
          © {new Date().getFullYear()} Kinshuk Jain. Hand-coded, no templates.
        </p>
        <a href="#top" className="hover:text-white">
          Back to top
        </a>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-slate-300 antialiased scheme-dark selection:bg-blue-400/30 selection:text-white">
      <main id="top" className="mx-auto max-w-3xl px-6 pt-10 pb-24 sm:pt-16">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
