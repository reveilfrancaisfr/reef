// src/keystatic/campagne.ts - la campagne (compte à rebours, questions, frise, idées) et les cases du calendrier.
import { collection, fields, singleton } from "@keystatic/core";
import { media } from "./champ-media";

const t = (label: string, multiline = false) => fields.text({ label, multiline });

export const campagne = singleton({
  label: "Campagne (compte à rebours, FAQ, frise, idées)",
  path: "src/donnees/campagne",
  format: { data: "json" },
  schema: {
    dateScrutin: fields.date({ label: "Date du premier tour" }),
    compteTitre: t("Compte à rebours : titre"),
    faqTitre: t("Questions : titre"),
    faq: fields.array(fields.object({ question: t("Question"), reponse: t("Réponse", true) }), { label: "Questions fréquentes", itemLabel: (p) => p.fields.question.value || "(question)" }),
    friseTitre: t("Frise : titre"),
    frise: fields.array(fields.object({ date: fields.date({ label: "Date" }), titre: t("Titre"), texte: t("Texte", true) }), { label: "Frise (les dates à venir s'affichent « À venir »)", itemLabel: (p) => (p.fields.date.value ?? "") + " " + p.fields.titre.value }),
    ideesTitre: t("Boîte à idées : titre"),
    ideesTexte: t("Boîte à idées : texte", true),
  },
});

export const casesCalendrier = collection({
  label: "Cases du calendrier",
  slugField: "nom",
  path: "src/contenu/cases/*",
  format: { data: "json" },
  columns: ["titre", "date"],
  schema: {
    nom: fields.slug({ name: { label: "Nom de la case" } }),
    ordre: fields.integer({ label: "Numéro affiché sur la case", defaultValue: 1 }),
    date: fields.date({ label: "S'ouvre à partir du (facultatif)" }),
    titre: t("Titre du post (vide : la case affiche « Bientôt »)"),
    texte: t("Texte", true),
    image: media({ label: "Image", genre: "image" }),
    lien: t("Lien vers l'article, ex. /fr/blog/mon-article/"),
  },
});
