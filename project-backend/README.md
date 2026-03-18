# 项目管理系统后端

生产级项目管理系统后端 API 服务。

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装

```bash
# 安装依赖
npm install

# 数据库迁移
npm run db:migrate

# 初始化示例数据
npm run db:seed

# 启动服务
npm start
```

### 开发模式

```bash
npm run dev
```

## 📡 API 接口

### 项目管理

- `GET /api/projects` - 获取项目列表
- `GET /api/projects/:id` - 获取项目详情
- `POST /api/projects` - 创建项目
- `PUT /api/projects/:id` - 更新项目
- `DELETE /api/projects/:id` - 删除项目
- `GET /api/projects/stats/overview` - 获取统计信息

### 文档管理

- `GET /api/documents` - 获取文档列表

### 代码仓

- `GET /api/code/files` - 获取代码文件列表
- `GET /api/code/files/:id/content` - 获取文件内容

### 健康检查

- `GET /api/health` - 健康检查

## 📊 数据库

使用 SQLite（开发阶段），可无缝切换到 PostgreSQL（生产阶段）。

数据文件：`./data/projects.db`

### 数据表

- `projects` - 项目信息
- `documents` - 文档信息
- `code_files` - 代码文件信息

## 🔧 配置

复制 `.env.example` 为 `.env` 并修改配置：

```bash
cp .env.example .env
```

## 📝 示例

### 获取项目列表

```bash
curl http://localhost:3000/api/projects
```

### 创建项目

```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "新项目",
    "description": "项目描述",
    "type": "web",
    "port": 8080
  }'
```

## 🎯 下一步

1. ✅ 后端框架搭建完成
2. ✅ 数据库模型定义完成
3. ✅ API 路由实现完成
4. ⏳ 前端对接（下一步）
5. ⏳ 文件上传功能（下一步）
6. ⏳ 用户认证（可选）

## 📄 License

MIT
