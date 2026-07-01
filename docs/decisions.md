# 架构决策记录

本文档记录已经确定的关键决策。后续 Codex 不应随意推翻这些决策，除非用户明确要求。

## 1. 技术栈

已确定：

```text
前端：Next.js + React + TypeScript + Tailwind CSS
后端：NestJS + TypeScript
数据库：PostgreSQL + Prisma
开发期存储：Local Storage
正式期存储：阿里云 OSS
图片处理：Sharp
视频处理：FFmpeg，后期可升级阿里云 VOD/MPS
```

主后端不使用 C++。

## 2. Monorepo

采用 npm workspaces：

```text
apps/web
apps/admin
apps/api
packages/shared
packages/storage
packages/image-processing
```

## 3. 客户可能有多个相册

客户入口页不能直接假设只有一个相册。

当前页面结构：

```text
/                    客户相册集列表
/albums/[albumId]    单个相册详情
```

对应 API：

```text
GET /albums/clients/:clientId
GET /albums/:albumId/client-view
```

## 4. 图片质量分层

必须区分：

```text
thumbnail   缩略图
preview     客户预览图
original    原始高清图
```

客户前端只能显示：

```text
thumbnail
preview
```

客户前端不能直接拿到：

```text
originalUrl
```

## 5. 上传策略

推荐并已开始实现的本地上传流程：

```text
后台上传原图
  ↓
后端保存 original 到 private
  ↓
Sharp 生成 thumbnail
  ↓
Sharp 生成 preview
  ↓
公开 thumbnail / preview
  ↓
不公开 original
```

当前本地目录：

```text
apps/api/storage/private/
apps/api/storage/public/media/
```

## 6. OSS 迁移策略

业务代码不应直接调用阿里云 OSS SDK。

后期迁移 OSS 时，应新增：

```text
AliyunOssStorageAdapter
OssImageVariantService
```

相册、选片、下载等业务模块不应重写。

## 7. 原图下载策略

原图下载必须经过后端授权：

```text
客户请求下载
  ↓
后端检查客户权限
  ↓
后端检查相册下载权限
  ↓
后端生成临时下载链接
```

当前还没有实现下载授权。

## 8. Live 图和视频

数据模型必须预留：

```text
photo
live_photo
video
```

第一阶段只实现 `photo`。

Live 图和视频后续再接，不进入当前 MVP 的核心闭环。

## 9. 当前临时方案

以下内容是临时方案，后续需要替换：

- `apps/web/lib/demo-albums.ts` 使用 demo 数据。
- `apps/api/src/modules/albums/albums.seed.ts` 使用 seed 数据。
- 上传结果没有写入数据库。
- 客户页没有从真实 API 读取数据库相册。

替换顺序应是：

```text
PostgreSQL
PrismaService
相册/媒体写入数据库
客户页读取 API
移除 demo/seed 数据
```
