import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/litakcent.json';
import styles from './LitAkcent.module.css';

export const LA_AUTHOR_URL = 'https://litakcent.online/author/oleg-shynkarenko-2/';

export function LitAkcentMasthead({note}) {
  const logo = useBaseUrl('/img/articles/litakcent/logo.png');
  return (
    <header className={styles.masthead}>
      <div className={styles.mastheadTop}>
        <a href="https://litakcent.online/" target="_blank" rel="noopener noreferrer" className={styles.logoLink}>
          <img src={logo} alt="ЛітАкцент" className={styles.logo} width="230" height="48" />
        </a>
        <span className={styles.tagline}>світ сучасної літератури</span>
      </div>
      <nav className={styles.navbar}>
        <Link to="/articles" className={styles.navItem}>Статті</Link>
        <Link to="/articles/litakcent" className={`${styles.navItem} ${styles.navActive}`}>ЛітАкцент</Link>
        <span className={styles.navNote}>{note}</span>
      </nav>
    </header>
  );
}

export function FontLinks() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:ital,wght@0,400;0,700;1,400&family=Ubuntu:wght@400;500;700&display=swap"
      />
    </Head>
  );
}

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('uk-UA', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});

/** Republished LitAkcent article, styled after litakcent.online. */
export default function LitAkcentArticle({id}) {
  const index = ARTICLES.findIndex((a) => a.id === id);
  const a = ARTICLES[index];
  const newer = index > 0 ? ARTICLES[index - 1] : null;
  const older = index < ARTICLES.length - 1 ? ARTICLES[index + 1] : null;
  const thumb = useBaseUrl(a.thumb || '/img/articles/litakcent/logo.png');
  const author = useBaseUrl('/img/articles/litakcent/author.jpg');

  return (
    <Layout title={a.title} description={a.description}>
      <FontLinks />
      <Head>
        <html lang="uk" />
        <meta property="og:title" content={`${a.title} — Олег Шинкаренко`} />
        <meta property="og:description" content={a.description} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={thumb} />
        <meta property="article:author" content="Олег Шинкаренко" />
        <meta property="article:published_time" content={a.date} />
        <meta property="article:section" content={a.section} />
        <link rel="canonical" href={a.url} />
      </Head>

      <main className={styles.page}>
        <LitAkcentMasthead note="Передрук з litakcent.online" />

        <article className={styles.article}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link>
            <span>/</span>
            <Link to="/articles/litakcent">ЛітАкцент</Link>
            <span>/</span>
            <span className={styles.rubricCrumb}>{a.section}</span>
          </nav>

          <h1 className={styles.title}>{a.title}</h1>
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1v2H2v12h12V3h-2V1h-1.5v2h-5V1zM3.5 6h9v7.5h-9z" fill="currentColor" /></svg>
              <time dateTime={a.date}>{a.dateLabel}</time>
            </span>
            <span className={styles.metaItem}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-5.5 6.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5z" fill="currentColor" /></svg>
              Олег Шинкаренко
            </span>
            <span className={styles.rubric}>{a.section}</span>
          </div>

          <div className={styles.body} dangerouslySetInnerHTML={{__html: a.body}} />

          <div className={styles.authorBox}>
            <img src={author} alt="Олег Шинкаренко" width="100" height="67" />
            <div>
              <a href={LA_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={styles.authorName}>Олег Шинкаренко</a>
              <p>Усі матеріали автора в «ЛітАкценті»</p>
            </div>
          </div>

          <div className={styles.origin}>
            <p>
              Вперше опубліковано в журналі <em>«ЛітАкцент»</em> {fmtDate(a.date)} у рубриці «{a.section}».
            </p>
            <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.originBtn}>
              Оригінал на litakcent.online →
            </a>
          </div>

          <nav className={styles.pager}>
            {newer ? (
              <Link to={`/articles/litakcent/${newer.id}`} className={styles.pagerLink}>
                <span className={styles.pagerDir}>← Новіша</span>
                <span className={styles.pagerTitle}>{newer.title}</span>
              </Link>
            ) : <span />}
            {older ? (
              <Link to={`/articles/litakcent/${older.id}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
                <span className={styles.pagerDir}>Старіша →</span>
                <span className={styles.pagerTitle}>{older.title}</span>
              </Link>
            ) : <span />}
          </nav>
        </article>
      </main>
    </Layout>
  );
}
