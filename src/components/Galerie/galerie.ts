// src/components/Galerie/galerie.ts - prépare les photos d'une galerie : liste saisie + dossier, miniatures, grandes versions, dimensions.
//
// Les miniatures sont fabriquées avant le build par scripts/galerie-miniatures.mjs (même règle de clé :
// l'adresse de la photo sans le premier "/", "/" remplacé par "__", tout caractère inhabituel par "_").
// Sans elles (par exemple avec `pnpm dev`), la galerie affiche les photos d'origine.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export interface PhotoSaisie {
  image?: unknown;
  description?: string | null;
  legende?: string | null;
}

export interface PhotoPrete {
  /** La miniature de la grille. */
  mini: string;
  /** La version affichée à l'agrandissement. */
  grande: string;
  largeur?: number;
  hauteur?: number;
  alt: string;
  legende: string;
}

type Dimensions = Record<string, { m: [number, number]; g: [number, number] }>;

const FORMATS = /\.(jpe?g|png|webp|avif|gif)$/i;
const DOSSIER_VALIDE = /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/;
const VIGNETTES = "/vignettes-galerie/";

let cacheDimensions: Dimensions | undefined;
function lireDimensions(): Dimensions {
  if (cacheDimensions) return cacheDimensions;
  try {
    cacheDimensions = JSON.parse(readFileSync(join(process.cwd(), "public", VIGNETTES, "dimensions.json"), "utf8")) as Dimensions;
  } catch {
    cacheDimensions = {};
  }
  return cacheDimensions;
}

/** L'adresse d'une photo saisie : chemin du site ou https ; un simple nom de fichier est cherché dans /medias/. */
export function urlPhoto(valeur: unknown): string | undefined {
  if (typeof valeur !== "string") return undefined;
  const v = valeur.trim();
  if (v === "" || v.includes("..")) return undefined;
  if (/^https:\/\//i.test(v)) return v;
  if (v.startsWith("//")) return undefined;
  if (v.startsWith("/")) return v;
  return /^[^:]+$/.test(v) ? `/medias/${v}` : undefined;
}

export function cleDeVignette(url: string): string {
  let chemin = url.split(/[?#]/)[0].replace(/^\//, "");
  try {
    chemin = decodeURIComponent(chemin);
  } catch {
    /* adresse laissée telle quelle */
  }
  return chemin.replace(/\//g, "__").replace(/[^a-zA-Z0-9._-]/g, "_");
}

/** Les photos d'un dossier de public/galeries/, dans l'ordre alphabétique des noms (1, 2, 10 et non 1, 10, 2). */
export function photosDuDossier(dossier: unknown): PhotoSaisie[] {
  if (typeof dossier !== "string") return [];
  const nom = dossier.trim().replace(/^\/+|\/+$/g, "");
  if (!DOSSIER_VALIDE.test(nom)) return [];
  const chemin = join(process.cwd(), "public", "galeries", nom);
  if (!existsSync(chemin)) return [];
  try {
    return readdirSync(chemin)
      .filter((f) => FORMATS.test(f))
      .sort((a, b) => a.localeCompare(b, "fr", { numeric: true }))
      .map((f) => ({ image: `/galeries/${nom}/${encodeURIComponent(f)}` }));
  } catch {
    return [];
  }
}

export function preparerPhotos(saisies: unknown, dossier: unknown): PhotoPrete[] {
  const liste: PhotoSaisie[] = [...(Array.isArray(saisies) ? (saisies as PhotoSaisie[]) : []), ...photosDuDossier(dossier)];
  const dimensions = lireDimensions();
  const prets: PhotoPrete[] = [];
  for (const brute of liste) {
    const url = urlPhoto(brute?.image);
    if (!url) continue;
    const entree = url.startsWith("/") ? dimensions[cleDeVignette(url)] : undefined;
    const cle = cleDeVignette(url);
    const legende = (brute.legende ?? "").trim();
    prets.push({
      mini: entree ? `${VIGNETTES}${cle}-m.webp` : url,
      grande: entree ? `${VIGNETTES}${cle}-g.webp` : url,
      largeur: entree?.m[0],
      hauteur: entree?.m[1],
      alt: (brute.description ?? "").trim() || legende || `Photo ${prets.length + 1}`,
      legende,
    });
  }
  return prets;
}
