const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { parseCatalog } = require('./build-catalog.cjs');

const root = path.resolve(__dirname, '..');
const markdown = fs.readFileSync(path.join(root, 'UI设计效果术语手册.md'), 'utf8');

test('all source code blocks and images survive extraction in order', () => {
  const catalog = parseCatalog(markdown);
  const source = markdown.replace(/\r\n/g, '\n');
  const codes = [...source.matchAll(/^(`{3,})(css|html|javascript)\n([\s\S]*?)\n\1$/gm)];
  assert.deepEqual(catalog.effects.flatMap(effect => effect.codes),
    codes.map(match => ({ language: match[2], code: match[3] })));
  assert.equal(codes.length, 87);
  const images = [...source.matchAll(/^!\[.*\]\(<([^>]+)>\)$/gm)].map(match => match[1]);
  assert.deepEqual(catalog.effects.flatMap(effect => effect.images.map(image => image.src)), images);
  assert.equal(images.length, 495);
  for (const image of images) assert.ok(fs.statSync(path.join(root, ...image.split('/'))).size > 0);
  assert.ok(catalog.effects.every(effect => effect.usage && effect.caution && effect.technology));
  assert.equal(catalog.effects[11].english, 'Native Acrylic & Vibrancy');
});

test('generated browser data matches the current manual', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'catalog-data.js'), 'utf8'), context);
  assert.deepEqual(JSON.parse(JSON.stringify(context.window.UI_EFFECTS_DATA)), parseCatalog(markdown));
});

test('missing effect content and duplicate categories fail explicitly', () => {
  assert.throws(() => parseCatalog(markdown.replace('- 术语说明：', '- 缺失：')), /缺少说明/);
  assert.throws(() => parseCatalog(markdown.replaceAll('(#effect-004)', '(#effect-001)')), /必须且只能|重复或遗漏/);
});
