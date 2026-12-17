import { useId, type ReactElement } from "react";

import { SAMPLE_TEXTS, type ReaderText } from "@/features/reader";
import { Button, Eyebrow, Icon } from "@/shared/ui";

import { FeaturedTextCard } from "./FeaturedTextCard";
import { LibraryTextCard } from "./LibraryTextCard";

import styles from "./LibraryPage.module.css";

interface LibraryPageProps {
  onAddText: () => void;
  onOpenText: (text: ReaderText) => void;
  texts: ReaderText[];
}

export function LibraryPage({ onAddText, onOpenText, texts }: LibraryPageProps): ReactElement {
  const [featuredText] = SAMPLE_TEXTS;
  const libraryHeadingId = useId();

  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div>
          <Eyebrow>Your French reading space</Eyebrow>
          <h1>Read slowly. Learn naturally.</h1>
          <p className={styles.lead}>
            Bring a French text, open any word, and keep track of what you already know.
          </p>
        </div>
        <Button onClick={onAddText}>
          <Icon name="plus" size={17} />
          Add your text
        </Button>
      </section>
      {featuredText && <FeaturedTextCard onSelect={onOpenText} text={featuredText} />}
      <section aria-labelledby={libraryHeadingId} className={styles.collection}>
        <div className={styles.heading}>
          <div>
            <Eyebrow>Pick a text</Eyebrow>
            <h2 id={libraryHeadingId}>Your library</h2>
          </div>
          <span>{texts.length} texts</span>
        </div>
        <div className={styles.grid}>
          {texts.map(text => (
            <LibraryTextCard key={text.id} onSelect={onOpenText} text={text} />
          ))}
        </div>
      </section>
    </div>
  );
}
