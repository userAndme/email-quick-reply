#!/bin/bash

# 邮件快速回复助手 - GitHub 自动发布脚本
# 使用方法：bash publish.sh YOUR_GITHUB_USERNAME

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印带颜色的信息
print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# 显示标题
echo -e "${BLUE}"
echo "╔══════════════════════════════════════════════════════╗"
echo "║     📧 邮件快速回复助手 - GitHub 自动发布工具       ║"
echo "║              v3.2.0 - 2026-01-06                    ║"
echo "╚══════════════════════════════════════════════════════╝"
echo -e "${NC}"

# 检查是否提供了 GitHub 用户名
if [ -z "$1" ]; then
    print_error "请提供您的 GitHub 用户名！"
    echo ""
    echo "使用方法："
    echo "  bash publish.sh YOUR_USERNAME"
    echo ""
    echo "示例："
    echo "  bash publish.sh sukey"
    echo ""
    exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME="email-quick-reply"

print_info "GitHub 用户名: $GITHUB_USERNAME"
print_info "仓库名称: $REPO_NAME"
echo ""

# 检查 Git 是否安装
print_info "检查 Git 是否已安装..."
if ! command -v git &> /dev/null; then
    print_error "Git 未安装！"
    echo "请访问 https://git-scm.com/downloads 下载安装"
    exit 1
fi
print_success "Git 已安装: $(git --version)"
echo ""

# 检查 Git 配置
print_info "检查 Git 配置..."
GIT_NAME=$(git config --global user.name)
GIT_EMAIL=$(git config --global user.email)

if [ -z "$GIT_NAME" ] || [ -z "$GIT_EMAIL" ]; then
    print_warning "Git 尚未配置用户信息"
    echo ""
    read -p "请输入您的名字: " input_name
    read -p "请输入您的邮箱: " input_email
    
    git config --global user.name "$input_name"
    git config --global user.email "$input_email"
    
    print_success "Git 配置完成！"
    echo "  姓名: $input_name"
    echo "  邮箱: $input_email"
else
    print_success "Git 配置已存在"
    echo "  姓名: $GIT_NAME"
    echo "  邮箱: $GIT_EMAIL"
fi
echo ""

# 确认信息
print_warning "即将发布到以下地址："
echo "  https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""
read -p "确认继续吗？(y/n) " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    print_info "已取消发布"
    exit 0
fi

echo ""
print_info "开始发布流程..."
echo ""

# 步骤 1: 初始化 Git 仓库
print_info "[1/6] 初始化 Git 仓库..."
if [ -d .git ]; then
    print_warning "Git 仓库已存在，跳过初始化"
else
    git init
    print_success "Git 仓库初始化完成"
fi
echo ""

# 步骤 2: 添加所有文件
print_info "[2/6] 添加所有文件到暂存区..."
git add .
print_success "文件添加完成"
echo ""

# 步骤 3: 创建提交
print_info "[3/6] 创建提交..."
git commit -m "🎉 首次提交: v3.2.0 - 邮件快速回复助手

✨ 主要功能：
- 📁 分类管理系统
- 📝 自定义模板名称
- 🎯 悬浮球快速访问
- 📱 侧边栏面板
- 👆 单击复制
- 👆👆 双击展开
- 🖱️ 拖拽排序
- 💾 云端同步

📧 支持的邮箱：Gmail, Outlook, Yahoo Mail"

if [ $? -eq 0 ]; then
    print_success "提交创建成功"
else
    print_warning "提交可能已存在，继续..."
fi
echo ""

# 步骤 4: 设置远程仓库
print_info "[4/6] 连接到 GitHub 仓库..."
REMOTE_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

# 检查是否已有 origin
if git remote | grep -q origin; then
    print_warning "远程仓库已存在，更新 URL..."
    git remote set-url origin $REMOTE_URL
else
    git remote add origin $REMOTE_URL
fi
print_success "远程仓库已配置: $REMOTE_URL"
echo ""

# 步骤 5: 设置主分支
print_info "[5/6] 设置主分支为 main..."
git branch -M main
print_success "主分支设置完成"
echo ""

# 步骤 6: 推送代码
print_info "[6/6] 推送代码到 GitHub..."
echo ""
print_warning "即将推送代码，可能需要输入 GitHub 凭证"
echo "提示："
echo "  - 用户名：您的 GitHub 用户名"
echo "  - 密码：建议使用 Personal Access Token"
echo "  - Token 获取：https://github.com/settings/tokens"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    print_success "代码推送成功！"
    echo ""
    echo -e "${GREEN}╔══════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║                  🎉 发布成功！                       ║${NC}"
    echo -e "${GREEN}╚══════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}📦 您的项目已发布到：${NC}"
    echo "  https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo ""
    echo -e "${BLUE}🔗 快速链接：${NC}"
    echo "  查看代码：https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo "  设置页面：https://github.com/$GITHUB_USERNAME/$REPO_NAME/settings"
    echo "  创建 Release：https://github.com/$GITHUB_USERNAME/$REPO_NAME/releases/new"
    echo ""
    echo -e "${BLUE}📝 后续步骤：${NC}"
    echo "  1. 访问仓库页面添加 Topics 标签"
    echo "  2. 创建第一个 Release (v3.2.0)"
    echo "  3. 编辑仓库描述和 About 信息"
    echo "  4. 添加项目截图到 README"
    echo "  5. 分享你的项目！"
    echo ""
    echo -e "${YELLOW}💡 提示：详细说明请查看 GitHub发布指南.md${NC}"
    echo ""
else
    echo ""
    print_error "推送失败！"
    echo ""
    echo "可能的原因："
    echo "  1. 仓库不存在 - 请先在 GitHub 创建仓库"
    echo "     访问：https://github.com/new"
    echo ""
    echo "  2. 认证失败 - 请检查用户名和密码/Token"
    echo "     Token 获取：https://github.com/settings/tokens"
    echo ""
    echo "  3. 网络问题 - 请检查网络连接"
    echo ""
    echo "详细帮助请查看：GitHub发布指南.md"
    echo ""
    exit 1
fi

