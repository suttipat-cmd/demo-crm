import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

// Run the real queueing function against an in-memory substitute; no network,
// database, mail service, credentials, or production records are involved.
const source = await readFile(new URL('../script.js', import.meta.url), 'utf8');
const start = source.indexOf('  async function queueEmailOnce(');
const end = source.indexOf('  async function dispatchEmailLog(', start);
assert.ok(start >= 0 && end > start);
const queueSource = source.slice(start, end);

async function exercise({ existing = null, admin = false, actor = 'user-a', failure = null } = {}) {
  let row = existing && { ...existing };
  let updates = 0;
  const calls = [];
  const client = {
    from(table) {
      assert.equal(table, 'email_logs');
      let op, payload;
      const query = {
        insert(value) { op = 'insert'; payload = value; return this; },
        update(value) { op = 'update'; payload = value; return this; },
        select() { return this; },
        eq() { return this; },
        async single() {
          calls.push(op || 'select');
          if (op === 'insert') {
            if (row) return { error: { code: '23505' } };
            row = { id: 'mail-1', ...payload };
            return { data: row, error: null };
          }
          if (op === 'update') {
            if (failure) return { error: failure };
            // Model the repository's email_logs_update_sender_or_admin policy.
            if (!admin && row.sent_by !== actor) return { error: { code: 'PGRST116' } };
            updates++;
            row = { ...row, ...payload };
            return { data: row, error: null };
          }
          return { data: row, error: null };
        }
      };
      return query;
    }
  };
  const context = vm.createContext({
    State: { sb: client },
    buildEmailLogPayload: () => ({ template: { name: 'mock' }, payload: {
      idempotency_key: 'test-key', sent_by: actor, sent_status: 'queued', sent_at: null
    } })
  });
  const queue = vm.runInContext(`${queueSource}; queueEmailOnce`, context);
  try { return { result: await queue({}, 'test'), calls, updates }; }
  catch (error) { return { error, calls, updates }; }
}

const create = await exercise();
assert.equal(create.result.log.sent_status, 'queued');
assert.deepEqual(create.calls, ['insert']);
const own = await exercise({ existing: { id: 'mail-1', sent_by: 'user-a', sent_status: 'failed' } });
assert.equal(own.updates, 1);
const other = await exercise({ existing: { id: 'mail-1', sent_by: 'user-b', sent_status: 'failed' } });
assert.match(other.error.message, /ไม่มีสิทธิ์แก้ไข/);
assert.equal(other.updates, 0);
const admin = await exercise({ admin: true, existing: { id: 'mail-1', sent_by: 'user-b', sent_status: 'failed' } });
assert.equal(admin.updates, 1);
const sent = await exercise({ existing: { id: 'mail-1', sent_by: 'user-b', sent_status: 'sent' } });
assert.equal(sent.updates, 0);
const unrelated = await exercise({ existing: { id: 'mail-1', sent_by: 'user-a', sent_status: 'failed' }, failure: { code: 'XX001' } });
assert.equal(unrelated.error.code, 'XX001');
console.log('In-memory email queue role scenarios passed (no email sent).');
