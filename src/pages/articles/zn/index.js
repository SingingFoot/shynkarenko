import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/zn.json';
import {ZnFonts, ZnMasthead, ZN_AUTHOR_URL} from '@site/src/components/ZnArticle';
import styles from '@site/src/components/Zn.module.css';

function Tile({a}) {
  const img = useBaseUrl(a.thumb);
  return (
    <Link to={`/articles/zn/${a.id}`} className={styles.tile}>
      <img src={img} alt="" />
      <div className={styles.tileTitle}>{a.title}</div>
      <div className={styles.tileMeta}>
        {a.section} · {a.dateLabel.replace(/, \d\d:\d\d$/, '')}
      </div>
      <div className={styles.tileDesc}>{a.description}</div>
    </Link>
  );
}

export default function ZnIndex() {
  const avatar = useBaseUrl('/img/articles/zn/author.jpg');
  return (
    <Layout title="ZN.ua (Дзеркало тижня) — Олег Шинкаренко" description="Статті Олега Шинкаренка в «Дзеркалі тижня» (ZN.ua), 2008–2015.">
      <ZnFonts />
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page}>
        <ZnMasthead />
        <div className={styles.container}>
          <div className={styles.crumbs}>
            <Link to="/articles">Головна</Link> <span>&gt;</span> Автори <span>&gt;</span> Олег Шинкаренко
          </div>
          <div className={styles.sectionHead} style={{marginTop: 8}}>Автор</div>
          <div className={styles.authorCard}>
            <img src={avatar} alt="Олег Шинкаренко" />
            <h1>Олег Шинкаренко</h1>
            <p>
              «Дзеркало тижня» ·{' '}
              <a href={ZN_AUTHOR_URL} target="_blank" rel="noopener noreferrer">сторінка автора на ZN.ua</a>
            </p>
          </div>
          <div className={styles.sectionHead}>Статті автора ({ARTICLES.length})</div>
          <div className={styles.grid}>
            {ARTICLES.map((a) => (
              <Tile key={a.id} a={a} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
