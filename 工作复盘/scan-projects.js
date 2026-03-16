#!/usr/bin/env node

/**
 * 项目扫描工具
 * 自动扫描工作区项目，生成 projects.json
 * 
 * 用法：node scan-projects.js
 */

const fs = require('fs');
const path = require('path');

const WORKSPACE = '/root/.openclaw/workspace';
const OUTPUT_FILE = path.join(WORKSPACE, '工作复盘', 'projects.json');

// 项目配置（手动维护的项目信息）
const MANUAL_PROJECTS = [
  {
    id: 1,
    name: "小云记账报税落地页",
    description: "云帐房超级 AI 项目 - 智能财税自动化产品营销页面",
    category: "云帐房超级 AI 项目",
    port: 5173,
    path: "/root/.openclaw/workspace/淘宝 AI 大赛/小云记账报税 - 落地页/site",
    tags: ["React", "Vite", "Tailwind", "营销页面"]
  },
  {
    id: 2,
    name: "项目发布平台",
    description: "统一管理所有项目的平台页面，新项目自动显示在最上面",
    category: "基础设施",
    port: 8080,
    path: "/root/.openclaw/workspace/工作复盘",
    tags: ["HTML", "项目管理", "平台"]
  },
  {
    id: 3,
    name: "淘宝 AI 大赛 - 云帐房 AI 原型",
    description: "淘宝 AI 大赛参赛作品 - 云帐房超级 AI 原型设计（5 个核心功能页面）",
    category: "淘宝 AI 大赛",
    port: 9000,
    path: "/root/.openclaw/workspace/店小秘演示系统/原型设计稿",
    tags: ["HTML", "原型设计", "AI 对话", "淘宝 AI 大赛"],
    pages: [
      {"name": "导航首页", "url": "/index.html"},
      {"name": "01-首页功能", "url": "/01-home-chat.html"},
      {"name": "02-营销活动", "url": "/02-activity-chat.html"},
      {"name": "03-财务发票", "url": "/03-invoice-chat.html"},
      {"name": "04-商品管理", "url": "/04-product-chat.html"},
      {"name": "05-广告投放", "url": "/05-ads-chat.html"}
    ]
  }
];

// 检查端口是否被占用
function checkPort(port) {
  return new Promise((resolve) => {
    const { exec } = require('child_process');
    exec(`lsof -ti:${port}`, (error, stdout) => {
      if (error) {
        resolve(false); // 端口未被占用
      } else {
        resolve(stdout.trim() !== ''); // 端口被占用
      }
    });
  });
}

// 检查项目是否运行
async function checkProjectStatus(project) {
  if (!project.port) return 'unknown';
  
  const isRunning = await checkPort(project.port);
  return isRunning ? 'running' : 'stopped';
}

// 获取项目创建时间
function getProjectCreatedAt(projectPath) {
  try {
    const stats = fs.statSync(projectPath);
    return stats.birthtime.toISOString();
  } catch (error) {
    return new Date().toISOString();
  }
}

// 扫描项目目录
function scanProjectDirectories() {
  const projects = [];
  
  // 常见项目目录
  const projectDirs = [
    '淘宝 AI 大赛',
    '云帐房超级 AI 项目',
    '店小秘演示系统',
    'AI',
    '大赛',
    '淘宝'
  ];
  
  projectDirs.forEach(dir => {
    const dirPath = path.join(WORKSPACE, dir);
    if (fs.existsSync(dirPath)) {
      const stats = fs.statSync(dirPath);
      if (stats.isDirectory()) {
        console.log(`📁 发现项目目录：${dir}`);
      }
    }
  });
  
  return projects;
}

// 生成项目数据
async function generateProjectsData() {
  console.log('🔍 开始扫描项目...\n');
  
  // 扫描项目目录
  scanProjectDirectories();
  
  // 处理手动配置的项目
  const projects = [];
  
  for (const project of MANUAL_PROJECTS) {
    console.log(`\n📦 检查项目：${project.name}`);
    
    // 检查项目状态
    const status = await checkProjectStatus(project);
    console.log(`   状态：${status === 'running' ? '🟢 运行中' : '🔴 已停止'} (端口 ${project.port})`);
    
    // 生成项目数据
    const projectData = {
      ...project,
      status: status,
      url: status === 'running' ? `https://${project.name.toLowerCase().replace(/\s+/g, '-')}.trycloudflare.com` : null,
      localUrl: `http://localhost:${project.port}`,
      createdAt: getProjectCreatedAt(project.path),
      startedAt: status === 'running' ? new Date().toISOString() : null
    };
    
    projects.push(projectData);
  }
  
  // 写入文件
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(projects, null, 2));
  console.log(`\n✅ 项目数据已更新：${OUTPUT_FILE}`);
  console.log(`📊 共扫描 ${projects.length} 个项目\n`);
  
  // 打印摘要
  console.log('📋 项目状态摘要:');
  console.log('='.repeat(50));
  projects.forEach(p => {
    const statusIcon = p.status === 'running' ? '🟢' : '🔴';
    console.log(`${statusIcon} ${p.name} (端口 ${p.port})`);
  });
  console.log('='.repeat(50));
}

// 运行
generateProjectsData().catch(console.error);
