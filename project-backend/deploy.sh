#!/bin/bash

echo "🚀 开始部署项目管理系统后端..."

# 检查 Node.js 版本
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ $NODE_VERSION -lt 18 ]; then
  echo "❌ Node.js 版本过低，需要 >= 18.0.0"
  exit 1
fi

# 创建必要目录
mkdir -p data
mkdir -p uploads
mkdir -p logs
touch uploads/.gitkeep

# 安装依赖
echo "📦 安装依赖..."
npm install --production

# 数据库迁移
echo "🗄️  数据库迁移..."
npm run db:migrate

# 初始化示例数据
echo "🌱 初始化示例数据..."
npm run db:seed

# 启动服务
echo "🚀 启动服务..."
npm start
