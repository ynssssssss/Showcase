import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateLeadScore } from '../lead.ts';

for (const [name, intent, notes, expected] of [
  ['', '', '', 'Low'],
  ['Ali', ' ', 'new', 'Low'],
  ['', 'Consultation', '', 'Medium'],
  ['  ', 'Consultation', 'New project', 'High'],
  ['Ali', 'Consultation', 'New project', 'Hot'],
]) {
  test(JSON.stringify({ name, intent, notes }) + ' scores ' + expected, () => {
    assert.equal(calculateLeadScore({ name, intent, notes }), expected);
  });
}
