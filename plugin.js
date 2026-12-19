const MODEL_IDS = [
  "suno/reverse", "suno/edit-lyrics", "suno/speech", "suno/fade-out", "suno/fade-in",
  "suno/remove-section", "suno/crop", "suno/voice-phrase", "suno/gen-bpm", "suno/video-extend",
  "suno/video", "suno/create-model", "suno/download", "suno/upload-extend", "suno/upload-cover",
  "suno/add-stem", "suno/adjust-speed", "suno/inspo", "suno/create-voice", "suno/sounds",
  "suno/sample", "suno/mashup", "suno/upsample-tags", "suno/persona", "suno/remaster",
  "suno/gen-midi", "suno/replace-section", "suno/upload", "suno/add-instrumental",
  "suno/add-vocals", "suno/cover", "suno/stems-all", "suno/stems", "suno/concat", "suno/extend",
  "suno/lyrics", "suno/music", "suno/aligned-lyrics"
];

const PROFILES = {
  "suno/reverse": { required: ["music_id"], keys: ["music_id", "title"], price: 0.0015 },
  "suno/edit-lyrics": { required: ["music_id", "prompt"], keys: ["mv", "music_id", "prompt", "title", "audio_format"], price: 0.33 },
  "suno/speech": { required: ["custom"], keys: ["mv", "custom", "gpt_description_prompt", "prompt", "tags", "background_music", "vocal_gender", "variety", "audio_format"], price: 0.06 },
  "suno/fade-out": { required: ["music_id", "fade_time_s", "title"], keys: ["music_id", "fade_time_s", "title"], price: 0.0015 },
  "suno/fade-in": { required: ["music_id", "fade_time_s", "title"], keys: ["music_id", "fade_time_s", "title"], price: 0.0015 },
  "suno/remove-section": { required: ["music_id", "crop_start_s", "crop_end_s"], keys: ["music_id", "crop_start_s", "crop_end_s"], price: 0.0015 },
  "suno/crop": { required: ["music_id", "crop_start_s", "crop_end_s"], keys: ["music_id", "crop_start_s", "crop_end_s"], price: 0.0015 },
  "suno/voice-phrase": { required: [], keys: ["language"], price: 0 },
  "suno/gen-bpm": { required: ["music_id"], keys: ["music_id"], price: 0 },
  "suno/video-extend": { required: ["video_id", "prompt"], keys: ["video_id", "prompt", "duration", "resolution", "reference_image_urls"], price: 0.2, time: true },
  "suno/video": { required: ["prompt"], keys: ["prompt", "duration", "resolution", "aspect_ratio", "first_frame_url", "last_frame_url", "reference_image_urls", "music_id", "music_start_s", "lip_sync"], price: 0.2, time: true },
  "suno/create-model": { required: ["audio_urls", "name"], keys: ["audio_urls", "name"], price: 0.6 },
  "suno/download": { required: ["formats", "music_id"], keys: ["music_id", "formats"], price: 0.002 },
  "suno/upload-extend": { required: ["audio_url", "continue_at"], keys: ["mv", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "duration", "auto_lyrics", "vocal_gender", "persona_id", "model_id", "variety", "max_mode", "audio_format", "audio_url", "continue_at"], price: 0.06 },
  "suno/upload-cover": { required: ["audio_url", "custom", "instrumental"], keys: ["mv", "custom", "instrumental", "gpt_description_prompt", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "duration", "auto_lyrics", "vocal_gender", "persona_id", "model_id", "variety", "max_mode", "audio_format", "audio_url", "reference_image_urls", "reference_video_urls", "reference_midi_urls"], price: 0.06 },
  "suno/add-stem": { required: ["custom", "music_id"], keys: ["mv", "custom", "gpt_description_prompt", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "variety", "max_mode", "model_id", "audio_format", "music_id"], price: 0.06 },
  "suno/adjust-speed": { required: ["music_id", "title"], keys: ["music_id", "keep_pitch", "speed_multiplier", "title"], price: 0.0015 },
  "suno/inspo": { required: ["audio_urls"], keys: ["mv", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "auto_lyrics", "vocal_gender", "variety", "max_mode", "model_id", "audio_format", "audio_urls"], price: 0.06 },
  "suno/create-voice": { required: ["audio_url"], keys: ["audio_url", "phrase_id", "verification_audio_url", "name", "describe", "styles", "vocal_start_s", "vocal_end_s"], price: 0.032 },
  "suno/sounds": { required: ["sound"], keys: ["mv", "sound", "type", "bpm", "key", "audio_format"], price: 0.012 },
  "suno/sample": { required: ["chop_sample_end_s", "chop_sample_start_s", "custom", "instrumental", "music_id"], keys: ["mv", "music_id", "chop_sample_start_s", "chop_sample_end_s", "custom", "instrumental", "gpt_description_prompt", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "auto_lyrics", "vocal_gender", "variety", "max_mode", "model_id", "audio_format"], price: 0.06 },
  "suno/mashup": { required: ["custom", "instrumental", "mashup_music_id"], keys: ["mv", "custom", "instrumental", "gpt_description_prompt", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "duration", "auto_lyrics", "vocal_gender", "persona_id", "model_id", "variety", "max_mode", "audio_format", "mashup_music_id"], price: 0.06 },
  "suno/upsample-tags": { required: ["tags"], keys: ["tags"], price: 0.0015 },
  "suno/persona": { required: ["music_id", "name"], keys: ["music_id", "name", "describe", "vocal_start_s", "vocal_end_s", "styles"], price: 0.0015 },
  "suno/remaster": { required: ["music_id"], keys: ["music_id", "variation_category", "audio_format"], price: 0.06 },
  "suno/gen-midi": { required: ["music_id"], keys: ["music_id"], price: 0.0015 },
  "suno/replace-section": { required: ["infill_end_s", "infill_start_s", "music_id"], keys: ["mv", "music_id", "infill_start_s", "infill_end_s", "prompt", "infill_lyrics", "title", "tags", "negative_tags", "variety", "model_id", "audio_format"], price: 0.06 },
  "suno/upload": { required: ["audio_url"], keys: ["audio_url", "is_async"], price: 0.005 },
  "suno/add-instrumental": { required: ["custom", "music_id"], keys: ["mv", "custom", "gpt_description_prompt", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "vocal_gender", "variety", "max_mode", "model_id", "audio_format", "music_id"], price: 0.06 },
  "suno/add-vocals": { required: ["custom", "music_id"], keys: ["mv", "custom", "gpt_description_prompt", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "vocal_gender", "variety", "max_mode", "model_id", "audio_format", "music_id"], price: 0.06 },
  "suno/cover": { required: ["custom", "music_id"], keys: ["mv", "custom", "instrumental", "gpt_description_prompt", "music_id", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "duration", "vocal_gender", "persona_id", "model_id", "variety", "max_mode", "audio_format", "reference_image_urls", "reference_video_urls", "reference_midi_urls"], price: 0.06 },
  "suno/stems-all": { required: ["music_id"], keys: ["audio_format", "music_id"], price: 0.3 },
  "suno/stems": { required: ["music_id"], keys: ["audio_format", "music_id", "stem_type"], price: 0.06 },
  "suno/concat": { required: ["music_id"], keys: ["music_id", "audio_format"], price: 0.0015 },
  "suno/extend": { required: ["continue_at", "custom", "music_id"], keys: ["custom", "gpt_description_prompt", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "duration", "auto_lyrics", "vocal_gender", "persona_id", "variety", "max_mode", "audio_format", "music_id", "continue_at"], price: 0.06 },
  "suno/lyrics": { required: ["prompt"], keys: ["prompt", "lyrics_model"], price: 0.0015 },
  "suno/music": { required: ["custom", "instrumental"], keys: ["mv", "custom", "instrumental", "gpt_description_prompt", "prompt", "title", "tags", "negative_tags", "style_weight", "weirdness_constraint", "audio_weight", "duration", "auto_lyrics", "vocal_gender", "persona_id", "model_id", "variety", "max_mode", "audio_format", "reference_music_ids", "reference_image_urls", "reference_video_urls", "reference_midi_urls"], price: 0.06 },
  "suno/aligned-lyrics": { required: ["music_id"], keys: ["music_id"], price: 0 }
};

