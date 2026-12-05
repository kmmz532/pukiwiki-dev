# pukiwiki-dev
PukiWiki開発環境リポジトリ

PukiWiki本体は `src/` に submodule として配置しています。

## 必要なもの
- PHP（`php` コマンド）
- Node.js
- SourceForgeとGitHubへのSSH鍵の登録

### PHP の導入
```bash
# WinGet の場合
winget install PHP.PHP.8.6

# Apt の場合
sudo apt install php-cli php-mbstring

# Homebrew の場合
brew install php
```

## セットアップ
```bash
git clone https://github.com/kmmz532/pukiwiki-dev.git
cd pukiwiki-dev
npm run setup
```

`npm run setup` は次の処理を実行します。

1. `src/` の submodule を取得する
2. `src/` にSourceForgeまたはGitHubを指すリモートがない場合、そのリモートを追加する（名前は `sfnet`、`github`）
3. `src/` の `origin` にSourceForgeとGitHubの2つのpush先を設定し、`git -C src push origin` で両方へpush
4. `src/` のJS関連の依存パッケージをインストール

## コマンド
| コマンド | 内容 |
|---|---|
| `npm run setup` | 初期設定を実行する |
| `npm run dev` | `http://localhost:8080/` でPukiWikiを起動する |
| `npm run lint` | ESLintでJavaScriptを検査する |
| `npm run lint:php` | `src/` 以下のPHPファイルの構文を検査する |
