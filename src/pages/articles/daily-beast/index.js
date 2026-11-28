import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/dailybeast';
import {DailyBeastLogo} from '@site/src/components/DailyBeastArticle';
import styles from '@site/src/components/DailyBeast.module.css';

function Row({a}) {
  const img = useBaseUrl(a.image || '/');
  const date = new Date(a.date).toLocaleDateString('en-US', {year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'});
  return (
    <Link to={`/articles/daily-beast/${a.id}`} className={styles.row}>
      <div>
        <div className={styles.rowKicker}>{a.section}</div>
        <h2 className={styles.rowTitle}>{a.cardTitle}</h2>
        <p className={styles.rowDek}>{a.dek}</p>
        <div className={styles.rowDate}>
          {date}{a.authors.length > 1 ? ` · with ${a.authors.filter((n) => n !== 'Oleg Shynkarenko').join(', ')}` : ''}
        </div>
      </div>
      {a.image ? (
        <img src={img} alt={a.headline} className={styles.rowImg} loading="lazy" />
      ) : (
        <div className={styles.rowImgEmpty}><DailyBeastLogo /></div>
      )}
    </Link>
  );
}

export default function DailyBeastIndex() {
  return (
    <Layout
      title="Articles in The Daily Beast"
      description="Articles by Oleh (Oleg) Shynkarenko published in The Daily Beast in 2014 — on the Russian annexation of Crimea, the war in eastern Ukraine, Alexander Dugin and Kremlin propaganda.">
      <Head>
        <meta name="keywords" content="Oleg Shynkarenko, Oleh Shynkarenko, Олег Шинкаренко, The Daily Beast, Crimea 2014, Ukraine, Russia, Dugin, Donbas, journalism" />
      </Head>
      <main className={styles.page}>
        <div className={styles.masthead}>
          <div className={styles.mastheadInner}>
            <DailyBeastLogo />
            <span className={styles.mastheadNote}>Author archive · 2014</span>
          </div>
        </div>
        <div className={styles.indexWrap}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link><span>/</span><span>The Daily Beast</span>
          </nav>
          <header className={styles.authorHead}>
            <div>
              <h1 className={styles.authorName}>Oleg Shynkarenko</h1>
              <p className={styles.authorMeta}>
                {ARTICLES.length} articles published in <em>The Daily Beast</em>, January–June 2014 ·{' '}
                <a href="https://www.thedailybeast.com/author/oleg-shynkarenko" target="_blank" rel="noopener noreferrer">
                  Author page on thedailybeast.com
                </a>
              </p>
            </div>
          </header>
          {ARTICLES.map((a) => <Row key={a.id} a={a} />)}
        </div>
      </main>
    </Layout>
  );
}
