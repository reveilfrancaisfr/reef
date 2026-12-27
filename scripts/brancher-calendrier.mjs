import { readFileSync, writeFileSync } from "node:fs";

function modifier(fichier, repere, ajout, avant = false) {
  const texte = readFileSync(fichier, "utf8");
  if (texte.includes(ajout.trim())) return;
  if (!texte.includes(repere)) throw new Error(`Repère introuvable dans ${fichier} : ${repere}`);
  writeFileSync(fichier, texte.replace(repere, () => (avant ? ajout + repere : repere + ajout)));
}

const pages = "src/keystatic/pages-libres.ts";
modifier(pages, 'import { galerieChamps } from "./champ-galerie";', '\nimport { calendrierChamps } from "./champ-calendrier";');
modifier(
  pages,
  "  espace: {",
  `  calendrier: {
    label: "Calendrier à cases",
    schema: fields.object({ ...enTeteDeSection(), ...calendrierChamps() }),
  },
`,
  true,
);

const blocs = "src/components/Blocs/Blocs.astro";
modifier(blocs, 'import Appel from "./Appel.astro";', '\nimport Calendrier from "./Calendrier.astro";');
modifier(blocs, "  espace: Espace,", "\n  calendrier: Calendrier,");
console.log("Calendrier branché.");