export interface SpeechOptions {
  language?: string;
  pitch?: number;
  rate?: number;
  voice?: SpeechSynthesisVoice;
}

export function speak(text: string, options: SpeechOptions = {}): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = options.language ?? "fr-FR";
  utterance.pitch = options.pitch ?? 1;
  utterance.rate = options.rate ?? 1;
  utterance.voice = options.voice ?? null;
  window.speechSynthesis.speak(utterance);

  return utterance;
}
