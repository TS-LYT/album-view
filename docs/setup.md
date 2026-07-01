# 启动与还原流程

本文档用于在新机器或新 Codex 会话中还原当前项目。

## 环境要求

推荐：

```text
Node.js 22+
npm 10+
```

检查版本：

```bash
node -v
npm -v
```

## 首次拉取

```bash
git clone <你的仓库地址>
cd album-viwe
npm install
cp .env.example .env
```

## 一键启动

```bash
npm run dev
```

会同时启动：

```text
API 后端： http://127.0.0.1:3001
客户相册： http://127.0.0.1:3000
管理后台： http://127.0.0.1:3002
```

停止所有服务：

```text
Ctrl+C
```

## 单独启动

```bash
npm run dev:api
npm run dev:web
npm run dev:admin
```

## 常用验证

```bash
npm test --workspaces --if-present
npm run typecheck --workspaces --if-present
npm run lint --workspaces --if-present
npm run build --workspaces --if-present
```

## Prisma

生成 Prisma Client：

```bash
npm run prisma:generate --workspace @album-view/api
```

如果要连接真实 PostgreSQL，需要先配置 `.env`：

```env
DATABASE_URL=postgresql://album_view:album_view@localhost:5432/album_view
```

然后运行迁移：

```bash
npm run prisma:migrate --workspace @album-view/api
```

当前业务代码还未真正读写数据库，Prisma schema 已准备好，下一步需要接入 `PrismaService`。

## 上传照片验证

启动 API 和后台：

```bash
npm run dev
```

打开：

```text
http://127.0.0.1:3002
```

在“上传照片”区域选择相册和图片，点击上传。

上传后文件会保存到：

```text
apps/api/storage/private/
apps/api/storage/public/media/
```

公开预览路径形如：

```text
http://127.0.0.1:3001/media/albums/{albumId}/preview/{mediaId}/photo.jpg
```

原图不应该通过 `/media` 公开访问。

## Git 还原注意

Git 会保存：

- 源码
- 文档
- package lock
- 示例照片
- Prisma schema

Git 不会保存：

- `node_modules`
- `.next`
- `dist`
- `.env`
- `apps/api/storage`
- 运行时上传的照片

换机器后需要重新执行：

```bash
npm install
```

运行时上传的照片需要通过服务器持久化目录、备份或后续 OSS 来恢复。
