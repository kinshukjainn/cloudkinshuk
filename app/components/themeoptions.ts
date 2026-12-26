export const DEFAULT_THEME = "midnight";
export const THEME_STORAGE_KEY = "site-theme";

/* The themes on the themes page. Each id has a matching block of colours in
   themes.css. Ids that start with "light-" are the light themes. */
export const themeOptions = [
  {
    id: "midnight",
    name: "Midnight",
    description: "Deep navy with blue links. The original look of this site.",
  },
  {
    id: "obsidian",
    name: "Obsidian",
    description: "Pure black and greys, with no accent colour at all.",
  },
  {
    id: "phosphor",
    name: "Phosphor",
    description: "Green on black, like an old terminal screen.",
  },
  {
    id: "copper",
    name: "Copper",
    description: "Warm dark brown with bright copper links.",
  },
  {
    id: "plum",
    name: "Plum",
    description: "Dark purple with pink links.",
  },
  {
    id: "blueprint",
    name: "Blueprint",
    description: "White lines on drafting blue, with yellow links.",
  },
  {
    id: "light-paper",
    name: "Paper",
    description: "Black ink on white, with red links.",
  },
  {
    id: "light-matcha",
    name: "Matcha",
    description: "Soft tea green with dark green links.",
  },
  {
    id: "light-lilac",
    name: "Lilac",
    description: "Pale violet with strong purple links.",
  },
  {
    id: "light-glacier",
    name: "Glacier",
    description: "Icy blue-grey with deep teal links.",
  },
];

/* Goes in <head> in layout.tsx. It runs before the first paint, so a returning
   visitor sees their saved theme straight away instead of a flash of the default. */
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(${JSON.stringify(
  themeOptions.map((theme) => theme.id).filter((id) => id !== DEFAULT_THEME),
)}.includes(t))document.documentElement.dataset.theme=t}catch(e){}`;
