# 開発の慣習

PukiWiki本体（`src/`）の開発で従う慣習をまとめる。明文化されたルールは存在しないため、過去の履歴から読み取った内容を記載する。断定できないものは推測であることを明記する。

## 作業の流れ

1. BugTrackに報告を作成し、番号を確認する。
2. `master` から作業ブランチを作成する。
3. 修正をコミットし、作業ブランチをpushする。
4. BugTrackに修正内容とブランチ名を記載する。
5. `master` へはrebaseまたはcherry-pickで取り込み、直線的な履歴を保つ。

## BugTrack

PukiWikiの不具合と要望は、開発サイトのBugTrackで管理されている。各報告のURLは `https://pukiwiki.sourceforge.io/dev/?BugTrack/<番号>` である（例: [BugTrack/2454](https://pukiwiki.sourceforge.io/dev/?BugTrack/2454)）。

コミットメッセージとブランチ名には、このBugTrackの番号をそのまま使用する。

過去には旧BugTrack2も使用されていた。現在は使用されていないと考えられる。

### 報告の書き方

報告には次の内容を記載する。

- 症状: 何をしたときに、何が起きるか。エラーメッセージは省略せずにそのまま貼り付ける。
- 原因: 判明している場合に記載する。
- 修正内容: 修正した場合に記載する。コミットの件名またはブランチ名を併記する。
- 環境: PHPのバージョンとOS。

確認していない環境での動作は記載しない。例えば、PHP 8.6で発生する不具合について「8.5では動作していた」と書く場合は、実際に8.5で確認した後に限る。

## ブランチ名

```
bugtrack_<番号>_<説明>
```

- 説明は英小文字とアンダースコアで、短く記載する。
- 例: `bugtrack_2578_strftime`、`bugtrack_2609_remove_get_backup`、`bugtrack_2621_php86`
- 同じBugTrackで作業をやり直す場合は、末尾に連番を付ける（`bugtrack_2453_alert_on_leaving_page2`、`..._3`）。
- 複数のBugTrackをまとめて扱う場合は、番号を並べる（`bugtrack_2589_2586_php8`）。

作業ブランチは、`master` に取り込んだ後もリモートから削除されていない。削除しないことが慣習になっていると考えられる。

## コミットメッセージ

### 件名

```
BugTrack/<番号> <英語の要約>
```

- 要約は英語で記載し、末尾にピリオドを付けない。
- 動詞の原形で始めるものが多い（`Fix`、`Remove`、`Support`、`Limit`、`Avoid` など）。
- 対象を明示する場合は、要約の前に `<対象>: ` を置く。

```
BugTrack/2565 Fix read_auth and edit_auth apply condition
BugTrack/2552 counter plugin: async counter option
BugTrack/2514 PHP8: uasort with non-static comparison func
BugTrack/2621 PHP8.6: Use variables for by-reference arguments in convert_html
```

対象の書き方には次のものがある。

| 対象 | 書き方 |
|---|---|
| プラグイン | `<名前> plugin:`（例: `counter plugin:`） |
| PHPのバージョン対応 | `PHP8:`、`PHP8.6:` |
| 機能 | `AutoAlias:`、`search2:` |

1つのBugTrackの作業を複数のコミットに分けてよい。その場合は、番号を同じにし、要約でそれぞれの変更を区別する。

### 本文

本文は任意とする。記載する場合は、件名の後に空行を入れ、`* ` で始まる箇条書きで変更点や条件を補足する。

```
BugTrack/2565 Fix read_auth and edit_auth apply condition

* if $read_auth is 0, is_page_readable() always returns TRUE
```

他者の実装を取り込んだ場合は、本文に `Originally implemented by <名前> -san.` と記載する。

### BugTrackに紐付かないコミット

| 内容 | 件名の例 |
|---|---|
| 著作権表記の年の更新 | `Year 2022` |
| バージョンの更新 | `PukiWiki version is "1.5.4" / Year 2021` |

## リリース作業

### バージョンの更新

バージョンは次の3つのファイルに記載されている。

- `lib/init.php`（`S_VERSION`）
- `README.txt`
- `README.en.txt`

1.5.4では、リリースの約4か月前にバージョンを更新している。リリース作業の最初にバージョン番号を更新し、その後の修正を経てリリースする流れと考えられる。

### 年の更新

年が変わった後、最初の作業の際に `Year <年>` コミットで各ファイルの著作権表記の年を更新している。バージョンの更新と同時に行う場合は、件名を `/` で区切って併記する。

### タグ

```
r<メジャー>_<マイナー>_<パッチ>
```

- 例: `r1_5_4`
- 候補版は `_rc<番号>` を付ける（`r1_5_0_rc1`）。
- タグは、リリース時点の `master` の最終コミットに付ける。
