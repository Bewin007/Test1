const test = require('node:test');
const assert = require('node:assert/strict');
const { summarizeTags } = require('../src');

test('removes blank tags and duplicate tags while preserving order', () => {
  assert.deepEqual(summarizeTags(['red', ' blue ', '', 'red']), ['red', 'blue']);
});

test('rejects values that are not arrays', () => {
  assert.throws(() => summarizeTags('red'), {
    name: 'TypeError',
    message: 'tags must be an array',
  });
});
