#!/usr/bin/env node
import fs from 'node:fs';
import process from 'node:process';

const approved = process.argv.includes('--approved-once');
const dryRun = !approved;
const baseUrl = process.env.SUNO_BASE_URL || '';
const keyPath = `${process.env.HOME}/.hermes/suno.key`;
if (dryRun) {
  console.log(JSON.stringify({ dry_run: true, base_url_configured: Boolean(baseUrl), would_read_key: false, would_submit: false }));
  process.exit(0);
}
if (!fs.existsSync(keyPath)) throw new Error('Missing ~/.hermes/suno.key');
const key = fs.readFileSync(keyPath, 'utf8').trim();
if (!key) throw new Error('Key file is empty');
console.log(JSON.stringify({ approved_once: true, base_url_configured: true, key_loaded: true, task_submitted: false, note: 'Live submit is intentionally disabled in the initial test harness. Main session must add an explicit operation and ledger lock.' }));
