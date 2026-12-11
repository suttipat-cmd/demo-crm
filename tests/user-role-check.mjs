import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../script.js', import.meta.url), 'utf8');
function extract(startText, endText) {
  const start = source.indexOf(startText), end = source.indexOf(endText, start);
  assert.ok(start >= 0 && end > start);
  return source.slice(start, end);
}
const context = vm.createContext({
  State: { profile: { id: 'a', role: 'user' }, activityLogs: [] },
  STATUS: { PENDING: 'pending' },
  todayISO: () => '2026-12-12'
});
const code = extract('  function isManualLog(', '  function findProfile(')
  + extract('  function userIsAdmin()', '  function computeStatus(');
const api = vm.runInContext(`${code}; ({ canShowFirstEmailAction, canHardDelete, canCloseDemoRound, canModifyLog })`, context);
const row = (created_by, statusSystemKey = 'pending') => ({ round: { created_by }, statusSystemKey });
assert.equal(api.canHardDelete(row('a')), true);
assert.equal(api.canHardDelete(row('b')), false);
assert.equal(api.canHardDelete(row('a', 'active')), false);
assert.equal(api.canShowFirstEmailAction({ round: {} }), true);
assert.equal(api.canShowFirstEmailAction({ round: { first_email_sent_at: '2026-01-01' } }), false);
assert.equal(api.canCloseDemoRound({ round: { end_date: '2026-12-12' }, isFinalStatus: false }), true);
assert.equal(api.canCloseDemoRound({ round: { end_date: '2026-12-13' }, isFinalStatus: false }), false);
assert.equal(api.canCloseDemoRound({ round: { end_date: '2026-12-12' }, isFinalStatus: true }), false);
const older = { id: '1', company_id: 'c', source: 'manual', created_by: 'a', created_at: '2026-12-01' };
const latest = { id: '2', company_id: 'c', source: 'manual', created_by: 'b', created_at: '2026-12-02' };
context.State.activityLogs = [older, latest];
assert.equal(api.canModifyLog(older), false);
assert.equal(api.canModifyLog(latest), false);
context.State.profile = { id: 'b', role: 'user' };
assert.equal(api.canModifyLog(latest), true);
context.State.profile = { id: 'admin', role: 'admin' };
assert.equal(api.canHardDelete(row('b', 'active')), true);
assert.equal(api.canModifyLog(latest), true);
assert.equal(api.canModifyLog(older), false);
assert.equal(api.canShowFirstEmailAction({ round: { first_email_sent_at: '2026-01-01' } }), true);
console.log('In-memory frontend role rules passed.');
