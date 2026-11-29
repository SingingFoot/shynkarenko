import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/zn.json';
import styles from './Zn.module.css';

export const ZN_AUTHOR_URL = 'https://zn.ua/ukr/author/oleg-shinkarenko';

export function ZnFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,700;1,400&family=Rubik:wght@400;500;700&display=swap"
      />
    </Head>
  );
}

/** ZN.UA masthead: logo + tagline, section links, yellow button. */
export function ZnMasthead() {
  const logo = useBaseUrl('/img/articles/zn/zn-logo.svg');
  return (
    <div className={styles.masthead}>
      <div className={styles.mastInner}>
        <a href="https://zn.ua/ukr/" target="_blank" rel="noopener noreferrer" className={styles.brand}>
          <img src={logo} alt="ZN.UA" />
          <span>
            <b>Дзеркало тижня</b>
            <small>не підводимо з 1994 року</small>
          </span>
        </a>
        <nav className={styles.mastNav}>
          <Link to="/articles/zn">Статті автора</Link>
          <Link to="/articles">Усі статті</Link>
        </nav>
        <a href={ZN_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={styles.yellowBtn}>
          Автор на ZN.ua
        </a>
      </div>
    </div>
  );
}

export function AuthorBox() {
  const avatar = useBaseUrl('/img/articles/zn/author.jpg');
  return (
    <div className={styles.authorBox}>
      <img src={avatar} alt="Олег Шинкаренко" />
      <div>
        <span>Автор</span>
        <Link to="/articles/zn">Олег Шинкаренко</Link>
      </div>
    </div>
  );
}

/** Republished ZN.ua (Дзеркало тижня) article, styled after zn.ua. */
export default function ZnArticle({id}) {
  const a = ARTICLES.find((x) => x.id === id);
  const img = useBaseUrl(a.image || '/img/articles/zn/no-photo.jpg');
  const body = a.body.replace(/src="\/img\//g, `src="${useBaseUrl('/img/')}`);
  return (
    <Layout title={a.title} description={a.description}>
      <ZnFonts />
      <Head>
        <html lang="uk" />
        <meta property="og:title" content={a.title} />
        <meta property="og:description" content={a.description} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={img} />
        <meta property="article:published_time" content={a.date} />
        <link rel="canonical" href={a.url} />
      </Head>
      <main className={styles.page}>
        <ZnMasthead />
        <div className={styles.container}>
          <div className={styles.crumbs}>
            <Link to="/articles">Головна</Link> <span>&gt;</span> <Link to="/articles/zn">ZN.ua</Link> <span>&gt;</span>{' '}
            <a href={a.sectionUrl} target="_blank" rel="noopener noreferrer">{a.section}</a>
          </div>
          <h1 className={styles.title}>{a.title}</h1>
          <div className={styles.dateRow}>
            <time dateTime={a.date}>{a.dateLabel}</time>
          </div>
          <div className={styles.column}>
            {a.image && <img src={img} alt={a.title} className={styles.mainImg} />}
            <AuthorBox />
            <article className={styles.body} dangerouslySetInnerHTML={{__html: body}} />
            <div className={styles.byline}>
              <Link to="/articles/zn">Всі статті Олег Шинкаренко</Link>
            </div>
            <div className={styles.origin}>
              <p>
                Вперше опубліковано на <em>ZN.ua</em> («Дзеркало тижня»), {a.dateLabel.replace(/, \d\d:\d\d$/, '')} —
                рубрика «{a.section}».
              </p>
              <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.yellowBtn}>
                Оригінал на zn.ua →
              </a>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
