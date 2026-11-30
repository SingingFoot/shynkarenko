import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/bukvoid.json';
import styles from './Bukvoid.module.css';

export const BV_AUTHOR_URL = 'https://bukvoid.com.ua/info/writers/SHinkarenko_Oleg.html';

const MENU = [
  ['Події', '#5d9b1c'],
  ['Видавничі новинки', '#c4161c'],
  ['Re:цензії', '#19a0c6'],
  ['Інфотека', '#ef8a17'],
  ['Чат', '#6a2c91'],
  ['Бібліотека', '#1f5fa8'],
  ['Кримінальне чтиво', '#000'],
];

/** «Буквоїд» header: logo and the coloured section tabs. */
export function BukvoidHeader({active}) {
  const logo = useBaseUrl('/img/articles/bukvoid/logo.gif');
  return (
    <div className={styles.header}>
      <div className={styles.top}>
        <a href="https://bukvoid.com.ua/" target="_blank" rel="noopener noreferrer">
          <img src={logo} alt="Буквоїд" className={styles.logo} />
        </a>
        <span className={styles.topLinks}>
          <Link to="/articles/bukvoid">Статті автора</Link> | <Link to="/articles">Усі статті</Link> |{' '}
          <a href={BV_AUTHOR_URL} target="_blank" rel="noopener noreferrer">Автор на bukvoid.com.ua</a>
        </span>
      </div>
      <nav className={styles.menu}>
        {MENU.map(([label, color]) => (
          <span key={label} className={`${styles.tab} ${active === label ? styles.tabActive : ''}`} style={{background: color}}>
            {label}
          </span>
        ))}
      </nav>
    </div>
  );
}

function sectionTab(a) {
  if (a.section === 'Re:цензії') return 'Re:цензії';
  if (a.section === 'Події') return 'Події';
  return null;
}

/** Republished «Буквоїд» piece, styled after bukvoid.com.ua. */
export default function BukvoidArticle({id}) {
  const idx = ARTICLES.findIndex((x) => x.id === id);
  const a = ARTICLES[idx];
  const img = useBaseUrl(a.image || '/img/articles/litakcent/author.jpg');
  const base = useBaseUrl('/img/');
  const body = a.body.replace(/src="\/img\//g, `src="${base}`);
  const older = ARTICLES[idx - 1];
  const newer = ARTICLES[idx + 1];
  return (
    <Layout title={`${a.title} — Буквоїд`} description={a.lead}>
      <Head>
        <html lang="uk" />
        <meta property="og:title" content={`${a.title} » ${a.section} » Буквоїд`} />
        <meta property="og:description" content={a.lead} />
        <meta property="og:type" content="article" />
        {a.image && <meta property="og:image" content={img} />}
        <meta property="article:published_time" content={a.date} />
        <link rel="canonical" href={a.url} />
      </Head>
      <main className={styles.page}>
        <div className={styles.sheet}>
          <BukvoidHeader active={sectionTab(a)} />
          <div className={styles.content}>
            <div className={styles.crumbs}>
              <Link to="/articles">Головна</Link>
              <span className={styles.pipe}>\</span>
              <Link to="/articles/bukvoid">Буквоїд</Link>
              <span className={styles.pipe}>\</span>
              <b>{a.section}</b>
              {a.sub && (
                <>
                  <span className={styles.pipe}>\</span>
                  <b>{a.sub}</b>
                </>
              )}
            </div>
            <h1 className={styles.sectionHead}>{a.section}</h1>
            <div className={styles.info}>
              {a.dateLabel}
              <span className={styles.pipe}>|</span>
              {a.time}
              <span className={styles.pipe}>|</span>
              <a href={BV_AUTHOR_URL} target="_blank" rel="noopener noreferrer">
                {a.byline === 'Олег Шинкаренко' ? 'Олег Шинкаренко' : a.byline}
              </a>
            </div>
            <h2 className={styles.title}>{a.title}</h2>
            <div className={styles.intro}>
              {a.image && <img src={img} alt="" className={styles.pic} />}
              <p className={styles.announce}>{a.lead}</p>
            </div>
            {a.video && (
              <div className={styles.video}>
                <iframe src={`https://www.youtube.com/embed/${a.video}`} title={a.title} allowFullScreen loading="lazy" />
              </div>
            )}
            <div className={styles.body} dangerouslySetInnerHTML={{__html: body}} />
            {a.byline !== 'Олег Шинкаренко' && <p className={styles.sign}>Олег Шинкаренко</p>}
            <div className={styles.origin}>
              {a.note && <p>{a.note}</p>}
              <p>
                Опубліковано на порталі «Буквоїд» {a.dateLabel}, розділ «{a.section}
                {a.sub ? ` / ${a.sub}` : ''}».
              </p>
              <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.btn}>
                Оригінал на bukvoid.com.ua →
              </a>
            </div>
            <div className={styles.more}>
              <div className={styles.moreHead}>Додаткові матеріали</div>
              {[older, newer].filter(Boolean).map((x) => (
                <Link key={x.id} to={`/articles/bukvoid/${x.id}`} className={styles.moreItem}>
                  <span>
                    {x.dateLabel}
                    <span className={styles.pipe}>|</span>
                    {x.time}
                    <span className={styles.pipe}>|</span>
                    {x.section}
                  </span>
                  {x.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
