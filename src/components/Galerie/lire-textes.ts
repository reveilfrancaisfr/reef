// src/components/Galerie/lire-textes.ts - lit les textes saisis dans Keystatic (« Galerie photo : textes »), sinon ceux par défaut.
//
// Les formulaires s'enregistrent dans src/donnees/galerie-fr.json et galerie-en.json. Lecture synchrone
// (import.meta.glob) : un champ vide ou un fichier absent garde le texte par défaut.
import { TEXTES_PAR_DEFAUT, type TextesGalerie } from "./textes";

const FICHIERS = import.meta.glob<Partial<TextesGalerie>>("/src/donnees/galerie-*.json", {
  eager: true,
  import: "default",
});

export function lireTextesGalerie(locale: string): TextesGalerie {
  const langue = locale === "fr" ? "fr" : "en";
  const base = TEXTES_PAR_DEFAUT[langue];
  const cle = Object.keys(FICHIERS).find((chemin) => chemin.endsWith(`/galerie-${langue}.json`));
  const saisi = (cle ? FICHIERS[cle] : undefined) ?? {};
  const texte = { ...base };
  for (const nom of Object.keys(base) as (keyof TextesGalerie)[]) {
    const valeur = saisi[nom];
    if (typeof valeur === "string" && valeur.trim() !== "") texte[nom] = valeur;
  }
  return texte;
}
