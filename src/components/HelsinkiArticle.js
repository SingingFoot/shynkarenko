import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/helsinki.json';
import styles from './Helsinki.module.css';

export function HelsinkiFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;700&family=Roboto+Flex:opsz,wght@8..144,400;8..144,600&family=Roboto+Serif:opsz,wght@8..144,400;8..144,600;8..144,700&display=swap"
      />
    </Head>
  );
}

/** Header strip in the style of helsinki.org.ua: logo, menu, red pill button. */
export function HelsinkiHeader() {
  const logo = useBaseUrl('/img/articles/helsinki/uhhru-logo.svg');
  return (
    <div className={styles.header}>
      <div className={styles.headerInner}>
        <a href="https://www.helsinki.org.ua/" target="_blank" rel="noopener noreferrer" className={styles.logo}>
          <img src={logo} alt="Українська Гельсінська спілка з прав людини" />
        </a>
        <nav className={styles.menu}>
          <Link to="/articles/helsinki">Статті автора</Link>
          <Link to="/articles">Усі статті</Link>
        </nav>
        <a href="https://www.helsinki.org.ua/" target="_blank" rel="noopener noreferrer" className={styles.pill}>
          helsinki.org.ua
        </a>
      </div>
    </div>
  );
}

/** Republished article from the Ukrainian Helsinki Human Rights Union site. */
export default function HelsinkiArticle({id}) {
  const a = ARTICLES.find((x) => x.id === id);
  const img = useBaseUrl(a.image);
  const base = useBaseUrl('/img/');
  const body = a.body.replace(/src="\/img\//g, `src="${base}`);
  return (
    <Layout title={a.title} description={a.description}>
      <HelsinkiFonts />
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
        <HelsinkiHeader />
        <div className={styles.container}>
          <Link to="/articles/helsinki" className={styles.back}>
            ← Повернутись назад
          </Link>
          <header className={styles.postHeader}>
            <h1 className={styles.title}>{a.title}</h1>
            <div className={styles.meta}>
              <span className={styles.type}>{a.type}</span>
              <time className={styles.date} dateTime={a.date}>{a.dateLabel}</time>
              <div className={styles.tags}>
                {a.tags.map(([t, href]) => (
                  <a key={t} href={href} target="_blank" rel="noopener noreferrer">#{t}</a>
                ))}
              </div>
            </div>
          </header>
          <article className={styles.article} dangerouslySetInnerHTML={{__html: body}} />
          <div className={styles.origin}>
            <p>
              Вперше опубліковано на сайті Української Гельсінської спілки з прав людини {a.dateLabel}; текст підготовлено
              для{' '}
              <a href={a.origin} target="_blank" rel="noopener noreferrer">Громадського радіо</a>.
            </p>
            <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.pill}>
              Оригінал на helsinki.org.ua →
            </a>
          </div>
        </div>
      </main>
    </Layout>
  );
}
