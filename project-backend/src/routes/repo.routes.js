const express = require('express');
const router = express.Router();
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs').promises;

// 执行 Git 命令
function execGit(repoPath, command) {
  return new Promise((resolve, reject) => {
    exec(`cd "${repoPath}" && git ${command}`, (error, stdout, stderr) => {
      if (error) {
        reject(error);
      } else {
        resolve(stdout.trim());
      }
    });
  });
}

// GET /api/repos - 获取所有代码仓库
router.get('/', async (req, res) => {
  try {
    // 从项目 API 获取所有有 codePath 的项目
    const projectsResponse = await fetch('http://localhost:8080/api/projects?limit=100');
    const projectsResult = await projectsResponse.json();
    
    const repos = [];
    
    for (const project of projectsResult.data) {
      if (project.path) {
        try {
          // 检查是否是 Git 仓库
          const gitDir = path.join(project.path, '.git');
          await fs.access(gitDir);
          
          // 是 Git 仓库，获取 Git 信息
          let branch = 'main';
          let lastCommit = 'No commits';
          
          try {
            branch = await execGit(project.path, 'branch --show-current');
            lastCommit = await execGit(project.path, 'log --oneline -1');
          } catch (gitError) {
            console.log(`项目 ${project.name} Git 命令执行失败：`, gitError.message);
          }
          
          // 生成 GitHub 仓库名称
          const repoNameMap = {
            '01-每日复盘': '01-daily-review',
            '04-税法知识': '04-tax-law',
            '05-质量体系': '05-quality-system',
            '06-文档规范': '06-doc-standard',
            'AI 会计师': 'ai-accountant',
            '快计师产品分析': 'kjs-product-analysis',
            '页面设计思路': 'page-design',
            '高德合作项目': 'amap-coop',
            '十角兽 - 淘宝服务商入驻申请': 'shijiaoshou-taobao',
            '2026 淘宝 AI 大赛': 'taobao-ai-2026'
          };
          
          const githubRepoName = repoNameMap[project.name] || project.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
          const githubUrl = `https://github.com/cat0141/${githubRepoName}`;
          
          repos.push({
            id: project.id,
            name: project.name,
            path: project.path,
            isGit: true,
            branch: branch || 'main',
            lastCommit: lastCommit || 'No commits',
            accessUrl: project.accessUrl,
            githubUrl: githubUrl
          });
        } catch (error) {
          console.error(`检查项目 ${project.name} 失败:`, error);
        }
      }
    }
    
    res.json({ success: true, data: repos });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/repos/:id - 获取仓库详情
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // 获取项目信息
    const projectsResponse = await fetch('http://localhost:8080/api/projects');
    const projectsResult = await projectsResponse.json();
    const project = projectsResult.data.find(p => p.id === id);
    
    if (!project || !project.path) {
      return res.status(404).json({ success: false, error: '项目不存在' });
    }
    
    // 检查是否是 Git 仓库
    const gitDir = path.join(project.path, '.git');
    let repoInfo = {
      id: project.id,
      name: project.name,
      path: project.path,
      accessUrl: project.accessUrl
    };
    
    try {
      await fs.access(gitDir);
      
      // 获取 Git 信息
      const branch = await execGit(project.path, 'branch --show-current');
      const log = await execGit(project.path, 'log --oneline -5');
      const status = await execGit(project.path, 'status --short');
      
      repoInfo = {
        ...repoInfo,
        isGit: true,
        branch: branch || 'main',
        lastCommits: log.split('\n').filter(l => l),
        hasChanges: status.length > 0
      };
    } catch {
      repoInfo.isGit = false;
    }
    
    res.json({ success: true, data: repoInfo });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/repos/:id/init - 初始化 Git 仓库
router.post('/:id/init', async (req, res) => {
  try {
    const { id } = req.params;
    
    // 获取项目信息
    const projectsResponse = await fetch('http://localhost:8080/api/projects');
    const projectsResult = await projectsResponse.json();
    const project = projectsResult.data.find(p => p.id === id);
    
    if (!project || !project.path) {
      return res.status(404).json({ success: false, error: '项目不存在' });
    }
    
    // 初始化 Git
    await execGit(project.path, 'init');
    await execGit(project.path, 'add .');
    await execGit(project.path, 'commit -m "Initial commit"');
    
    res.json({ success: true, message: 'Git 仓库初始化成功' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/repos/:id/commit - 提交代码
router.post('/:id/commit', async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;
    
    // 获取项目信息
    const projectsResponse = await fetch('http://localhost:8080/api/projects');
    const projectsResult = await projectsResponse.json();
    const project = projectsResult.data.find(p => p.id === id);
    
    if (!project || !project.path) {
      return res.status(404).json({ success: false, error: '项目不存在' });
    }
    
    // 提交代码
    await execGit(project.path, 'add .');
    await execGit(project.path, `commit -m "${message}"`);
    
    res.json({ success: true, message: '代码提交成功' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/repos/:id/log - 获取提交历史
router.get('/:id/log', async (req, res) => {
  try {
    const { id } = req.params;
    
    // 获取项目信息
    const projectsResponse = await fetch('http://localhost:8080/api/projects');
    const projectsResult = await projectsResponse.json();
    const project = projectsResult.data.find(p => p.id === id);
    
    if (!project || !project.path) {
      return res.status(404).json({ success: false, error: '项目不存在' });
    }
    
    const log = await execGit(project.path, 'log --oneline -20');
    
    res.json({ 
      success: true, 
      data: log.split('\n').filter(l => l).map(line => {
        const [hash, ...message] = line.split(' ');
        return { hash, message: message.join(' ') };
      })
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
