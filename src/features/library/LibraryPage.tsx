import { useId, type ReactElement } from "react";

import { SAMPLE_TEXTS, type ReaderText } from "@/features/reader";
import { Icon } from "@/shared/ui";

import { FeaturedTextCard } from "./FeaturedTextCard";
import { LibraryTextCard } from "./LibraryTextCard";

import styles from "./LibraryPage.module.css";
import buttonStyles from "@/shared/ui/Button.module.css";
import typographyStyles from "@/shared/ui/Typography.module.css";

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
          <p className={typographyStyles.eyebrow}>Your French reading space</p>
          <h1>Read slowly. Learn naturally.</h1>
          <p className={styles.lead}>
            Bring a French text, open any word, and keep track of what you already know.
          </p>
        </div>
        <button className={buttonStyles.primary} onClick={onAddText} type="button">
          <Icon name="plus" size={17} />
          Add your text
        </button>
      </section>
      {featuredText && <FeaturedTextCard onSelect={onOpenText} text={featuredText} />}
      <section aria-labelledby={libraryHeadingId} className={styles.collection}>
        <div className={styles.heading}>
          <div>
            <p className={typographyStyles.eyebrow}>Pick a text</p>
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
