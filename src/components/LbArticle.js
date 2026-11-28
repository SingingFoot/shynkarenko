import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/lb.json';
import styles from './Lb.module.css';

export const LB_AUTHOR_URL = 'https://lb.ua/author/740_oleg_shinkarenko';
export const LB_BLOG_URL = 'https://lb.ua/blog/oleg_shynkarenko';

export function LbFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400&family=PT+Serif:wght@700&display=swap" />
    </Head>
  );
}

export function LbMasthead({note}) {
  return (
    <header className={styles.head}>
      <div className={styles.headBar}>
        <div className={styles.headInner}>
          <a href="https://lb.ua/" target="_blank" rel="noopener noreferrer" className={styles.logo}>
            LB<span>.ua</span>
            <small>Цілодобові новини</small>
          </a>
          <nav className={styles.headNav}>
            <Link to="/articles">Статті</Link>
            <Link to="/articles/lb">Блоги</Link>
          </nav>
        </div>
      </div>
      <div className={styles.subBar}>
        <div className={styles.headInner}>
          <span>Олег Шинкаренко</span>
          <span className={styles.subNote}>{note}</span>
        </div>
      </div>
    </header>
  );
}

/** Republished LB.ua article or blog post, styled after lb.ua. */
export default function LbArticle({id}) {
  const index = ARTICLES.findIndex((a) => a.id === id);
  const a = ARTICLES[index];
  const newer = index > 0 ? ARTICLES[index - 1] : null;
  const older = index < ARTICLES.length - 1 ? ARTICLES[index + 1] : null;
  const lead = useBaseUrl(a.lead || '/img/articles/litakcent/author.jpg');
  const isBlog = a.kind === 'blog';

  return (
    <Layout title={a.title} description={a.teaser}>
      <LbFonts />
      <Head>
        <html lang="uk" />
        <meta property="og:title" content={`${a.title} — Олег Шинкаренко`} />
        <meta property="og:description" content={a.teaser} />
        <meta property="og:type" content="article" />
        {a.lead && <meta property="og:image" content={lead} />}
        <meta property="article:published_time" content={a.date} />
        {!a.removed && <link rel="canonical" href={a.url} />}
      </Head>

      <main className={styles.page}>
        <LbMasthead note="Передрук з LB.ua" />
        <div className={styles.wrap}>
          <article className={styles.article}>
            <nav className={styles.crumbs}>
              <Link to="/articles">Articles</Link> — <Link to="/articles/lb">LB.ua</Link> — {isBlog ? 'Блог' : a.section} — {a.dateLabel}
            </nav>
            <h1 className={styles.title}>{a.title}</h1>
            <div className={styles.byline}>
              <span className={styles.author}>Олег Шинкаренко</span>
              <time dateTime={a.date}>{a.dateLabel}</time>
            </div>

            {isBlog && a.body ? (
              <>
                {a.lead && <img src={lead} alt="" className={styles.blogPhoto} />}
                <p className={styles.lead}>{a.teaser}</p>
                <div className={styles.body} dangerouslySetInnerHTML={{__html: a.body}} />
                <div className={styles.recoveredNote}>
                  Сторінку оригіналу LB.ua видалив. Текст відновлено з авторського архіву — з листа, надісланого
                  до редакції блогів LB.ua, тож він може незначно відрізнятися від опублікованої версії.
                </div>
              </>
            ) : isBlog ? (
              <>
                {a.lead && <img src={lead} alt="" className={styles.blogPhoto} />}
                <p className={styles.teaser}>{a.teaser}</p>
                <div className={styles.removedNote}>
                  Повний текст цього блогу LB.ua більше не зберігає: сторінка оригіналу видалена.
                  Тут збережено анонс із блогу автора на LB.ua.
                </div>
              </>
            ) : (
              <>
                {a.teaser && <p className={styles.lead}>{a.teaser}</p>}
                {a.lead && (
                  <figure className={styles.leadFig}>
                    <img src={lead} alt={a.title} />
                  </figure>
                )}
                <div className={styles.body} dangerouslySetInnerHTML={{__html: a.body}} />
              </>
            )}

            <div className={styles.origin}>
              <p>
                {isBlog ? 'Опубліковано в блозі автора на LB.ua' : `Вперше опубліковано на LB.ua, розділ «${a.section}»`} {a.dateLabel.replace(/,.*$/, '')}.
              </p>
              <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.originBtn}>
                {isBlog ? 'Адреса оригіналу на LB.ua →' : 'Оригінал на LB.ua →'}
              </a>
            </div>

            <nav className={styles.pager}>
              {newer ? (
                <Link to={`/articles/lb/${newer.id}`} className={styles.pagerLink}>
                  <span className={styles.pagerDir}>← Новіша</span>
                  <span className={styles.pagerTitle}>{newer.title}</span>
                </Link>
              ) : <span />}
              {older ? (
                <Link to={`/articles/lb/${older.id}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
                  <span className={styles.pagerDir}>Старіша →</span>
                  <span className={styles.pagerTitle}>{older.title}</span>
                </Link>
              ) : <span />}
            </nav>
          </article>
        </div>
      </main>
    </Layout>
  );
}
