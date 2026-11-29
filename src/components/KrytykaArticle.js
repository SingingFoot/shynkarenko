import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/krytyka.json';
import styles from './Krytyka.module.css';

export const KR_AUTHOR_URL = 'https://krytyka.com/ua/authors/oleg-sinkarenko';

export function KrytykaFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap"
      />
    </Head>
  );
}

/** «Критика» masthead: logo, tagline and the uppercase section menu. */
export function KrytykaMasthead() {
  const logo = useBaseUrl('/img/articles/krytyka/logo.png');
  return (
    <header className={styles.masthead}>
      <a href="https://krytyka.com/ua" target="_blank" rel="noopener noreferrer" className={styles.logo}>
        <img src={logo} alt="Критика" />
        <span>міжнародний огляд книжок та ідей</span>
      </a>
      <nav className={styles.nav}>
        <Link to="/articles/krytyka" className={styles.navActive}>Статті</Link>
        <Link to="/articles">Усі статті автора</Link>
        <a href={KR_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={styles.navRed}>Автор на krytyka.com</a>
      </nav>
    </header>
  );
}

function AboutAuthor() {
  const photo = useBaseUrl('/img/articles/krytyka/author.jpg');
  return (
    <div className={styles.about}>
      <div className={styles.aboutTitle}>Про автора</div>
      <div className={styles.aboutRow}>
        <img src={photo} alt="Олег Шинкаренко" />
        <div>
          <div>Олег Шинкаренко</div>
          <strong>Письменник, журналіст</strong>
        </div>
      </div>
    </div>
  );
}

/** Republished «Критика» essay; text from the author's manuscript. */
export default function KrytykaArticle({id}) {
  const a = ARTICLES.find((x) => x.id === id);
  const img = useBaseUrl(a.image);
  const cover = useBaseUrl(a.cover);
  return (
    <Layout title={a.title} description={a.lead}>
      <KrytykaFonts />
      <Head>
        <html lang="uk" />
        <meta property="og:title" content={`${a.title} | Критика, Олег Шинкаренко`} />
        <meta property="og:description" content={a.lead} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={img} />
        <meta property="article:published_time" content={a.date} />
        <link rel="canonical" href={a.url} />
      </Head>
      <main className={styles.page}>
        <KrytykaMasthead />
        <div className={styles.layout}>
          <article className={styles.main}>
            <div className={styles.author}>Олег Шинкаренко</div>
            <div className={styles.dateline}>
              {a.monthLabel} <span>•</span> Опубліковано у часописі «Критика»,{' '}
              <a href={a.journalUrl} target="_blank" rel="noopener noreferrer">{a.journal}</a>
            </div>
            <h1 className={styles.title}>{a.title}</h1>
            <p className={styles.subtitle}>{a.lead}</p>
            <figure className={styles.illustration}>
              <img src={img} alt={a.imageCaption} />
              <figcaption>{a.imageCaption}</figcaption>
            </figure>
            <AboutAuthor />
            <div className={styles.body} dangerouslySetInnerHTML={{__html: a.body}} />
            <div className={styles.origin}>
              <p>
                Опубліковано у часописі «Критика», {a.journal} ({a.monthLabel.toLowerCase()}). Тут подано авторський
                текст статті; у часописі вона вийшла в редакторській версії.
              </p>
              <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.btnDark}>
                Читати на krytyka.com
              </a>
            </div>
          </article>
          <aside className={styles.side}>
            <div className={styles.sideBox}>
              <div className={styles.sideTitle}>Число «Критики»</div>
              <a href={a.journalUrl} target="_blank" rel="noopener noreferrer">
                <img src={cover} alt={`«Критика», ${a.journal}`} className={styles.sideCover} />
              </a>
              <div className={styles.sideCaption}>{a.journal}</div>
              <a href={a.journalUrl} target="_blank" rel="noopener noreferrer" className={styles.btnLight}>Зміст числа</a>
            </div>
            <div className={styles.sideBox}>
              <div className={styles.sideTitle}>Теми</div>
              <ul className={styles.topics}>
                {a.categories.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </Layout>
  );
}
