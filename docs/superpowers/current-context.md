# Superpowers 当前上下文索引

这是给 superpowers / Codex 新会话使用的上下文入口。

## 必读文件

开始任何开发前，按顺序阅读：

```text
AGENTS.md
docs/development-plan.md
docs/current-status.md
docs/decisions.md
docs/setup.md
docs/workflow.md
```

## 当前一句话状态

项目已经完成本地 MVP 骨架：客户相册集、相册详情、照片放大预览、后台上传照片、后端生成缩略图和预览图、原图私有保存。下一步应接 PostgreSQL/Prisma，将上传结果写入数据库，并让客户页从 API 读取真实数据。

## 当前关键命令

```bash
npm run dev
npm test --workspaces --if-present
npm run typecheck --workspaces --if-present
npm run lint --workspaces --if-present
npm run build --workspaces --if-present
```

## 当前关键边界

- 客户页不能直接访问原图。
- 上传接口不能返回 `originalUrl`。
- `/media` 只公开 `thumbnail` 和 `preview`。
- `private/original` 只能后端内部使用。
- 现在仍然是本地存储，OSS 后续再接。
- 现在仍然是 seed/demo 数据，数据库后续接。
