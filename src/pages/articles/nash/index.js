import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/nash.json';
import {NashFonts, NashLogo, PdfButtons} from '@site/src/components/NashArticle';
import styles from '@site/src/components/Nash.module.css';

function Thumb({src}) {
  const t = src.replace(/\/(p\d+\.jpg)$/, '/t_$1');
  return <img src={useBaseUrl(t)} alt="" loading="lazy" />;
}

function Issue({a}) {
  const cover = useBaseUrl(a.cover);
  const to = `/articles/nash/${a.id}`;
  return (
    <article className={styles.issue} style={{'--nash': a.color}}>
      <Link to={to} className={styles.issueCover}>
        <img src={cover} alt={`Cover of НАШ magazine, ${a.issueLabel}`} loading="lazy" />
      </Link>
      <div>
        <div className={styles.issueLabel} style={{color: a.color}}>
          {a.issueLabel} · {a.kind}
        </div>
        <h2 className={styles.issueTitle}>
          <Link to={to} lang="ru">{a.title}</Link>
        </h2>
        <p className={styles.issueEn}>{a.titleEn}</p>
        {a.subtitle && <p className={styles.issueSub}>{a.subtitle}</p>}
        <p className={styles.issueDesc}>{a.description}</p>
        <Link to={to} className={styles.thumbs} aria-label={`Pages of «${a.title}»`}>
          {a.images.map((src) => (
            <Thumb key={src} src={src} />
          ))}
        </Link>
        <PdfButtons a={a} compact />
      </div>
    </article>
  );
}

export default function NashIndex() {
  return (
    <Layout
      title="НАШ magazine — Oleh Shynkarenko"
      description="Oleh Shynkarenko's publications in НАШ magazine (Dnipropetrovsk), 2001–2003: fiction and essays on Jodorowsky, Joy Division and Sonic Youth. Page scans and PDFs of the issues.">
      <NashFonts />
      <Head>
        <html lang="en" />
      </Head>
      <main className={styles.wrap}>
        <header className={styles.head}>
          <NashLogo />
          <div className={styles.headText}>
            <div className={styles.crumbs}>
              <Link to="/articles">Articles</Link> — НАШ
            </div>
            <div className={styles.kicker}>Author's archive · 2001–2003</div>
            <h1 className={styles.title}>НАШ magazine</h1>
            <div className={styles.meta}>
              <strong>Oleh Shynkarenko</strong> · {ARTICLES.length} publications in four issues
            </div>
          </div>
        </header>
        <p className={styles.lead}>
          НАШ (“Ours”) was a magazine about contemporary culture published in Dnipropetrovsk in the late 1990s and
          early 2000s. It deliberately mixed high and low — literature, film, music and contemporary art — and was
          known for its bold, progressive design.
        </p>
        <p className={styles.lead}>
          Here are my publications in the magazine in order of appearance: short fiction and essays on Alejandro
          Jodorowsky, on Ian Curtis and Joy Division, and on Sonic Youth. The texts are in Russian, as printed. Each
          has its own page with scans of every page and buttons to download the whole issue as a PDF.
        </p>
        {ARTICLES.map((a) => (
          <Issue key={a.id} a={a} />
        ))}
      </main>
    </Layout>
  );
}
