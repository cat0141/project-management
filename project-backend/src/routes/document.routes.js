const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');
const multer = require('multer');
const sqlite3 = require('sqlite3').verbose();

// 数据库连接
const dbPath = path.join(__dirname, '../../data/projects.db');
const db = new sqlite3.Database(dbPath);

// 配置文件上传
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads');
    try {
      await fs.mkdir(uploadDir, { recursive: true });
      cb(null, uploadDir);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// 文档配置
const documentConfig = {
  folders: [
    {
      id: 'project-management',
      name: '项目管理',
      type: 'local',
      path: '/root/.openclaw/workspace/项目管理/'
    },
    {
      id: 'gaode-cooperation',
      name: '高德合作项目',
      type: 'local',
      path: '/root/.openclaw/workspace/项目管理/高德合作项目/'
    },
    {
      id: 'work-review',
      name: '工作复盘',
      type: 'local',
      path: '/root/.openclaw/workspace/工作复盘/'
    },
    {
      id: 'taobao-ai',
      name: '淘宝 AI 大赛',
      type: 'local',
      path: '/root/.openclaw/workspace/淘宝 AI 大赛/'
    }
  ],
  links: [
    {
      id: 'link-1',
      name: '产品创新性说明',
      type: 'link',
      url: 'https://wcncdsbf752u.feishu.cn/file/ElRobGjVAoZf8yxWatBcG3qznpe',
      folder: 'project-management'
    },
    {
      id: 'link-2',
      name: '部署问题总结',
      type: 'link',
      url: 'https://wcncdsbf752u.feishu.cn/file/MuE4bn7Gfo4VYLxFH1ncQuh9niJ',
      folder: 'work-review'
    }
  ]
};

// 获取文件夹列表
router.get('/folders', async (req, res) => {
  try {
    const folders = documentConfig.folders.map(folder => ({
      id: folder.id,
      name: folder.name,
      type: folder.type
    }));
    
    res.json({ success: true, data: folders });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取文档列表（支持子文件夹）
router.get('/documents', async (req, res) => {
  try {
    const { folder, subFolder } = req.query;
    let documents = [];
    let subFolders = [];
    
    // 从数据库读取文档
    let folderDoc = null;
    if (subFolder) {
      // 查询子文件夹路径
      folderDoc = await new Promise((resolve, reject) => {
        db.get('SELECT path FROM documents WHERE id = ? AND type = ?', [subFolder, 'folder'], (err, row) => {
          if (err) reject(err);
          else resolve(row);
        });
      });
      
      if (folderDoc) {
        const folderPath = folderDoc.path.endsWith('/') ? folderDoc.path : folderDoc.path + '/';
        const parentDepth = (folderPath.match(/\//g) || []).length;
        
        // 查询该文件夹下的所有文档（包括链接）
        const allDocs = await new Promise((resolve, reject) => {
          db.all('SELECT * FROM documents WHERE path LIKE ? AND type != ? AND path != ?', 
            [folderPath + '%', 'folder', folderPath], 
            (err, rows) => {
              if (err) reject(err);
              else resolve(rows);
            }
          );
        });
        
        // 只保留直接子文件夹的文档（深度 = parentDepth + 1）
        const directDocs = allDocs.filter(doc => {
          const docPath = doc.path;
          const docDepth = (docPath.match(/\//g) || []).length;
          // 文档应该在当前文件夹下，且不在更深的子文件夹中
          return docDepth === parentDepth + 1;
        });
        
        // 转换为 API 格式
        documents = directDocs.map(doc => ({
          id: doc.id,
          name: doc.name,
          type: doc.type === 'link' ? 'link' : getExtension(doc.name),
          size: doc.size || '-',
          date: doc.createdAt ? doc.createdAt.split('T')[0] : '-',
          url: doc.type === 'link' ? doc.path : doc.path.replace('/root/.openclaw/workspace/', '/'),
          source: 'database',
          isFolder: false
        }));
      }
    }
    
    // 查询当前文件夹下的直接子文件夹
    if (subFolder && folderDoc) {
      const folderPath = folderDoc.path.endsWith('/') ? folderDoc.path : folderDoc.path + '/';
      const parentDepth = (folderPath.match(/\//g) || []).length;
      
      const childFolders = await new Promise((resolve, reject) => {
        db.all('SELECT * FROM documents WHERE path LIKE ? AND type = ?', 
          [folderPath + '%', 'folder'], 
          (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
          }
        );
      });
      
      // 只返回直接子文件夹（深度 = parentDepth + 1）
      subFolders = childFolders.filter(f => {
        const fPath = f.path.endsWith('/') ? f.path : f.path + '/';
        const fDepth = (fPath.match(/\//g) || []).length;
        return fDepth === parentDepth + 1;
      }).map(f => ({
        id: f.id,
        name: f.name,
        path: f.path,
        type: 'folder',
        isFolder: true
      }));
    }
    
    res.json({ 
      success: true, 
      data: documents,
      subFolders: subFolders
    });
  } catch (error) {
    console.error('获取文档列表失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 上传文件
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: '未选择文件' });
    }
    
    const { folder, folderPath } = req.body;
    
    // 确定上传路径
    let uploadPath = path.join(__dirname, '../../uploads');
    let dbFolderPath = folderPath || '';
    
    // 如果指定了 folderPath，保存到指定文件夹
    if (folderPath) {
      uploadPath = folderPath;
      await fs.mkdir(uploadPath, { recursive: true });
    }
    
    // 移动文件到目标路径 - 修复文件名乱码问题
    // 使用 Buffer 处理中文文件名，避免乱码
    const originalName = Buffer.from(req.file.originalname, 'latin1').toString('utf8');
    const safeName = originalName.replace(/[^\w一-龥\.]/g, '_'); // 只保留中文、英文、数字和点
    const destPath = path.join(uploadPath, safeName);
    await fs.rename(req.file.path, destPath);
    
    // 获取项目 ID
    let projectId = null;
    if (folderPath) {
      const folderDoc = await new Promise((resolve, reject) => {
        db.get('SELECT projectId FROM documents WHERE path = ? OR path = ?',
          [folderPath, folderPath.endsWith('/') ? folderPath.slice(0, -1) : folderPath],
          (err, row) => {
            if (err) reject(err);
            else resolve(row);
          }
        );
      });
      if (folderDoc) {
        projectId = folderDoc.projectId;
      }
    }
    
    // 写入数据库
    const fileId = 'doc-' + Date.now() + '-' + Math.random().toString(36).substr(2, 8);
    const fileExt = getExtension(req.file.originalname);
    
    await db.run(
      `INSERT INTO documents (id, projectId, name, path, type, size, folder, isPublic, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1, datetime('now'), datetime('now'))`,
      [fileId, projectId, safeName, destPath, fileExt, req.file.size, folder || '']
    );
    
    console.log(`文件上传成功：${req.file.originalname} (${destPath})`);
    
    const fileInfo = {
      id: fileId,
      name: req.file.originalname,
      type: fileExt,
      size: formatSize(req.file.size),
      date: new Date().toISOString().split('T')[0],
      url: '/' + req.file.originalname,
      source: 'upload',
      folder: folder || '',
      path: destPath
    };
    
    res.json({ success: true, data: fileInfo });
  } catch (error) {
    console.error('文件上传失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 添加外部链接
router.post('/link', async (req, res) => {
  try {
    const { name, url, folder } = req.body;
    
    if (!name || !url) {
      return res.status(400).json({ success: false, error: '名称和链接不能为空' });
    }
    
    const newLink = {
      id: 'link-' + Date.now(),
      name,
      type: 'link',
      url,
      folder: folder || 'project-management'
    };
    
    documentConfig.links.push(newLink);
    
    res.json({ success: true, data: newLink });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 创建子文件夹
router.post('/folder', async (req, res) => {
  try {
    const { name, parent, parentPath } = req.body;
    
    if (!name) {
      return res.status(400).json({ success: false, error: '文件夹名称不能为空' });
    }
    
    let finalParentPath = parentPath;
    let projectId = null;
    
    // 如果传递了 parentPath，直接使用（优先）
    if (finalParentPath) {
      console.log(`使用传递的 parentPath: ${finalParentPath}`);
      
      // 从 parentPath 提取 projectId
      const folderDoc = await new Promise((resolve, reject) => {
        db.get('SELECT projectId FROM documents WHERE path = ? OR path = ?', 
          [finalParentPath, finalParentPath.endsWith('/') ? finalParentPath.slice(0, -1) : finalParentPath],
          (err, row) => {
            if (err) reject(err);
            else resolve(row);
          }
        );
      });
      if (folderDoc && folderDoc.projectId) {
        projectId = folderDoc.projectId;
      }
    } else {
      // 先从 projects 表查找父项目（通过 ID 或名称）
      const project = await new Promise((resolve, reject) => {
        db.get('SELECT id, path, name FROM projects WHERE id = ? OR name = ?', [parent, parent], (err, row) => {
          if (err) reject(err);
          else resolve(row);
        });
      });
      
      if (project) {
        finalParentPath = project.path;
        projectId = project.id;
        console.log(`找到父项目：${project.name} (${finalParentPath})`);
      }
      
      // 如果没有找到项目，查找父文件夹
      if (!finalParentPath) {
        const parentFolder = await new Promise((resolve, reject) => {
          db.get('SELECT path, projectId FROM documents WHERE id = ? AND type = ?', [parent, 'folder'], (err, row) => {
            if (err) reject(err);
            else resolve(row);
          });
        });
        
        if (parentFolder) {
          finalParentPath = parentFolder.path;
          projectId = parentFolder.projectId;
          console.log(`找到父文件夹：${finalParentPath}`);
        }
      }
      
      // 如果还是没有找到，默认到项目管理
      if (!finalParentPath) {
        finalParentPath = '/root/.openclaw/workspace/项目管理/';
        const defaultProject = await new Promise((resolve, reject) => {
          db.get('SELECT id FROM projects WHERE path = ?', ['/root/.openclaw/workspace/项目管理'], (err, row) => {
            if (err) reject(err);
            else resolve(row);
          });
        });
        if (defaultProject) {
          projectId = defaultProject.id;
        }
        console.log(`使用默认路径：${finalParentPath}`);
      }
    }
    
    // 创建子文件夹
    const subFolderPath = path.join(finalParentPath, name);
    await fs.mkdir(subFolderPath, { recursive: true });
    
    // 写入数据库
    const folderId = 'folder-' + Date.now() + '-' + Math.random().toString(36).substr(2, 8);
    // folder 字段应该设置为父文件夹名
    let parentFolderName;
    if (parentPath) {
      // 有 parentPath，从路径中提取父文件夹名
      parentFolderName = path.basename(parentPath);
    } else if (finalParentPath) {
      // 从 finalParentPath 提取父文件夹名
      parentFolderName = path.basename(finalParentPath);
    } else {
      // 其他情况，使用 parent 参数
      parentFolderName = parent;
    }
    
    await db.run(
      `INSERT INTO documents (id, projectId, name, path, type, size, folder, isPublic, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, 'folder', 0, ?, 1, datetime('now'), datetime('now'))`,
      [folderId, projectId, name, subFolderPath, parentFolderName]
    );
    
    console.log(`创建子文件夹并写入数据库：${name} (${subFolderPath}), 父文件夹：${parentFolderName}`);
    
    res.json({ 
      success: true, 
      data: { 
        id: folderId, 
        name, 
        path: subFolderPath,
        parent,
        type: 'folder'
      } 
    });
  } catch (error) {
    console.error('创建文件夹失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});


// 删除文档或文件夹
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // 先从数据库查询文件或文件夹信息
    const doc = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM documents WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    
    if (!doc) {
      return res.status(404).json({ success: false, error: '文件/文件夹不存在' });
    }
    
    // 检查是否是项目根文件夹（不能删除）
    const project = await new Promise((resolve, reject) => {
      db.get('SELECT id FROM projects WHERE path = ? OR path = ?', 
        [doc.path, doc.path.endsWith('/') ? doc.path.slice(0, -1) : doc.path],
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });
    
    if (project) {
      return res.status(400).json({ success: false, error: '不能删除项目根文件夹' });
    }
    
    // 删除物理文件或文件夹
    try {
      if (doc.type === 'folder') {
        // 删除空文件夹
        await fs.rmdir(doc.path);
        console.log(`删除文件夹：${doc.path}`);
      } else {
        // 删除文件
        await fs.unlink(doc.path);
        console.log(`删除文件：${doc.path}`);
      }
    } catch (error) {
      console.error(`删除物理文件失败：${error.message}`);
      // 继续删除数据库记录
    }
    
    // 从数据库删除
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM documents WHERE id = ?', [id], function(err) {
        if (err) reject(err);
        else resolve();
      });
    });
    
    console.log(`删除成功：${doc.name} (${id})`);
    
    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    console.error('删除失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});



// 辅助函数：扫描本地文件夹
async function scanLocalFolder(folderPath) {
  const files = [];
  try {
    const entries = await fs.readdir(folderPath, { withFileTypes: true });
    
    for (const entry of entries) {
      if (entry.isFile() && !entry.name.startsWith('.')) {
        const filePath = path.join(folderPath, entry.name);
        const stats = await fs.stat(filePath);
        
        files.push({
          id: 'local-' + Date.now() + '-' + entry.name,
          name: entry.name,
          type: getExtension(entry.name),
          size: formatSize(stats.size),
          date: stats.mtime.toISOString().split('T')[0],
          url: getLocalFileUrl(folderPath, entry.name),
          source: 'local'
        });
      }
    }
  } catch (error) {
    console.error('扫描文件夹失败:', error);
  }
  
  return files;
}

// 辅助函数：获取文件扩展名
function getExtension(filename) {
  const ext = path.extname(filename).toLowerCase();
  const extMap = {
    '.md': 'md',
    '.markdown': 'md',
    '.html': 'html',
    '.htm': 'html',
    '.pdf': 'pdf',
    '.doc': 'doc',
    '.docx': 'docx',
    '.xls': 'xls',
    '.xlsx': 'xlsx',
    '.ppt': 'ppt',
    '.pptx': 'pptx',
    '.txt': 'txt',
    '.jpg': 'jpg',
    '.jpeg': 'jpg',
    '.png': 'png',
    '.gif': 'gif'
  };
  return extMap[ext] || 'file';
}

// 辅助函数：格式化文件大小
function formatSize(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// 辅助函数：获取本地文件 URL
function getLocalFileUrl(folderPath, filename) {
  // 直接通过 80 端口访问，不使用子路径
  // Nginx 会代理到对应的本地文件夹
  const urlMap = {
    '/root/.openclaw/workspace/项目管理/': '/项目管理/',
    '/root/.openclaw/workspace/工作复盘/': '/工作复盘/',
    '/root/.openclaw/workspace/淘宝 AI 大赛/': '/淘宝 AI 大赛/'
  };
  
  const baseUrl = urlMap[folderPath] || '/';
  return baseUrl + filename;
}

module.exports = router;
