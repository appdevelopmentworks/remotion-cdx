# remotion-cdx

このリポジトリは、clone 後すぐに動かせる Remotion プロジェクトです。  
サンプルのコンポジションと必要な音声アセットは同梱されているため、追加素材を用意しなくてもプレビューと書き出しを試せます。

## クイックスタート

```bash
git clone <YOUR_REPOSITORY_URL>
cd remotion-cdx
npm install
npm run studio
```

起動後は Remotion Studio でコンポジションを選んでプレビューできます。

## 前提環境

- Node.js の LTS 版
- npm

補足:

- `npm install` にインターネット接続が必要です
- 動画のプレビューと書き出しは Windows / macOS / Linux で行えます
- 音声再生成スクリプトは PowerShell 前提のため、主に Windows 向けです

## セットアップ手順

### 1. リポジトリを取得

```bash
git clone <YOUR_REPOSITORY_URL>
cd remotion-cdx
```

### 2. 依存関係をインストール

```bash
npm install
```

### 3. Studio で確認

```bash
npm run studio
```

ブラウザを自動で開かずに起動したい場合:

```bash
npm run studio:web
```

## Codex を使って動画を生成する

Codex を使う場合は、このリポジトリのフォルダを Codex で開いたあと、自然な日本語で依頼するだけで大丈夫です。

初心者向けの基本的な流れ:

1. このプロジェクトのフォルダを Codex で開く
2. 依存関係を入れる
3. 利用できる Composition を確認する
4. 生成したい動画を書き出す
5. `out/` フォルダの mp4 を確認する

### Codex に依頼する例

最初にセットアップしてもらう:

```text
このプロジェクトをセットアップしてください。必要なら npm install を実行してください。
```

使える Composition を確認したい:

```text
この Remotion プロジェクトで使える Composition を確認してください。
```

Studio でプレビューしたい:

```text
Remotion Studio を起動して、どの Composition があるか確認したいです。
```

動画を書き出したい:

```text
AntarcticTreatyExplainer を MP4 で書き出してください。
```

別の Composition を書き出したい:

```text
RescueCatMicrochipExplainer を MP4 で書き出してください。
```

出力ファイル名を指定したい:

```text
RescueCatMicrochipExplainer を out/sample.mp4 に書き出してください。
```

### Codex が内部で実行する主なコマンド

Codex は通常、次のようなコマンドを使って作業します。

```bash
npm install
npx remotion compositions src/index.jsx
npm run studio
npx remotion render src/index.jsx <CompositionID> out/<output-file>.mp4
```

### 生成された動画の場所

書き出しが完了すると、動画ファイルは `out/` フォルダに保存されます。  
たとえばこのプロジェクトでは、次のようなファイル名で出力できます。

- `out/antarctic-treaty-narrated.mp4`
- `out/rescue-cat-ic-chip.mp4`

### うまくいかないとき

- `npm install` がまだ終わっていない場合は、先に依存関係のインストールが必要です
- Composition ID が分からない場合は、Codex に「使える Composition を一覧表示してください」と依頼してください
- プレビューだけ先に見たい場合は、Codex に `npm run studio` の実行を依頼するのが簡単です

## 動画を書き出す

用意済みの書き出しコマンド:

```bash
npm run render
npm run render:cats
```

出力先:

- `out/antarctic-treaty-narrated.mp4`
- `out/rescue-cat-ic-chip.mp4`

任意のコンポジション ID を指定して書き出したい場合:

```bash
npx remotion compositions src/index.jsx
npx remotion render src/index.jsx <CompositionID> out/<output-file>.mp4
```

## 音声ファイルについて

このリポジトリには、レンダリングに必要な音声ファイルが `public/` 配下に含まれています。  
そのため、通常は clone 後に追加作業なしでそのままレンダリングできます。

音声を再生成したい場合のみ、次のコマンドを使います。

```bash
npm run generate:narration
npm run generate:narration:cats
```

再生成時の注意:

- PowerShell を使用します
- `Microsoft Haruka Desktop - Japanese` 音声が必要です
- 生成先は `public/narration/` と `public/narration-rescue-cat/` です

## プロジェクト構成

```text
src/
  index.jsx                        # Remotion のエントリーポイント
  Root.jsx                         # Composition の登録
  videos/                          # 各 Composition の実装
scripts/
  generate-narration.ps1           # 音声生成スクリプト
  generate-rescue-cat-narration.ps1
public/
  narration/                       # 読み込み済み音声アセット
  narration-rescue-cat/
out/                               # レンダリング結果の出力先（git 管理外）
```

## よく使うコマンド

```bash
npm run dev
npm run studio
npm run studio:web
npm run render
npm run render:cats
npm run generate:narration
npm run generate:narration:cats
```

## 補足

- `node_modules/`、`out/`、`.tmp/` などのローカル生成物は `.gitignore` で除外しています
- まず動作確認したい場合は `npm install` のあと `npm run studio` が最短です
