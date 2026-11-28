import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/iwpr.json';
import {IwprMasthead, IwprFonts, IWPR_AUTHOR_URL} from '@site/src/components/IwprArticle';
import styles from '@site/src/components/Iwpr.module.css';

function Card({a}) {
  const img = useBaseUrl(a.image || '/img/articles/iwpr/logo.png');
  const shortDate = new Date(a.date).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: '2-digit', timeZone: 'UTC'});
  return (
    <Link to={`/articles/iwpr/${a.id}`} className={styles.card}>
      {a.image ? (
        <img src={img} alt="" className={styles.cardImg} loading="lazy" />
      ) : (
        <span className={styles.cardNoImg}><img src={img} alt="" /></span>
      )}
      <div className={styles.cardText}>
        <h3 className={styles.cardTitle}>{a.title}</h3>
        <p className={styles.cardStand}>{a.standfirst}</p>
        <span className={styles.cardDate}>{shortDate}</span>
        <span className={styles.cardTopic}>{a.topic}</span>
      </div>
    </Link>
  );
}

export default function IwprIndex() {
  return (
    <Layout
      title="IWPR — articles by Oleh Shynkarenko"
      description={`${ARTICLES.length} reports by Oleh (Oleg) Shynkarenko for the Institute for War & Peace Reporting, May–November 2014: the war in eastern Ukraine and the 2014 elections.`}>
      <IwprFonts />
      <main className={styles.page}>
        <IwprMasthead note="Author archive · 2014" />
        <div className={styles.listWrap}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link> / IWPR
          </nav>
          <div className={styles.profile}>
            <h1>Oleg Shynkarenko</h1>
            <div className={styles.profileBand}>
              <span>
                {ARTICLES.length} reports for IWPR's <em>Ukraine Reports</em> project, May–November 2014 ·{' '}
                <a href={IWPR_AUTHOR_URL} target="_blank" rel="noopener noreferrer">author page on iwpr.net</a>
              </span>
            </div>
          </div>
          <h2 className={styles.storiesHead}>Stories by the author</h2>
          {ARTICLES.map((a) => (
            <Card key={a.id} a={a} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
