// src/keystatic/affiche.ts - le formulaire "Accueil style affiche" (accueil français).
import { fields, singleton } from "@keystatic/core";
import { media } from "./champ-media";

const t = (label: string, multiline = false) => fields.text({ label, multiline });
const liste = (label: string) =>
  fields.array(fields.object({ titre: t("Titre"), texte: t("Texte", true) }), { label, itemLabel: (p) => p.fields.titre.value || "(vide)" });

export const afficheAccueil = singleton({
  label: "Accueil style affiche (français)",
  path: "src/donnees/affiche-accueil",
  format: { data: "json" },
  schema: {
    titre1: t("Titre, bloc 1"), titre2: t("Titre, bloc 2"), titre3: t("Titre, bloc 3"),
    accroche: t("Phrase sous le titre", true),
    bandeau: t("Bandeau défilant"),
    candidateNom: t("Nom de la candidate"),
    candidatePhoto: media({ label: "Photo de la candidate", genre: "image" }),
    candidateTexte: t("Présentation", true),
    citation: t("Citation", true),
    defendons: liste("Nous défendons"),
    combattons: liste("Nous combattons"),
    charteTitre: t("Charte : titre"),
    charte: liste("Charte : points mis en avant"),
    appelTitre: t("Appel final : titre"),
    appelTexte: t("Appel final : texte", true),
  },
});
