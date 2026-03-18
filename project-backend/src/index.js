const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: false, // 不使用默认值，完全自定义
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https:"], // 允许内联脚本和 HTTPS CDN
      scriptSrcElem: ["'self'", "'unsafe-inline'", "https:"], // 允许外部脚本标签和内联
      scriptSrcAttr: ["'unsafe-inline'"], // 允许内联事件处理器
      styleSrc: ["'self'", "'unsafe-inline'", "https:"], // 允许内联样式
      styleSrcElem: ["'self'", "'unsafe-inline'", "https:"], // 允许外部样式表
      imgSrc: ["'self'", "data:", "https:"],
      fontSrc: ["'self'", "https:", "data:"],
      connectSrc: ["'self'", "http:", "https:"], // 允许 HTTP 和 HTTPS API
      frameAncestors: ["'self'"],
      baseUri: ["'self'"],
      formAction: ["'self'"],
      objectSrc: ["'none'"],
      // 不添加 upgradeInsecureRequests - 服务器没有 HTTPS 证书
    },
  },
})); // 安全头
app.use(cors()); // 跨域
app.use(compression()); // Gzip 压缩
app.use(morgan('combined')); // HTTP 日志
app.use(express.json()); // JSON 解析
app.use(express.urlencoded({ extended: true })); // URL 编码解析

// 静态文件服务（前端页面）
app.use(express.static(path.join(__dirname, '../../')));

// API 路由
const projectRoutes = require('./routes/project.routes');
const documentRoutes = require('./routes/document.routes');
const codeRoutes = require('./routes/code.routes');
const repoRoutes = require('./routes/repo.routes');

app.use('/api/projects', projectRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/code', codeRoutes);
app.use('/api/repos', repoRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found', 
    message: '请求的资源不存在' 
  });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error('错误:', err);
  res.status(err.status || 500).json({
    error: err.message || '服务器内部错误',
  });
});

// 启动服务器（强制监听 IPv4）
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║  🚀 项目管理系统后端已启动                     ║
╠═══════════════════════════════════════════════╣
║  📡 端口：${PORT}                                ║
║  🌍 地址：0.0.0.0 (所有网络接口)              ║
║  🌍 环境：${process.env.NODE_ENV || 'development'}                          ║
║  📊 数据库：SQLite                            ║
║  🔗 API: http://120.26.127.160:${PORT}/api     ║
║  🏠 前端：http://120.26.127.160:8080          ║
╚═══════════════════════════════════════════════╝
  `);
});

module.exports = app;
