# PFCマップ 🗺️

健康的な食事をサポートするレストラン検索・管理システム

## 🚀 プロジェクト概要

PFCマップは、タンパク質（Protein）、脂質（Fat）、炭水化物（Carbohydrate）のバランスを考慮した健康的な食事を提供するレストランを地図上で検索できるWebアプリケーションです。

## ✨ 主な機能

### 🗺️ 地図機能
- **インタラクティブマップ**: Leaflet.jsを使用した東京エリアの地図表示
- **レストランマーカー**: カテゴリ別の色分けされたマーカー表示
- **現在地機能**: GPSを使用した現在地の表示と移動

### 🔍 検索・フィルター機能
- **レストラン名検索**: 名前や説明文での検索
- **エリアフィルター**: 新宿、渋谷、浅草などのエリア別絞り込み
- **カテゴリフィルター**: ラーメン、カフェ、焼肉、イタリアンなど

### 📱 レストラン詳細
- **基本情報**: 名前、住所、電話番号、営業時間
- **PFCバランス**: メニュー別の栄養成分表示
- **メニュー情報**: 価格、カロリー、アレルギー情報

### 🛠️ 管理機能
- **レストラン管理**: 追加・編集・削除
- **メニュー管理**: 栄養成分の詳細設定
- **ユーザー管理**: 管理者アカウントの管理

## 🏗️ 技術スタック

### フロントエンド
- **React Native** + **Expo**: クロスプラットフォーム開発
- **TypeScript**: 型安全性の確保
- **Leaflet.js**: インタラクティブマップ
- **React Navigation**: 画面遷移管理

### バックエンド
- **Node.js** + **Express**: RESTful API
- **CORS**: クロスオリジン対応
- **JWT**: 認証・認可

### データベース
- **SQLite**: 軽量データベース（開発環境）
- **Sequelize**: ORM

## 📁 プロジェクト構造

```
pfcmap/
├── mobile-app/          # React Native モバイルアプリ
│   └── PFCMapApp/
│       ├── src/
│       │   ├── components/    # 再利用可能コンポーネント
│       │   ├── screens/       # 画面コンポーネント
│       │   ├── services/      # API通信サービス
│       │   └── types/         # TypeScript型定義
│       └── package.json
├── backend/             # Node.js バックエンド
│   ├── src/
│   │   ├── routes/      # APIルート
│   │   ├── models/      # データモデル
│   │   └── middleware/  # ミドルウェア
│   └── package.json
├── admin-panel/         # Next.js 管理画面
│   ├── src/
│   │   ├── components/  # UIコンポーネント
│   │   ├── pages/       # ページコンポーネント
│   │   └── utils/       # ユーティリティ
│   └── package.json
└── README.md
```

## 🚀 セットアップ

### 前提条件
- Node.js 18.0.0以上
- npm または yarn
- Expo CLI

### 1. リポジトリのクローン
```bash
git clone <repository-url>
cd pfcmap
```

### 2. バックエンドの起動
```bash
cd backend
npm install
npm run dev
```

### 3. モバイルアプリの起動
```bash
cd mobile-app/PFCMapApp
npm install
npx expo start --web --port 9001
```

### 4. 管理画面の起動
```bash
cd admin-panel
npm install
npm run dev
```

## 🌐 アクセスURL

- **モバイルアプリ**: http://localhost:9001
- **管理画面**: http://localhost:3000
- **バックエンドAPI**: http://localhost:3001

## 📱 対応プラットフォーム

- **Web**: Chrome, Safari, Firefox, Edge
- **iOS**: iOS 13.0以上
- **Android**: Android 8.0以上

## 🔧 開発環境

- **開発サーバー**: Expo Dev Server
- **ホットリロード**: 有効
- **デバッグ**: React DevTools対応

## 📝 ライセンス

MIT License

## 👥 開発チーム

- フロントエンド開発者
- バックエンド開発者
- UI/UXデザイナー

## 📞 サポート

質問や問題がございましたら、GitHubのIssuesページまでお問い合わせください。

