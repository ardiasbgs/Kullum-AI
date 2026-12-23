import test from 'node:test';
import assert from 'node:assert/strict';
import { buildConcept, formatTime, plainText, slugify } from '../src/utils/concept.js';

test('buildConcept membuat empat adegan untuk durasi 30 detik', () => {
  const concept = buildConcept({ templateId: 'sigap', topic: 'cara memilih kopi lokal', tone: 'edukatif', duration: 30, format: '9:16', audience: 'pemula' });
  assert.equal(concept.scenes.length, 4);
  assert.equal(concept.calendar.length, 7);
  assert.equal(concept.template.id, 'sigap');
  assert.match(concept.caption, /cara memilih kopi lokal/);
  assert.match(concept.hashtags, /#KullumAI/);
});

test('buildConcept menyesuaikan jumlah adegan dengan durasi', () => {
  assert.equal(buildConcept({ templateId: 'arus', topic: 'cerita pagi', duration: 15 }).scenes.length, 3);
  assert.equal(buildConcept({ templateId: 'arus', topic: 'cerita pagi', duration: 45 }).scenes.length, 5);
  assert.equal(buildConcept({ templateId: 'arus', topic: 'cerita pagi', duration: 60 }).scenes.length, 6);
});

test('plainText menyertakan topik, adegan, caption, dan hashtag', () => {
  const concept = buildConcept({ templateId: 'layar', topic: 'merapikan podcast', duration: 30 });
  const text = plainText(concept);
  assert.match(text, /merapikan podcast/);
  assert.match(text, /CAPTION/);
  assert.match(text, /#KullumAI/);
  assert.match(text, /Hook/);
});

test('slugify dan formatTime menghasilkan format yang konsisten', () => {
  assert.equal(slugify('Kopi Lokal Terbaik!'), 'kopi-lokal-terbaik');
  assert.equal(slugify(''), 'konten');
  assert.equal(formatTime(8), '00:08');
});
