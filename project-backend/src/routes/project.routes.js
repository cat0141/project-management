const express = require('express');
const router = express.Router();
const { Project, Document, CodeFile } = require('../models');
const { body, query, param, validationResult } = require('express-validator');
const { v4: uuidv4 } = require('uuid');

// 验证中间件
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: '验证失败', 
      details: errors.array() 
    });
  }
  next();
};

const fs = require('fs').promises;
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// 数据库连接
const dbPath = path.join(__dirname, '../../data/projects.db');
const db = new sqlite3.Database(dbPath);

// GET /api/projects - 获取项目列表
router.get('/', async (req, res, next) => {
  try {
    const { status, type, page = 1, limit = 100 } = req.query;
    
    const where = {};
    if (status) where.status = status;
    if (type) where.type = type;
    where.isPublic = true;
    
    const offset = (page - 1) * limit;
    
    const { count, rows } = await Project.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [
        {
          model: Document,
          as: 'documents',
          attributes: ['id', 'name', 'type', 'folder', 'path', 'url'],
        },
      ],
    });
    
    // 从数据库读取每个项目的子文件夹
    for (const project of rows) {
      const subFolders = [];
      
      if (project.id) {
        try {
          // 查询该项目下的文件夹类型文档
          // 查询项目的直接子文件夹（只返回深度 = projectDepth + 1 的）
          const projectPath = project.path.endsWith('/') ? project.path : project.path + '/';
          const projectDepth = (projectPath.match(/\//g) || []).length;
          
          const allFolders = await new Promise((resolve, reject) => {
            db.all('SELECT * FROM documents WHERE projectId = ? AND type = ?',
              [project.id, 'folder'],
              (err, rows) => {
                if (err) reject(err);
                else resolve(rows || []);
              }
            );
          });
          
          // 只保留直接子文件夹
          const directFolders = allFolders.filter(f => {
            const fPath = f.path.endsWith('/') ? f.path : f.path + '/';
            const fDepth = (fPath.match(/\//g) || []).length;
            return fDepth === projectDepth + 1;
          });
          
          // 查询每个直接子文件夹的文档数
          for (const folder of directFolders) {
            let fileCount = 0;
            try {
              const folderPath = folder.path.endsWith('/') ? folder.path : folder.path + '/';
              
              const docs = await new Promise((resolve, reject) => {
                db.all('SELECT id FROM documents WHERE path LIKE ? AND type != ? AND path != ?',
                  [folderPath + '%', 'folder', folderPath],
                  (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows);
                  }
                );
              });
              fileCount = docs ? docs.length : 0;
            } catch (error) {
              console.error(`查询子文件夹 ${folder.name} 文档数失败:`, error.message);
            }
            
            subFolders.push({
              id: folder.id,
              name: folder.name,
              path: folder.path,
              count: fileCount
            });
          }
        } catch (error) {
          console.error(`查询项目 ${project.name} 子文件夹失败:`, error.message);
        }
        
        project.dataValues.subFolders = subFolders;
      }
    }
    
    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error('获取项目列表失败:', error);
    next(error);
  }
});

// GET /api/projects/:id - 获取单个项目
router.get('/:id',
  param('id').isUUID(),
  validate,
  async (req, res, next) => {
    try {
      const project = await Project.findByPk(req.params.id, {
        include: [
          {
            model: Document,
            as: 'documents',
            attributes: ['id', 'name', 'path', 'type', 'folder', 'size'],
          },
          {
            model: CodeFile,
            as: 'codeFiles',
            attributes: ['id', 'name', 'path', 'type', 'folder', 'size'],
          },
        ],
      });
      
      if (!project) {
        return res.status(404).json({ error: '项目不存在' });
      }
      
      res.json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/projects - 创建项目
router.post('/',
  body('name').notEmpty().withMessage('项目名称不能为空'),
  body('name').isLength({ max: 100 }).withMessage('项目名称不能超过 100 字符'),
  validate,
  async (req, res, next) => {
    try {
      const project = await Project.create({
        id: uuidv4(),
        ...req.body,
        isPublic: req.body.isPublic !== undefined ? req.body.isPublic : true,
      });
      
      res.status(201).json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  }
);

// PUT /api/projects/:id - 更新项目
router.put('/:id',
  param('id').isUUID(),
  validate,
  async (req, res, next) => {
    try {
      const project = await Project.findByPk(req.params.id);
      
      if (!project) {
        return res.status(404).json({ error: '项目不存在' });
      }
      
      await project.update(req.body);
      
      res.json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/projects/:id - 删除项目
router.delete('/:id',
  param('id').isUUID(),
  validate,
  async (req, res, next) => {
    try {
      const project = await Project.findByPk(req.params.id);
      
      if (!project) {
        return res.status(404).json({ error: '项目不存在' });
      }
      
      await project.destroy();
      
      res.json({ success: true, message: '项目已删除' });
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/projects/stats/overview - 获取统计信息
router.get('/stats/overview', async (req, res, next) => {
  try {
    const total = await Project.count();
    const running = await Project.count({ where: { status: 'running' } });
    const stopped = await Project.count({ where: { status: 'stopped' } });
    const web = await Project.count({ where: { type: 'web' } });
    const skill = await Project.count({ where: { type: 'skill' } });
    
    res.json({
      success: true,
      data: {
        total,
        running,
        stopped,
        byType: { web, skill },
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
