# 管理者向け仕様書

学籍番号：26G1068　氏名：鈴木奏多

ソースコード：`https://github.com/s26g1068jn-ui/webpro_06`

3つのシステムは，`app9.js` を1つ起動するとすべて使えます．

## 必要なもの

Node.jsとGitが必要です．

## インストール

上のソースコードの場所を指定してダウンロードし，必要なライブラリを入れます．

```
git clone （ソースコードの場所）
cd webpro_06
npm install
```

## 起動と終了

```
node app9.js
```

ブラウザで `http://localhost:8080/` を開いて確認します．終了するときは Ctrl+C を押します．

## 起動できないとき

| 表示 | 対処 |
|-|-|
| `Cannot find module` | `npm install` を実行します． |
| `EADDRINUSE` | すでに起動している方を終了します． |
