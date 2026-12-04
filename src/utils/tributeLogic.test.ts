import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FULL_BIRTHDAY_LETTER,
  MEMORY_PHOTOS,
  PENGUIN_CHOICES,
} from './tributeData';
import {
  areAllPenguinsOpened,
  filterPhotosByCategory,
  getCategoryCounts,
  getNoScreenCopy,
  markPenguinOpened,
  stageForPenguin,
  stepGift3Slide,
  stepLightboxIndex,
} from './tributeLogic';
import { PHOTOGRAPH_SEQUENCE, PHOTOGRAPH_TRACK } from './soundChime';

test('MEMORY_PHOTOS holds 14 deduplicated photos and letter has all 7 key paragraphs', () => {
  assert.equal(MEMORY_PHOTOS.length, 14);
  const srcs = new Set(MEMORY_PHOTOS.map((p) => p.src));
  assert.equal(srcs.size, 14);
  assert.equal(FULL_BIRTHDAY_LETTER.length, 7);
  assert.equal(PENGUIN_CHOICES.length, 3);
});

test('filterPhotosByCategory filters cleanly and sums match all', () => {
  const counts = getCategoryCounts(MEMORY_PHOTOS);
  assert.equal(counts.all, 14);
  assert.equal(counts.together + counts.childhood + counts.milestones, counts.all);
  assert.equal(filterPhotosByCategory(MEMORY_PHOTOS, 'together').length, counts.together);
  assert.equal(filterPhotosByCategory(MEMORY_PHOTOS, 'childhood').length, counts.childhood);
  assert.equal(filterPhotosByCategory(MEMORY_PHOTOS, 'milestones').length, counts.milestones);
});

test('stepLightboxIndex wraps safely in both directions', () => {
  assert.equal(stepLightboxIndex(0, 'prev', 14), 13);
  assert.equal(stepLightboxIndex(13, 'next', 14), 0);
  assert.equal(stepLightboxIndex(4, 'next', 14), 5);
  assert.equal(stepLightboxIndex(0, 'next', 0), -1);
});

test('markPenguinOpened records unique opens and detects completion of all 3 gifts', () => {
  let opened = markPenguinOpened([], 'cake');
  opened = markPenguinOpened(opened, 'cake');
  assert.equal(opened.length, 1);
  assert.equal(areAllPenguinsOpened(opened), false);

  opened = markPenguinOpened(opened, 'letter');
  assert.equal(areAllPenguinsOpened(opened), false);

  opened = markPenguinOpened(opened, 'collage');
  assert.equal(areAllPenguinsOpened(opened), true);
  assert.equal(stageForPenguin('cake'), 'gift1');
  assert.equal(stageForPenguin('letter'), 'gift2');
  assert.equal(stageForPenguin('collage'), 'gift3');
});

test('stepGift3Slide clamps properly between 0 and totalSlides - 1', () => {
  assert.equal(stepGift3Slide(0, 'prev', 4), 0);
  assert.equal(stepGift3Slide(0, 'next', 4), 1);
  assert.equal(stepGift3Slide(3, 'next', 4), 3);
  assert.equal(stepGift3Slide(2, 'prev', 4), 1);
});

test('getNoScreenCopy escalates playfully on repeated NO clicks', () => {
  assert.equal(getNoScreenCopy(1).headline, 'WHY DID YOU CLICK NO!');
  assert.notEqual(getNoScreenCopy(2).headline, getNoScreenCopy(1).headline);
  assert.notEqual(getNoScreenCopy(3).headline, getNoScreenCopy(2).headline);
});

test('PHOTOGRAPH_SEQUENCE events stay within loop steps and positive frequencies', () => {
  assert.equal(PHOTOGRAPH_TRACK.title, 'Photograph');
  assert.equal(PHOTOGRAPH_TRACK.artist, 'Ed Sheeran');
  assert.ok(PHOTOGRAPH_TRACK.durationSeconds >= 240);
  assert.ok(PHOTOGRAPH_TRACK.audioUrl.startsWith('https://'));
  assert.ok(PHOTOGRAPH_TRACK.fallbackAudioUrl.startsWith('https://'));
  assert.ok(PHOTOGRAPH_SEQUENCE.length > 40);
  for (const evt of PHOTOGRAPH_SEQUENCE) {
    assert.ok(evt.step >= 0 && evt.step < PHOTOGRAPH_TRACK.totalSteps);
    assert.ok(evt.freq > 50 && evt.durationSteps > 0);
  }
});
