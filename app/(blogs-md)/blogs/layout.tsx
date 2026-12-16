import type { Metadata } from "next";

const TITLE = "Blogs | Cloudkinshuk.in";
const DESCRIPTION =
  "Notes from Kinshuk Jain on what he builds, breaks and learns: cloud, security and networking.";

export const metadata: Metadata = {
  // Use the site origin here; page paths are added per route.
  metadataBase: new URL("https://cloudkinshuk.in"),

  title: TITLE,
  description: DESCRIPTION,

  icons: {
    icon: [
      { url: "/blogsfavicon.ico", type: "image/x-icon" },
      { url: "/blogslogo.png", type: "image/png" },
    ],
    shortcut: "/blogsfavicon.ico",
    apple: [{ url: "/blogslogo.png", sizes: "180x180", type: "image/png" }],
  },

  alternates: { canonical: "/blogs" },

  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/blogs",
    siteName: "Cloudkinshuk.in",
    images: [
      {
        url: "/blogslogo.png",
        width: 1200,
        height: 630,
        alt: "Blogs by Kinshuk Jain on Cloudkinshuk.in",
        type: "image/png",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/blogslogo.png"],
  },

  robots: { index: true, follow: true },
};

/* Thin shell with the shared terminal-dark palette.
   The feed and article pages render their own <main> and 42rem reading
   column, so this wrapper is a plain <div> (one <main> per page). */
export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0b0e14] text-[#b6c0cc] antialiased scheme-dark selection:bg-[#7ee787] selection:text-[#0b0e14]">
      {children}
    </div>
  );
}
