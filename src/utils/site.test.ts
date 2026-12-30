import test from 'node:test';
import assert from 'node:assert/strict';
import { COLLABORATIONS, COMPANY, IN_HOUSE_PLATFORMS } from '../data/hivecrest';
import {
  buildInquiryMailto,
  filterCollaborationProducts,
  getPageTitle,
  normalizePathname,
  resolveRoute,
  validateContactForm,
} from './site';

test('normalizes and resolves every application route', () => {
  assert.equal(normalizePathname('/collaborations/'), '/collaborations');
  assert.equal(normalizePathname('#/works/service-desk?ref=home'), '/works/service-desk');

  assert.deepEqual(resolveRoute('/'), { view: 'home' });
  assert.deepEqual(resolveRoute('/works/fleet-management-system'), {
    view: 'platform',
    platformId: 'fleet-management-system',
  });
  assert.deepEqual(resolveRoute('/works/service-desk'), {
    view: 'platform',
    platformId: 'service-desk',
  });
  assert.deepEqual(resolveRoute('/works/hims'), {
    view: 'platform',
    platformId: 'hims',
  });
  assert.deepEqual(resolveRoute('/collaborations'), { view: 'collaborations' });
  assert.deepEqual(resolveRoute('/privacy'), { view: 'privacy' });
  assert.deepEqual(resolveRoute('/terms'), { view: 'terms' });
  assert.deepEqual(resolveRoute('/unknown-path'), { view: 'not-found' });
});

test('generates accurate page titles for routes', () => {
  assert.equal(getPageTitle({ view: 'home' }), 'Hivecrest Technologies Private Limited');
  assert.match(getPageTitle({ view: 'collaborations' }), /^Collaborations/);
  assert.match(
    getPageTitle({ view: 'platform', platformId: 'hims' }),
    /Hospital Information Management System \(HIMS\)/
  );
  assert.match(getPageTitle({ view: 'not-found' }), /^Page Not Found/);
});

test('content inventory matches source document exactly', () => {
  assert.equal(COMPANY.legalName, 'Hivecrest Technologies Private Limited');
  assert.equal(COMPANY.email, 'hivecrest.technologies@gmail.com');
  assert.equal(COMPANY.address, '176/2A, Kumarapalayam, Namakkal-638007');
  assert.equal(COMPANY.mission.length, 5);
  assert.equal(COMPANY.recognition.length, 2);

  assert.equal(IN_HOUSE_PLATFORMS.length, 3);
  assert.equal(IN_HOUSE_PLATFORMS[0].modules.length, 7);
  assert.equal(IN_HOUSE_PLATFORMS[1].modules.length, 7);
  assert.equal(IN_HOUSE_PLATFORMS[2].modules.length, 10);

  assert.equal(COLLABORATIONS.title, 'Collaborations');
  assert.equal(COLLABORATIONS.domains.length, 7);
  assert.equal(filterCollaborationProducts('all').length, 11);
  assert.equal(filterCollaborationProducts('asset-facility-management').length, 3);
  assert.equal(filterCollaborationProducts('education-management').length, 2);
  assert.equal(filterCollaborationProducts('hr-workforce-management').length, 2);
  assert.equal(filterCollaborationProducts('nonexistent').length, 0);
});

test('contact form validation catches errors and accepts valid submissions', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'invalid',
    topic: 'General Inquiry',
    message: 'short',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Arun Kumar',
    email: 'arun@example.com',
    topic: 'Service Desk',
    message: 'Interested in learning more about Service Desk for our workshop.',
  });
  assert.deepEqual(validErrors, {});

  const mailto = buildInquiryMailto({
    name: 'Arun Kumar',
    email: 'arun@example.com',
    topic: 'Service Desk',
    message: 'Interested in learning more about Service Desk for our workshop.',
  });
  assert.ok(mailto.startsWith(`mailto:${COMPANY.email}?`));
  assert.ok(mailto.includes(encodeURIComponent('Service Desk')));
});
