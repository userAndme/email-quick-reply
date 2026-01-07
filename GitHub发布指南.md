# 🚀 GitHub 发布指南

## 准备工作

### 1. 确保已安装 Git

检查是否已安装：
```bash
git --version
```

如果未安装，请访问：https://git-scm.com/downloads

### 2. 配置 Git（首次使用）

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
```

---

## 📦 发布步骤

### 方法1：使用命令行（推荐）

#### 第1步：在 GitHub 创建仓库

1. 登录 GitHub：https://github.com
2. 点击右上角的 "+" → "New repository"
3. 填写信息：
   - Repository name: `email-quick-reply` 或 `chrome-email-helper`
   - Description: `Chrome浏览器邮件快速回复插件 - 支持模板管理、分类、悬浮球、侧边栏`
   - Public / Private: 选择公开或私有
   - ✅ 不要勾选 "Initialize with README"（我们已有README）
4. 点击 "Create repository"

#### 第2步：初始化本地仓库

打开终端，切换到项目目录：

```bash
cd "/Users/sukey/Desktop/邮件回复"
```

初始化 Git 仓库：

```bash
# 初始化仓库
git init

# 添加所有文件
git add .

# 查看状态（可选）
git status

# 提交
git commit -m "🎉 首次提交: v3.2.0 - 邮件快速回复助手"
```

#### 第3步：连接到 GitHub 并推送

替换下面的 `YOUR_USERNAME` 和 `YOUR_REPO_NAME`：

```bash
# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 推送代码（首次推送）
git branch -M main
git push -u origin main
```

**完成！** 🎉 您的项目已发布到 GitHub！

---

### 方法2：使用 GitHub Desktop（图形界面）

#### 第1步：下载 GitHub Desktop

访问：https://desktop.github.com/

#### 第2步：添加项目

1. 打开 GitHub Desktop
2. File → Add Local Repository
3. 选择文件夹：`/Users/sukey/Desktop/邮件回复`
4. 点击 "Add Repository"

#### 第3步：提交和发布

1. 在左下角输入提交信息：
   ```
   🎉 首次提交: v3.2.0 - 邮件快速回复助手
   ```

2. 点击 "Commit to main"

3. 点击顶部的 "Publish repository"

4. 填写信息：
   - Name: `email-quick-reply`
   - Description: Chrome浏览器邮件快速回复插件
   - Keep this code private: 根据需要选择

5. 点击 "Publish Repository"

**完成！** 🎉

---

## 📝 后续更新

### 每次修改后如何推送

```bash
# 1. 查看修改
git status

# 2. 添加修改的文件
git add .

# 3. 提交修改
git commit -m "描述你的修改"

# 4. 推送到 GitHub
git push
```

### 提交信息建议

使用有意义的提交信息：

```bash
# 新功能
git commit -m "✨ 添加悬浮球功能"

# 修复bug
git commit -m "🐛 修复侧边栏显示问题"

# 优化
git commit -m "⚡ 优化模板加载速度"

# 文档
git commit -m "📝 更新README文档"

# 样式
git commit -m "💄 优化悬浮球样式"
```

---

## 🏷️ 创建版本标签

为每个版本创建标签：

```bash
# 创建标签
git tag -a v3.2.0 -m "v3.2.0 - 移除编辑器工具栏，统一使用悬浮球"

# 推送标签
git push origin v3.2.0

# 推送所有标签
git push --tags
```

---

## 📄 完善仓库信息

### 1. 添加主题标签（Topics）

在 GitHub 仓库页面：
1. 点击右侧的 "Add topics"
2. 添加标签：
   - `chrome-extension`
   - `email`
   - `productivity`
   - `template-manager`
   - `gmail`
   - `outlook`
   - `javascript`
   - `chinese`

### 2. 编辑仓库描述

在仓库页面顶部的 About 部分：
- Description: `Chrome浏览器邮件快速回复插件 - 支持自定义模板、分类管理、悬浮球、侧边栏 | Email Quick Reply Chrome Extension`
- Website: 可选，如果有演示网站
- Topics: 已在上面添加

### 3. 添加 README Badges

已在 README.md 中添加：
- License 徽章
- Chrome 版本徽章
- 版本号徽章

### 4. 创建 Release

1. 在 GitHub 仓库页面，点击右侧的 "Releases"
2. 点击 "Create a new release"
3. 填写信息：
   - Tag version: `v3.2.0`
   - Release title: `v3.2.0 - 悬浮球模式`
   - Description: 复制 `v3.2更新说明.md` 的内容
   - 可以上传打包的 .zip 文件
4. 点击 "Publish release"

---

## 📸 添加截图

创建一个 `screenshots` 文件夹：

```bash
mkdir screenshots
```

在README中引用截图：

```markdown
## 📸 Screenshots

