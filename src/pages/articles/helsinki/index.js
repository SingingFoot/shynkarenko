import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/helsinki.json';
import {HelsinkiFonts, HelsinkiHeader} from '@site/src/components/HelsinkiArticle';
import styles from '@site/src/components/Helsinki.module.css';

function Card({a}) {
  const img = useBaseUrl(a.image);
  return (
    <Link to={`/articles/helsinki/${a.id}`} className={styles.card}>
      <img src={img} alt="" />
      <div>
        <div className={styles.cardMeta}>
          <time dateTime={a.date}>{a.dateLabel}</time>
          <span>{a.type}</span>
        </div>
        <h2 className={styles.cardTitle}>{a.title}</h2>
        <p className={styles.cardDesc}>{a.description}</p>
      </div>
    </Link>
  );
}

export default function HelsinkiIndex() {
  return (
    <Layout
      title="Українська Гельсінська спілка — Олег Шинкаренко"
      description="Матеріали Олега Шинкаренка на сайті Української Гельсінської спілки з прав людини.">
      <HelsinkiFonts />
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page}>
        <HelsinkiHeader />
        <div className={styles.container} style={{maxWidth: 960}}>
          <Link to="/articles" className={styles.back}>
            ← Усі статті
          </Link>
          <header className={styles.postHeader}>
            <h1 className={styles.title}>Українська Гельсінська спілка з прав людини</h1>
            <p className={styles.intro}>
              Матеріали Олега Шинкаренка, опубліковані на сайті{' '}
              <a href="https://www.helsinki.org.ua/" target="_blank" rel="noopener noreferrer">helsinki.org.ua</a>.
            </p>
          </header>
          {ARTICLES.map((a) => (
            <Card key={a.id} a={a} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
