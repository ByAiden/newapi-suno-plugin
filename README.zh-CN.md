# Suno Tasks

**English** | [English](README.md)

这是一个面向兼容 Suno 任务 API 的 vendor-neutral New API 任务插件。请在渠道中配置 **API Base URL** 和 **API key**。插件不内置服务地址。

## 覆盖范围

1.0.0 使用的公开模型目录快照包含 38 个任务模型。本版本声明全部 38 个模型 ID，并按任务协议路由各项操作。

已覆盖音乐、视频、歌词、翻唱、续写、分轨、上传、下载、拼接、采样、混音、Persona、声音、MIDI、变速、裁剪、淡入淡出、片段编辑、模型创建和歌词对齐等操作。目录 schema 没有建立精确的 OpenAI 音频或视频协议映射，因此没有加入这些路径。

## 客户端流程

使用 New API 任务协议提交任务，在 `model` 中填写模型 ID，在 `input` 中填写操作参数。网关负责轮询并返回清理后的任务结果。可下载产物通过网关 artifact 路径提供。服务方 URL 和服务方任务标识不会出现在客户端结果中。

插件只接受各模型 schema 中声明的字段，未知字段会被拒绝。前序操作应使用网关的任务引用机制，由网关在当前渠道解析前序任务。

## 计费

公开 model detail 目录是计费事实来源，目录同时提供按次和按时间计费的原生单位。按次价格从免费工具操作到每次 0.0015、0.002、0.003、0.005、0.012、0.024、0.032、0.06、0.12、0.3、0.33 和 0.6 USD。视频和视频续接条目按目录条件提供每秒 0.4 或 0.2 USD。音乐、翻唱、续写、上传、分轨及相关生成条目提供标准和高质量两档，相关 schema 在适用时包含 `max_mode`。

请按当前 model detail 记录设置网关计费表达式，插件本身不写入价格。按次示例为 `tier("base", fixed(0.06))`，按时间示例为 `tier("base", u("seconds") * 0.2)`。保存前须按模型和条件核对当前目录。这些表达式是格式示例，不代替目录中的具体价格。

## 隐私与错误

成功响应会递归清理。服务方任务 ID、服务方 URL、CDN URL、回调字段和账户元数据都会被排除。网关 artifact 路径是客户端可见的唯一下载路径。

宿主在插件之前生成的错误无法由插件改写。若需要统一遮罩宿主层 4xx 和 5xx，公开部署可使用通用的外部 Nginx `errors.conf`。外部 Nginx 或上游代理仍可能暴露自己的错误页、状态文本、请求 ID 或 Server 头。本限制已明确记录，便于完整链路验证。

## 测试

```bash
npm test
npm run lint
node scripts/live-test.mjs
node scripts/live-test.mjs --approved-once
```

live-test 默认 dry-run。只有带 `--approved-once` 才会读取 `~/.hermes/suno.key`，绝不打印密钥，本版本也不会提交付费任务。后续得到明确批准后，设置 `SUNO_BASE_URL` 为渠道 Base URL 再执行真实测试。

## 发布文件

- `plugin.js` 包含插件清单和钩子。
- `test/plugin.test.mjs` 包含单元测试和隐私测试。
- `test/golden.json` 包含宿主 fixture 用例。
- `CHANGELOG.md` 和 `CHANGELOG.zh-CN.md` 包含 1.0.0 发布说明。
