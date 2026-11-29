import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/nash.json';
import styles from './Nash.module.css';

export function NashFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=PT+Sans:ital,wght@0,400;0,700;1,400&display=swap"
      />
    </Head>
  );
}

/** The magazine's vertical «НАШ®» flag, as on the covers. */
export function NashLogo({color = '#d4136f', ink = '#fff', small}) {
  return (
    <span className={`${styles.logo} ${small ? styles.logoSmall : ''}`} style={{background: color, color: ink}} aria-label="НАШ">
      НАШ<sup>®</sup>
    </span>
  );
}

export function PdfButtons({a, compact}) {
  const pdf = useBaseUrl(a.pdf);
  const file = a.pdf.split('/').pop();
  return (
    <div className={`${styles.buttons} ${compact ? styles.buttonsCompact : ''}`}>
      <a href={pdf} download={file} className={styles.btnPrimary} style={{background: a.color, color: a.onColor}}>
        ↓ Download the issue (PDF, {a.pdfMb} MB)
      </a>
      <a href={`${pdf}#page=${a.pageNums[0]}`} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
        Open the PDF at p. {a.pageNums[0]}
      </a>
    </div>
  );
}

function Page({src, n, total, title}) {
  const url = useBaseUrl(src);
  return (
    <figure className={styles.page}>
      <a href={url} target="_blank" rel="noopener noreferrer" title="Open full size">
        <img src={url} alt={`«${title}», page ${n} of ${total}`} loading="lazy" />
      </a>
      <figcaption>
        {n} / {total}
      </figcaption>
    </figure>
  );
}

/** One НАШ publication: explanation, PDF buttons and the magazine pages in order. */
export default function NashArticle({id}) {
  const idx = ARTICLES.findIndex((x) => x.id === id);
  const a = ARTICLES[idx];
  const cover = useBaseUrl(a.cover);
  const og = useBaseUrl(a.images[0]);
  const newer = ARTICLES[idx + 1];
  const older = ARTICLES[idx - 1];
  const pagesLabel = `pp. ${a.pageNums[0]}–${a.pageNums[a.pageNums.length - 1]}`;
  return (
    <Layout title={`${a.titleEn} — НАШ magazine`} description={a.description}>
      <NashFonts />
      <Head>
        <html lang="en" />
        <meta property="og:title" content={`${a.titleEn} (${a.title}) — НАШ magazine, ${a.issueShort}`} />
        <meta property="og:description" content={a.description} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={og} />
        <meta property="article:published_time" content={a.date} />
      </Head>
      <main className={styles.wrap} style={{'--nash': a.color}}>
        <header className={styles.head}>
          <NashLogo color={a.color} ink={a.onColor} />
          <div className={styles.headText}>
            <div className={styles.crumbs}>
              <Link to="/articles">Articles</Link> — <Link to="/articles/nash">НАШ</Link> — {a.issueShort}
            </div>
            <div className={styles.kicker}>
              {a.kind}
              {a.rubric && <> · section {a.rubric}</>}
            </div>
            <h1 className={styles.title} lang="ru">{a.title}</h1>
            <p className={styles.titleEn}>{a.titleEn}</p>
            {a.subtitle && <p className={styles.subtitle}>{a.subtitle}</p>}
            <div className={styles.meta}>
              <strong>Oleh Shynkarenko</strong> · НАШ magazine, {a.issueLabel} · {pagesLabel}
            </div>
          </div>
        </header>

        <section className={styles.intro}>
          <div className={styles.introText}>
            {a.explain.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <PdfButtons a={a} />
            <p className={styles.note}>
              Below are scans of the publication's pages in the order they appeared in the magazine. Click a page to
              open it full size. The complete issue ({a.pdfPages} pages) is in the PDF.
            </p>
          </div>
          <a href={useBaseUrl(a.pdf)} download className={styles.coverLink} title="Download the whole issue">
            <img src={cover} alt={`Cover of НАШ magazine, ${a.issueLabel}`} />
            <span>Issue cover</span>
          </a>
        </section>

        <section className={styles.pages}>
          {a.images.map((src, i) => (
            <Page key={src} src={src} n={i + 1} total={a.images.length} title={a.title} />
          ))}
        </section>

        <div className={styles.bottom}>
          <PdfButtons a={a} />
        </div>

        <nav className={styles.pager}>
          {older ? (
            <Link to={`/articles/nash/${older.id}`}>
              <small>← Earlier · {older.issueShort}</small>
              {older.titleEn}
            </Link>
          ) : <span />}
          {newer ? (
            <Link to={`/articles/nash/${newer.id}`} className={styles.pagerRight}>
              <small>Later · {newer.issueShort} →</small>
              {newer.titleEn}
            </Link>
          ) : <span />}
        </nav>
      </main>
    </Layout>
  );
}
