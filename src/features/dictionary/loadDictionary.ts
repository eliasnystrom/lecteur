import type { Dictionary } from "./types";

const SAMPLE_DICTIONARY: Dictionary = {
  appartement: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/a.paʁ.tə.mɑ̃/",
    translation: "apartment",
  },
  bateaux: {
    partOfSpeech: "noun · plural masculine",
    pronunciation: "/ba.to/",
    translation: "boats",
  },
  bibliothécaire: {
    partOfSpeech: "noun",
    pronunciation: "/bi.bli.jɔ.te.kɛʁ/",
    translation: "librarian",
  },
  bibliothèque: {
    partOfSpeech: "noun · feminine",
    pronunciation: "/bi.bli.jɔ.tɛk/",
    translation: "library",
  },
  boulangerie: {
    partOfSpeech: "noun · feminine",
    pronunciation: "/bu.lɑ̃.ʒə.ʁi/",
    translation: "bakery",
  },
  brille: {
    partOfSpeech: "verb · briller, third-person singular",
    pronunciation: "/bʁij/",
    translation: "shines",
  },
  café: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/ka.fe/",
    translation: "coffee; café",
  },
  chaises: {
    partOfSpeech: "noun · plural feminine",
    pronunciation: "/ʃɛz/",
    translation: "chairs",
  },
  flânent: {
    partOfSpeech: "verb · flâner, third-person plural",
    pronunciation: "/flɑn/",
    translation: "stroll; wander leisurely",
  },
  fenêtres: {
    partOfSpeech: "noun · plural feminine",
    pronunciation: "/fə.nɛtʁ/",
    translation: "windows",
  },
  lettre: {
    partOfSpeech: "noun · feminine",
    pronunciation: "/lɛtʁ/",
    translation: "letter",
  },
  lumière: {
    partOfSpeech: "noun · feminine",
    pronunciation: "/ly.mjɛʁ/",
    translation: "light",
  },
  matin: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/ma.tɛ̃/",
    translation: "morning",
  },
  minuit: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/mi.nɥi/",
    translation: "midnight",
  },
  mouettes: {
    partOfSpeech: "noun · plural feminine",
    pronunciation: "/mu.ɛt/",
    translation: "seagulls",
  },
  odeur: {
    partOfSpeech: "noun · feminine",
    pronunciation: "/ɔ.dœʁ/",
    translation: "smell; scent",
  },
  pages: {
    partOfSpeech: "noun · plural feminine",
    pronunciation: "/paʒ/",
    translation: "pages",
  },
  pain: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/pɛ̃/",
    translation: "bread",
  },
  pavés: {
    partOfSpeech: "noun · plural masculine",
    pronunciation: "/pa.ve/",
    translation: "paving stones",
  },
  port: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/pɔʁ/",
    translation: "harbour",
  },
  quartier: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/kaʁ.tje/",
    translation: "neighbourhood; district",
  },
  quai: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/ke/",
    translation: "quay; platform",
  },
  rayonnages: {
    partOfSpeech: "noun · plural feminine",
    pronunciation: "/ʁɛ.jɔ.naʒ/",
    translation: "bookshelves",
  },
  réverbère: {
    note: "A streetlamp; especially the old-fashioned kind on a city street.",
    partOfSpeech: "noun · masculine",
    pronunciation: "/ʁe.vɛʁ.bɛʁ/",
    translation: "streetlamp",
  },
  rue: {
    partOfSpeech: "noun · feminine",
    pronunciation: "/ʁy/",
    translation: "street",
  },
  silence: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/si.lɑ̃s/",
    translation: "silence",
  },
  terrasses: {
    partOfSpeech: "noun · plural feminine",
    pronunciation: "/tɛ.ʁas/",
    translation: "outdoor café terraces",
  },
  tiède: {
    partOfSpeech: "adjective",
    pronunciation: "/tjɛd/",
    translation: "lukewarm; warm",
  },
  valise: {
    partOfSpeech: "noun · feminine",
    pronunciation: "/va.liz/",
    translation: "suitcase",
  },
  vent: {
    partOfSpeech: "noun · masculine",
    pronunciation: "/vɑ̃/",
    translation: "wind",
  },
  volets: {
    partOfSpeech: "noun · plural masculine",
    pronunciation: "/vɔ.lɛ/",
    translation: "shutters",
  },
};

export function loadDictionary(): Dictionary {
  return SAMPLE_DICTIONARY;
}
