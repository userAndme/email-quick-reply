# 🚀 快速发布到 GitHub

## 最简单的 3 步发布法

### 第 1 步：在 GitHub 创建仓库

1. 访问：https://github.com/new
2. 填写：
   - Repository name: `email-quick-reply`
   - Description: `Chrome浏览器邮件快速回复插件`
   - 选择 Public（公开）
   - **不要**勾选任何初始化选项
3. 点击 "Create repository"

### 第 2 步：复制这些命令

**注意：** 请将 `YOUR_USERNAME` 替换为你的 GitHub 用户名！

打开终端（Terminal），复制粘贴以下命令：

```bash
# 进入项目目录
cd "/Users/sukey/Desktop/邮件回复"

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "🎉 首次提交: v3.2.0 - 邮件快速回复助手"

# 连接到 GitHub（替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/email-quick-reply.git

# 推送代码
git branch -M main
git push -u origin main
```

### 第 3 步：完成！

打开你的 GitHub 仓库页面，代码已成功上传！ 🎉

---

## 📝 示例

假设你的 GitHub 用户名是 `sukey`，那么命令是：

```bash
cd "/Users/sukey/Desktop/邮件回复"
git init
git add .
git commit -m "🎉 首次提交: v3.2.0 - 邮件快速回复助手"
git remote add origin https://github.com/sukey/email-quick-reply.git
git branch -M main
git push -u origin main
```

---

## ❓ 遇到问题？

### 问题 1：没有安装 Git

下载安装：https://git-scm.com/downloads

安装后运行：
```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@example.com"
```

### 问题 2：需要登录

终端会提示输入 GitHub 用户名和密码（或 token）。

**推荐：** 使用 Personal Access Token
1. 访问：https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 勾选 `repo` 权限
4. 复制生成的 token
5. 在终端输入 token 代替密码

### 问题 3：推送被拒绝

```bash
# 先拉取
git pull origin main --allow-unrelated-histories

# 再推送
git push -u origin main
```

---

## 🎯 发布后做什么？

### 1. 添加 Release（可选）

在 GitHub 仓库页面：
1. 点击右侧 "Releases"
2. 点击 "Create a new release"
3. Tag: `v3.2.0`
4. Title: `v3.2.0 - 悬浮球模式`
5. Description: 复制更新说明
6. 点击 "Publish release"

### 2. 添加 Topics

在仓库页面右侧点击 "Add topics"，添加：
- `chrome-extension`
- `email`
- `productivity`
- `gmail`
- `javascript`
- `chinese`

### 3. 分享你的项目

- Twitter: `刚发布了一个Chrome邮件回复插件！`
- Reddit: r/chrome, r/productivity
- 知乎、V2EX 等社区

---

## 🔄 后续更新怎么办？

每次修改代码后：

```bash
# 1. 添加修改
git add .

# 2. 提交（写清楚改了什么）
git commit -m "你的修改说明"

# 3. 推送
git push
```

---

## 📚 需要详细教程？

查看 [GitHub发布指南.md](GitHub发布指南.md) 获取完整说明。

---

**就是这么简单！** 💪

仓库链接格式：`https://github.com/你的用户名/email-quick-reply`

