// scripts/poser-galerie.mjs - branche la galerie photo dans les fichiers existants du projet.
//
// À lancer à la racine du projet : node scripts/poser-galerie.mjs
// Il faut que les documents joints soient déjà posés (scripts/poser-documents.mjs) : la galerie s'appuie sur eux.
// - Chaque modification s'appuie sur une ligne précise du fichier ; si une seule des lignes obligatoires est
//   introuvable ou présente plusieurs fois, RIEN n'est écrit et le script dit laquelle.
// - Deux réglages sont facultatifs (.gitignore et la commande de build) : s'ils échouent, le script le signale
//   et vous dit quoi ajouter à la main, sans bloquer le reste.
// - Relançable sans danger : une modification déjà posée est reconnue et sautée.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const NOUVEAUX = [
  "src/components/Galerie/galerie.ts",
  "src/components/Galerie/textes.ts",
  "src/components/Galerie/lire-textes.ts",
  "src/components/Galerie/Galerie.astro",
  "src/components/Blocs/GaleriePhotos.astro",
  "src/keystatic/champ-galerie.ts",
  "scripts/galerie-miniatures.mjs",
];

/**
 * Un fichier : ses modifications. `deja` : un texte qui prouve que la modification est posée.
 * `ancre` + `avant` ou `apres` : insertion autour d'une ligne repère. `ancre` + `par` : remplacement. `fin` : ajout en fin de fichier.
 */
const MODIFICATIONS = [
  {
    fichier: "keystatic.config.ts",
    changes: [
      {
        deja: "champ-galerie",
        ancre: "import { textesDocumentsEn, textesDocumentsFr } from './src/keystatic/champ-documents';\n",
        apres: "import { textesGalerieEn, textesGalerieFr } from './src/keystatic/champ-galerie';\n",
      },
      {
        deja: "'Galerie photo'",
        ancre: "      'Documents joints': ['textesDocumentsFr', 'textesDocumentsEn'],\n",
        apres: "      'Galerie photo': ['textesGalerieFr', 'textesGalerieEn'],\n",
      },
      {
        deja: "    textesGalerieFr,\n",
        ancre: "    textesDocumentsEn,\n",
        apres: "    textesGalerieFr,\n    textesGalerieEn,\n",
      },
    ],
  },
  {
    fichier: "src/content.config.ts",
    changes: [
      {
        deja: "galerie: z",
        ancre: "            integre: z.boolean().nullish(),\n          }),\n        )\n        .default([]),\n",
        apres: `      // Galerie photo saisie dans Keystatic : photos une par une et/ou dossier de public/galeries/.
      galerie: z
        .object({
          photos: z
            .array(
              z.object({
                image: z.string().nullish(),
                description: z.string().nullish(),
                legende: z.string().nullish(),
              }),
            )
            .default([]),
          dossier: z.string().nullish(),
          disposition: z.string().nullish(),
          colonnes: z.string().nullish(),
          ratio: z.string().nullish(),
          ecart: z.string().nullish(),
          legendes: z.boolean().nullish(),
          zoom: z.boolean().nullish(),
        })
        .optional(),
`,
      },
    ],
  },
  {
    fichier: "src/keystatic/articles.ts",
    changes: [
      {
        deja: "champ-galerie",
        ancre: 'import { documentsChamp } from "./champ-documents";\n',
        apres: 'import { galerieChamp } from "./champ-galerie";\n',
      },
      {
        deja: "galerieChamp(",
        ancre: '      documents: documentsChamp("Documents joints (PDF, Word, Excel…)"),\n',
        apres: '      galerie: galerieChamp("Galerie photo"),\n',
      },
    ],
  },
  {
    fichier: "src/keystatic/pages-libres.ts",
    changes: [
      {
        deja: "champ-galerie",
        ancre: 'import { documentsChamp } from "./champ-documents";\n',
        apres: 'import { galerieChamps } from "./champ-galerie";\n',
      },
      {
        deja: "galerieChamps()",
        ancre: '  espace: {\n    label: "Espace ou séparateur",\n',
        avant: `  galerie: {
    label: "Galerie photo",
    schema: fields.object({ ...enTeteDeSection(), ...galerieChamps(), apparence: apparence() }),
  },
`,
      },
    ],
  },
  {
    fichier: "src/components/Blocs/Blocs.astro",
    changes: [
      {
        deja: "GaleriePhotos from",
        ancre: 'import DocumentsBloc from "./DocumentsBloc.astro";\n',
        apres: 'import GaleriePhotos from "./GaleriePhotos.astro";\n',
      },
      {
        deja: "galerie: GaleriePhotos",
        ancre: "  documents: DocumentsBloc,\n",
        apres: "  galerie: GaleriePhotos,\n",
      },
    ],
  },
  {
    fichier: "src/components/Pages/ArticlePage.astro",
    changes: [
      {
        deja: "Galerie from",
        ancre: 'import ListeDocuments from "@components/Documents/ListeDocuments.astro";\n',
        apres: 'import Galerie from "@components/Galerie/Galerie.astro";\n',
      },
      {
        deja: "const galerie = ",
        ancre: "const documents = post.data.documents ?? [];\n",
        apres: "// La galerie photo saisie dans Keystatic, affichée sous le texte (avant les documents joints).\nconst galerie = post.data.galerie;\n",
      },
      {
        deja: "<Galerie ",
        ancre: '      <ListeDocuments documents={documents} locale={locale} avecTitre variante="article" />\n',
        avant: '      <Galerie donnees={galerie} locale={locale} avecTitre variante="article" />\n\n',
      },
    ],
  },
  {
    fichier: ".gitignore",
    optionnel: "Ajoutez à la main la ligne : public/vignettes-galerie/",
    changes: [
      {
        deja: "public/vignettes-galerie",
        fin: "\n# Miniatures des galeries photo, fabriquées au build (scripts/galerie-miniatures.mjs)\npublic/vignettes-galerie/\n",
      },
    ],
  },
  {
    fichier: "package.json",
    optionnel:
      'Dans la commande "build" de package.json, ajoutez « node scripts/galerie-miniatures.mjs && » juste avant « astro build » (et la même chose dans la commande de build de vercel.json, s\'il y en a une).',
    changes: [
      {
        deja: "galerie-miniatures",
        ancre: "node scripts/favicon.mjs && astro build",
        par: "node scripts/favicon.mjs && node scripts/galerie-miniatures.mjs && astro build",
      },
    ],
  },
];

