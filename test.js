const assert=require('node:assert/strict');
const {notes}=require('./tool.js');
const r=notes('fa120ea feat(ui): add list\r\nfeat(ui): add list\nfix!: migrate data\nMerge pull request #12\nraw <html>','v2');
assert.equal(r.count,3);
assert.equal(r.skipped,2);
assert.ok(r.text.indexOf('Breaking changes')<r.text.indexOf('Features'));
assert.ok(r.text.includes('**ui** — add list'));
assert.ok(!r.text.includes('<html>'));
assert.equal(notes('','').text,'');
assert.match(notes('BREAKING CHANGE: renamed','').text,/Unreleased[\s\S]+Breaking changes/);
console.log('Changelog Kit checks passed');

// Keep the worked example in the guide in sync with the Markdown renderer.
const fs = require('node:fs');
const guide = fs.readFileSync(__dirname + '/README.md', 'utf8');
const input = guide.match(/```text\n([\s\S]*?)\n```/)[1];
const expected = guide.match(/```markdown\n([\s\S]*?)\n```/)[1];
const example = notes(input, 'v1.0.0');
assert.equal(example.text.trim(), expected);
assert.equal(example.skipped, 1);
assert.equal(example.count, 3);
assert.equal(notes('Merge branch main\nMerge pull request #10', '').text, '');
assert.match(notes('perf: parse faster\nchore: lint', 'v3').text, /## Performance[\s\S]+## Maintenance/);
assert.equal(notes('fix: café\r\nfix: café', '').count, 1);
console.log('Release note examples passed');
