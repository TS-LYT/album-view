# 工作流程

本文档记录后续开发时推荐遵守的流程。

## 新会话接手流程

新 Codex 会话开始工作前，必须先阅读：

```text
AGENTS.md
docs/development-plan.md
docs/current-status.md
docs/decisions.md
docs/setup.md
docs/workflow.md
```

阅读后先确认：

- 当前做到哪一步。
- 当前限制是什么。
- 下一步应该接哪个闭环。
- 是否有用户最新指令覆盖文档内容。

## 本地开发流程

1. 安装依赖：

```bash
npm install
```

2. 启动所有服务：

```bash
npm run dev
```

3. 打开页面：

```text
客户相册： http://127.0.0.1:3000
管理后台： http://127.0.0.1:3002
API：      http://127.0.0.1:3001/health
```

## 每次改代码后的验证

至少运行：

```bash
npm test --workspaces --if-present
npm run typecheck --workspaces --if-present
npm run lint --workspaces --if-present
```

涉及构建、页面、Next 配置或 API 编译时，还要运行：

```bash
npm run build --workspaces --if-present
```

涉及上传时，还要手动或 curl 验证：

```text
POST /albums/:albumId/media/photos
```

并确认：

- 返回包含 `thumbnailUrl`
- 返回包含 `previewUrl`
- 不返回 `originalUrl`
- `/media/.../thumbnail/...` 返回 200
- `/media/.../preview/...` 返回 200
- `/media/.../original/...` 返回 404

## TDD 倾向

有明确业务行为时，先写测试再实现。

已经有测试覆盖的方向：

- 媒体类型
- 相册 API contract
- 本地存储路径
- 图片变体 URL
- 相册服务
- 上传处理服务

新增行为优先补测试。

## 推荐下一步

当前最重要的下一步是接真实数据库闭环：

1. 添加 PostgreSQL Docker Compose。
2. 添加 `PrismaService`。
3. 将相册 seed 写成数据库 seed。
4. 上传照片时写入 `Media` 和 `MediaFile`。
5. `GET /albums/clients/:clientId` 从数据库读取。
6. `GET /albums/:albumId/client-view` 从数据库读取。
7. 客户前端从 API 读取真实数据。

## 不要优先做

当前不要优先做：

- OSS
- 视频
- Live 图
- 支付
- 多租户 SaaS
- 微信登录
- 营销首页

这些应在本地照片上传、数据库、选片闭环稳定后再做。