const erreurs = [];
const avertissements = [];
const manquants = NOUVEAUX.filter((f) => !existsSync(f));
if (manquants.length) erreurs.push(`Fichiers à poser d'abord (décompressez l'archive à la racine du projet) :\n  - ${manquants.join("\n  - ")}`);
if (!existsSync("keystatic.config.ts")) erreurs.push("keystatic.config.ts est introuvable : lancez ce script à la racine du projet (/workspaces/reef).");

const resultats = [];
if (erreurs.length === 0) {
  for (const { fichier, changes, optionnel } of MODIFICATIONS) {
    if (!existsSync(fichier)) {
      if (optionnel) avertissements.push(`${fichier} : fichier introuvable. ${optionnel}`);
      else erreurs.push(`${fichier} : fichier introuvable.`);
      continue;
    }
    const brut = readFileSync(fichier, "utf8");
    const crlf = brut.includes("\r\n");
    let texte = crlf ? brut.replace(/\r\n/g, "\n") : brut;
    let posees = 0;
    const problemes = [];
    for (const c of changes) {
      if (texte.includes(c.deja)) continue;
      if (c.fin !== undefined) {
        texte += (texte.endsWith("\n") ? "" : "\n") + c.fin;
        posees += 1;
        continue;
      }
      const nombre = texte.split(c.ancre).length - 1;
      if (nombre !== 1) {
        problemes.push(`la ligne repère ${nombre === 0 ? "est introuvable" : `apparaît ${nombre} fois`} :\n    ${JSON.stringify(c.ancre.trim())}`);
        continue;
      }
      if (c.par !== undefined) texte = texte.replace(c.ancre, () => c.par);
      else texte = c.avant !== undefined ? texte.replace(c.ancre, () => c.avant + c.ancre) : texte.replace(c.ancre, () => c.ancre + c.apres);
      posees += 1;
    }
    if (problemes.length > 0) {
      if (optionnel) avertissements.push(`${fichier} : ${problemes[0]}\n    ${optionnel}`);
      else for (const p of problemes) erreurs.push(`${fichier} : ${p}`);
      if (optionnel) continue;
    }
    resultats.push({ fichier, texte: crlf ? texte.replace(/\n/g, "\r\n") : texte, posees });
  }
}

if (erreurs.length > 0) {
  console.error("\nRien n'a été modifié.\n");
  for (const e of erreurs) console.error(`✗ ${e}\n`);
  console.error("Envoyez-moi ce message et le fichier concerné : je corrige le script.");
  process.exit(1);
}

for (const { fichier, texte, posees } of resultats) {
  if (posees > 0) writeFileSync(fichier, texte);
  console.log(`${posees > 0 ? "✓" : "·"} ${fichier} : ${posees > 0 ? `${posees} modification(s) posée(s)` : "déjà à jour"}`);
}
for (const a of avertissements) console.log(`\n⚠ ${a}`);
console.log("\nTerminé. Vérifiez avec : git status");
