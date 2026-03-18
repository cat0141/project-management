const sequelize = require('../database');
const { Document } = require('../models');

async function fixDocuments() {
  try {
    console.log('🔧 开始修复文档数据...');
    
    // 获取所有项目
    const { Project } = require('../models');
    const projects = await Project.findAll();
    
    const documentsToAdd = [];
    
    // 为每个项目添加更多文档
    for (const project of projects) {
      if (project.name.includes('小云记账报税')) {
        documentsToAdd.push(
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: '项目 README',
            path: '/淘宝 AI 大赛/小云记账报税 - 落地页/site/README.html',
            type: 'html',
            folder: 'xiaoyun',
            size: 3650,
            isPublic: true,
          },
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: '项目首页',
            path: '/淘宝 AI 大赛/小云记账报税 - 落地页/site/index.html',
            type: 'html',
            folder: 'xiaoyun',
            size: 527,
            isPublic: true,
          }
        );
      } else if (project.name.includes('项目发布平台')) {
        documentsToAdd.push(
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: 'README',
            path: '/工作复盘/README.html',
            type: 'html',
            folder: 'work-review',
            size: 1285,
            isPublic: true,
          },
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: '项目状态',
            path: '/工作复盘/项目状态.html',
            type: 'html',
            folder: 'work-review',
            size: 890,
            isPublic: true,
          },
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: '发布问题复盘',
            path: '/工作复盘/2026-03-16_小云记账报税落地页发布问题复盘.html',
            type: 'html',
            folder: 'work-review',
            size: 1522,
            isPublic: true,
          }
        );
      } else if (project.name.includes('淘宝 AI 大赛')) {
        documentsToAdd.push(
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: '02-营销活动',
            path: '/taobao/02-activity-chat.html',
            type: 'html',
            folder: 'taobao',
            size: 18205,
            isPublic: true,
          },
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: '03-财务发票',
            path: '/taobao/03-invoice-chat.html',
            type: 'html',
            folder: 'taobao',
            size: 17689,
            isPublic: true,
          },
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: '04-商品管理',
            path: '/taobao/04-product-chat.html',
            type: 'html',
            folder: 'taobao',
            size: 18677,
            isPublic: true,
          },
          {
            id: require('uuid').v4(),
            projectId: project.id,
            name: '05-广告投放',
            path: '/taobao/05-ads-chat.html',
            type: 'html',
            folder: 'taobao',
            size: 18321,
            isPublic: true,
          }
        );
      }
    }
    
    if (documentsToAdd.length > 0) {
      await Document.bulkCreate(documentsToAdd);
      console.log(`✅ 已添加 ${documentsToAdd.length} 个文档`);
    } else {
      console.log('ℹ️ 无需添加文档');
    }
    
    // 显示当前文档统计
    const stats = await Document.count({
      group: 'projectId',
    });
    
    console.log('📊 当前文档统计:');
    for (const project of projects) {
      const count = await Document.count({ where: { projectId: project.id } });
      console.log(`  - ${project.name}: ${count} 个文档`);
    }
    
  } catch (error) {
    console.error('❌ 修复失败:', error);
    process.exit(1);
  }
}

fixDocuments();
