export type LearningStatus = "learning" | "known";
export type WordStatuses = Record<string, LearningStatus>;
export type VocabularyFilter = "all" | LearningStatus;
