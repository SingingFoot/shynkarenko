import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/iwpr.json';
import styles from './Iwpr.module.css';

export const IWPR_AUTHOR_URL = 'https://iwpr.net/about/people/oleg-shynkarenko';

/* IWPR's own typeface (Apex New) is commercially licensed, so the pages use
   Open Sans, the fallback IWPR itself declares in its font stack. */
export function IwprFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,400;0,600;0,700;0,800;1,400&display=swap"
      />
    </Head>
  );
}

export function IwprMasthead({note}) {
  const logo = useBaseUrl('/img/articles/iwpr/logo.png');
  return (
    <header className={styles.masthead}>
      <div className={styles.utility}>
        <div className={styles.utilityInner}>
          <span>Institute for War &amp; Peace Reporting</span>
          <span className={styles.utilityNote}>{note}</span>
        </div>
      </div>
      <div className={styles.brandBar}>
        <div className={styles.brandInner}>
          <a href="https://iwpr.net/" target="_blank" rel="noopener noreferrer" className={styles.logoLink}>
            <img src={logo} alt="Institute for War & Peace Reporting" width="165" height="70" className={styles.logo} />
          </a>
          <nav className={styles.brandNav}>
            <Link to="/articles">Articles</Link>
            <Link to="/articles/iwpr" className={styles.brandNavActive}>Global Voices</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

function ShareIcons({url, title}) {
  const enc = encodeURIComponent;
  return (
    <div className={styles.share}>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share via Facebook">f</a>
      <a href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share via X / Twitter">𝕏</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share via LinkedIn">in</a>
      <a href={`mailto:?subject=${enc(title)}&body=${enc(url)}`} aria-label="Share via email">✉</a>
    </div>
  );
}

/** Republished IWPR story, styled after iwpr.net "Global Voices" pages. */
export default function IwprArticle({id}) {
  const index = ARTICLES.findIndex((a) => a.id === id);
  const a = ARTICLES[index];
  const newer = index > 0 ? ARTICLES[index - 1] : null;
  const older = index < ARTICLES.length - 1 ? ARTICLES[index + 1] : null;
  const img = useBaseUrl(a.image || '/img/articles/iwpr/logo.png');

  return (
    <Layout title={a.title} description={a.standfirst}>
      <IwprFonts />
      <Head>
        <meta property="og:title" content={`${a.title} — Oleh Shynkarenko`} />
        <meta property="og:description" content={a.standfirst} />
        <meta property="og:type" content="article" />
        {a.image && <meta property="og:image" content={img} />}
        <meta property="article:author" content="Oleh Shynkarenko" />
        <meta property="article:published_time" content={a.date} />
        <link rel="canonical" href={a.url} />
      </Head>

      <main className={styles.page}>
        <IwprMasthead note="Republished from iwpr.net" />

        <div className={styles.storyGrid}>
          <aside className={styles.side}>
            <nav className={styles.crumbs}>
              <Link to="/articles">Articles</Link> / <Link to="/articles/iwpr">IWPR</Link>
            </nav>
            <div className={styles.authorCard}>
              <a href={IWPR_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={styles.authorName}>
                Oleg Shynkarenko
              </a>
              <div className={styles.authorColor} />
              <time dateTime={a.date} className={styles.publishDate}>{a.dateLabel}</time>
            </div>
            <ShareIcons url={a.url} title={a.title} />
          </aside>

          <article className={styles.story}>
            <h1 className={styles.title}>{a.title}</h1>
            <p className={styles.standfirst}>{a.standfirst}</p>

            {a.image && (
              <figure className={styles.lead}>
                <img src={img} alt={a.caption || a.title} />
                {a.caption && <figcaption>{a.caption}</figcaption>}
              </figure>
            )}

            <div className={styles.body}>
              {a.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className={styles.bio}><strong>{a.bio}</strong></p>
            </div>

            <dl className={styles.tags}>
              <div><dt>Project Focus</dt><dd>Ukraine Reports</dd></div>
              <div><dt>Locations</dt><dd>Ukraine</dd></div>
              <div><dt>Topics</dt><dd>{a.topic}</dd></div>
            </dl>

            <div className={styles.origin}>
              <p>
                First published by the <em>Institute for War &amp; Peace Reporting</em> on {a.dateLabel}.
              </p>
              <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.originBtn}>
                Read the original at iwpr.net →
              </a>
            </div>

            <nav className={styles.pager}>
              {newer ? (
                <Link to={`/articles/iwpr/${newer.id}`} className={styles.pagerLink}>
                  <span className={styles.pagerDir}>← Newer</span>
                  <span className={styles.pagerTitle}>{newer.title}</span>
                </Link>
              ) : <span />}
              {older ? (
                <Link to={`/articles/iwpr/${older.id}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
                  <span className={styles.pagerDir}>Older →</span>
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
