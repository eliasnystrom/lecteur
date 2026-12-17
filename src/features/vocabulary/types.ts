export type LearningStatus = "learning" | "known";
export type WordStatuses = Readonly<Record<string, LearningStatus>>;
export type VocabularyFilter = "all" | LearningStatus;
