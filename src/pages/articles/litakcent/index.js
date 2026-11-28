import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/litakcent.json';
import {LitAkcentMasthead, FontLinks, LA_AUTHOR_URL} from '@site/src/components/LitAkcentArticle';
import styles from '@site/src/components/LitAkcent.module.css';

function Card({a}) {
  const thumb = useBaseUrl(a.thumb || '/');
  return (
    <Link to={`/articles/litakcent/${a.id}`} className={styles.card}>
      {a.thumb ? (
        <img src={thumb} alt="" className={styles.cardThumb} loading="lazy" />
      ) : (
        <span className={styles.cardThumbEmpty}>ЛА</span>
      )}
      <div>
        <h3 className={styles.cardTitle}>{a.title}</h3>
        <div className={styles.cardMeta}>
          <span className={styles.cardRubric}>{a.section}</span>
          <span>{a.dateLabel}</span>
          {a.hasVideo && <span className={styles.videoTag}>відео</span>}
        </div>
      </div>
    </Link>
  );
}

export default function LitAkcentIndex() {
  const author = useBaseUrl('/img/articles/litakcent/author.jpg');
  const years = [...new Set(ARTICLES.map((a) => a.date.slice(0, 4)))];
  const first = ARTICLES[ARTICLES.length - 1].date.slice(0, 4);
  const last = ARTICLES[0].date.slice(0, 4);

  return (
    <Layout
      title="ЛітАкцент — статті Олега Шинкаренка"
      description={`${ARTICLES.length} статей, рецензій, інтерв'ю та відеорепортажів Олега Шинкаренка, опублікованих у журналі «ЛітАкцент» у ${first}–${last} роках.`}>
      <FontLinks />
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page}>
        <LitAkcentMasthead note={`Архів автора · ${first}–${last}`} />
        <div className={styles.listWrap}>
          <div className={styles.authorHead}>
            <img src={author} alt="Олег Шинкаренко" />
            <div>
              <h1>Олег Шинкаренко</h1>
              <p>
                {ARTICLES.length} матеріалів у журналі <em>«ЛітАкцент»</em>, {first}–{last} ·{' '}
                <a href={LA_AUTHOR_URL} target="_blank" rel="noopener noreferrer">сторінка автора на litakcent.online</a>
              </p>
            </div>
          </div>

          {years.map((y) => (
            <section key={y}>
              <h2 className={styles.yearHead}>{y}</h2>
              <div className={styles.grid}>
                {ARTICLES.filter((a) => a.date.startsWith(y)).map((a) => (
                  <Card key={a.id} a={a} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
