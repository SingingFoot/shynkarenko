import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/lb.json';
import {LbMasthead, LbFonts, LB_AUTHOR_URL, LB_BLOG_URL} from '@site/src/components/LbArticle';
import styles from '@site/src/components/Lb.module.css';

function Item({a, wide}) {
  const img = useBaseUrl(a.thumb || '/img/articles/litakcent/author.jpg');
  return (
    <Link to={`/articles/lb/${a.id}`} className={`${styles.item} ${wide ? styles.itemWide : ''}`}>
      <img src={img} alt="" className={styles.itemImg} loading="lazy" />
      <div>
        <div className={styles.itemTitle}>
          {a.kind === 'blog' && !a.body && (
            <span className={styles.missingTag} title="LB.ua видалив цей блог; повний текст не збережено, лишився тільки анонс">
              текст втрачено
            </span>
          )}
          {a.title}
        </div>
        <div className={styles.itemTeaser}>{a.teaser}</div>
        <span className={styles.itemDate}>
          {a.dateLabel}
        </span>
      </div>
    </Link>
  );
}

export default function LbIndex() {
  const avatar = useBaseUrl('/img/articles/litakcent/author.jpg');
  const articles = ARTICLES.filter((a) => a.kind === 'article');
  const blog = ARTICLES.filter((a) => a.kind === 'blog');
  let lastYear = null;
  return (
    <Layout title="LB.ua — статті та блог Олега Шинкаренка" description={`Статті (${articles.length}) та блог (${blog.length} дописів) Олега Шинкаренка на LB.ua.`}>
      <LbFonts />
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page}>
        <LbMasthead note={`Архів автора · ${ARTICLES.length} матеріалів`} />
        <div className={styles.wrap}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link> — LB.ua
          </nav>
          <div className={styles.listHead}>
            <img src={avatar} alt="Олег Шинкаренко" />
            <div>
              <h1>Олег Шинкаренко</h1>
              <p>Статті та авторський блог на LB.ua, 2013–2019</p>
            </div>
          </div>

          <h2 className={styles.divider}>Статті</h2>
          <p className={styles.dividerMeta}>
            {articles.length} матеріали в розділах «Культура» та «Економіка» ·{' '}
            <a href={LB_AUTHOR_URL} target="_blank" rel="noopener noreferrer">кабінет автора на LB.ua</a>
          </p>
          {articles.map((a) => <Item key={a.id} a={a} wide />)}

          <h2 className={styles.divider}>Блог</h2>
          <p className={styles.dividerMeta}>
            {blog.length} дописів, 2016–2019 · LB.ua видалив тексти блогу; {blog.filter((b) => b.body).length} відновлено з авторського архіву, решта — анонси ·{' '}
            <a href={LB_BLOG_URL} target="_blank" rel="noopener noreferrer">блог на LB.ua</a>
          </p>
          {blog.map((a) => {
            const y = a.date.slice(0, 4);
            const mark = y !== lastYear ? <div className={styles.yearMark}>{y}</div> : null;
            lastYear = y;
            return (
              <React.Fragment key={a.id}>
                {mark}
                <Item a={a} />
              </React.Fragment>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}
