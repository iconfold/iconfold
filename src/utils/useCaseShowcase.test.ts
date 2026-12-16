import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FABRIC_SWATCHES,
  USE_CASE_MEDIUMS,
  getFabricSwatch,
  isMediumVisible,
  resolveMediumInkColor,
} from './useCaseShowcase';

test('USE_CASE_MEDIUMS covers all, apparel, print, packaging, and product', () => {
  const ids = USE_CASE_MEDIUMS.map((m) => m.id);
  assert.deepEqual(ids, ['all', 'apparel', 'print', 'packaging', 'product']);
});

test('isMediumVisible shows every section for all and isolates single medium cleanly', () => {
  assert.equal(isMediumVisible('all', 'apparel'), true);
  assert.equal(isMediumVisible('all', 'print'), true);
  assert.equal(isMediumVisible('all', 'packaging'), true);
  assert.equal(isMediumVisible('all', 'product'), true);

  assert.equal(isMediumVisible('apparel', 'apparel'), true);
  assert.equal(isMediumVisible('apparel', 'print'), false);
  assert.equal(isMediumVisible('print', 'print'), true);
  assert.equal(isMediumVisible('packaging', 'product'), false);
});

test('getFabricSwatch returns requested garment swatch with distinct ink contrast', () => {
  assert.equal(FABRIC_SWATCHES.length, 4);
  const chalk = getFabricSwatch('chalk');
  const obsidian = getFabricSwatch('obsidian');

  assert.equal(chalk.id, 'chalk');
  assert.equal(chalk.inkHex, '#18181B');
  assert.equal(obsidian.id, 'obsidian');
  assert.equal(obsidian.inkHex, '#FAFAFA');
});

test('resolveMediumInkColor preserves surface contrast on default currentColor and honors custom color', () => {
  assert.equal(resolveMediumInkColor('currentColor', '#FAFAFA'), '#FAFAFA');
  assert.equal(resolveMediumInkColor('', '#18181B'), '#18181B');
  assert.equal(resolveMediumInkColor('#2563eb', '#FAFAFA'), '#2563eb');
});
