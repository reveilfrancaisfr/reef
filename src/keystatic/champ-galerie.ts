// src/keystatic/champ-galerie.ts - les champs « Galerie photo » (articles et bloc des pages libres) et les formulaires de leurs textes.
//
// Deux façons d'alimenter une galerie, cumulables :
//  - « Photos » : une par une, avec le champ image habituel (médiathèque en local, envoi vers GitHub en ligne) ;
//  - « Dossier » : on met toutes les photos d'un coup dans public/galeries/<nom du dossier>/ et on écrit le nom ici.
import { fields, singleton } from "@keystatic/core";
import { TEXTES_PAR_DEFAUT } from "../components/Galerie/textes";
import { media } from "./champ-media";

export const DEPOT_GALERIES = "https://github.com/reveilfrancaisfr/reef/upload/main/public/galeries";

/** Les champs d'une galerie, sans l'apparence : pour fields.object() dans un article, ou à étaler dans un bloc. */
export const galerieChamps = () => ({
  photos: fields.array(
    fields.object({
      image: media({ label: "Photo", genre: "image" }),
      description: fields.text({ label: "Description de la photo (pour l'accessibilité)" }),
      legende: fields.text({ label: "Légende (sous la photo et dans l'agrandissement)" }),
    }),
    {
      label: "Photos, une par une",
      description: "Ajoutez les photos dans l'ordre où elles doivent s'afficher ; réordonnez-les par glisser-déposer.",
      itemLabel: (props) => props.fields.legende.value || props.fields.description.value || "(photo)",
    },
  ),
  dossier: fields.text({
    label: "Ou : toutes les photos d'un dossier",
    description: `Pour beaucoup de photos : envoyez-les d'un coup dans un dossier de public/galeries/ (par exemple ${DEPOT_GALERIES}/lancement-2026), puis écrivez ici son nom : lancement-2026. Elles s'affichent par ordre alphabétique des noms de fichiers, après les photos ci-dessus. Lettres, chiffres, tirets seulement.`,
    validation: { pattern: { regex: /^([a-zA-Z0-9][a-zA-Z0-9_-]*)?$/, message: "Lettres, chiffres, tirets ou _ seulement, sans espace ni /" } },
  }),
  disposition: fields.select({
    label: "Disposition",
    options: [
      { label: "Mosaïque (chaque photo garde ses proportions)", value: "mosaique" },
      { label: "Grille régulière (photos recadrées à la même forme)", value: "grille" },
    ],
    defaultValue: "mosaique",
  }),
  colonnes: fields.select({
    label: "Photos par ligne (sur grand écran)",
    options: [
      { label: "2", value: "2" },
      { label: "3", value: "3" },
      { label: "4", value: "4" },
      { label: "5", value: "5" },
    ],
    defaultValue: "3",
  }),
  ratio: fields.select({
    label: "Forme des photos (grille régulière seulement)",
    options: [
      { label: "Paysage 4:3", value: "4 / 3" },
      { label: "Paysage 3:2", value: "3 / 2" },
      { label: "Paysage 16:9", value: "16 / 9" },
      { label: "Carré", value: "1 / 1" },
      { label: "Portrait 3:4", value: "3 / 4" },
    ],
    defaultValue: "4 / 3",
  }),
  ecart: fields.select({
    label: "Espace entre les photos",
    options: [
      { label: "Serré", value: "petit" },
      { label: "Normal", value: "normal" },
      { label: "Aéré", value: "grand" },
    ],
    defaultValue: "normal",
  }),
  legendes: fields.checkbox({ label: "Afficher les légendes sous les photos", defaultValue: false }),
  zoom: fields.checkbox({ label: "Léger zoom au survol", defaultValue: true }),
});

export const galerieChamp = (label = "Galerie photo") => fields.object(galerieChamps(), { label });

const textesDe = (langue: "fr" | "en") => {
  const t = TEXTES_PAR_DEFAUT[langue];
  return {
    titreSection: fields.text({ label: "Titre de la galerie (page d'un article)", defaultValue: t.titreSection }),
    precedent: fields.text({ label: "Bouton : photo précédente", defaultValue: t.precedent }),
    suivant: fields.text({ label: "Bouton : photo suivante", defaultValue: t.suivant }),
    fermer: fields.text({ label: "Bouton : fermer", defaultValue: t.fermer }),
    compteur: fields.text({
      label: "Compteur de l'agrandissement",
      description: "{n} devient le numéro de la photo et {total} leur nombre.",
      defaultValue: t.compteur,
    }),
  };
};

export const textesGalerieFr = singleton({
  label: "Galerie photo : textes (français)",
  path: "src/donnees/galerie-fr",
  format: { data: "json" },
  schema: textesDe("fr"),
});

export const textesGalerieEn = singleton({
  label: "Galerie photo : textes (anglais)",
  path: "src/donnees/galerie-en",
  format: { data: "json" },
  schema: textesDe("en"),
});
