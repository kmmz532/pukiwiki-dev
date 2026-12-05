'use strict';
const { execFileSync } = require('child_process');
const path = require('path');

const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src');

// 同じリポジトリを指すURLを判定する正規表現と、存在しない場合に追加するリモート
const REPOS = [
  { name: 'sfnet', url: 'https://git.code.sf.net/p/pukiwiki/pukiwiki', match: /git\.code\.sf\.net\/p\/pukiwiki\/pukiwiki/ },
  { name: 'github', url: 'git@github.com:pukiwiki/pukiwiki.git', match: /github\.com[:/]pukiwiki\/pukiwiki/ },
];

function run(cmd, args, cwd) {
  console.log(`> ${cmd} ${args.join(' ')}`);
  execFileSync(cmd, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' });
}

function git(args) {
  try {
    return execFileSync('git', args, { cwd: src, encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

function lines(s) {
  return s.split(/\r?\n/).filter(Boolean);
}

run('git', ['submodule', 'update', '--init'], root);

// SourceForge・GitHubを指すリモートがなければ追加する
const remotes = lines(git(['remote'])).map((name) => ({ name, url: git(['remote', 'get-url', name]) }));
const urls = REPOS.map((repo) => {
  const found = remotes.find((r) => repo.match.test(r.url));
  if (found) return found.url;
  run('git', ['remote', 'add', repo.name, repo.url], src);
  return repo.url;
});

// origin のpush先に両方を設定する
const pushUrls = lines(git(['config', '--get-all', 'remote.origin.pushurl']));
for (const url of urls) {
  if (!pushUrls.some((p) => p === url)) {
    run('git', ['config', '--add', 'remote.origin.pushurl', url], src);
  }
}

run('npm', ['install'], src);
