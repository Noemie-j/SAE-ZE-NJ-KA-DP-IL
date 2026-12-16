import { Video, Radio } from "lucide-react";

export const webinaires = [
  {
    icone: Video,
    categorie: "Webinaire · 2021",
    titre: "Journée des Fatigues : oser son rythme avec le pacing",
    texte: "Replay en deux parties : présentation, puis questions-réponses.",
    liens: [
      { label: "Voir la partie 1 (YouTube)", url: "https://www.youtube.com/watch?v=dorVSKxs49w" },
      { label: "Voir la partie 2 (YouTube)", url: "https://www.youtube.com/watch?v=BoLgdcSefv4" },
    ],
  },
  {
    icone: Video,
    categorie: "Webinaire · 2023",
    titre: "Le pacing avec l'Afa Crohn RCH France",
    texte: "Replay du webinaire de novembre 2023.",
    liens: [{ label: "Voir le replay (YouTube)", url: "https://www.youtube.com/watch?v=Kh8n8FMciwo" }],
  },
  {
    icone: Radio,
    categorie: "Chronique RTL",
    titre: "Le pacing aide-t-il à gérer la fatigue chronique ?",
    texte: "Une chronique à regarder ou à écouter.",
    liens: [{ label: "Écouter la chronique", url: "https://www.rtl.fr/actu/sante/eviter-le-crash-le-pacing-aide-t-il-vraiment-a-gerer-la-fatigue-chronique-7900669374" }],
  },
];