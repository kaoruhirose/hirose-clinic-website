import { Fragment } from "react";
import LineText from "@/components/LineText";
import { PageIntro } from "@/components/Editorial";
// お知らせ記事の追加・編集は src/lib/news.ts で行う（トップページと共通）。
import { newsItems } from "@/lib/news";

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
                        <Fragment key={j}>{j > 0 && <br />}<LineText>{line}</LineText></Fragment>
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
