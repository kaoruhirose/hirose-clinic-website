# 廣瀬診療所のホームページ

神奈川県逗子市桜山にある、完全予約制の個人クリニック「廣瀬診療所」の公式サイトです。

- 公開先：https://www.hiroseshinryojo.jp/ （Vercel から配信。`main` に送ると自動で本番に反映）
- 技術：Next.js（App Router）・React・TypeScript・Tailwind CSS
- 手元で動かす：`npm run dev` → http://localhost:3000
- ルールと現在地：AI は最初に `AGENTS.md` と `MAP.md` を読む。ページ構成・デザインの決まりごとは `AGENTS.md`
- このリポジトリは**一般公開**です。鍵・パスワード・患者情報は置かない

## お知らせを載せる手順（2026-12-23。年末年始休診のお知らせで固めた型）

**書き方の型**（`src/lib/news.ts` の配列の先頭に1件足す。トップの欄とお知らせページの両方に出る）

```ts
{
  date: "2026.12.20",            // 載せた日。年.月.日
  category: "お知らせ",           // お知らせ／イベント／診療案内
  title: "年末年始休診のお知らせ",  // 題名に【】は付けない（トップの欄には題名だけが出る）
  body: "誠に勝手ながら、下記の期間を休診とさせていただきます。\n\n休診期間：2026年12月30日(水)〜2027年1月5日(火)\n診療再開：2027年1月6日(水)より通常どおり診療いたします。\n\n休診期間中のお問い合わせへのお返事は1月6日以降に順次させていただきます。\nご不便をおかけしますが、何卒よろしくお願いいたします。",
},
```

- 本文の言葉をリンクにするときは `link: { text: "フィールドワーク", href: "/events" }` を足す（お知らせページのみ）
- `\n\n`（空行）＝段落の区切り、`\n`（改行）＝段落の中で行を変える
- **曜日の括弧は半角**：`(水)`。全角だとスマホで日付の途中で行が分かれる
- **期間や日付の行は1行に収まるように**、読点を減らすなど言葉を整える（PC で「す。」だけ次の行に行かないか見る）
- **最後に「廣瀬診療所」の署名は付けない**（サイト自体が診療所のものなので不要。薫さんの決定）
- 休診など日付のあるお知らせは、**曜日をカレンダーで確かめる**。予約が入っている日と食い違わないか薫さんに確かめる（実例：休診を 1/7 まで→1/5 までに直した）

**進め方**

1. 下書きを作り、手元の確認用画面でスマホ幅（390）と PC 幅（1440）の画像を撮る
2. **公開の前に、画像を並べた非公開のページ（Claude Code なら Artifact）で薫さんに見せる**。Mac mini の確認用画面（`localhost`）は外の機器から開けないことがある。ほかのツールなら、画像を送って見てもらう
3. 薫さんの「公開して」で `main` へ送る（約1分で本番に出る）。本番のページをスマホ幅・PC 幅で確かめ、日誌に記録する
4. 終わったお知らせ（休診が明けた等）を残すか消すか、日誌の宿題に入れておく

（2026-10-28 追記）下は、このプロジェクトを作ったときに自動で入った Next.js の既定の説明のままです。

## 以下は Next.js の既定の説明

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
