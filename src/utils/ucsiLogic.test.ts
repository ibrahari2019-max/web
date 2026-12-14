import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  formatImpactValue,
  getNextSlideIndex,
  validateContactForm,
  validateEmail,
  type ProjectItem,
} from './ucsiLogic';

const SAMPLE_PROJECTS: ProjectItem[] = [
  { id: '1', title: 'Vocational Skills', pillar: 'Skill Acquisition', status: 'ongoing', location: 'Abuja' },
  { id: '2', title: 'Tree Planting', pillar: 'Health & Climate', status: 'completed', location: 'Kaduna' },
  { id: '3', title: 'Humanitarian Support', pillar: 'Humanitarian', status: 'ongoing', location: 'Benue' },
];

test('getNextSlideIndex wraps cleanly forward and backward', () => {
  assert.equal(getNextSlideIndex(0, 3, 1), 1);
  assert.equal(getNextSlideIndex(2, 3, 1), 0);
  assert.equal(getNextSlideIndex(0, 3, -1), 2);
});

test('filterProjects returns all, ongoing, and completed subsets accurately', () => {
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'all').length, 3);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'ongoing').length, 2);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'completed').length, 1);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'completed')[0]?.id, '2');
});

test('validateEmail accepts standard email addresses and rejects malformed inputs', () => {
  assert.equal(validateEmail('coordinator@ucsi-demo.org'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail('name@domain'), false);
});

test('validateContactForm enforces all required fields without bypassing validation', () => {
  const emptyResult = validateContactForm({
    fullName: '',
    email: 'bad',
    subject: '',
    message: 'short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const validResult = validateContactForm({
    fullName: 'Amina Yusuf',
    email: 'amina@example.org',
    subject: 'Community Partnership Inquiry',
    message: 'We would like to learn more about your vocational training cohort.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('formatImpactValue formats animated counter values cleanly', () => {
  assert.equal(formatImpactValue(85, '+'), '85+');
  assert.equal(formatImpactValue(18, '/36'), '18/36');
  assert.equal(formatImpactValue(72.4, '+'), '72+');
});
