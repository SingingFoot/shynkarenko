import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/bihus.json';
import {BihusMasthead, BihusFonts, BIHUS_AUTHOR_URL} from '@site/src/components/BihusArticle';
import styles from '@site/src/components/Bihus.module.css';

function Card({a}) {
  const img = useBaseUrl(a.lead || '/img/articles/litakcent/author.jpg');
  return (
    <Link to={`/articles/bihus/${a.id}`} className={styles.card}>
      <div className={styles.cardImg}>
        <img src={img} alt="" loading="lazy" />
        {a.videos.length > 0 && <span className={styles.play}>▶ Відео</span>}
      </div>
      <span className={styles.cat} style={{alignSelf: 'flex-start'}}>{a.section}</span>
      <h3>{a.title}</h3>
      <small>{a.dateLabel}</small>
    </Link>
  );
}

export default function BihusIndex() {
  return (
    <Layout title="Bihus.info — Олег Шинкаренко" description="Матеріали Олега Шинкаренка для проєкту «Наші гроші» на Bihus.Info (2015): тексти та відео.">
      <BihusFonts />
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page}>
        <BihusMasthead />
        <div className={styles.wrap}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link> / Bihus.info
          </nav>
          <span className={styles.cat}>Журналіст</span>
          <h1 className={styles.listTitle}>Олег Шинкаренко</h1>
          <p className={styles.listSub}>
            {ARTICLES.length} матеріали для антикорупційної програми «Наші гроші», листопад 2015 — тексти та відеосюжети ·{' '}
            <a href={BIHUS_AUTHOR_URL} target="_blank" rel="noopener noreferrer">сторінка автора на bihus.info</a>
          </p>
          <div className={styles.cards}>
            {ARTICLES.map((a) => <Card key={a.id} a={a} />)}
          </div>
        </div>
      </main>
    </Layout>
  );
}
