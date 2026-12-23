// tailwind.config.ts
import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        workSans: "var(--font-work-sans) , sans-serif",
        dmSans: "var(--font-dm-sans) , sans-serif",
        cabinSketch: "var(--font-cabin-sketch) , cursive",
        sourceSerif: "var(--font-source-serif) , serif",
        jetBrainsMono: "var(--font-jetbrains-mono) , monospace",
        geistSans: "var(--font-geist-sans) , sans-serif",
        robotoSlab: "var(--font-roboto-slab), serif",
        segoeui: "var(--font-segoeui) , sans-serif",
        openSans: "var(--font-open-sans) , cursive",
        VarelaRound: "var(--font-varela-round) , sans-serif",
        ptSans: "var(--font-pt-sans) , sans-serif",
        ubuntuSans: "var(--font-ubuntu-sans) sans-serif, ",
        rubik: "var(--font-rubik) sans-serif",
        inter: "var(--font-inter), sans-serif",
        alegreya: "var(--font-alegreya) , serif",
        roboto: "var(--font-roboto) sans-serif",
        verdana: "var(--font-verdana) , sans-serif",
        lucidaSans: "var(--font-lucida-sans) , sans-serif",
        publicsans: ["var(--font-public-sans)", "sans-serif"],
        ibmPlexSans: "var(--font-ibm-plex-sans) , sans-serif",
      },
    },
  },
  plugins: [typography],
};
export default config;
