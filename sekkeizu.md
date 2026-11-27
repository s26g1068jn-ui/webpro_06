```mermaid
stateDiagram-v2
    [*] --> /public/keiyo_add.html
    /public/keiyo_add.html --> /keiyo_add
    /keiyo_add --> /public/keiyo_add.html:リダイレクト
```
## keiyo2 のページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧:GET /keiyo2
    一覧 --> 新規登録フォーム:GET /public/keiyo2_add.html
    新規登録フォーム --> 一覧:POST /keiyo2_add（リダイレクト）
    一覧 --> 詳細:GET /keiyo2/{id}
    一覧 --> 編集フォーム:GET /keiyo2/edit/{id}
    詳細 --> 編集フォーム:GET /keiyo2/edit/{id}
    編集フォーム --> 詳細:POST /keiyo2/update/{id}（リダイレクト）
    一覧 --> 一覧:POST /keiyo2/delete/{id}（リダイレクト）
    詳細 --> 一覧:POST /keiyo2/delete/{id}（リダイレクト）
    詳細 --> 一覧:リンク
```
