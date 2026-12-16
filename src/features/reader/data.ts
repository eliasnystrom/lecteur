import { READER_TEXT_MOODS, type ReaderText } from "./types";

export const SAMPLE_TEXTS: ReaderText[] = [
  {
    author: "An original text for Lecteur",
    description: "A quiet walk through a French neighbourhood at the start of the day.",
    difficulty: "Beginner",
    id: "le-cafe-du-matin",
    mood: READER_TEXT_MOODS.calm,
    paragraphs: [
      "Chaque matin, Camille quitte son appartement pendant que la ville commence à s’éveiller. Dans la rue, les premiers pas résonnent sur les pavés et une odeur de pain chaud sort de la boulangerie.",
      "Elle marche sans se presser. Au coin de la place, le vieux réverbère éteint sa lumière quand le soleil arrive. Les volets des cafés s’ouvrent, les chaises rejoignent les terrasses, et le quartier retrouve sa voix.",
      "Camille commande un café tiède. Elle choisit une petite table près de la fenêtre, sort son carnet et regarde les passants. Certains courent, d’autres flânent avec un journal sous le bras.",
      "Pendant quelques minutes, rien d’important ne se passe. Pourtant, ce moment simple lui donne l’impression de commencer vraiment sa journée.",
    ],
    title: "Le café du matin",
  },
  {
    author: "An original text for Lecteur",
    description: "A letter from Marseille brings the scent of the sea back to a familiar desk.",
    difficulty: "Intermediate",
    id: "une-lettre-de-marseille",
    mood: READER_TEXT_MOODS.reflective,
    paragraphs: [
      "La lettre arrive un jeudi, dans une enveloppe bleu pâle. À l’intérieur, Luc reconnaît tout de suite l’écriture de sa sœur. Elle lui raconte son nouveau quartier à Marseille, entre le port et les petites rues qui montent vers la ville.",
      "Chaque matin, dit-elle, elle boit un café sur le quai. Les mouettes tournent au-dessus des bateaux, le vent soulève les nappes des restaurants, et les voix se mêlent dans plusieurs langues.",
      "Luc pose la lettre près de sa fenêtre. La pluie tombe doucement dehors, mais il imagine les pavés chauds, l’odeur du sel et les bateaux qui quittent le port. Il promet de préparer sa valise avant la fin de l’été.",
    ],
    title: "Une lettre de Marseille",
  },
  {
    author: "An original text for Lecteur",
    description: "A late-night visit changes one reader’s view of an old neighbourhood library.",
    difficulty: "Intermediate",
    id: "la-bibliotheque-de-minuit",
    mood: READER_TEXT_MOODS.warm,
    paragraphs: [
      "À minuit, la bibliothèque devrait être fermée. Pourtant, une lumière brille derrière les hautes fenêtres. Nora pousse la porte et découvre le silence parfait des rayonnages.",
      "Une bibliothécaire qu’elle ne connaît pas pose un livre sur le comptoir. « Celui-ci vous attendait », dit-elle. Nora ouvre le volume. Entre les pages, elle retrouve une photo de son grand-père, enfant, dans ce même quartier.",
      "Elle s’assoit près de la fenêtre. Très vite, la ville paraît disparaître, remplacée par des voix anciennes et par les histoires que le livre semble raconter tout seul.",
    ],
    title: "La bibliothèque de minuit",
  },
];
