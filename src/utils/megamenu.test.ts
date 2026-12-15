import test from 'node:test';
import assert from 'node:assert/strict';
import { ICONS, ICON_CATEGORIES } from '../data/icons';
import { getMegaMenuCategories } from './megamenu';

test('getMegaMenuCategories returns 10 popular categories split evenly into 2 columns', () => {
  const result = getMegaMenuCategories(ICONS, ICON_CATEGORIES, 10);
  assert.equal(result.items.length, 10);
  assert.equal(result.leftColumn.length, 5);
  assert.equal(result.rightColumn.length, 5);
  assert.equal(result.leftColumn[0].id, 'Interface');
  assert.ok(result.items.every((item) => item.count > 0));
  const totalCount = result.items.reduce((sum, item) => sum + item.count, 0);
  assert.equal(totalCount, ICONS.length);
});
