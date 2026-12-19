---
changelogVersion: 1
plugin: byaiden_suno
version: 1.0.2
locale: zh-CN
---
# Changelog

## [1.0.2]

### Fixed

- 将原生路由前缀改为 `/suno-tasks`，避开内置 `sunoapi` 插件的路由冲突。通用入口 `/v1/tasks/byaiden_suno` 继续保留。
