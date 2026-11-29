import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/krytyka.json';
import {KrytykaFonts, KrytykaMasthead, KR_AUTHOR_URL} from '@site/src/components/KrytykaArticle';
import styles from '@site/src/components/Krytyka.module.css';

function Item({a}) {
  const img = useBaseUrl(a.image);
  return (
    <Link to={`/articles/krytyka/${a.id}`} className={styles.item}>
      <img src={img} alt="" />
      <div>
        <div className={styles.itemMeta}>
          {a.monthLabel} • «Критика», {a.journal}
        </div>
        <h2 className={styles.itemTitle}>{a.title}</h2>
        <p className={styles.itemLead}>{a.lead}</p>
      </div>
    </Link>
  );
}

export default function KrytykaIndex() {
  const photo = useBaseUrl('/img/articles/krytyka/author.jpg');
  return (
    <Layout title="«Критика» — Олег Шинкаренко" description="Статті Олега Шинкаренка в часописі «Критика» (2011, 2013).">
      <KrytykaFonts />
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page}>
        <KrytykaMasthead />
        <div className={styles.layout} style={{gridTemplateColumns: '1fr'}}>
          <div>
            <div className={styles.listHead}>
              <img src={photo} alt="Олег Шинкаренко" />
              <h1>Олег Шинкаренко</h1>
              <p>
                Письменник, журналіст ·{' '}
                <a href={KR_AUTHOR_URL} target="_blank" rel="noopener noreferrer" style={{color: 'inherit'}}>
                  сторінка автора на krytyka.com
                </a>
              </p>
            </div>
            <div className={styles.sectionTitle}>Статті ({ARTICLES.length})</div>
            {ARTICLES.map((a) => (
              <Item key={a.id} a={a} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
