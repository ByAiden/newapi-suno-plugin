# Suno Tasks

**English** | [简体中文](README.zh-CN.md)

A vendor-neutral New API task plugin for a compatible Suno task API. Configure the channel with its **API Base URL** and **API key**. The plugin does not embed a provider address.

## Coverage

The public catalog snapshot used for version 1.0.0 exposed 38 task models. This release declares all 38 IDs and routes each operation through the task protocol.

Supported families include music, video, lyrics, cover, extend, stems, upload, download, concat, sample, mashup, persona, voice, MIDI, speed, crop, fade, section editing, model creation, and alignment operations. OpenAI audio and video routes are omitted because the catalog schema does not establish an exact protocol mapping.

## Client flow

Submit a task with the New API task protocol and the model ID in `model`. Put operation fields in `input`. The gateway polls the task and exposes sanitized task results. Downloadable artifacts are served through gateway artifact routes. Provider URLs and provider task identifiers are removed from client-visible results.

The plugin accepts only fields documented by each model schema. It rejects callbacks and unknown fields. Reference operations should use the gateway's task-reference mechanism so the gateway can resolve the prior task on the configured channel.

## Billing

The public model detail catalog is the billing source. It reports native call or time units. Call-priced rows range from free utility operations to 0.0015, 0.002, 0.003, 0.005, 0.012, 0.024, 0.032, 0.06, 0.12, 0.3, 0.33, and 0.6 USD per call. Video and video extension rows report 0.4 or 0.2 USD per second according to the catalog condition. Music, cover, extend, upload, stems, and related generation rows expose paired standard and higher-quality prices, and the schema contains the applicable `max_mode` field where relevant.

Set the gateway billing expression from the current model detail record. The plugin itself does not install prices. A call-priced example is `tier("base", fixed(0.06))`. A time-priced example is `tier("base", u("seconds") * 0.2)`. Use the exact current row for each model and condition before saving. These examples are illustrative expressions, not a replacement for the catalog.

## Privacy and errors

Successful responses are recursively sanitized. Provider task IDs, provider URLs, media URLs, callback fields, and account metadata are excluded. A gateway route can expose only gateway artifact paths.

The plugin cannot rewrite an error generated before the host invokes the plugin. Public deployments should use a generic outer Nginx `errors.conf` if they need a uniform response for host-level 4xx and 5xx errors. External Nginx or an upstream proxy can still disclose its own error page, status text, request ID, or server headers. This limitation is documented so operators can test the complete path.

## Testing

```bash
npm test
npm run lint
node scripts/live-test.mjs
node scripts/live-test.mjs --approved-once
```

The live test defaults to dry-run. It reads `~/.hermes/suno.key` only with `--approved-once`, never prints the key, and does not submit a paid task in this release. Set `SUNO_BASE_URL` to the channel Base URL for a later explicitly approved run.

## Release contents

- `plugin.js` contains the plugin manifest and hooks.
- `test/plugin.test.mjs` contains unit and privacy tests.
- `test/golden.json` contains host fixture cases.
- `CHANGELOG.md` and `CHANGELOG.zh-CN.md` contain the 1.0.0 release notes.
