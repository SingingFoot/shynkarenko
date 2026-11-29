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
        ↓ Скачать номер (PDF, {a.pdfMb} МБ)
      </a>
      <a href={`${pdf}#page=${a.pageNums[0]}`} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
        Открыть PDF на с. {a.pageNums[0]}
      </a>
    </div>
  );
}

function Page({src, n, total, title}) {
  const url = useBaseUrl(src);
  return (
    <figure className={styles.page}>
      <a href={url} target="_blank" rel="noopener noreferrer" title="Открыть в полном размере">
        <img src={url} alt={`«${title}», страница ${n} из ${total}`} loading="lazy" />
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
  const pagesLabel = `с. ${a.pageNums[0]}–${a.pageNums[a.pageNums.length - 1]}`;
  return (
    <Layout title={`${a.title} — журнал «НАШ»`} description={a.description}>
      <NashFonts />
      <Head>
        <html lang="ru" />
        <meta property="og:title" content={`${a.title} — журнал «НАШ», ${a.issueShort}`} />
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
              {a.rubric && <> · рубрика «{a.rubric}»</>}
            </div>
            <h1 className={styles.title}>{a.title}</h1>
            {a.subtitle && <p className={styles.subtitle}>{a.subtitle}</p>}
            <div className={styles.meta}>
              <strong>Олег Шинкаренко</strong> · журнал «НАШ», {a.issueLabel} · {pagesLabel}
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
              Ниже — сканы страниц публикации в том порядке, в каком они шли в журнале. Нажмите на страницу, чтобы
              открыть её в полном размере. Полный номер ({a.pdfPages} страниц) — в PDF.
            </p>
          </div>
          <a href={useBaseUrl(a.pdf)} download className={styles.coverLink} title="Скачать номер целиком">
            <img src={cover} alt={`Обложка журнала «НАШ», ${a.issueLabel}`} />
            <span>Обложка номера</span>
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
              <small>← Раньше · {older.issueShort}</small>
              {older.title}
            </Link>
          ) : <span />}
          {newer ? (
            <Link to={`/articles/nash/${newer.id}`} className={styles.pagerRight}>
              <small>Позже · {newer.issueShort} →</small>
              {newer.title}
            </Link>
          ) : <span />}
        </nav>
      </main>
    </Layout>
  );
}