export const meta = {
  apiVersion: 1,
  key: "byaiden_suno",
  name: "Suno Tasks",
  icon: "text:S",
  version: "1.0.7",
  author: { name: "byaiden", url: "https://github.com/byaiden/newapi-suno-plugin" },
  description: { en: "Vendor-neutral tasks for a compatible Suno API", zh: "兼容 Suno API 的 vendor-neutral 任务插件" },
  baseUrl: "",
  website: "https://github.com/byaiden/newapi-suno-plugin",
  models: ["suno/reverse", "suno/edit-lyrics", "suno/speech", "suno/fade-out", "suno/fade-in", "suno/remove-section", "suno/crop", "suno/voice-phrase", "suno/gen-bpm", "suno/video-extend", "suno/video", "suno/create-model", "suno/download", "suno/upload-extend", "suno/upload-cover", "suno/add-stem", "suno/adjust-speed", "suno/inspo", "suno/create-voice", "suno/sounds", "suno/sample", "suno/mashup", "suno/upsample-tags", "suno/persona", "suno/remaster", "suno/gen-midi", "suno/replace-section", "suno/upload", "suno/add-instrumental", "suno/add-vocals", "suno/cover", "suno/stems-all", "suno/stems", "suno/concat", "suno/extend", "suno/lyrics", "suno/music", "suno/aligned-lyrics"],
  upstreams: ["vendor", "new_api"],
  fetchMode: "batch",
  routes: [
    { method: "POST", path: "/suno-tasks/task", type: "submit", decode: "task", render: "show" },
    { method: "GET", path: "/suno-tasks/task/:id", type: "query", taskIdParam: "id", render: "show" }
  ],
  usageProfiles: [{
    models: ["suno/reverse", "suno/edit-lyrics", "suno/speech", "suno/fade-out", "suno/fade-in", "suno/remove-section", "suno/crop", "suno/voice-phrase", "suno/gen-bpm", "suno/video-extend", "suno/video", "suno/create-model", "suno/download", "suno/upload-extend", "suno/upload-cover", "suno/add-stem", "suno/adjust-speed", "suno/inspo", "suno/create-voice", "suno/sounds", "suno/sample", "suno/mashup", "suno/upsample-tags", "suno/persona", "suno/remaster", "suno/gen-midi", "suno/replace-section", "suno/upload", "suno/add-instrumental", "suno/add-vocals", "suno/cover", "suno/stems-all", "suno/stems", "suno/concat", "suno/extend", "suno/lyrics", "suno/music", "suno/aligned-lyrics"],
    schema: {
      calls: { type: "number", unit: "count", description: { en: "Task calls", zh: "任务调用次数" } },
      seconds: { type: "number", unit: "second", description: { en: "Media seconds", zh: "媒体秒数" } },
      max_mode: { type: "boolean", description: { en: "Maximum quality mode", zh: "最高质量模式" } }
    }
  }]
};

