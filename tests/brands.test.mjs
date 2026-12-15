import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const page = (path) =>
  readFileSync(new URL(`../dist/${path}/index.html`, import.meta.url), 'utf8');

test('買取強化ブランド一覧に4分類とヴィンテージ時計の専用ページへの導線がある', () => {
  const html = page('brands');
  for (const title of [
    'ヴィンテージ時計全般',
    '腕時計',
    'ブランド品',
    'アクセサリー',
  ]) {
    assert.ok(html.includes(title));
  }
  for (const brand of ['ブレゲ', 'ベルルッティ', 'ゆきざき']) {
    assert.ok(html.includes(brand));
  }
  assert.match(
    html,
    /href="\/brands\/vintage-watches\/"[^>]*>ヴィンテージ時計の買取について/,
  );
  assert.doesNotMatch(html, /ダミー掲載/);
});

test('ヴィンテージ時計ページは掲載対象と利用可能な相談導線を案内する', () => {
  const html = page('brands/vintage-watches');
  assert.match(html, /約20年前の時計から100年以上前/);
  for (const brand of [
    'ロレックス',
    'チューダー',
    'グランドセイコー',
    'セイコー',
    'ピアジェ',
    'IWC',
  ]) {
    assert.ok(html.includes(brand));
  }
  assert.match(html, /href="\/stores\/"[^>]*>店舗での査定を相談する/);
  assert.match(html, /href="tel:0463642885"/);
  assert.match(html, /href="\/brands\/"[^>]*>買取強化ブランド一覧へ戻る/);
  assert.match(html, /掲載できる実績は準備中です/);
});
