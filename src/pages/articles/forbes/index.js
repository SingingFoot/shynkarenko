import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/forbes.json';
import {ForbesFonts, ForbesBar} from '@site/src/components/ForbesArticle';
import styles from '@site/src/components/Forbes.module.css';

function Card({a}) {
  const img = useBaseUrl(a.hero);
  return (
    <Link to={`/articles/forbes/${a.id}`} className={styles.listCard}>
      <img src={img} alt="" />
      <div>
        <div className={styles.listMeta}>{a.section} • {a.dateLabel}</div>
        <h2>{a.title}</h2>
        <p>{a.description}</p>
        <div className={styles.listMeta}>Журнал Forbes Украина, №6, декабрь 2020</div>
      </div>
    </Link>
  );
}

export default function ForbesIndex() {
  return (
    <Layout title="Forbes Ukraine — Олег Шинкаренко" description="Тексты Олега Шинкаренко для Forbes Ukraine.">
      <ForbesFonts />
      <Head>
        <html lang="ru" />
      </Head>
      <main className={styles.page}>
        <header className={styles.listHead}>
          <ForbesBar />
          <div className={styles.listHeadInner}>
            <h1>Олег Шинкаренко</h1>
            <p>Контрибьютор Forbes Ukraine · <Link to="/articles" style={{color: '#fff'}}>все статьи</Link></p>
          </div>
        </header>
        {ARTICLES.map((a) => <Card key={a.id} a={a} />)}
      </main>
    </Layout>
  );
}
