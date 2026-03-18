const sequelize = require('../database');
const { Project, Document, CodeFile } = require('../models');

async function seed() {
  try {
    console.log('🌱 开始初始化示例数据...');
    
    // 创建示例项目
    const projects = await Project.bulkCreate([
      {
        name: '项目发布平台',
        description: '统一管理所有项目的平台页面，新项目自动显示在最上面，支持文档查看和项目状态追踪。',
        type: 'web',
        status: 'running',
        port: 8080,
        accessUrl: 'http://120.26.127.160:8080/',
        localUrl: 'http://localhost:8080/',
        path: '/root/.openclaw/workspace/工作复盘',
        stars: 3,
        forks: 0,
        watchers: 12,
        isPublic: true,
      },
      {
        name: '小云记账报税',
        description: '云帐房超级 AI 项目 - 智能财税自动化产品营销页面。基于 React + Vite + Tailwind CSS 构建。',
        type: 'web',
        status: 'running',
        port: 5173,
        accessUrl: 'http://120.26.127.160:8080/xiaoyun-project/',
        localUrl: 'http://localhost:5173/',
        path: '/root/.openclaw/workspace/淘宝 AI 大赛/小云记账报税 - 落地页/site',
        stars: 5,
        forks: 1,
        watchers: 8,
        isPublic: true,
      },
      {
        name: '淘宝 AI 大赛 - 云帐房 AI 原型',
        description: '淘宝 AI 大赛参赛作品 - 云帐房超级 AI 原型设计。包含 5 个核心功能页面的完整对话式交互。',
        type: 'web',
        status: 'running',
        port: 9000,
        accessUrl: 'http://120.26.127.160:8080/taobao/',
        localUrl: 'http://localhost:9000/',
        path: '/root/.openclaw/workspace/店小秘演示系统/原型设计稿',
        stars: 8,
        forks: 2,
        watchers: 15,
        isPublic: true,
      },
    ]);
    
    console.log(`✅ 已创建 ${projects.length} 个项目`);
    
    // 创建示例文档
    const documents = await Document.bulkCreate([
      {
        projectId: projects[0].id,
        name: '项目管理使用指南',
        path: '/工作复盘/项目管理使用指南.html',
        type: 'html',
        folder: 'work-review',
        isPublic: true,
      },
      {
        projectId: projects[1].id,
        name: '设计文档',
        path: '/淘宝 AI 大赛/小云记账报税 - 落地页设计分析.html',
        type: 'html',
        folder: 'xiaoyun',
        isPublic: true,
      },
      {
        projectId: projects[2].id,
        name: '01-首页功能',
        path: '/taobao/01-home-chat.html',
        type: 'html',
        folder: 'taobao',
        isPublic: true,
      },
    ]);
    
    console.log(`✅ 已创建 ${documents.length} 个文档`);
    
    console.log('🎉 示例数据初始化完成');
  } catch (error) {
    console.error('❌ 示例数据初始化失败:', error);
    process.exit(1);
  }
}

seed();
