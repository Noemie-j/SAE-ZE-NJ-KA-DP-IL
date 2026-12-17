import { Gauge, ListChecks, Smartphone, BookOpen } from "lucide-react";

export const outilsEvaluation = [
  {
    icone: Gauge,
    categorie: "Échelle",
    titre: "Échelles de capacité et de sévérité",
    texte: "En trois parties : capacité physique, capacité cognitive et sévérité des symptômes. Conçues par Jodi Basset (HFME), traduites par l'ASFC.",
    liens: [
      { label: "Télécharger les échelles (PDF)", url: "https://www.asso-sfc.org/documents/100-Voir-les-echelles-.pdf", pdf: true },
    ],
  },
  {
    icone: ListChecks,
    categorie: "Échelle",
    titre: "Échelle de Bell",
    texte: "Traduction française de l'ASFC, en version simple et en version illustrée.",
    liens: [
      { label: "Télécharger l'échelle (PDF)", url: "https://www.asso-sfc.org/documents/100-Echelle-de-Bell-traduction-francaise-ASFC.pdf", pdf: true },
      { label: "Télécharger la version illustrée (PDF)", url: "https://www.asso-sfc.org/documents/100-Bell-version-illustree.pdf", pdf: true },
    ],
  },
  {
    icone: Smartphone,
    categorie: "Application",
    titre: "ME/CFS Pacing (EMERGE)",
    texte: "Une application de l'association australienne EMERGE, pour les formes légères à modérées.",
    liens: [
      { label: "Voir l'application sur Google Play", url: "https://play.google.com/store/apps/details?id=au.org.emerge.pacing&hl=fr&pli=1" },
    ],
  },
  {
    icone: BookOpen,
    categorie: "Tutos",
    titre: "Les outils du petit guide",
    texte: "Boussole de l'énergie, agenda, routine de vie… Fiches à imprimer et explications sur le blog de l'ASFC.",
    liens: [
      { label: "Voir les tutos pacing sur le blog", url: "https://blog.asso-sfc.fr/le-pacing/" },
    ],
  },
];