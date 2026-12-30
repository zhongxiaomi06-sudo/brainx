#!/usr/bin/env node
/** braintex-local-sync --source fixture|feishu --consultant felix [--dry-run] */
import '../src/env.js';
import { openDb } from '../src/db.js';
import { runSync } from '../src/sync.js';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
const source = arg('source');
if (!['fixture', 'feishu'].includes(source)) throw new Error('请指定 --source feishu 或 fixture');
const dry_run = process.argv.includes('--dry-run');
if (source === 'fixture' && !dry_run && process.env.BRAINX_DB !== ':memory:') {
  throw new Error('样例同步请使用 --dry-run 或独立内存库');
}
const db = openDb(dry_run ? ':memory:' : undefined);
const out = runSync(db, {
  source,
  consultant_id: arg('consultant', 'felix'),
  dry_run,
});
console.log(JSON.stringify(out, null, 2));
console.error(out.complete ? `✅ 同步完整：${out.rows_read}/${out.rows_expected}`
                           : `⚠️ 不完整：${out.errors.length} 条错误（complete=0，正式推荐被阻断）`);
