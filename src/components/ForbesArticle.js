import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/forbes.json';
import styles from './Forbes.module.css';

export function ForbesFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;1,400&family=Lato:wght@400;700&display=swap" />
    </Head>
  );
}

export function ForbesBar() {
  return (
    <div className={styles.bar}>
      <Link to="/articles" className={styles.barLink}>Статьи</Link>
      <a href="https://forbes.ua/ru" target="_blank" rel="noopener noreferrer" className={styles.logo}>
        Forbes<small>Ukraine</small>
      </a>
      <Link to="/articles/forbes" className={styles.barLink}>Контрибьютор</Link>
    </div>
  );
}

/** Republished Forbes Ukraine piece, styled after forbes.ua long-reads. */
export default function ForbesArticle({id}) {
  const a = ARTICLES.find((x) => x.id === id);
  const hero = useBaseUrl(a.wide);
  const avatar = useBaseUrl('/img/articles/litakcent/author.jpg');
  return (
    <Layout title={a.title} description={a.description}>
      <ForbesFonts />
      <Head>
        <html lang="ru" />
        <meta property="og:title" content={a.title} />
        <meta property="og:description" content={a.description} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={hero} />
        <meta property="article:published_time" content={a.date} />
        <link rel="canonical" href={a.url} />
      </Head>
      <main className={styles.page}>
        <header className={styles.hero} style={{backgroundImage: `url(${hero})`}}>
          <ForbesBar />
          <div className={styles.heroInner}>
            <div className={styles.kicker}>
              <Link to="/articles/forbes">{a.section}</Link> • {a.dateLabel}
            </div>
            <h1 className={styles.title}>{a.title}</h1>
            <div className={styles.byline}>
              <img src={avatar} alt="" />
              <div>
                <strong>Олег Шинкаренко</strong>
                <span>{a.role}</span>
              </div>
            </div>
          </div>
        </header>

        <article className={styles.article}>
          <div className={styles.body} dangerouslySetInnerHTML={{__html: a.body}} />
          <div className={styles.origin}>
            <p>
              Впервые опубликовано на <em>Forbes.ua</em> {a.dateLabel} — рубрика «{a.section}».
            </p>
            <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.originBtn}>
              Оригинал на forbes.ua →
            </a>
          </div>
        </article>
      </main>
    </Layout>
  );
}
