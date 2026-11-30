import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/bukvoid.json';
import {BukvoidHeader, BV_AUTHOR_URL} from '@site/src/components/BukvoidArticle';
import styles from '@site/src/components/Bukvoid.module.css';

function Row({a}) {
  const img = useBaseUrl(a.image || '/img/articles/litakcent/author.jpg');
  return (
    <Link to={`/articles/bukvoid/${a.id}`} className={styles.row}>
      <img src={img} alt="" loading="lazy" />
      <div>
        <div className={styles.rowInfo}>
          {a.dateLabel}
          <span className={styles.pipe}>|</span>
          {a.time}
          <span className={styles.pipe}>|</span>
          {a.section}
          {a.sub ? ` · ${a.sub}` : ''}
        </div>
        <div className={styles.rowTitle}>{a.title}</div>
        <p className={styles.rowLead}>{a.lead}</p>
      </div>
    </Link>
  );
}

export default function BukvoidIndex() {
  const avatar = useBaseUrl('/img/articles/litakcent/author.jpg');
  const list = ARTICLES.slice().reverse();
  return (
    <Layout title="Буквоїд — Олег Шинкаренко" description="Рецензії, колонки та інші тексти Олега Шинкаренка на літературному порталі «Буквоїд», 2009–2011.">
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page}>
        <div className={styles.sheet}>
          <BukvoidHeader />
          <div className={styles.content}>
            <div className={styles.crumbs}>
              <Link to="/articles">Головна</Link>
              <span className={styles.pipe}>\</span>
              <b>Буквоїд</b>
            </div>
            <h1 className={styles.sectionHead}>Інфотека / Письменники</h1>
            <div className={styles.authorBox}>
              <img src={avatar} alt="Олег Шинкаренко" />
              <div>
                <h1>Шинкаренко Олег</h1>
                <p>
                  {ARTICLES.length} матеріалів на порталі «Буквоїд», 2009–2011 ·{' '}
                  <a href={BV_AUTHOR_URL} target="_blank" rel="noopener noreferrer">сторінка автора на bukvoid.com.ua</a>
                </p>
              </div>
            </div>
            {list.map((a) => (
              <Row key={a.id} a={a} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
