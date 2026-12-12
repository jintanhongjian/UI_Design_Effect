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
  assert.equal(catalog.effects.length, 140);
  assert.equal(codes.length, 167);
  const images = [...source.matchAll(/^!\[.*\]\(<([^>]+)>\)$/gm)].map(match => match[1]);
  assert.deepEqual(catalog.effects.flatMap(effect => effect.images.map(image => image.src)), images);
  assert.equal(images.length, 575);
  for (const image of images) assert.ok(fs.statSync(path.join(root, ...image.split('/'))).size > 0);
  assert.ok(catalog.effects.every(effect => effect.usage && effect.caution && effect.technology));
  assert.equal(catalog.effects[11].english, 'Native Acrylic & Vibrancy');
  for (const effect of catalog.effects.slice(60)) {
    assert.equal(effect.codes.length, 1);
    assert.equal(effect.codes[0].language, 'html');
    assert.match(effect.codes[0].code, /^<!doctype html>/);
    assert.equal(effect.images.length, 1);
    assert.match(effect.images[0].src, /^UI设计效果术语手册_示意图\/\d{3}\.png$/);
    const png = fs.readFileSync(path.join(root, ...effect.images[0].src.split('/')));
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), 960);
    assert.equal(png.readUInt32BE(20), 540);
  }
});

test('generated browser data matches the current manual', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'catalog-data.js'), 'utf8'), context);
  assert.deepEqual(JSON.parse(JSON.stringify(context.window.UI_EFFECTS_DATA)), parseCatalog(markdown));
});

test('complete index and AI terminology index include every effect once', () => {
  const text = markdown.replace(/\r\n/g, '\n');
  const completeIndex = text.split('## 完整效果索引\n')[1].split('## 按组件与场景查找\n')[0];
  const aiIndex = text.split('## AI 提示词条目索引\n')[1].split('## 原始资料与边界\n')[0];
  const ids = section => [...section.matchAll(/\(#(effect-\d{3})\)/g)].map(match => match[1]);
  const expected = parseCatalog(markdown).effects.map(effect => effect.id);
  assert.deepEqual(ids(completeIndex), expected);
  assert.deepEqual(ids(aiIndex), expected);
});

test('missing effect content and duplicate categories fail explicitly', () => {
  assert.throws(() => parseCatalog(markdown.replace('- 术语说明：', '- 缺失：')), /缺少说明/);
  assert.throws(() => parseCatalog(markdown.replaceAll('(#effect-004)', '(#effect-001)')), /必须且只能|重复或遗漏/);
});
