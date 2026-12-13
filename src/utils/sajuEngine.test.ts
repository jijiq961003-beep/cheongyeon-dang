import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeSaju, computeDayCycleIndex, resolveSolarDate } from './sajuEngine';

test('computeDayCycleIndex matches known reference dates (2024-01-01 갑자일, 2024-02-10 갑진일)', () => {
  assert.equal(computeDayCycleIndex(2024, 1, 1), 0); // 갑자
  assert.equal(computeDayCycleIndex(2024, 2, 10), 40); // 갑진
});

test('analyzeSaju computes accurate pillars and omits hour pillar when time is unknown', () => {
  const result = analyzeSaju({
    birthDate: '2024-02-10',
    calendarType: 'solar',
    birthTime: 'unknown',
    gender: 'female',
    referenceDate: '2026-12-10',
  });

  assert.equal(result.pillars.year.stem.ko + result.pillars.year.branch.ko, '갑진');
  assert.equal(result.pillars.month.stem.ko + result.pillars.month.branch.ko, '병인');
  assert.equal(result.pillars.day.stem.ko + result.pillars.day.branch.ko, '갑진');
  assert.equal(result.pillars.hour, null);
  assert.equal(result.nameSynergy, null);

  const totalElementCount = result.elements.reduce((acc, item) => acc + item.count, 0);
  assert.equal(totalElementCount, 6);
  assert.equal(result.yearlyKeywords.keywords.length, 3);
  assert.ok(result.yearlyKeywords.yearLabel.includes('2026년 병오'));
});

test('analyzeSaju integrates name Yin-Yang and Five Elements synergy when name is provided', () => {
  const result = analyzeSaju({
    name: '김서연',
    birthDate: '1994-05-18',
    calendarType: 'solar',
    birthTime: 'jin',
    gender: 'female',
    referenceDate: '2026-12-10',
  });

  assert.equal(result.userName, '김서연');
  assert.ok(result.nameSynergy !== null);
  assert.equal(result.nameSynergy!.syllables.length, 3);
  assert.equal(result.nameSynergy!.syllables[0].element, '목');
  assert.equal(result.nameSynergy!.syllables[1].element, '금');
  assert.equal(result.nameSynergy!.syllables[2].element, '토');
  assert.ok(result.nameSynergy!.complementedElements.includes('금'));
});

test('analyzeSaju validates invalid Hangul name input', () => {
  assert.throws(() =>
    analyzeSaju({
      name: 'Alex',
      birthDate: '1994-05-18',
      calendarType: 'solar',
      birthTime: 'jin',
      gender: 'male',
    })
  );
});

test('resolveSolarDate shifts lunar date deterministically and rejects invalid dates', () => {
  const solarFromLunar = resolveSolarDate('1994-05-18', 'lunar');
  assert.notEqual(solarFromLunar, '1994-05-18');
  assert.throws(() => resolveSolarDate('1994-02-30', 'solar'));
});
