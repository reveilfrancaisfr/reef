import './src/keystatic/habillage';
import { ecranEntree } from './src/keystatic/intro';
import { campagne, casesCalendrier } from './src/keystatic/campagne';
import { afficheAccueil } from './src/keystatic/affiche';
import { config } from '@keystatic/core';
import { createElement } from 'react';
import { accueilEn, accueilFr, dispositionAccueil } from './src/keystatic/accueil';
import { apparenceSite } from './src/keystatic/apparence-site';
import {
  articlesEn,
  articlesFr,
  ficheAuteurEn,
  ficheAuteurFr,
  ficheSujetEn,
  ficheSujetFr,
} from './src/keystatic/articles';
import { identiteSite } from './src/keystatic/identite-site';
import { pagesArticles } from './src/keystatic/pages-articles';
import { textesDocumentsEn, textesDocumentsFr } from './src/keystatic/champ-documents';
import { textesGalerieEn, textesGalerieFr } from './src/keystatic/champ-galerie';
import { pagesLibres } from './src/keystatic/pages-libres';
import {
  aProposEn,
  aProposFr,
  conditionsEn,
  conditionsFr,
  confidentialiteEn,
  confidentialiteFr,
  contactEn,
  contactFr,
  mentionsEn,
  mentionsFr,
  siteEn,
  siteFr,
} from './src/keystatic/pages';
import {
  auteursEn,
  auteursFr,
  introuvableEn,
  introuvableFr,
  rechercheEn,
  rechercheFr,
  sujetsEn,
  sujetsFr,
} from './src/keystatic/pages-restantes';

// Stockage : fichiers locaux avec `pnpm dev`, GitHub en ligne (chaque Save
// devient un commit sur main, et Vercel reconstruit le site).
// PUBLIC_KEYSTATIC_MODE=github force le mode GitHub en local : a n'utiliser
// qu'une fois, pour creer la GitHub App.
const MODE_GITHUB = import.meta.env.PROD || import.meta.env.PUBLIC_KEYSTATIC_MODE === 'github';

/** Le même formulaire, avec un nom plus clair dans le menu. */
const nom = <T extends object>(formulaire: T, label: string): T => ({ ...formulaire, label });

/** Les petits formulaires des pages d'articles, triés par langue. */
const articles = (anglais: boolean) => (Object.keys(pagesArticles) as (keyof typeof pagesArticles)[]).filter((cle) => cle.endsWith('En') === anglais);

export default config({
  storage: MODE_GITHUB
    ? { kind: 'github', repo: 'reveilfrancaisfr/reef' }
    : { kind: 'local' },
  // Le menu de gauche : ce qui sert souvent en haut, le reste en bas. Les noms affichés sont donnés plus bas avec nom().
  ui: {
    brand: {
      name: 'Réveil Français',
      mark: () => createElement('img', { src: '/medias/logo.png', alt: '', height: 24 }),
    },
    navigation: {
      '✏️ Publier': ['articlesFr', 'pagesLibres'],
      '🏠 Accueil': ['afficheAccueil', 'ecranEntree'],
      '📣 Campagne': ['campagne', 'casesCalendrier'],
      '👥 Auteurs et sujets': ['ficheAuteurFr', 'ficheSujetFr'],
      '🎨 Réglages du site': ['identiteSite', 'apparenceSite', 'siteFr'],
      '📄 Autres pages': ['aProposFr', 'contactFr', 'sujetsFr', 'auteursFr', 'rechercheFr', 'introuvableFr', 'mentionsFr', 'confidentialiteFr', 'conditionsFr'],
      '🧩 Petits textes (rarement utile)': ['textesDocumentsFr', 'textesGalerieFr', ...articles(false)],
      '🇬🇧 Version anglaise': ['articlesEn', 'ficheAuteurEn', 'ficheSujetEn', 'accueilEn', 'dispositionAccueil', 'siteEn', 'aProposEn', 'contactEn', 'sujetsEn', 'auteursEn', 'rechercheEn', 'introuvableEn', 'mentionsEn', 'confidentialiteEn', 'conditionsEn', 'textesDocumentsEn', 'textesGalerieEn', ...articles(true)],
      '🗄️ Ancien accueil (plus affiché)': ['accueilFr'],
    },
  },
  collections: {
    casesCalendrier: nom(casesCalendrier, 'Calendrier, case par case'),
    pagesLibres: nom(pagesLibres, 'Créer une page'),
    articlesFr: nom(articlesFr, 'Écrire un article'),
    articlesEn,
    ficheAuteurFr: nom(ficheAuteurFr, 'Auteurs'),
    ficheAuteurEn,
    ficheSujetFr: nom(ficheSujetFr, 'Sujets'),
    ficheSujetEn,
  },
  singletons: {
    ecranEntree: nom(ecranEntree, "Écran d’entrée (lever de soleil)"),
    campagne: nom(campagne, 'Rebours, frise et FAQ'),
    afficheAccueil: nom(afficheAccueil, "Textes de la page d’accueil"),
    accueilFr,
    accueilEn,
    dispositionAccueil,
    identiteSite: nom(identiteSite, 'Nom, logo, e-mail'),
    apparenceSite: nom(apparenceSite, 'Couleurs et polices'),
    ...pagesArticles,
    textesDocumentsFr,
    textesDocumentsEn,
    textesGalerieFr,
    textesGalerieEn,
    siteFr: nom(siteFr, 'Menu et pied de page'),
    siteEn,
    aProposFr: nom(aProposFr, 'À propos'),
    aProposEn,
    contactFr: nom(contactFr, 'Contact'),
    contactEn,
    sujetsFr: nom(sujetsFr, 'Page « Sujets »'),
    sujetsEn,
    auteursFr: nom(auteursFr, 'Page « Auteurs »'),
    auteursEn,
    rechercheFr: nom(rechercheFr, 'Recherche'),
    rechercheEn,
    introuvableFr: nom(introuvableFr, 'Page introuvable (404)'),
    introuvableEn,
    mentionsFr: nom(mentionsFr, 'Mentions légales'),
    mentionsEn,
    confidentialiteFr: nom(confidentialiteFr, 'Confidentialité'),
    confidentialiteEn,
    conditionsFr: nom(conditionsFr, "Conditions d’utilisation"),
    conditionsEn,
  },
});
