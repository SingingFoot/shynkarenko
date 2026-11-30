import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/pravda.json';
import styles from './Pravda.module.css';

export const UP_AUTHOR_URL = 'https://www.pravda.com.ua/rus/authors/591efa9661af8/';
export const LIFE_AUTHOR_URL = 'https://life.pravda.com.ua/authors/591db15b1b52e/';

export function PravdaFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fira+Sans:ital,wght@0,300;0,400;0,700;0,800;0,900;1,300;1,400&family=PT+Serif:wght@700&display=swap"
      />
    </Head>
  );
}

export function LifeMasthead({note}) {
  return (
    <header className={styles.lifeHead}>
      <div className={styles.lifeTop}>Українська правда</div>
      <div className={styles.lifeBar}>
        <Link to="/articles" className={styles.lifeNav}>Статті</Link>
        <a href="https://life.pravda.com.ua/" target="_blank" rel="noopener noreferrer" className={styles.lifeLogo}>
          Життя
        </a>
        <span className={styles.lifeNote}>{note}</span>
      </div>
    </header>
  );
}

/** Republished article from Ukrainska Pravda / UP.Zhyttia, styled after life.pravda.com.ua. */
export default function PravdaArticle({id}) {
  const index = ARTICLES.findIndex((a) => a.id === id);
  const a = ARTICLES[index];
  const newer = index > 0 ? ARTICLES[index - 1] : null;
  const older = index < ARTICLES.length - 1 ? ARTICLES[index + 1] : null;
  const avatar = useBaseUrl('/img/articles/litakcent/author.jpg');
  const desc = a.body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);

  return (
    <Layout title={a.title} description={desc}>
      <PravdaFonts />
      <Head>
        <html lang="uk" />
        <meta property="og:title" content={`${a.title} — Олег Шинкаренко`} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={a.lead} />
        <meta property="article:published_time" content={a.date} />
        {a.url && <link rel="canonical" href={a.url} />}
      </Head>

      <main className={styles.page}>
        <LifeMasthead note="Передрук з life.pravda.com.ua" />

        <article className={styles.article}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link> / <Link to="/articles/pravda">Українська правда</Link> /{' '}
            <span className={styles.crumbSection}>{a.section}</span>
          </nav>
          <h1 className={styles.title}>{a.title}</h1>
          <time dateTime={a.date} className={styles.date}>{a.dateLabel}</time>

          <div className={styles.author}>
            <img src={avatar} alt="Олег Шинкаренко" />
            <div>
              <a href={LIFE_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={styles.authorName}>Олег Шинкаренко</a>
              <span className={styles.authorRole}>журналіст, письменник</span>
            </div>
          </div>

          {a.lead && (
            <figure className={styles.lead}>
              <img src={a.lead} alt={a.title} referrerPolicy="no-referrer" />
            </figure>
          )}

          <div className={styles.body} dangerouslySetInnerHTML={{__html: a.body}} />

          <div className={styles.origin}>
            <p>
              Вперше опубліковано в «Українській правді. Життя» {a.dateLabel.replace(/,.*$/, '')}, рубрика «{a.section}».
              {a.titleRu && <> Російська версія виходила на pravda.com.ua під назвою «{a.titleRu}».</>}
            </p>
            {a.archive && (
              <p>
                Ранній текст автора: сторінки «Української правди. Життя» 2010–2012 років збереглися не всі, тож текст
                відновлено з авторського архіву{a.lj ? ' (блог у LiveJournal)' : ' (передрук на порталі «Буквоїд»)'}.
              </p>
            )}
            {a.url ? (
              <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.originBtn}>
                Оригінал на life.pravda.com.ua →
              </a>
            ) : a.lj ? (
              <a href={a.lj} target="_blank" rel="noopener noreferrer" className={styles.originBtn}>
                Запис у блозі автора →
              </a>
            ) : null}
          </div>

          <nav className={styles.pager}>
            {newer ? (
              <Link to={`/articles/pravda/${newer.id}`} className={styles.pagerLink}>
                <span className={styles.pagerDir}>← Новіша</span>
                <span className={styles.pagerTitle}>{newer.title}</span>
              </Link>
            ) : <span />}
            {older ? (
              <Link to={`/articles/pravda/${older.id}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
                <span className={styles.pagerDir}>Старіша →</span>
                <span className={styles.pagerTitle}>{older.title}</span>
              </Link>
            ) : <span />}
          </nav>
        </article>
      </main>
    </Layout>
  );
}
