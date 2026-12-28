// src/keystatic/intro.ts - l'écran d'entrée (lever de soleil) de l'accueil français.
import { fields, singleton } from "@keystatic/core";

export const ecranEntree = singleton({
  label: "Écran d'entrée (lever de soleil)",
  path: "src/donnees/intro",
  format: { data: "json" },
  schema: {
    actif: fields.checkbox({ label: "Afficher l'écran d'entrée", defaultValue: true }),
    ligne1: fields.text({ label: "Bloc bleu" }),
    ligne2: fields.text({ label: "Bloc blanc" }),
    ligne3: fields.text({ label: "Bloc rouge" }),
    bouton: fields.text({ label: "Texte du bouton" }),
  },
});
