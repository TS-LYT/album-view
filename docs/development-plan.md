# 摄影客户相册系统开发文档

## 1. 项目目标

本项目用于为职业摄影师提供一个在线客户相册系统。

客户可以通过专属网址访问相册，查看低质量预览图，选择需要的照片，并在获得授权后下载高清原图。

系统需要为后续 Live 图和视频扩展预留能力，但第一阶段只实现普通照片。

## 2. 核心原则

- 预览质量和下载质量必须分开。
- 原图不能直接暴露给前端。
- 下载必须先经过后端授权，再生成临时下载链接。
- OSS、后端、前端、域名和部署相关能力必须保持模块隔离。
- 在 OSS 和域名未准备好之前，系统必须可以在本地完整运行。
- 后期迁移到阿里云 OSS 时，不应大规模重写业务代码。

## 3. 技术栈

### 前端

- Next.js
- React
- TypeScript
- Tailwind CSS

### 后端

- NestJS
- TypeScript
- Prisma

### 数据库

- PostgreSQL

### 存储

- 开发期：Local Storage
- 正式期：阿里云 OSS

### 图片处理

- 开发期：Sharp
- 正式期：可使用阿里云 OSS 图片处理能力

### 视频处理

- FFmpeg
- 后期可升级为阿里云 VOD 或阿里云 MPS

### 部署

- Docker Compose
- Nginx
- HTTPS
- 自有服务器
- 后期绑定域名

## 4. 推荐目录结构

```text
album-view/
  apps/
    web/              客户相册前端
    admin/            摄影师管理后台
    api/              后端 API 服务

  packages/
    storage/          存储抽象和适配器
    image-processing/ 图片/视频处理抽象
    shared/           共享类型、常量和工具

  deploy/
    nginx/            Nginx 配置
    docker/           Docker 部署配置

  docs/
    development-plan.md
    architecture.md
    oss.md
    deployment.md
```

## 5. 模块划分

### 5.1 客户前端：apps/web

负责客户侧相册访问体验。

功能包括：

- 打开客户专属相册链接。
- 在需要时输入访问码。
- 查看照片列表。
- 查看预览图。
- 选择照片。
- 提交选片结果。
- 发起授权下载请求。

### 5.2 管理后台：apps/admin

负责摄影师日常管理操作。

功能包括：

- 管理员登录。
- 创建相册。
- 上传照片。
- 查看相册。
- 管理客户访问权限。
- 查看客户选片结果。
- 控制下载权限。
- 导出选片清单。

### 5.3 后端 API：apps/api

负责业务逻辑和权限控制。

主要模块：

```text
auth          登录、访问码、权限
albums        相册管理
media         图片、Live 图、视频的统一管理
selections    客户选片
downloads     下载权限、临时链接、打包下载
storage       存储服务封装
processing    图片和视频处理
admin         管理后台接口
```

## 6. 媒体资源设计

系统不应只按“照片”设计，而应按“媒体资源”设计。

媒体类型：

```text
photo       普通照片
live_photo  Live 图
video       视频
```

第一阶段只实现：

```text
photo
```

数据库和模块命名仍然必须为未来扩展预留空间。

## 7. 文件质量版本

每个媒体资源应支持多个文件版本：

```text
thumbnail   缩略图
preview     客户可见的预览文件
original    原始高清文件
motion      Live 图附带的短视频
video       视频文件
```

普通照片示例：

```text
thumbnail.jpg
preview.jpg
original.jpg
```

Live 图示例：

```text
thumbnail.jpg
preview.jpg
original.jpg
motion.mov
```

视频示例：

```text
thumbnail.jpg
preview.mp4
original.mp4
```

## 8. 图片质量策略

### 开发期

开发期使用 Sharp 在服务器生成：

```text
original
preview
thumbnail
```

### 正式期

接入阿里云 OSS 后，可以使用 OSS 图片处理能力生成预览图和缩略图。

示例：

```text
原图：
original/album-id/photo-id.jpg

预览图：
original/album-id/photo-id.jpg?x-oss-process=image/resize,w_1600/quality,q_80

缩略图：
original/album-id/photo-id.jpg?x-oss-process=image/resize,w_400/quality,q_70
```

业务代码不得直接拼接 OSS 图片处理参数，必须通过 `ImageVariantService` 获取图片变体。

## 9. 存储抽象

系统必须提供统一的存储接口：

```text
StorageService
├── LocalStorageAdapter
└── AliyunOssStorageAdapter
```

业务模块只能调用 `StorageService`。

业务模块不得直接依赖本地文件系统或阿里云 OSS SDK。

这样可以保证：

- 没有 OSS 时，系统可以在本地开发。
- 后期接入 OSS 时，只需要替换适配器。
- 相册、选片、下载等业务模块不需要重写。

## 10. 图片变体抽象

系统必须提供统一的图片变体接口：

```text
ImageVariantService
├── SharpImageVariantService
└── OssImageVariantService
```

开发期使用：

```text
SharpImageVariantService
```

正式期使用：

```text
OssImageVariantService
```

业务模块应通过以下方法获取图片地址：

```text
getThumbnailUrl()
getPreviewUrl()
getOriginalDownloadUrl()
```

业务模块不应关心图片变体是由 Sharp 生成，还是由 OSS 动态处理生成。

## 11. 下载安全策略

原图不能公开访问。

下载流程：

```text
客户点击下载
        ↓
前端请求后端 API
        ↓
后端检查访问权限
        ↓
后端检查相册下载权限
        ↓
后端生成临时下载链接
        ↓
客户下载原始文件
```

下载链接应支持：

- 过期时间。
- 下载日志记录。
- 客户权限校验。
- 相册权限校验。

## 12. 核心数据库模型

建议核心模型：

```text
users             管理员/摄影师账号
clients           客户
albums            相册
album_access      客户访问权限
media             媒体资源
media_files       媒体资源的文件版本
selections        客户选片记录
downloads         下载日志
```

`media` 描述一个媒体资源。

`media_files` 描述该媒体资源的不同文件版本：

```text
original
preview
thumbnail
motion
```

## 13. MVP 范围

第一阶段应实现最小可用版本。

必须实现：

- 管理员创建相册。
- 管理员上传普通照片。
- 系统生成预览图和缩略图。
- 客户通过链接访问相册。
- 客户查看低质量预览图。
- 客户选择照片。
- 客户提交选片结果。
- 管理后台查看客户选片结果。

第一阶段不包含：

- Live 图。
- 视频。
- 在线支付。
- 微信登录。
- 多摄影师 SaaS。
- 复杂修图流程。
- 客户评论系统。

## 14. 后续阶段

### 第二阶段

- 下载权限。
- 单张照片下载。
- 批量 ZIP 下载。
- 下载日志。

### 第三阶段

- 接入阿里云 OSS。
- OSS 私有 Bucket。
- OSS 临时签名 URL。
- OSS 图片处理。

### 第四阶段

- 部署到自有服务器。
- Nginx。
- HTTPS。
- 绑定域名。

### 第五阶段

- 支持 Live 图。
- 支持视频。
- FFmpeg 处理。
- 生成视频封面。
- 生成低码率预览视频。

## 15. 部署目标

建议最终访问结构：

```text
album.example.com   客户相册
admin.example.com   摄影师管理后台
api.example.com     后端 API
```

OSS 不应作为客户直接访问入口。原图下载必须经过后端授权。
