export interface ReaderParagraph {
  id: string;
  content: string;
}

export interface ReaderToken {
  id: string;
  /** Whether the token is a word rather than surrounding text. */
  isWord: boolean;
  value: string;
}