function profile(model) { return PROFILES[model] || null; }
function operation(model) { return model.slice(model.indexOf("/") + 1); }
function copy(value) { return JSON.parse(JSON.stringify(value)); }
function taskData(value) { return value && value.data !== undefined ? value.data : value; }
function scrub(value, artifacts = {}) {
  if (Array.isArray(value)) return value.map(v => scrub(v, artifacts));
  if (!value || typeof value !== "object") return typeof value === "string" && /^https?:\/\//i.test(value) ? undefined : value;
  const out = {};
  for (const [key, item] of Object.entries(value)) {
    if (/^(task_id|music_id|video_id|.*_id)$/i.test(key)) continue;
    if (/url/i.test(key)) continue;
    const clean = scrub(item, artifacts);
    if (clean !== undefined) out[key] = clean;
  }
  return out;
}
function requireValid(model, input) {
  const p = profile(model);
  if (!p) throw new Error("Unsupported task model");
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("input must be an object");
  for (const key of p.required) if (input[key] === undefined || input[key] === null || input[key] === "") throw new Error(`Missing required field: ${key}`);
  for (const key of Object.keys(input)) if (!p.keys.includes(key)) throw new Error(`Unsupported field: ${key}`);
}

export function decodeRequest(request) {
  const model = request?.model;
  const input = request?.input ?? request?.body ?? {};
  requireValid(model, input);
  return { model, input: copy(input) };
}

