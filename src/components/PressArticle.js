import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ARTICLES from '@site/src/data/press.json';
import styles from './Press.module.css';

export const LJ_URL = 'https://singing-foot.livejournal.com/';

/** Newspapers and magazines whose texts were recovered from the author's LiveJournal. */
export const OUTLETS = {
  istablishment: {
    name: 'Истеблишмент',
    nameUk: 'Істеблішмент',
    kind: 'Запоріжжя · суспільно-політичний тижневик',
    years: '2006–2008',
    color: '#b3121b',
    mast: 'serifCaps',
    about:
      'Запорізький тижневик «Истеблишмент», який видавав Запорізький антикорупційний комітет. У 2006–2007 роках Олег Шинкаренко працював у газеті журналістом: писав про культуру, історію, політику й життя міста, брав інтерв’ю. Частину текстів у газеті підписано «ИТ».',
  },
  afisha: {
    name: 'Афиша',
    nameUk: 'Афіша',
    kind: 'Запоріжжя · Київ · журнал',
    years: '2007–2008',
    color: '#e30613',
    mast: 'afisha',
    about:
      'Інтерв’ю з письменниками та музикантами, концертні, книжкові й кінорецензії для журналу «Афиша» — спершу для його запорізької версії, згодом для київських номерів.',
  },
  'gazeta-24': {
    name: '24',
    nameUk: 'Газета «24»',
    kind: 'Київ · щоденна газета',
    years: '2008',
    color: '#0a6ab4',
    mast: 'box24',
    about: 'Колонки, фейлетони й нотатки для київської щоденної газети «24».',
  },
  delo: {
    name: 'Дело',
    nameUk: 'Дело',
    kind: 'Київ · щоденна ділова газета',
    years: '2008–2010',
    color: '#d9531e',
    mast: 'boldCaps',
    about:
      'Розслідування, політична аналітика й авторські колонки для щоденної ділової газети «Дело» та її сайту delo.ua.',
  },
  'vechirni-visti': {
    name: 'Вечерние вести',
    nameUk: 'Вечірні вісті',
    kind: 'Київ · газета',
    years: '2009–2010',
    color: '#1d3c78',
    mast: 'serifItalic',
    about: 'Економічні матеріали та інтерв’ю для газети «Вечерние вести».',
  },
  telekritika: {
    name: 'Телекритика',
    nameUk: 'Телекритика',
    kind: 'Київ · журнал і сайт про медіа',
    years: '2010',
    color: '#d4021d',
    mast: 'condensed',
    about:
      'Рецензії на телешоу, аналітика та інтерв’ю про медіа для журналу й сайту «Телекритика» (telekritika.ua), де автор був постійним автором у 2010 році.',
  },
  'inshi-vydannia': {
    name: 'Інші видання',
    nameUk: 'Інші видання',
    kind: 'Газети, журнали, сайти',
    years: '2008–2013',
    color: '#3d3d3d',
    mast: 'plain',
    about:
      '«Інша література», «Главком», «Паноптикон», запорізький «Политсовет», «Кінозвалище», MediaSapiens, конкурс рецензій Goethe-Institut і FutureChallenges.org — поодинокі публікації в інших виданнях.',
  },
};

export function PressFonts() {
  return (
    <Head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=PT+Sans:wght@400;700&family=PT+Serif:ital,wght@0,400;0,700;1,400;1,700&display=swap"
      />
    </Head>
  );
}

export function Masthead({outlet}) {
  const o = OUTLETS[outlet];
  return (
    <header className={styles.masthead} style={{'--accent': o.color}}>
      <Link to={`/articles/${outlet}`} className={`${styles.mast} ${styles[o.mast]}`}>
        {o.mast === 'box24' ? (
          <>
            <span className={styles.box}>24</span>
            <span className={styles.boxLabel}>газета</span>
          </>
        ) : o.mast === 'afisha' ? (
          <>
            <span className={styles.afishaWord}>афиша</span>
            <span className={styles.afishaDot} />
          </>
        ) : (
          o.name
        )}
      </Link>
      <div className={styles.mastKind}>
        {o.kind} · {o.years}
      </div>
    </header>
  );
}