### 管理界面
![管理界面](screenshots/popup.png)

### 悬浮球和侧边栏
![悬浮球](screenshots/floating-ball.png)
![侧边栏](screenshots/sidebar.png)
```

---

## 🔒 保护敏感信息

确保 `.gitignore` 文件包含：

```
# 敏感文件
*.pem
*.crx
.env
secrets.json

# 开发文件
node_modules/
.DS_Store
```

---

## 🌟 推广技巧

### 1. 完善 README

- ✅ 清晰的功能介绍
- ✅ 详细的安装步骤
- ✅ 使用说明和示例
- ✅ 截图和动图
- ✅ 常见问题解答

### 2. 添加 GitHub Topics

帮助其他人发现你的项目

### 3. 在社交媒体分享

- Twitter
- Reddit (r/chrome, r/productivity)
- 知乎
- V2EX
- ProductHunt

### 4. 写博客文章

介绍开发过程和使用技巧

---

## 📊 GitHub 项目管理

### 使用 Issues

追踪 bug 和功能请求：
- Bug report
- Feature request
- Documentation

### 使用 Projects

管理开发进度：
1. 在仓库页面点击 "Projects"
2. 创建新项目："邮件回复助手开发"
3. 添加看板：To Do, In Progress, Done

### 使用 Wiki

创建详细文档：
- 开发文档
- API 文档
- 贡献指南

---

## 🔧 常用命令速查

```bash
# 查看状态
git status

# 查看提交历史
git log --oneline

# 查看远程仓库
git remote -v

# 拉取最新代码
git pull

# 创建新分支
git checkout -b feature/new-feature

# 切换分支
git checkout main

# 合并分支
git merge feature/new-feature

# 删除分支
git branch -d feature/new-feature

# 撤销修改
git checkout -- filename

# 查看差异
git diff
```

---

## 📦 打包分发

### 创建发布包

```bash
# 创建 zip 文件（用于 Chrome Web Store）
cd "/Users/sukey/Desktop/邮件回复"
zip -r email-quick-reply-v3.2.0.zip . -x "*.git*" "*.DS_Store" "*node_modules*"
```

---

## ✅ 检查清单

发布前确认：

- [ ] README.md 完整且准确
- [ ] LICENSE 文件已添加
- [ ] .gitignore 已配置
- [ ] 所有敏感信息已移除
- [ ] 版本号已更新
- [ ] 文档是最新的
- [ ] 截图已添加
- [ ] 已测试所有功能
- [ ] 代码已格式化
- [ ] 没有明显的 bug

---

## 🎉 发布后

1. **在 README 中添加仓库链接**
   ```markdown
   ## 🔗 Links
   - [GitHub Repository](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME)
   - [报告问题](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME/issues)
   ```

2. **分享你的项目**
   - 在社交媒体上发布
   - 在相关论坛分享
   - 写博客文章介绍

3. **持续维护**
   - 回复 Issues
   - 审查 Pull Requests
   - 定期更新文档
   - 发布新版本

---

## 🆘 遇到问题？

### 常见错误

**错误1：Permission denied**
```bash
# 解决方案：配置 SSH 或使用 HTTPS
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

**错误2：rejected**
```bash
# 解决方案：先拉取再推送
git pull origin main --allow-unrelated-histories
git push
```

**错误3：文件太大**
```bash
# 解决方案：添加到 .gitignore
echo "large-file.zip" >> .gitignore
git rm --cached large-file.zip
```

---

## 📚 学习资源

- [Git 官方文档](https://git-scm.com/doc)
- [GitHub 指南](https://guides.github.com/)
- [Pro Git 中文版](https://git-scm.com/book/zh/v2)

---

**祝您发布顺利！** 🎉

如有问题，欢迎在 Issues 中提问。