export function buildSubmitRequest(ctx) {
  const model = ctx?.upstreamModel || ctx?.model;
  const input = ctx?.requestBody?.input ?? ctx?.requestBody ?? {};
  requireValid(model, input);
  const path = `/suno/v2/${operation(model)}`;
  const base = String(ctx?.baseUrl || "").replace(/\/+$/, "");
  const url = base + path;
  return { url, path, method: "POST", headers: { "Content-Type": "application/json" }, body: copy(input) };
}

export function parseSubmitResponse(ctx, response) {
  const body = taskData(response?.body ?? response);
  const id = body?.task_id || body?.id;
  if (!id) throw new Error("Task submission returned no task id");
  return { upstreamTaskId: String(id), state: { taskId: String(id) } };
}

export function parseTaskResult(ctx, response) {
  const data = taskData(response?.body ?? response) || {};
  const status = String(data.status || data.state || "").toUpperCase();
  const done = ["SUCCESS", "SUCCEEDED", "COMPLETED", "FAILURE", "FAILED", "ERROR"].includes(status);
  const result = scrub(data, ctx?.artifacts || {});
  if (done && ["FAILURE", "FAILED", "ERROR"].includes(status)) result.error = { message: "Task failed", type: "task_error" };
  return { status: done ? (result.error ? "failed" : "completed") : "in_progress", result, state: { ...(ctx?.state || {}), status } };
}

export function extractUsage(request, ctx) {
  if (ctx?.usagePurpose === "billing_ratios") return null;
  const model = request?.model || ctx?.model;
  const p = profile(model);
  if (!p || p.price === 0) return { calls: 0, seconds: 0 };
  const input = request?.input || {};
  if (p.time) return { calls: 1, seconds: Number(input.duration) > 0 ? Number(input.duration) : 5, max_mode: !!input.max_mode };
  return { calls: 1, seconds: 0, max_mode: !!input.max_mode };
}
export function extractUsageOnComplete(result, ctx) {
  const data = taskData(result) || {};
  const seconds = Number(data.duration);
  const count = Array.isArray(data.musics) ? data.musics.length : undefined;
  return { calls: count === 0 ? 0 : 1, seconds: Number.isFinite(seconds) && seconds > 0 ? seconds : 0 };
}
export function listArtifacts(result) {
  const data = taskData(result) || {};
  const tracks = Array.isArray(data.musics) ? data.musics : [];
  const out = [];
  for (let i = 0; i < tracks.length; i++) {
    const t = tracks[i] || {};
    for (const [field, type] of [["audio_url", "audio"], ["video_url", "video"], ["image_url", "image"], ["image_large_url", "image"]]) {
      if (t[field]) out.push({ key: `${type}_${i + 1}`, type, mediaType: type === "audio" ? "audio/mpeg" : type === "video" ? "video/mp4" : "image/jpeg" });
    }
  }
  return out;
}

export function buildContentRequest(task, artifact, ctx) {
  const id = task?.upstreamTaskId || task?.id || ctx?.upstreamTaskId;
  if (!id) throw new Error("Missing task id");
  return { url: `/suno/v2/fetch/${encodeURIComponent(id)}`, method: "GET", headers: {} };
}

export function buildBatchQueryRequest(ctx, tasks) {
  const list = Array.isArray(tasks) ? tasks : [];
  return list.map((task) => ({
    method: "GET",
    path: `/suno-tasks/task/${encodeURIComponent(task?.taskId || task?.upstreamTaskId || task?.id || "")}`,
    headers: {},
  }));
}

export function parseBatchResult(response, ctx) {
  return parseTaskResult(response, ctx);
}

export const native = {
  task: (c) => {
    const body = c?.body?.value ?? c?.body ?? c?.input ?? {};
    const input = body?.input ?? body;
    return { kind: "submit", action: "task", model: body?.model, requestBody: input, originTaskIds: [] };
  },
  show: (c, task) => scrub(taskData(task))
};

export const protocols = {};
