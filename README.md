# Changelog Kit

[Open the free tool](https://yourgainable.github.io/changelog-kit/) or download the repository, extract the ZIP and open `index.html`. Processing runs in the browser. No network access is needed after loading.

1. Run `git log --oneline v0.1.0..HEAD` with your previous tag, or use `git log --oneline -30`.
2. Paste one subject per line, choose a version and generate notes.
3. Edit the Markdown, check for sensitive details, and copy or download it.

The parser groups Conventional Commits, including scoped subjects and breaking changes marked with `!`. It strips short or full commit IDs, skips standard merge summaries, and removes duplicate subjects. Unrecognized subjects go under Other. Multi-line commit bodies and footers are outside its scope.

Run `node test.js` for offline checks. If reporting a parsing issue, include a synthetic input and expected Markdown.

[MIT license](LICENSE)
