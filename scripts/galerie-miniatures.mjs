// scripts/galerie-miniatures.mjs - fabrique les miniatures et les grandes versions des photos des galeries, avant le build.
//
// Pour chaque photo de public/medias/ et public/galeries/ (jpg, png, webp, avif), écrit dans public/vignettes-galerie/ :
//   <clé>-m.webp  la miniature (800 px de large), affichée dans la galerie ;
//   <clé>-g.webp  la grande version (2000 px), affichée à l'agrandissement ;
// et dimensions.json, qui donne leurs dimensions au site (la galerie réserve la place avant le chargement).
// Une photo déjà traitée n'est pas refaite. Les photos originales ne sont jamais modifiées.
// La règle de nommage de la clé est la même que dans src/components/Galerie/galerie.ts : ne la changez pas d'un seul côté.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const RACINES = ["public/medias", "public/galeries"];
const SORTIE = "public/vignettes-galerie";
const FORMATS = /\.(jpe?g|png|webp|avif)$/i;
const MINI = 800;
const GRANDE = 2000;

const cle = (urlSansSlash) => urlSansSlash.replace(/\//g, "__").replace(/[^a-zA-Z0-9._-]/g, "_");

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.log("galerie-miniatures : sharp est absent, les galeries afficheront les photos d'origine.");
  process.exit(0);
}

function* parcourir(dossier) {
  if (!existsSync(dossier)) return;
  for (const entree of readdirSync(dossier, { withFileTypes: true })) {
    const chemin = join(dossier, entree.name);
    if (entree.isDirectory()) {
      if (entree.name !== "_vignettes") yield* parcourir(chemin);
    } else if (FORMATS.test(entree.name)) yield chemin;
  }
}

mkdirSync(SORTIE, { recursive: true });
const fichierDim = join(SORTIE, "dimensions.json");
const dimensions = existsSync(fichierDim) ? JSON.parse(readFileSync(fichierDim, "utf8")) : {};
const vues = new Set();
let faites = 0;

for (const racine of RACINES) {
  for (const source of parcourir(racine)) {
    const url = relative("public", source).split("\\").join("/");
    const k = cle(url);
    vues.add(k);
    const mini = join(SORTIE, `${k}-m.webp`);
    const grande = join(SORTIE, `${k}-g.webp`);
    const aJour = existsSync(mini) && existsSync(grande) && dimensions[k] && statSync(mini).mtimeMs >= statSync(source).mtimeMs;
    if (aJour) continue;
    try {
      const m = await sharp(source).rotate().resize({ width: MINI, withoutEnlargement: true }).webp({ quality: 78 }).toFile(mini);
      const g = await sharp(source).rotate().resize({ width: GRANDE, withoutEnlargement: true }).webp({ quality: 82 }).toFile(grande);
      dimensions[k] = { m: [m.width, m.height], g: [g.width, g.height] };
      faites += 1;
    } catch (erreur) {
      console.log(`galerie-miniatures : ${url} ignorée (${erreur.message})`);
    }
  }
}

for (const k of Object.keys(dimensions)) if (!vues.has(k)) delete dimensions[k];
writeFileSync(fichierDim, JSON.stringify(dimensions));
console.log(`galerie-miniatures : ${faites} photo(s) traitée(s), ${vues.size} au total.`);
