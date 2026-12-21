# Changelog Kit

[![CI](https://github.com/yourgainable/changelog-kit/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/yourgainable/changelog-kit/actions/workflows/ci.yml) · [Open the app](https://yourgainable.github.io/changelog-kit/) · [MIT](LICENSE)

Turn a list of commit subjects into editable Markdown release notes. Each message stays in the browser. You can also extract the [source ZIP](https://github.com/yourgainable/changelog-kit/archive/refs/heads/main.zip) and open `index.html` offline.

## Draft a release in three steps

1. Open the app and select **Load example** to explore the editor. For a real release, run the following command in your repository. Replace `v0.1.0` with the previous tag.
   ```sh
   git log --no-merges --format="%s" v0.1.0..HEAD
   ```
2. Paste one subject per line, enter the new version and choose **Generate notes**.
3. Review the result, then select **Copy Markdown** or **Download .md**. Save manual edits before regenerating.

For a first release without a tag, use `git log --no-merges --format="%s" -30` to start with the latest 30 subjects.

## Worked example

Input

```text
feat(export): download a CSV
fix: preserve empty fields
feat(api)!: rename the date field
fix: preserve empty fields
```

Output for version `v1.0.0`

```markdown
# v1.0.0

## Breaking changes

- **api** — rename the date field

## Features

- **export** — download a CSV

## Fixes

- preserve empty fields
```

## How grouping works

| Input | Result |
| --- | --- |
| `!` before the colon or a subject beginning with `BREAKING CHANGE: ` | Breaking changes |
| `feat`, `fix`, `perf`, `docs` | Features, Fixes, Performance, Documentation |
| `chore`, `test`, `ci`, `build`, `style`, `refactor` | Maintenance |
| Unrecognized subjects | Other |

A scope such as `(export)` appears in bold. Standard merge summaries and repeated subjects are skipped after stripping leading Git hashes. If two different commits have the same subject, add context before generating to keep both. This parser reads single lines. Check commit bodies separately for migration steps and breaking-change footers.

## Development

The app uses plain HTML and JavaScript. No package install or backend is needed. Run the same offline checks as [GitHub Actions](.github/workflows/ci.yml) from the repository root with Node.js 24.

```sh
node --check tool.js
node test.js
```

For a parser change, add a failing example to `test.js`, update `notes` in `tool.js`, and rerun both commands. To check the UI, load the example and confirm four changes are included and two are skipped.

[Report a parsing problem](https://github.com/yourgainable/changelog-kit/issues/new) with synthetic input and expected Markdown. Remove private commit details before sharing.
