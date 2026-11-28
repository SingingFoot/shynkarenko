import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/bihus.json';
import styles from './Bihus.module.css';

export const BIHUS_AUTHOR_URL = 'https://bihus.info/author/shynkarenko/';

export function BihusFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" />
    </Head>
  );
}

export function BihusMasthead() {
  return (
    <header className={styles.head}>
      <div className={styles.headInner}>
        <a href="https://bihus.info/" target="_blank" rel="noopener noreferrer" className={styles.logo}>
          <span className={styles.logoMark}>б</span> bihus
        </a>
        <nav className={styles.headNav}>
          <Link to="/articles">Статті</Link>
          <Link to="/articles/bihus">Наші гроші</Link>
        </nav>
        <a href={BIHUS_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={styles.headBtn}>
          Автор на bihus.info
        </a>
      </div>
    </header>
  );
}

/** Republished Bihus.Info post (text + video), styled after bihus.info. */
export default function BihusArticle({id}) {
  const index = ARTICLES.findIndex((a) => a.id === id);
  const a = ARTICLES[index];
  const other = ARTICLES.filter((x) => x.id !== id);
  const lead = useBaseUrl(a.lead || '/img/articles/litakcent/author.jpg');
  const avatar = useBaseUrl('/img/articles/litakcent/author.jpg');

  return (
    <Layout title={a.title} description={a.description}>
      <BihusFonts />
      <Head>
        <html lang="uk" />
        <meta property="og:title" content={`${a.title} — Олег Шинкаренко`} />
        <meta property="og:description" content={a.description} />
        <meta property="og:type" content="article" />
        {a.lead && <meta property="og:image" content={lead} />}
        <meta property="article:published_time" content={a.date} />
        <link rel="canonical" href={a.url} />
      </Head>
      <main className={styles.page}>
        <BihusMasthead />
        <div className={styles.wrap}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link> / <Link to="/articles/bihus">Bihus.info</Link>
          </nav>
          <span className={styles.cat}>{a.section}</span>
          <h1 className={styles.title}>{a.title}</h1>
          <div className={styles.meta}>
            <img src={avatar} alt="" />
            <a href={BIHUS_AUTHOR_URL} target="_blank" rel="noopener noreferrer">Олег Шинкаренко</a>
            <span className={styles.dot}>·</span>
            <time dateTime={a.date}>{a.dateLabel}</time>
          </div>

          <div className={styles.grid}>
            <article className={styles.main}>
              {a.lead && <img src={lead} alt="" className={styles.lead} />}
              <div className={styles.body} dangerouslySetInnerHTML={{__html: a.body}} />
              {a.tags.length > 0 && (
                <div className={styles.tags}>
                  <span>Теги:</span> {a.tags.join(', ')}
                </div>
              )}
              <div className={styles.origin}>
                <p>Вперше опубліковано на Bihus.Info {a.dateLabel} (проєкт «Наші гроші»).</p>
                <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.originBtn}>
                  Оригінал на bihus.info →
                </a>
              </div>
            </article>
            <aside className={styles.side}>
              <div className={styles.sideBox}>
                <div className={styles.sideTitle}>Наші гроші</div>
                <p>Програма антикорупційних розслідувань. Архів матеріалів автора.</p>
              </div>
              {other.map((o) => (
                <Link key={o.id} to={`/articles/bihus/${o.id}`} className={styles.sideLink}>
                  <span className={styles.cat}>{o.section}</span>
                  <strong>{o.title}</strong>
                  <small>{o.dateLabel}</small>
                </Link>
              ))}
            </aside>
          </div>
        </div>
      </main>
    </Layout>
  );
}