/** One recovered newspaper or magazine text. */
export default function PressArticle({id}) {
  const list = ARTICLES.filter((x) => x.outlet === ARTICLES.find((y) => y.id === id).outlet);
  const idx = list.findIndex((x) => x.id === id);
  const a = list[idx];
  const o = OUTLETS[a.outlet];
  const base = useBaseUrl('/img/');
  const body = a.body.replace(/src="\/img\//g, `src="${base}`);
  const img = useBaseUrl(a.image || '/img/articles/litakcent/author.jpg');
  const older = list[idx - 1];
  const newer = list[idx + 1];
  const desc = (a.lead || a.body.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim().slice(0, 200);
  return (
    <Layout title={`${a.title} — ${o.nameUk}`} description={desc}>
      <PressFonts />
      <Head>
        <html lang={a.lang} />
        <meta property="og:title" content={`${a.title} — Олег Шинкаренко, «${o.name}»`} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="article" />
        {a.image && <meta property="og:image" content={img} />}
        <meta property="article:published_time" content={a.date} />
      </Head>
      <main className={styles.page} style={{'--accent': o.color}}>
        <Masthead outlet={a.outlet} />
        <article className={styles.article}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link> / <Link to={`/articles/${a.outlet}`}>{o.nameUk}</Link>
            {a.source && <> / {a.source}</>}
          </nav>
          <h1 className={styles.title}>{a.title}</h1>
          <div className={styles.meta}>
            <span className={styles.author}>Олег Шинкаренко</span>
            <span className={styles.sep}>·</span>
            <time dateTime={a.date}>{a.dateLabel}</time>
            {a.source && (
              <>
                <span className={styles.sep}>·</span>
                <span>{a.source}</span>
              </>
            )}
          </div>
          {a.lead && <p className={styles.lead}>{a.lead}</p>}
          <div className={styles.body} dangerouslySetInnerHTML={{__html: body}} />
          <footer className={styles.origin}>
            {a.note && <p>{a.note}</p>}
            <p>
              Текст опубліковано {a.source ? <>у виданні «{a.source}»</> : <>у виданні «{o.name}»</>}; на сайті його
              відновлено з авторського блогу, де він з’явився {a.ljDate.split('-').reverse().join('.')}.
            </p>
            <div className={styles.originLinks}>
              <a href={a.lj} target="_blank" rel="noopener noreferrer" className={styles.btn}>
                Запис у блозі LiveJournal →
              </a>
              {a.orig && (
                <a href={a.orig} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
                  Оригінальна адреса публікації
                </a>
              )}
            </div>
          </footer>
          <nav className={styles.pager}>
            {older ? (
              <Link to={`/articles/${a.outlet}/${older.id}`}>
                <small>← Раніше</small>
                {older.title}
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link to={`/articles/${a.outlet}/${newer.id}`} className={styles.right}>
                <small>Пізніше →</small>
                {newer.title}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </article>
      </main>
    </Layout>
  );
}

function Item({a}) {
  const img = useBaseUrl(a.image || '/img/articles/litakcent/author.jpg');
  const text = (a.lead || a.body.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  return (
    <Link to={`/articles/${a.outlet}/${a.id}`} className={styles.item}>
      {a.image ? <img src={img} alt="" loading="lazy" /> : <span className={styles.noImg}>{OUTLETS[a.outlet].mast === 'box24' ? '24' : OUTLETS[a.outlet].name.slice(0, 1)}</span>}
      <div>
        <div className={styles.itemMeta}>
          {a.dateLabel}
          {a.source && <> · {a.source}</>}
        </div>
        <h2 className={styles.itemTitle}>{a.title}</h2>
        <p className={styles.itemText}>{text.slice(0, 220)}{text.length > 220 ? '…' : ''}</p>
      </div>
    </Link>
  );
}

/** List page for one outlet. */
export function PressIndex({outlet}) {
  const o = OUTLETS[outlet];
  const list = ARTICLES.filter((a) => a.outlet === outlet).slice().reverse();
  const years = [...new Set(list.map((a) => a.date.slice(0, 4)))];
  return (
    <Layout title={`${o.nameUk} — Олег Шинкаренко`} description={o.about}>
      <PressFonts />
      <Head>
        <html lang="uk" />
      </Head>
      <main className={styles.page} style={{'--accent': o.color}}>
        <Masthead outlet={outlet} />
        <div className={styles.list}>
          <nav className={styles.crumbs}>
            <Link to="/articles">Articles</Link> / {o.nameUk}
          </nav>
          <p className={styles.about}>{o.about}</p>
          <p className={styles.aboutNote}>
            {list.length} {list.length === 1 ? 'текст' : list.length < 5 ? 'тексти' : 'текстів'} · Більшість цих видань не зберегла
            онлайн-архівів, тож тексти відновлено з{' '}
            <a href={LJ_URL} target="_blank" rel="noopener noreferrer">авторського блогу в LiveJournal</a>.
          </p>
          {years.map((y) => (
            <section key={y}>
              <h2 className={styles.year}>{y}</h2>
              {list.filter((a) => a.date.startsWith(y)).map((a) => (
                <Item key={a.id} a={a} />
              ))}
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
