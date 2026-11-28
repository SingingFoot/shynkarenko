import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/dailybeast';
import styles from './DailyBeast.module.css';

export function DailyBeastLogo({className}) {
  return (
    <span className={`${styles.logo} ${className || ''}`} aria-label="The Daily Beast">
      THE DAILY BEAST
    </span>
  );
}

function bylineNames(authors) {
  if (authors.length === 1) return authors[0];
  return `${authors.slice(0, -1).join(', ')} and ${authors[authors.length - 1]}`;
}

/**
 * Republished Daily Beast article, styled after the original page:
 * section kicker, big headline, dek, byline + publish date, lead image
 * with photo credit, serif body, and a link back to the original.
 */
export default function DailyBeastArticle({id}) {
  const index = ARTICLES.findIndex((a) => a.id === id);
  const a = ARTICLES[index];
  const newer = index > 0 ? ARTICLES[index - 1] : null;
  const older = index < ARTICLES.length - 1 ? ARTICLES[index + 1] : null;
  const img = useBaseUrl(a.image || '/img/articles/daily-beast/placeholder.jpg');

  return (
    <Layout title={a.headline} description={a.dek}>
      <Head>
        <meta property="og:title" content={`${a.headline} — Oleh Shynkarenko`} />
        <meta property="og:description" content={a.dek} />
        <meta property="og:type" content="article" />
        {a.image && <meta property="og:image" content={img} />}
        <meta property="article:author" content="Oleh Shynkarenko" />
        <meta property="article:published_time" content={a.date} />
        <link rel="canonical" href={a.url} />
        <meta name="keywords" content={`${(a.keywords || []).join(', ')}, Oleg Shynkarenko, Oleh Shynkarenko, Олег Шинкаренко, The Daily Beast`} />
      </Head>

      <main className={styles.page}>
        <div className={styles.masthead}>
          <div className={styles.mastheadInner}>
            <DailyBeastLogo />
            <span className={styles.mastheadNote}>Republished from thedailybeast.com</span>
          </div>
        </div>

        <article className={styles.article}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link>
            <span>/</span>
            <Link to="/articles/daily-beast">The Daily Beast</Link>
          </nav>

          <div className={styles.kicker}>{a.section}</div>
          <h1 className={styles.headline}>{a.headline}</h1>
          <p className={styles.dek}>{a.dek}</p>

          <div className={styles.byline}>
            <div className={styles.bylineName}>
              <span className={styles.by}>By </span>{bylineNames(a.authors)}
            </div>
            <time dateTime={a.date} className={styles.date}>
              Published {a.published}
            </time>
          </div>

          {a.image && (
            <figure className={styles.lead}>
              <img src={img} alt={a.headline} className={styles.leadImg} />
              {a.credit && <figcaption className={styles.credit}>{a.credit}</figcaption>}
            </figure>
          )}

          <div className={styles.body}>
            {a.paragraphs.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{__html: p}} />
            ))}
          </div>

          <div className={styles.continue}>
            <p>
              This is an abridged version. The full article was originally published in <em>The Daily Beast</em> on{' '}
              {new Date(a.date).toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'})}.
            </p>
            <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.continueBtn}>
              Read the full article at The Daily Beast →
            </a>
          </div>

          <nav className={styles.pager}>
            {newer ? (
              <Link to={`/articles/daily-beast/${newer.id}`} className={styles.pagerLink}>
                <span className={styles.pagerDir}>← Newer</span>
                <span className={styles.pagerTitle}>{newer.cardTitle}</span>
              </Link>
            ) : <span />}
            {older ? (
              <Link to={`/articles/daily-beast/${older.id}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
                <span className={styles.pagerDir}>Older →</span>
                <span className={styles.pagerTitle}>{older.cardTitle}</span>
              </Link>
            ) : <span />}
          </nav>
        </article>
      </main>
    </Layout>
  );
}
