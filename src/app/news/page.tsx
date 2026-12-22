import { Fragment } from "react";
import Link from "next/link";
import LineText from "@/components/LineText";
import { PageIntro } from "@/components/Editorial";
// お知らせ記事の追加・編集は src/lib/news.ts で行う（トップページと共通）。
import { newsItems, type NewsItem } from "@/lib/news";

/** 本文の1行。link の言葉があれば、そこだけリンクにする。 */
function NewsLine({ line, link }: { line: string; link?: NewsItem["link"] }) {
  if (!link) return <LineText>{line}</LineText>;
  return line.split(link.text).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <Link href={link.href} className="underline decoration-[0.5px]">{link.text}</Link>}
      <LineText>{part}</LineText>
    </Fragment>
  ));
}

export default function News() {
  return (
    <div className="page-shell">
      <div className="container">
        <PageIntro title="お知らせ" english="Information" />
        <ul className="article-list">
          {newsItems.map((news) => (
            <li key={`${news.date}-${news.title}`} id={`news-${news.date.replaceAll(".", "-")}`}>
              <article>
                <div className="article-meta">
                  <time dateTime={news.date.replaceAll(".", "-")}>{news.date}</time>
                  <span>{news.category}</span>
                </div>
                <h2 className="article-title">{news.title}</h2>
                <div className="prose">
                  {news.body.split("\n\n").map((paragraph, i) => (
                    <p key={i}>
                      {paragraph.split("\n").map((line, j) => (
                        <Fragment key={j}>{j > 0 && <br />}<NewsLine line={line} link={news.link} /></Fragment>
                      ))}
                    </p>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="quiet-note mt-12">
          診療のご案内や、診療所の日々の便りを、こちらにお届けします。
        </p>
      </div>
    </div>
  );
}
