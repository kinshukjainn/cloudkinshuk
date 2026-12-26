export const DEFAULT_FONT = "jetbrains-mono";
export const FONT_STORAGE_KEY = "site-font";

/* The fonts in the header dropdown. Each id has a matching rule in globals.css,
   so adding a font means one line here and one rule there. */
export const fontOptions = [
  { id: "jetbrains-mono", label: "JetBrains Mono" },
  { id: "alegreya", label: "Alegreya" },
  { id: "cabin-sketch", label: "Cabin Sketch" },
  { id: "dm-sans", label: "DM Sans" },
  { id: "geist-sans", label: "Geist Sans" },
  { id: "ibm-plex-sans", label: "IBM Plex Sans" },
  { id: "inter", label: "Inter" },
  { id: "lucida-sans", label: "Lucida Sans" },
  { id: "open-sans", label: "Open Sans" },
  { id: "pt-sans", label: "PT Sans" },
  { id: "public-sans", label: "Public Sans" },
  { id: "roboto", label: "Roboto" },
  { id: "roboto-slab", label: "Roboto Slab" },
  { id: "rubik", label: "Rubik" },
  { id: "segoe-ui", label: "Segoe UI" },
  { id: "source-serif", label: "Source Serif" },
  { id: "ubuntu-sans", label: "Ubuntu Sans" },
  { id: "varela-round", label: "Varela Round" },
  { id: "verdana", label: "Verdana" },
  { id: "work-sans", label: "Work Sans" },
];

/* Goes in <head> in layout.tsx. It runs before the first paint, so a returning
   visitor sees their saved font straight away instead of a flash of the default. */
export const fontInitScript = `try{var f=localStorage.getItem("${FONT_STORAGE_KEY}");if(f)document.documentElement.dataset.font=f}catch(e){}`;
