#!/bin/bash

# GitHub 推送脚本
# 使用方法：bash push-to-github.sh

REPO_URL="https://github.com/cat0141/project-management.git"
TAG_VERSION="v1.1.0"

echo "🚀 开始推送到 GitHub..."
echo ""

# 检查 Git 配置
echo "📋 检查 Git 配置..."
git config user.name
git config user.email
echo ""

# 添加远程仓库（如果不存在）
echo "🔗 配置远程仓库..."
git remote remove origin 2>/dev/null
git remote add origin $REPO_URL
echo "✅ 远程仓库：$REPO_URL"
echo ""

# 查看提交历史
echo "📝 最近提交："
git log --oneline -3
echo ""

# 查看标签
echo "🏷️  版本标签："
git tag -l
echo ""

# 推送代码
echo "📤 推送代码到 GitHub..."
echo "⚠️  需要输入 GitHub Token 或密码："
git push -u origin master

if [ $? -eq 0 ]; then
    echo "✅ 代码推送成功！"
    echo ""
    
    # 推送标签
    echo "🏷️  推送版本标签..."
    git push origin --tags
    
    if [ $? -eq 0 ]; then
        echo "✅ 标签推送成功！"
        echo ""
        echo "🎉 发布完成！"
        echo ""
        echo "📦 版本信息："
        echo "   - 版本号：$TAG_VERSION"
        echo "   - 仓库：$REPO_URL"
        echo "   - 发布时间：$(date '+%Y-%m-%d %H:%M:%S')"
        echo ""
        echo "🌐 访问地址："
        echo "   - https://github.com/cat0141/project-management"
        echo "   - https://github.com/cat0141/project-management/releases/tag/$TAG_VERSION"
    else
        echo "❌ 标签推送失败，请手动推送：git push origin --tags"
    fi
else
    echo "❌ 代码推送失败"
    echo ""
    echo "💡 解决方案："
    echo "   1. 检查网络连接"
    echo "   2. 使用 GitHub Token 代替密码"
    echo "   3. 配置 SSH 密钥"
    echo ""
    echo "🔑 创建 GitHub Token："
    echo "   https://github.com/settings/tokens"
    echo ""
    echo "📝 使用 Token 推送："
    echo "   git remote set-url origin https://<TOKEN>@github.com/cat0141/project-management.git"
    echo "   git push -u origin master"
fi

echo ""
echo "👋 完成！"
