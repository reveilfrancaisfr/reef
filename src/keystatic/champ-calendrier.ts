import { fields } from "@keystatic/core";
import { media } from "./champ-media";

export const calendrierChamps = () => ({
  cases: fields.array(
    fields.object({
      numero: fields.text({ label: "Numéro ou texte sur la case", description: "Vide : le rang de la case." }),
      date: fields.date({ label: "S'ouvre à partir du (facultatif)" }),
      titre: fields.text({ label: "Titre du post" }),
      texte: fields.text({ label: "Texte du post", multiline: true }),
      image: media({ label: "Image (facultative)", genre: "image" }),
      lien: fields.text({ label: "Lien vers l'article (facultatif)", description: "Par exemple /fr/blog/mon-article/" }),
    }),
    { label: "Les cases", itemLabel: (props) => props.fields.titre.value || "(case)" },
  ),
});