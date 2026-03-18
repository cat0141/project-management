# Git 发布流程文档

> 📅 创建时间：2026-03-18  
> 📦 适用版本：v1.1.0+  
> 👨‍💻 开发者：大王

---

## 📋 目录

1. [准备工作](#1-准备工作)
2. [GitHub Token 配置](#2-github-token-配置)
3. [发布流程](#3-发布流程)
4. [常见问题](#4-常见问题)
5. [最佳实践](#5-最佳实践)

---

## 1. 准备工作

### 1.1 环境检查

```bash
# 检查 Git 版本
git --version

# 检查 Node.js 版本
node --version

# 检查 npm 版本
npm --version
```

### 1.2 项目结构

```
project-management/
├── project-backend/          # 后端代码
│   ├── src/                  # 源代码
│   ├── data/                 # 数据库
│   ├── package.json          # 依赖配置
│   └── README.md             # 项目说明
├── projects.html             # 项目管理前端
├── docs.html                 # 文档管理前端
└── README.md                 # 总说明
```

---

## 2. GitHub Token 配置

### 2.1 创建 GitHub Token

1. **访问 Token 页面**
   - URL: https://github.com/settings/tokens
   - 或：GitHub → Settings → Developer settings → Personal access tokens

2. **生成新 Token**
   - 点击 "Generate new token (classic)"
   - 填写备注：如 "Project Management Deploy"
   - 选择过期时间：建议 90 天或更长

3. **勾选权限**
   ```
   ✅ repo (Full control of private repositories)
     - repo:status
     - repo_deployment
     - public_repo
     - repo:invite
     - security_events
   
   ✅ workflow (Update GitHub Action workflows)
   ✅ write:packages (Upload packages)
   ```

4. **复制 Token**
   - 点击 "Generate token"
   - **立即复制 Token**（只显示一次！）
   - 格式：`ghp_xxxxxxxxxxxxxxxxxxxx`

### 2.2 配置 Git 凭证

#### 方法一：全局配置（推荐）

```bash
# 配置凭证存储
git config --global credential.helper store

# 配置用户信息
git config --global user.name "大王"
git config --global user.email "cat0141@users.noreply.github.com"
```

#### 方法二：使用 Token URL（适合脚本）

```bash
# 将 Token 嵌入远程 URL
git remote set-url origin https://ghp_YOUR_TOKEN@github.com/cat0141/project-management.git
```

#### 方法三：使用 .git-credentials 文件

```bash
# 创建凭证文件
echo "https://cat0141:ghp_YOUR_TOKEN@github.com" > ~/.git-credentials

# 设置权限（重要！）
chmod 600 ~/.git-credentials

# 配置 Git 使用凭证文件
git config --global credential.helper store
```

### 2.3 验证配置

```bash
# 测试 GitHub API
curl -u "cat0141:ghp_YOUR_TOKEN" https://api.github.com/user

# 查看远程仓库
git remote -v

# 测试推送权限
git push --dry-run
```

---

## 3. 发布流程

### 3.1 标准发布流程

#### 步骤 1：更新版本号

```bash
cd project-backend

# 编辑 package.json
# 修改 "version": "1.0.0" → "1.1.0"

# 或使用命令
npm version 1.1.0
```

#### 步骤 2：提交更改

```bash
# 添加所有更改
git add .

# 编写提交信息（遵循约定式提交）
git commit -m "🔥 发布 v1.1.0 稳定版本：修复端口配置和 CSP 问题

- 修复后端服务端口配置（3000 → 8080）
- 修复 Nginx API 代理配置
- 修复前端 API_BASE 硬编码问题
- 修复 CSP 策略，允许内联脚本和样式
- 修复文档页面 URL 参数解析
- 完善项目与文档关联功能

📋 已测试功能：
✅ 项目列表加载（14 个项目）
✅ 文档列表加载（59 个文档）
✅ Git 仓库信息关联
✅ 项目筛选功能
✅ 文档查看/下载功能"
```

#### 步骤 3：创建版本标签

```bash
# 创建带注释的标签
git tag -a v1.1.0 -m "🎉 v1.1.0 稳定版本 - 项目文档管理系统

✨ 核心功能：
- 项目管理（14 个项目）
- 文档管理（59 个文档）
- Git 仓库集成

🐛 重要修复：
- 端口配置问题
- CSP 安全策略
- 前端 API 地址

✅ 测试状态：
- 所有 API 接口正常
- 前端页面正常显示"
```

#### 步骤 4：推送到 GitHub

```bash
# 推送代码
git push origin master

# 推送标签
git push origin --tags
```

#### 步骤 5：创建 GitHub Release

**方法一：使用 GitHub UI（推荐）**

1. 访问：https://github.com/cat0141/project-management/releases/new
2. 填写信息：
   - Tag version: `v1.1.0`
   - Target: `master`
   - Release title: `🎉 v1.1.0 稳定版本 - 项目文档管理系统`
3. 复制 Release 说明（见下方模板）
4. 点击 "Publish release"

**方法二：使用 GitHub API**

```bash
curl -X POST https://api.github.com/repos/cat0141/project-management/releases \
  -H "Authorization: token ghp_YOUR_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  -d '{
    "tag_name": "v1.1.0",
    "target_commitish": "master",
    "name": "🎉 v1.1.0 稳定版本",
    "body": "Release 说明内容...",
    "draft": false,
    "prerelease": false
  }'
```

### 3.2 Release 说明模板

```markdown
## 🎊 发布亮点

这是一个**稳定版本**，修复了所有关键问题！

### 核心数据
- 📊 **14 个项目** - 完整项目管理
- 📄 **59 个文档** - 文档分类管理
- 🔗 **13 个 Git 仓库** - GitHub 集成

## ✨ 功能特性

### 📋 项目管理
- ✅ 项目列表展示和筛选
- ✅ 项目状态追踪
- ✅ Git 仓库自动关联

### 📚 文档管理
- ✅ 文档列表展示
- ✅ 文件夹分类管理
- ✅ 文档上传和下载

## 🐛 重要修复
- 🔥 端口配置问题（3000 → 8080）
- 🔥 CSP 安全策略配置
- 🔥 前端 API 地址硬编码

## 📦 技术栈
- Node.js 18+ / Express 4.18 / SQLite3
- HTML5 / CSS3 / Vanilla JavaScript

## 🚀 快速开始
```bash
git clone https://github.com/cat0141/project-management.git
cd project-management/project-backend
npm install
npm start
```

## 🌐 演示地址
- 项目管理：http://120.26.127.160/projects.html
- 文档管理：http://120.26.127.160/docs.html
```

---

## 4. 常见问题

### 4.1 推送失败：Repository not found

**问题：**
```
remote: Repository not found.
fatal: repository 'https://github.com/cat0141/xxx.git/' not found
```

**解决方案：**
1. 检查仓库是否存在
2. 检查 Token 权限是否包含 `repo`
3. 检查远程 URL 是否正确

```bash
# 查看远程 URL
git remote -v

# 重新配置远程
git remote remove origin
git remote add origin https://ghp_YOUR_TOKEN@github.com/cat0141/project-management.git
```

### 4.2 认证失败：Authentication failed

**问题：**
```
remote: Authentication failed
fatal: Authentication failed
```

**解决方案：**
1. Token 可能已过期，重新生成
2. 检查 Token 权限
3. 清除旧凭证

```bash
# 清除旧凭证
rm ~/.git-credentials
rm ~/.git-credential-cache

# 重新配置
git config --global credential.helper store
git push
```

### 4.3 标签冲突：Tag already exists

**问题：**
```
error: failed to push some refs to '...'
```

**解决方案：**
```bash
# 删除本地标签
git tag -d v1.1.0

# 删除远程标签
git push origin :refs/tags/v1.1.0

# 重新创建并推送
git tag -a v1.1.0 -m "新说明"
git push origin --tags
```

### 4.4 Token 安全

**最佳实践：**
1. ✅ 不要将 Token 提交到 Git 仓库
2. ✅ 使用环境变量存储 Token
3. ✅ 定期轮换 Token（90 天）
4. ✅ 最小权限原则

```bash
# 使用环境变量
export GITHUB_TOKEN=ghp_YOUR_TOKEN

# 在脚本中使用
git remote set-url origin https://${GITHUB_TOKEN}@github.com/cat0141/project-management.git
```

---

## 5. 最佳实践

### 5.1 提交信息规范

遵循 [约定式提交](https://www.conventionalcommits.org/)：

```
<类型>(<范围>): <描述>

[可选正文]

[可选脚注]
```

**类型：**
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式
- `refactor`: 重构
- `test`: 测试
- `chore`: 构建/工具

**示例：**
```
feat(项目): 添加文档上传功能

- 实现文件上传 API
- 添加 Multer 中间件
- 支持 PDF/Word/Excel 格式

Closes #123
```

### 5.2 版本号规范

遵循 [语义化版本](https://semver.org/lang/zh-CN/)：

```
主版本号。次版本号。修订号
  ↑      ↑      ↑
  |      |      └─ 向后兼容的问题修正
  |      └─ 向后兼容的功能新增
  └─ 不兼容的 API 修改

示例：
v1.0.0  # 初始发布
v1.1.0  # 新增功能
v1.1.1  # 问题修复
v2.0.0  # 重大变更
```

### 5.3 发布检查清单

每次发布前检查：

- [ ] 代码已测试通过
- [ ] 版本号已更新
- [ ] 提交信息清晰
- [ ] 标签已创建
- [ ] Release 说明已准备
- [ ] 备份已完成
- [ ] 文档已更新

### 5.4 自动化脚本

创建 `scripts/release.sh`：

```bash
#!/bin/bash

VERSION=$1

if [ -z "$VERSION" ]; then
  echo "用法：bash release.sh <版本号>"
  echo "示例：bash release.sh 1.1.0"
  exit 1
fi

echo "🚀 开始发布 v$VERSION..."

# 1. 更新版本号
npm version $VERSION --no-git-tag-version

# 2. 提交
git add .
git commit -m "📦 发布 v$VERSION"

# 3. 创建标签
git tag -a v$VERSION -m "🎉 v$VERSION 发布"

# 4. 推送
git push origin master
git push origin --tags

echo "✅ 发布完成！"
echo "🌐 Release: https://github.com/cat0141/project-management/releases/tag/v$VERSION"
```

---

## 📚 相关资源

- [Git 官方文档](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com/)
- [创建 Personal Access Token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)
- [约定式提交](https://www.conventionalcommits.org/)
- [语义化版本](https://semver.org/)

---

## 📝 更新日志

| 日期 | 版本 | 更新内容 |
|------|------|----------|
| 2026-03-18 | v1.0 | 初始版本，记录完整发布流程 |

---

**🎊 祝发布顺利！**
