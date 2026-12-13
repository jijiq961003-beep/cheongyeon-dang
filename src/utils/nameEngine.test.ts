import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeName, recommendBabyNamesByDueDate } from './nameEngine';

test('analyzeName computes sound five-elements and 4-grid suri for a Korean name', () => {
  const res = analyzeName({
    familyName: '김',
    givenName: '서연',
    targetDate: '1996-08-14',
    dateKind: 'birth',
  });

  assert.equal(res.fullName, '김서연');
  assert.equal(res.syllables.length, 3);
  assert.equal(res.syllables[0].element, '목');
  assert.equal(res.syllables[1].element, '금');
  assert.equal(res.syllables[2].element, '토');
  assert.equal(res.soundHarmony.transitions.length, 2);
  assert.equal(res.suriAnalysis.grids.length, 4);
  assert.equal(res.impression.moodKeywords.length, 3);
});

test('analyzeName respects custom strokes and due-date label', () => {
  const res = analyzeName({
    familyName: '이',
    givenName: '도윤',
    hanjaInput: '李道潤',
    customStrokes: [7, 16, 16],
    targetDate: '2027-03-15',
    dateKind: 'due',
  });

  assert.equal(res.suriAnalysis.totalStrokes, 39);
  assert.equal(res.suriAnalysis.grids[0].strokes, 32);
  assert.equal(res.suriAnalysis.grids[3].strokes, 39);
  assert.ok(res.dateLabel.includes('출산 예정일'));
});

test('analyzeName validates empty or non-Hangul input', () => {
  assert.throws(() =>
    analyzeName({
      familyName: '',
      givenName: '서연',
      targetDate: '1996-08-14',
      dateKind: 'birth',
    })
  );
  assert.throws(() =>
    analyzeName({
      familyName: 'Kim',
      givenName: 'SY',
      targetDate: '1996-08-14',
      dateKind: 'birth',
    })
  );
});

test('recommendBabyNamesByDueDate recommends 4 names from dueDate alone', () => {
  const rec = recommendBabyNamesByDueDate({
    dueDate: '2027-04-20',
  });

  assert.equal(rec.recommendations.length, 4);
  assert.equal(rec.hasCustomFamilyName, false);
  assert.equal(rec.yinYangBalance.yangCount + rec.yinYangBalance.yinCount, 6);
  assert.equal(rec.neededElements.length, 2);
  assert.ok(rec.recommendations[0].givenName.length === 2);
  assert.ok(rec.recommendations[0].suriSummary.includes('원격'));
});

test('recommendBabyNamesByDueDate respects custom familyName and gender preference', () => {
  const rec = recommendBabyNamesByDueDate({
    dueDate: '2027-04-20',
    familyName: '박',
    genderPreference: 'girl',
  });

  assert.equal(rec.hasCustomFamilyName, true);
  assert.equal(rec.familyNameUsed, '박');
  assert.equal(rec.recommendations.length, 4);
  assert.ok(rec.recommendations.every((r) => r.fullName.startsWith('박')));
  assert.ok(rec.recommendations.every((r) => r.genderLabel !== '남아 추천'));
});
