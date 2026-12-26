import type { Metadata } from "next";
import ThemePicker from "../components/ThemePicker";

export const metadata: Metadata = {
  title: "Themes",
  description: "Choose how this site looks.",
};

export default function ThemesPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-gray-900 text-slate-300 antialiased scheme-dark selection:bg-blue-400/30 selection:text-white">
      {/* Same column as the homepage. */}
      <main className="mx-auto w-full max-w-5xl px-6 pt-10 pb-16 sm:pt-16 lg:px-8">
        <h1 className="text-[clamp(2rem,1.5rem+2.5vw,3rem)] leading-tight font-bold tracking-tight text-white">
          Themes
        </h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-8 text-slate-400">
          Choose how this site looks. Your theme applies to every page and is
          remembered in this browser.
        </p>
        <ThemePicker />
      </main>
    </div>
  );
}
