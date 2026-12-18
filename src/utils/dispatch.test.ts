import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTelHref,
  buildTrackingEvent,
  DEFAULT_HERO_SUBHEAD,
  formatCoordinates,
  getHeroSubheadForService,
  hasRealValue,
  parseServiceQuery,
  SERVICE_MATCH_SUBHEADS,
  validateTowRequest,
} from './dispatch';

test('parseServiceQuery matches whitelisted service values case-insensitively', () => {
  assert.equal(parseServiceQuery('?service=flatbed-towing'), 'flatbed-towing');
  assert.equal(parseServiceQuery('?service=JUMP-START'), 'jump-start');
  assert.equal(parseServiceQuery('?utm_source=ads&service=lockout'), 'lockout');
  assert.equal(parseServiceQuery('?service=fuel-delivery'), 'fuel-delivery');
  assert.equal(parseServiceQuery('?service=flat-tire'), 'flat-tire');
  assert.equal(parseServiceQuery('?service=emergency-towing'), 'emergency-towing');
});

test('parseServiceQuery rejects unknown or malicious query strings', () => {
  assert.equal(parseServiceQuery(''), null);
  assert.equal(parseServiceQuery('?service=unknown-service'), null);
  assert.equal(parseServiceQuery('?service=<script>alert(1)</script>'), null);
  assert.equal(parseServiceQuery('?foo=bar'), null);
});

test('getHeroSubheadForService returns safe whitelisted copy or default', () => {
  assert.equal(
    getHeroSubheadForService('flatbed-towing'),
    SERVICE_MATCH_SUBHEADS['flatbed-towing']
  );
  assert.equal(getHeroSubheadForService('<img src=x onerror=alert(1)>'), DEFAULT_HERO_SUBHEAD);
  assert.equal(getHeroSubheadForService(null), DEFAULT_HERO_SUBHEAD);
});

test('buildTelHref strips formatting while preserving placeholder strings', () => {
  assert.equal(buildTelHref('(555) 234-5678'), 'tel:5552345678');
  assert.equal(buildTelHref('+1 (555) 234-5678'), 'tel:+15552345678');
  assert.equal(buildTelHref('[PHONE]'), 'tel:[PHONE]');
});

test('validateTowRequest flags missing required fields cleanly', () => {
  const result = validateTowRequest({
    name: '',
    phone: '123',
    pickupLocation: '',
    vehicle: '',
    issue: '',
    dropoffLocation: '',
    website: '',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.pickupLocation);
  assert.ok(result.errors.vehicle);
  assert.ok(result.errors.issue);
});

test('validateTowRequest accepts complete valid request', () => {
  const result = validateTowRequest({
    name: 'Taylor Reed',
    phone: '(555) 482-9910',
    pickupLocation: 'I-35 Exit 234 right shoulder',
    vehicle: '2022 Honda CR-V',
    issue: 'Flat Tire',
    dropoffLocation: 'Downtown Service Center',
    website: '',
  });
  assert.equal(result.valid, true);
  assert.equal(result.isSpam, false);
  assert.deepEqual(result.errors, {});
});

test('validateTowRequest detects filled honeypot as spam', () => {
  const result = validateTowRequest({
    name: 'Bot User',
    phone: '5554829910',
    pickupLocation: '123 Main St',
    vehicle: 'Sedan',
    issue: 'Accident',
    dropoffLocation: '',
    website: 'https://spam-example.invalid',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, true);
});

test('formatCoordinates formats GPS lat/lng to 5 decimal places', () => {
  assert.equal(formatCoordinates(30.267153, -97.743057), 'GPS: 30.26715, -97.74306');
});

test('hasRealValue distinguishes placeholders from real values', () => {
  assert.equal(hasRealValue('[REAL RATING]'), false);
  assert.equal(hasRealValue('4.8 (124 reviews)'), true);
  assert.equal(hasRealValue(''), false);
});

test('buildTrackingEvent creates structured dataLayer payload', () => {
  const evt = buildTrackingEvent('call_click', 'hero_dispatch_panel', { label: 'Primary CTA' });
  assert.equal(evt.event, 'call_click');
  assert.equal(evt.source, 'hero_dispatch_panel');
  assert.equal(evt.label, 'Primary CTA');
  assert.ok(evt.timestamp.length > 0);
});
