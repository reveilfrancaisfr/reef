// src/components/Galerie/textes.ts - les textes de la galerie photo (agrandissement), en français et en anglais.
//
// Ce sont les textes par défaut : les formulaires Keystatic « Galerie photo : textes » en sont pré-remplis,
// et un champ laissé vide retombe sur eux (src/components/Galerie/lire-textes.ts).

export interface TextesGalerie {
  titreSection: string;
  precedent: string;
  suivant: string;
  fermer: string;
  /** {n} et {total} sont remplacés par le numéro de la photo et leur nombre. */
  compteur: string;
}

export const TEXTES_PAR_DEFAUT: Record<"fr" | "en", TextesGalerie> = {
  fr: {
    titreSection: "Galerie photo",
    precedent: "Photo précédente",
    suivant: "Photo suivante",
    fermer: "Fermer",
    compteur: "Photo {n} sur {total}",
  },
  en: {
    titreSection: "Photo gallery",
    precedent: "Previous photo",
    suivant: "Next photo",
    fermer: "Close",
    compteur: "Photo {n} of {total}",
  },
};
