import test from 'node:test';
import assert from 'node:assert/strict';
import { ICONS } from '../data/icons';
import {
  filterAndSortIcons,
  getCategoryCounts,
  getRelatedIcons,
  getTierCounts,
  paginateIcons,
} from './iconFilter';

test('filterAndSortIcons filters by search query across name and tags', () => {
  const byName = filterAndSortIcons(ICONS, { query: 'terminal', category: 'All', sortBy: 'a-z' });
  assert.ok(byName.some((i) => i.name === 'terminal'));

  const byTag = filterAndSortIcons(ICONS, { query: 'bash', category: 'All', sortBy: 'a-z' });
  assert.ok(byTag.some((i) => i.name === 'terminal'));
});

test('filterAndSortIcons filters by category and respects sort order', () => {
  const devIcons = filterAndSortIcons(ICONS, { query: '', category: 'Developer', sortBy: 'a-z' });
  assert.ok(devIcons.length >= 10);
  assert.ok(devIcons.every((i) => i.category === 'Developer'));

  for (let i = 1; i < devIcons.length; i++) {
    assert.ok(devIcons[i - 1].displayName.localeCompare(devIcons[i].displayName) <= 0);
  }

  const devDesc = filterAndSortIcons(ICONS, { query: '', category: 'Developer', sortBy: 'z-a' });
  assert.equal(devDesc[0].name, devIcons[devIcons.length - 1].name);
});

test('filterAndSortIcons filters by free and pro tiers accurately', () => {
  const counts = getTierCounts(ICONS);
  assert.equal(counts.all, ICONS.length);
  assert.equal(counts.free + counts.pro, ICONS.length);
  assert.ok(counts.free > 0 && counts.pro > 0);

  const freeOnly = filterAndSortIcons(ICONS, { query: '', category: 'All', sortBy: 'a-z', tier: 'free' });
  assert.equal(freeOnly.length, counts.free);
  assert.ok(freeOnly.every((i) => i.tier === 'free'));

  const proOnly = filterAndSortIcons(ICONS, { query: '', category: 'All', sortBy: 'a-z', tier: 'pro' });
  assert.equal(proOnly.length, counts.pro);
  assert.ok(proOnly.every((i) => i.tier === 'pro'));
});

test('filterAndSortIcons supports multi-tag filtering and empty queries', () => {
  const empty = filterAndSortIcons(ICONS, { query: 'zzzznonexistenticon', category: 'All', sortBy: 'a-z' });
  assert.equal(empty.length, 0);

  const tagged = filterAndSortIcons(ICONS, {
    query: '',
    category: 'All',
    sortBy: 'a-z',
    selectedTags: ['github'],
  });
  assert.ok(tagged.length >= 2);
});

test('paginateIcons clamps pages and computes accurate indices', () => {
  const res1 = paginateIcons(ICONS, 1, 24);
  assert.equal(res1.currentPage, 1);
  assert.equal(res1.items.length, 24);
  assert.equal(res1.startIndex, 0);
  assert.equal(res1.endIndex, 24);

  const resOver = paginateIcons(ICONS, 999, 24);
  assert.equal(resOver.currentPage, resOver.totalPages);
  assert.ok(resOver.items.length > 0);

  const resEmpty = paginateIcons([], 1, 24);
  assert.equal(resEmpty.totalPages, 1);
  assert.equal(resEmpty.totalItems, 0);
});

test('getCategoryCounts totals match icon catalog length', () => {
  const counts = getCategoryCounts(ICONS);
  assert.equal(counts.All, ICONS.length);
  const sum = Object.entries(counts)
    .filter(([k]) => k !== 'All')
    .reduce((acc, [, v]) => acc + v, 0);
  assert.equal(sum, ICONS.length);
});

test('getRelatedIcons returns distinct icons excluding self', () => {
  const arrow = ICONS.find((i) => i.name === 'arrow-right')!;
  const related = getRelatedIcons(arrow, ICONS, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((r) => r.name !== arrow.name));
});
