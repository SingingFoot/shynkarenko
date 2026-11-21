import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from '../page.module.css';

const PDF = '/pdf/smachnogo-oleh-shynkarenko.pdf';

export default function Smachnogo() {
  return (
    <Layout
      title="Smachnoho! (Bon Appétit!)"
      description="Smachnoho! (Смачного!) — a novel by Oleh Shynkarenko. An ordinary Ukrainian story based on African folk tales. Free PDF download in Ukrainian.">
      <Head>
        <meta name="keywords" content="Смачного, Smachnoho, Bon Appetit, Олег Шинкаренко, Oleh Shynkarenko, роман, Ukrainian novel, PDF, free download" />
        <meta property="og:title" content="Smachnoho! — a novel by Oleh Shynkarenko" />
      </Head>
      <main className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>Smachnoho! (Bon Appétit!)</h1>
          <div className={styles.content}>
            <img
              src={useBaseUrl('/img/books/smachnogo.jpg')}
              alt="Smachnoho! Cover"
              className={styles.bookCover}
            />
            <p>
              <em>Смачного! Звичайна українська історія за мотивами африканських народних казок</em> —
              “Bon Appétit! An Ordinary Ukrainian Story Based on African Folk Tales” — is a novel
              Oleh Shynkarenko finished in Kyiv in December 2009.
            </p>
            <p>
              Vasko, a programmer at the Ukrainian branch of a foreign company, decides it is high time
              to act. Around him gather a small cast of friends and lovers — Petro, Archil, Olena — and
              a city in which appetite has quietly become the measure of everything. Cannibal parties are
              advertised like nightclub events, a vengeful fish settles scores for a pensioner, an enraged
              monkey takes on its own duties, and the road eventually leads to Africa and the mythical
              Tumba-Yumba.
            </p>
            <p>
              The novel mixes satire, grotesque and the logic of a folk tale. Chapters break into short
              episodes, internet chats, advertisements, poems, African songs and even fragments of code,
              so that the book reads like a collage of everything a hungry city consumes. Its question is
              deceptively simple: what does it mean to eat, and to be eaten, in an ordinary Ukrainian life?
            </p>
            <p>
              The edition opens with a preface by Tereza Chlaňová, associate professor at the Faculty of
              Arts of Charles University in Prague, and includes four colour illustrations.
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
                <strong>Read the novel for free</strong>
                <span>PDF · 156 pages · 5.8 MB · in Ukrainian</span>
              </div>
              <a
                className={styles.downloadButton}
                href={useBaseUrl(PDF)}
                download="Smachnogo - Oleh Shynkarenko.pdf"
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
