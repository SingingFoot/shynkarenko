import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from '../page.module.css';

const PDF = '/pdf/yak-znyknuty-povnistyu-oleh-shynkarenko.pdf';

export default function Yak() {
  return (
    <Layout
      title="How to Disappear Completely"
      description="How to Disappear Completely (Як зникнути повністю) — short stories by Oleh Shynkarenko, winner of the 2006 Smoloskyp Literary Award. Free PDF download in Ukrainian.">
      <Head>
        <meta name="keywords" content="Як зникнути повністю, How to Disappear Completely, Олег Шинкаренко, Oleh Shynkarenko, оповідання, short stories, Smoloskyp, Смолоскип, PDF, free download" />
        <meta property="og:title" content="How to Disappear Completely — short stories by Oleh Shynkarenko" />
      </Head>
      <main className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>How to Disappear Completely</h1>
          <div className={styles.content}>
            <img
              src={useBaseUrl('/img/books/yak.jpg')}
              alt="How to Disappear Completely Cover"
              className={styles.bookCover}
            />
            <p>
              <em>Як зникнути повністю</em> (How to Disappear Completely) is Oleh Shynkarenko’s first
              collection of short fiction — thirty-two stories, dialogues and a radio play, winner of the
              2006 Smoloskyp Literary Award (Kyiv: Smoloskyp, 2007).
            </p>
            <p>
              As the critic Yurii Hanoshenko writes in his preface, the book is a deliberate
              deconstruction of social stereotypes, both ideological and behavioural. Through fantasy
              and the absurd it presents a whole gallery of neurotic, lonely, comically tragic and
              tragically comic characters, behind whom opens a universe of nonsense where our logic is
              merely a system error. Masha and Vitya from the old Soviet New Year film have suddenly
              grown up and discovered that finding Grandfather Frost in a fairy-tale forest is easier
              than finding meaning in their own everyday lives.
            </p>
            <p>
              Life in these stories never stops being fantastic, yet it ceases to be a fairy tale and
              turns into a sticky, inescapable absurdity — a tangled dream from which one can only pass
              into another, identical dream. The characters talk incessantly, but their dialogues fall
              apart into monologues nobody hears; they are locked inside their loneliness as if in a dark
              wardrobe or the drum of a washing machine. Nobody quite dies here: people turn into ghosts,
              parts of mechanisms, or remain forever on the eve of something. Urban and technocratic
              detail — absurd devices, passageways, beer halls, cramped flats — slowly crowds the human
              being out, until the very idea of a happy ending becomes impossible, and perhaps unnecessary.
            </p>
            <p>
              This edition includes 62 drawings and prints by the Zaporizhzhia artist Serhiy Zarudnyak,
              placed alongside the stories they echo, and opens each story with an engraved seashell.
            </p>

            <div className={styles.downloadCard}>
              <div className={styles.downloadIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                  <path d="M14 3v5h5" />
                  <path d="M12 11v6" />
                  <path d="M9.5 14.5 12 17l2.5-2.5" />
                </svg>
              </div>
              <div className={styles.downloadText}>
                <strong>Read the collection for free</strong>
                <span>PDF · 228 pages · 9.6 MB · in Ukrainian</span>
              </div>
              <a
                className={styles.downloadButton}
                href={useBaseUrl(PDF)}
                download="Yak znyknuty povnistyu - Oleh Shynkarenko.pdf"
                target="_blank"
                rel="noopener">
                Download PDF ↓
              </a>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
