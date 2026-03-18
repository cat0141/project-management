const express = require('express');
const router = express.Router();
const { CodeFile } = require('../models');
const fs = require('fs').promises;
const path = require('path');

// GET /api/code/files - 获取代码文件列表
router.get('/files', async (req, res, next) => {
  try {
    const { projectId, folder } = req.query;
    
    const where = {};
    if (projectId) where.projectId = projectId;
    if (folder) where.folder = folder;
    
    const files = await CodeFile.findAll({
      where,
      order: [['name', 'ASC']],
      attributes: ['id', 'name', 'path', 'type', 'size', 'folder'],
    });
    
    res.json({ success: true, data: files });
  } catch (error) {
    next(error);
  }
});

// GET /api/code/files/:id/content - 获取文件内容
router.get('/files/:id/content', async (req, res, next) => {
  try {
    const file = await CodeFile.findByPk(req.params.id);
    
    if (!file) {
      return res.status(404).json({ error: '文件不存在' });
    }
    
    // 如果有缓存内容，直接返回
    if (file.content) {
      return res.json({ success: true, data: { content: file.content } });
    }
    
    // 否则从文件系统读取
    try {
      const content = await fs.readFile(file.path, 'utf-8');
      res.json({ success: true, data: { content } });
    } catch (error) {
      res.status(404).json({ error: '文件读取失败' });
    }
  } catch (error) {
    next(error);
  }
});

module.exports = router;
