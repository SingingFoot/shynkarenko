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
        <img src={cover} alt={`Обложка журнала «НАШ», ${a.issueLabel}`} loading="lazy" />
      </Link>
      <div>
        <div className={styles.issueLabel} style={{color: a.color}}>
          {a.issueLabel} · {a.kind}
        </div>
        <h2 className={styles.issueTitle}>
          <Link to={to}>{a.title}</Link>
        </h2>
        {a.subtitle && <p className={styles.issueSub}>{a.subtitle}</p>}
        <p className={styles.issueDesc}>{a.description}</p>
        <Link to={to} className={styles.thumbs} aria-label={`Страницы публикации «${a.title}»`}>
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
      title="Журнал «НАШ» — Олег Шинкаренко"
      description="Публикации Олега Шинкаренко в журнале «НАШ» (Днепропетровск), 2001–2003: проза, эссе о Ходоровски, Joy Division и Sonic Youth. Сканы страниц и PDF номеров.">
      <NashFonts />
      <Head>
        <html lang="ru" />
      </Head>
      <main className={styles.wrap}>
        <header className={styles.head}>
          <NashLogo />
          <div className={styles.headText}>
            <div className={styles.crumbs}>
              <Link to="/articles">Articles</Link> — НАШ
            </div>
            <div className={styles.kicker}>Архив автора · 2001–2003</div>
            <h1 className={styles.title}>Журнал «НАШ»</h1>
            <div className={styles.meta}>
              <strong>Олег Шинкаренко</strong> · {ARTICLES.length} публикации в четырёх номерах
            </div>
          </div>
        </header>
        <p className={styles.lead}>
          «НАШ» — журнал о современной культуре, который выходил в Днепропетровске в конце 1990-х — начале 2000-х
          годов. Он сознательно смешивал высокое и низкое — литературу, кино, музыку и современное искусство — и
          запомнился смелым, прогрессивным дизайном.
        </p>
        <p className={styles.lead}>
          Здесь собраны мои публикации в журнале в порядке выхода: короткая проза, эссе об Алехандро Ходоровски, о
          Яне Кертисе и Joy Division, о Sonic Youth. У каждой — отдельная страница со сканами всех полос и кнопками
          для скачивания номера целиком в PDF.
        </p>
        {ARTICLES.map((a) => (
          <Issue key={a.id} a={a} />
        ))}
      </main>
    </Layout>
  );
}
