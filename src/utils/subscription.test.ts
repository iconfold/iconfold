import test from 'node:test';
import assert from 'node:assert/strict';
import {
  activateProWithKey,
  canAccessIconExport,
  createProSubscription,
  DEFAULT_SUBSCRIPTION,
  DEMO_LICENSE_KEY,
  downgradeToFree,
  getPlanPriceDisplay,
  isStyleFree,
  PRICING_PLANS,
  validateLicenseKey,
} from './subscription';

test('isStyleFree allows rounded stroke and light only', () => {
  assert.equal(isStyleFree('rounded', 'stroke'), true);
  assert.equal(isStyleFree('rounded', 'light'), true);
  assert.equal(isStyleFree('rounded', 'duotone'), false);
  assert.equal(isStyleFree('rounded', 'bulk'), false);
  assert.equal(isStyleFree('standard', 'stroke'), false);
  assert.equal(isStyleFree('sharp', 'solid'), false);
});

test('free role allows exporting free icons in rounded stroke but blocks pro icons and styles', () => {
  assert.deepEqual(canAccessIconExport('free', 'free', 'rounded', 'stroke'), {
    allowed: true,
    reason: 'ok',
  });
  assert.deepEqual(canAccessIconExport('free', 'pro', 'rounded', 'stroke'), {
    allowed: false,
    reason: 'pro-icon',
  });
  assert.deepEqual(canAccessIconExport('free', 'free', 'rounded', 'duotone'), {
    allowed: false,
    reason: 'pro-style',
  });
  assert.deepEqual(canAccessIconExport('free', 'free', 'sharp', 'stroke'), {
    allowed: false,
    reason: 'pro-style',
  });
});

test('pro role unlocks all icons and styles on subscribe and resets on downgrade', () => {
  const proSub = createProSubscription('yearly', 'dev@team.io');
  assert.equal(proSub.role, 'pro');
  assert.equal(proSub.billingCycle, 'yearly');
  assert.equal(proSub.subscriberEmail, 'dev@team.io');
  assert.ok(proSub.subscribedAt !== null);

  assert.deepEqual(canAccessIconExport(proSub.role, 'pro', 'sharp', 'solid'), {
    allowed: true,
    reason: 'ok',
  });
  assert.deepEqual(canAccessIconExport(proSub.role, 'free', 'standard', 'bulk'), {
    allowed: true,
    reason: 'ok',
  });

  const reverted = downgradeToFree(proSub);
  assert.equal(reverted.role, DEFAULT_SUBSCRIPTION.role);
  assert.equal(reverted.subscribedAt, null);
});

test('getPlanPriceDisplay formats free, monthly, and yearly plans accurately', () => {
  assert.deepEqual(getPlanPriceDisplay('free', 'monthly'), {
    amountText: '$0',
    cadenceText: '/ forever',
    savePercent: 0,
    yearlyEquivalentMonthly: null,
  });

  const proMonthly = getPlanPriceDisplay('pro', 'monthly');
  assert.equal(proMonthly.amountText, `$${PRICING_PLANS.pro.monthlyPrice}`);
  assert.equal(proMonthly.cadenceText, '/ month');
  assert.equal(proMonthly.savePercent, 27);
  assert.equal(proMonthly.yearlyEquivalentMonthly, null);

  const proYearly = getPlanPriceDisplay('pro', 'yearly');
  assert.equal(proYearly.amountText, `$${PRICING_PLANS.pro.yearlyPrice}`);
  assert.equal(proYearly.cadenceText, '/ year');
  assert.equal(proYearly.savePercent, 27);
  assert.ok(proYearly.yearlyEquivalentMonthly?.includes('billed yearly'));

  const teamYearly = getPlanPriceDisplay('team', 'yearly');
  assert.equal(teamYearly.amountText, `$${PRICING_PLANS.team.yearlyPrice}`);
  assert.equal(teamYearly.savePercent, 24);
});

test('validateLicenseKey and activateProWithKey enforce format and activate PRO role', () => {
  assert.equal(validateLicenseKey('').valid, false);
  assert.equal(validateLicenseKey('abc-123').valid, false);

  const validCheck = validateLicenseKey(DEMO_LICENSE_KEY.toLowerCase());
  assert.equal(validCheck.valid, true);
  assert.equal(validCheck.normalized, DEMO_LICENSE_KEY);

  const activated = activateProWithKey(DEMO_LICENSE_KEY, 'user@studio.dev');
  assert.equal(activated.ok, true);
  if (activated.ok) {
    assert.equal(activated.subscription.role, 'pro');
    assert.equal(activated.subscription.subscriberEmail, 'user@studio.dev');
  }
});


