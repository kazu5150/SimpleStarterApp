# SimpleApp

React Native (Expo) で作成した統合アプリです。名言表示とAI画像分析の2つの機能をタブで切り替えて使用できます。

## スクリーンショット

<p align="center">
  <img src="docs/images/quote-tab.jpg" width="250" alt="名言タブ">
  <img src="docs/images/ai-analysis-tab.jpg" width="250" alt="AI分析タブ">
</p>

## 機能

### 名言タブ
- **ランダム名言表示**: ボタンをタップするたびに新しい日本のことわざが表示されます
- **カウンター**: タップ回数をカウント
- **アニメーション**: ボタンと名言にスムーズなアニメーション効果

### AI分析タブ
- **カメラ撮影**: カメラで写真を撮影
- **ライブラリ選択**: 既存の写真を選択
- **Gemini AI分析**: Google Gemini 2.0 Flashによる画像分析
  - カテゴリ分類（風景/食べ物/動物/人物など）
  - 詳細情報の抽出
  - 関連する豆知識やおすすめ

### 共通機能
- **ダークモード**: 右上のボタンでライト/ダークモードを切り替え
- **タブナビゲーション**: 画面下部のタブで機能を切り替え

## 技術スタック

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) (SDK 54)
- [expo-image-picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
- [Google Gemini API](https://ai.google.dev/)
- TypeScript

## セットアップ

### 必要条件

- Node.js 18以上
- npm または yarn
- [Expo Go](https://expo.dev/client) アプリ（iOS/Android）
- Google Gemini API キー

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/kazu5150/SimpleStarterApp.git
cd SimpleStarterApp

# 依存パッケージをインストール
npm install

# 環境変数を設定
cp .env.local.example .env.local
# .env.local を編集して EXPO_PUBLIC_GEMINI_API_KEY を設定

# 開発サーバーを起動
npx expo start
```

### 環境変数

`.env.local` ファイルを作成し、以下の環境変数を設定してください：

```
EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

### 実行方法

1. `npx expo start` を実行
2. ターミナルに表示される QR コードをスマホでスキャン
3. Expo Go アプリでアプリが起動します

## プロジェクト構成

```
SimpleStarterApp/
├── App.tsx                    # メインコンポーネント（タブナビゲーション）
├── screens/
│   ├── QuoteScreen.tsx        # 名言表示画面
│   └── ImageAnalysisScreen.tsx # AI画像分析画面
├── app.json                   # Expo 設定
├── package.json               # 依存関係
├── tsconfig.json              # TypeScript 設定
├── babel.config.js            # Babel 設定
├── .env.local                 # 環境変数（gitignore）
└── docs/
    └── images/                # スクリーンショット
```

## ライセンス

MIT
