import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRICULA,
  formatCurriculumCodes,
  getCurriculumHref,
  getLiveCurricula,
  getPrimaryCurriculum,
  isCurriculumLive,
  type CurriculumItem,
} from './curricula';

test('CURRICULA contains IGCSE and AS & A Level live and IB coming-soon', () => {
  assert.equal(CURRICULA.length, 3);

  const igcse = CURRICULA.find((c) => c.id === 'igcse');
  const alevel = CURRICULA.find((c) => c.id === 'alevel');
  const ib = CURRICULA.find((c) => c.id === 'ib');

  assert.ok(igcse);
  assert.ok(alevel);
  assert.ok(ib);

  assert.equal(igcse.status, 'live');
  assert.equal(igcse.url, 'https://igcse.rifkisnote.my.id');
  assert.deepEqual(igcse.codes, ['0580', '0606']);

  assert.equal(alevel.status, 'live');
  assert.equal(alevel.url, 'https://alevel.rifkisnote.my.id');
  assert.deepEqual(alevel.codes, ['9709', '9231']);

  assert.equal(ib.status, 'coming-soon');
  assert.equal(ib.url, 'https://ib.rifkisnote.my.id');
  assert.deepEqual(ib.codes, ['Math AA', 'Math AI']);
});

test('isCurriculumLive and getLiveCurricula accurately filter live portals', () => {
  const live = getLiveCurricula(CURRICULA);
  assert.equal(live.length, 2);
  assert.deepEqual(
    live.map((item) => item.id),
    ['igcse', 'alevel']
  );
  assert.equal(isCurriculumLive(CURRICULA[0]), true);
  assert.equal(isCurriculumLive(CURRICULA[1]), true);
  assert.equal(isCurriculumLive(CURRICULA[2]), false);
});

test('getCurriculumHref switches cleanly from anchor to subdomain URL when toggled live', () => {
  const upcomingItem: CurriculumItem = {
    ...CURRICULA[1],
    status: 'coming-soon',
  };
  assert.equal(getCurriculumHref(upcomingItem), '#curriculum-alevel');

  const liveItem: CurriculumItem = {
    ...CURRICULA[1],
    status: 'live',
  };
  assert.equal(getCurriculumHref(liveItem), 'https://alevel.rifkisnote.my.id');
});

test('getPrimaryCurriculum returns the first live curriculum', () => {
  const primary = getPrimaryCurriculum(CURRICULA);
  assert.equal(primary.id, 'igcse');
  assert.equal(primary.url, 'https://igcse.rifkisnote.my.id');
});

test('formatCurriculumCodes formats badge strings with middle dots', () => {
  assert.equal(formatCurriculumCodes(['0580', '0606']), '0580 · 0606');
  assert.equal(formatCurriculumCodes(['Math AA', 'Math AI']), 'Math AA · Math AI');
});
