// C'est le seul fichier à modifier pour changer les textes du site.
// Tout ce qui est marqué [Démo] est fictif.

const SITE = {
  nom: "BAYALAz",
  accroche: "[Démo] Enseignant, auteur et citoyen engagé. Texte à remplacer par la vraie présentation.",
  photo: "", // ex : "portrait.jpg" (fichier déposé dans le dépôt)
  email: "contact@exemple.local",
  reseaux: [
    { nom: "Facebook", lien: "" },
    { nom: "LinkedIn", lien: "" },
    { nom: "YouTube", lien: "" }
  ]
};

const PARCOURS = [
  { periode: "[Démo] Période", titre: "Formation", texte: "Parcours académique à renseigner." },
  { periode: "[Démo] Période", titre: "Expérience professionnelle", texte: "Fonctions exercées à renseigner." },
  { periode: "[Démo] Période", titre: "Responsabilités", texte: "Engagements et responsabilités à renseigner." }
];

const ENGAGEMENTS = [
  { titre: "[Démo] Vision et convictions", texte: "Présentation des convictions du propriétaire du site, à rédiger avec lui." },
  { titre: "[Démo] Initiatives citoyennes", texte: "Actions et initiatives menées, à renseigner." },
  { titre: "[Démo] Activités publiques", texte: "Interventions et activités publiques, à renseigner." }
];

const ARTICLES = [
  { id: 1, titre: "[Démo] Réflexion sur l'éducation", categorie: "Éducation", date: "2026-12-01",
    resume: "Résumé fictif d'un article sur l'école.",
    contenu: ["Premier paragraphe fictif de démonstration.", "Deuxième paragraphe fictif. Les vrais textes seront ajoutés plus tard."] },
  { id: 2, titre: "[Démo] Analyse d'un débat public", categorie: "Analyses", date: "2026-11-15",
    resume: "Résumé fictif d'une analyse.",
    contenu: ["Contenu fictif de démonstration.", "Cet article sera remplacé par un vrai texte."] },
  { id: 3, titre: "[Démo] La citoyenneté au quotidien", categorie: "Citoyenneté", date: "2026-10-20",
    resume: "Résumé fictif d'un texte sur la vie citoyenne.",
    contenu: ["Contenu fictif de démonstration."] }
];

const ACTUALITES = [
  { titre: "[Démo] Conférence d'exemple", type: "conference", date: "2027-01-20", lieu: "Lieu à définir", texte: "Description fictive d'une conférence." },
  { titre: "[Démo] Actualité d'exemple", type: "actualite", date: "2026-12-10", lieu: "", texte: "Texte fictif d'une actualité." },
  { titre: "[Démo] Discours d'exemple", type: "discours", date: "2026-11-05", lieu: "Lieu à définir", texte: "Résumé fictif d'un discours." }
];

// fichier : nom d'une image déposée dans le dépôt ; lien : adresse d'une vidéo (YouTube...)
const GALERIE = [
  { type: "photo", titre: "Photo 1", fichier: "", lien: "" },
  { type: "photo", titre: "Photo 2", fichier: "", lien: "" },
  { type: "video", titre: "Vidéo 1", fichier: "", lien: "" },
  { type: "photo", titre: "Photo 3", fichier: "", lien: "" }
];q
