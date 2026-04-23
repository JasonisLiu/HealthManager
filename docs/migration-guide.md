# Migration Guide (Cloud -> Java)

## 1. 保持统一响应结构
- 云端与 Java API 都返回 `code/message/data/requestId`。
- 小程序端统一通过 `unwrapEnvelope` 解析，不关心后端实现。

## 2. 切换方式
- 开发初期：`miniprogram/config/env.js` 中 `mode: "cloud"`。
- 联调 Java：切换为 `mode: "java"` 并设置 `apiBaseUrl`。

## 3. 迁移顺序
1. 先迁移 `members` 与 `visits`。
2. 再迁移 `documents` 与 `reminders`。
3. 最后迁移 `stats/overview`。

## 4. 回滚策略
- 任一接口异常时，可临时切回 `cloud` 模式保证业务可用。
