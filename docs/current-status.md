# 当前工作状态

更新时间：2026-07-01

## 项目定位

这是一个面向职业摄影师的客户相册系统。当前目标是先完成本地 MVP 闭环：

- 摄影师可以在后台管理相册。
- 摄影师可以上传照片。
- 后端保存原图，并生成客户可见的缩略图和预览图。
- 客户可以查看多个相册集。
- 客户可以进入单个相册查看照片，并点击放大预览。

## 当前已完成

### 项目结构

已搭建 npm workspaces monorepo：

```text
apps/
  web/      客户相册前端
  admin/    摄影师管理后台
  api/      NestJS 后端 API

packages/
  shared/             共享类型
  storage/            存储抽象
  image-processing/   图片变体抽象
```

### 客户前端

已完成：

- 客户相册集首页 `/`
- 单个相册详情页 `/albums/[albumId]`
- 多相册演示：
  - `album-wedding-001`
  - `album-getting-ready-001`
  - `album-family-001`
- 照片网格展示
- 点击照片全屏放大预览
- 键盘支持：
  - `Esc` 关闭
  - 左右方向键切换
- 客户页只展示 `thumbnail` 和 `preview`，不展示 `original`

当前客户页仍使用 `apps/web/lib/demo-albums.ts` 中的 demo 数据。

### 管理后台

已完成：

- 后台首页
- 相册统计
- 相册列表
- 上传照片面板
- 上传成功后显示生成的缩略图和预览路径

后台上传面板会请求：

```text
POST http://127.0.0.1:3001/albums/:albumId/media/photos
```

### 后端 API

已完成：

- NestJS API 基础服务
- 健康检查：

```text
GET /health
```

- 相册列表：

```text
GET /albums
```

- 客户相册集：

```text
GET /albums/clients/client-demo
```

- 客户单相册视图：

```text
GET /albums/:albumId/client-view
```

- 本地照片上传：

```text
POST /albums/:albumId/media/photos
```

上传处理逻辑：

```text
上传原图
  ↓
保存原图到 private
  ↓
Sharp 生成 thumbnail
  ↓
Sharp 生成 preview
  ↓
只返回 thumbnailUrl / previewUrl，不返回 originalUrl
```

### 本地存储

默认本地存储根目录：

```text
apps/api/storage
```

目录结构：

```text
apps/api/storage/
  private/
    albums/{albumId}/original/{mediaId}/file.jpg
  public/
    media/albums/{albumId}/thumbnail/{mediaId}/file.jpg
    media/albums/{albumId}/preview/{mediaId}/file.jpg
```

`/media` 只暴露 `public/media`，不暴露 `private`。

已实际验证：

- `thumbnail` 返回 200
- `preview` 返回 200
- `/media/.../original/...` 返回 404

### Prisma

已添加 Prisma schema：

```text
apps/api/prisma/schema.prisma
```

包含模型：

- `User`
- `Client`
- `Album`
- `AlbumAccess`
- `Media`
- `MediaFile`
- `Selection`
- `Download`

当前 Prisma 已能 `generate`，但业务 API 还没有真正读写数据库。

## 当前限制

- 上传结果还没有写入 PostgreSQL。
- 客户相册页还没有从 API 获取真实数据库数据。
- 后端相册 API 当前主要返回 seed/demo 数据。
- 管理后台上传成功后只显示本次上传结果，不会刷新相册列表。
- 还没有登录/权限系统。
- 还没有客户访问码。
- 还没有下载授权。
- 还没有 OSS 适配。
- 还没有 Live 图和视频。

## 下一步建议

优先做真实数据闭环：

1. 启动 PostgreSQL 或提供本地 Docker Compose。
2. 运行 Prisma migrate。
3. 新增 PrismaService。
4. 将相册 seed 迁移为数据库数据。
5. 上传照片后写入：
   - `Media`
   - `MediaFile(original)`
   - `MediaFile(thumbnail)`
   - `MediaFile(preview)`
6. 客户相册集和相册详情 API 从数据库读取。
7. 客户前端从 API 读取真实相册数据，而不是 `demo-albums.ts`。

## 重要注意

运行时上传的照片位于 `apps/api/storage`，不会提交到 Git。换机器后这些上传文件不会自动恢复。

仓库内置演示照片位于：

```text
apps/web/public/media/
apps/admin/public/media/
```

这些演示照片会跟随 Git。
