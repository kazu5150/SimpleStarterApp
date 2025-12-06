# SimpleStarterApp

React Native (Expo) で作成したシンプルな名言表示アプリです。

## スクリーンショット

<p align="center">
  <img src="docs/images/light-mode.jpg" width="250" alt="ライトモード">
  <img src="docs/images/dark-mode.jpg" width="250" alt="ダークモード">
</p>

## 機能

- **ランダム名言表示**: ボタンをタップするたびに新しい名言が表示されます
- **ダークモード**: 右上のボタンでライト/ダークモードを切り替え
- **カウンター**: タップ回数をカウント
- **アニメーション**: ボタンとカウンターにアニメーション効果

## 技術スタック

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) (SDK 54)
- TypeScript

## セットアップ

### 必要条件

- Node.js 18以上
- npm または yarn
- [Expo Go](https://expo.dev/client) アプリ（iOS/Android）

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/YOUR_USERNAME/SimpleStarterApp.git
cd SimpleStarterApp

# 依存パッケージをインストール
npm install

# 開発サーバーを起動
npx expo start
```

### 実行方法

1. `npx expo start` を実行
2. ターミナルに表示される QR コードをスマホでスキャン
3. Expo Go アプリでアプリが起動します

## プロジェクト構成

```
SimpleStarterApp/
├── App.tsx           # メインコンポーネント
├── app.json          # Expo 設定
├── package.json      # 依存関係
├── tsconfig.json     # TypeScript 設定
├── babel.config.js   # Babel 設定
└── docs/
    └── images/       # スクリーンショット
```

## ライセンス

MIT
