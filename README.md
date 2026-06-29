# 本の森（Hon no Mori）— 日本語書籍ECサイト

Next.js + Tailwind CSS で構築した日本語書籍販売サイトです。[chair-jap.vercel.app](https://chair-jap.vercel.app) のデザインスタイルを参考に作成しました。

## ✨ 機能

- **ホームページ** — ヒーローセクション、カテゴリー一覧、ベストセラー、新刊、お客様の声
- **書籍一覧** — カテゴリー絞り込み・並び替え対応
- **書籍詳細ページ** — カバー表示、評価、関連書籍
- **カート機能** — 数量変更・削除・合計計算（React Context）
- **注文完了画面**
- **私たちについて** — 会社情報・スタッフ紹介
- **お問い合わせフォーム**
- **プライバシーポリシー / 利用規約**

## 🛠️ 技術スタック

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **lucide-react** (アイコン)
- **React Context API** (カート状態管理)

## 🚀 起動方法

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 📁 ディレクトリ構成

```
hon-store/
├── app/
│   ├── layout.tsx        # ルートレイアウト（Navbar + Footer）
│   ├── page.tsx          # ホームページ
│   ├── globals.css       # グローバルスタイル
│   ├── about/page.tsx    # 私たちについて
│   ├── contact/page.tsx  # お問い合わせ
│   ├── cart/page.tsx     # カートページ
│   ├── book/page.tsx     # 書籍詳細
│   ├── category/page.tsx # カテゴリー一覧
│   ├── privacy/page.tsx  # プライバシーポリシー
│   └── terms/page.tsx    # 利用規約
├── components/
│   ├── Navbar.tsx        # ナビゲーション
│   ├── Footer.tsx        # フッター
│   └── BookCard.tsx      # 書籍カードコンポーネント
├── lib/
│   ├── books.ts          # 書籍データ・ユーティリティ
│   └── cart-context.tsx  # カート状態管理
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## 🎨 デザイン

- フォント: Noto Sans JP / Noto Serif JP（本文）、Playfair Display（装飾）
- カラーパレット: ダークインク（#2a1f18）、ペーパーホワイト（#faf8f4）、アクセントレッド（#c0392b）
- 縦書き装飾、和風グリッドラインを活用したモダン和デザイン

## 📦 Vercelへのデプロイ

```bash
npm run build
npx vercel --prod
```

---

© 2026 本の森. All rights reserved.
