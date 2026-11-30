import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/pravda.json';
import {LifeMasthead, PravdaFonts, UP_AUTHOR_URL, LIFE_AUTHOR_URL} from '@site/src/components/PravdaArticle';
import styles from '@site/src/components/Pravda.module.css';

function Row({a, ru}) {
  return (
    <Link to={`/articles/pravda/${a.id}`} className={styles.row}>
      {a.lead ? (
        <img src={a.lead} alt="" className={styles.rowImg} loading="lazy" referrerPolicy="no-referrer" />
      ) : (
        <span className={styles.rowImg} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#622154', color: '#fff', fontWeight: 700, fontSize: 28}}>УП</span>
      )}
      <div>
        <div className={styles.rowKicker}>{a.section}</div>
        <div className={styles.rowTitle}>{ru ? a.titleRu : a.title}</div>
        <div className={styles.rowDate}>{a.dateLabel}</div>
      </div>
    </Link>
  );
}

export default function PravdaIndex() {
  const avatar = useBaseUrl('/img/articles/litakcent/author.jpg');
  const main = ARTICLES.filter((a) => a.onMain);
  return (
    <Layout
      title="Українська правда — статті Олега Шинкаренка"
      description="Статті Олега Шинкаренка в «Українській правді» та «Українській правді. Життя», 2010–2019.">
      <PravdaFonts />
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page}>
        <LifeMasthead note="Архів автора · 2010–2019" />
        <div className={styles.listWrap}>
          <nav className={styles.crumbs} style={{textAlign: 'left'}}>
            <Link to="/articles">Articles</Link> / Українська правда
          </nav>
          <div className={styles.authorHead}>
            <img src={avatar} alt="Олег Шинкаренко" />
            <div>
              <h1>Олег Шинкаренко</h1>
              <p>журналіст, письменник, для УП · {ARTICLES.length} статей, 2010–2019</p>
            </div>
          </div>

          <h2 className={`${styles.divider} ${styles.dividerUp}`}>
            <span className={styles.dividerLabel}>Українська правда</span>
          </h2>
          <p className={styles.dividerMeta}>
            {main.length} матеріалів на pravda.com.ua (російська версія сайту) ·{' '}
            <a href={UP_AUTHOR_URL} target="_blank" rel="noopener noreferrer">сторінка автора</a>
          </p>
          {main.map((a) => <Row key={a.id} a={a} ru />)}

          <h2 className={`${styles.divider} ${styles.dividerLife}`}>
            <span className={styles.dividerLabel}>Українська правда. Життя</span>
          </h2>
          <p className={styles.dividerMeta}>
            {ARTICLES.length} матеріалів на life.pravda.com.ua ·{' '}
            <a href={LIFE_AUTHOR_URL} target="_blank" rel="noopener noreferrer">сторінка автора</a>
          </p>
          {ARTICLES.map((a) => <Row key={a.id} a={a} />)}
        </div>
      </main>
    </Layout>
  );
}
