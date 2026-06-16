# 东成大学 - Vercel 部署指南

## 🚨 常见问题：部署后访问不了

### 问题1：相对路径失效
**现象**：本地正常，Vercel上样式丢失、链接404

**原因**：Vercel的部署路径结构与本地不同

**解决方案**：将所有相对路径改为绝对路径

---

## 🔧 快速修复方法

### 方法1：手动替换（推荐）

#### 1. 修复所有HTML文件中的路径

**需要替换的模式：**
```html
<!-- 错误示例 -->
<link rel="stylesheet" href="assets/css/academy.css">
<script src="assets/js/academy.js"></script>
<a href="dongcheng-manager/index.html">

<!-- 正确示例 -->
<link rel="stylesheet" href="/assets/css/academy.css">
<script src="/assets/js/academy.js"></script>
<a href="/dongcheng-manager/index.html">
```

**替换规则：**
- `href="assets/` → `href="/assets/`
- `src="assets/` → `src="/assets/`
- `href="dongcheng-` → `href="/dongcheng-`
- `src="dongcheng-` → `src="/dongcheng-`

#### 2. 使用VS Code批量替换

1. 打开项目文件夹
2. 按 `Ctrl+Shift+H` (全局替换)
3. 勾选"包含所有文件"
4. 执行以下替换：

| 查找 | 替换为 |
|------|----------|
| `href="assets/` | `href="/assets/` |
| `src="assets/` | `src="/assets/` |
| `href="dongcheng-` | `href="/dongcheng-` |
| `src="dongcheng-` | `src="/dongcheng-` |
| `url('assets/` | `url('/assets/` |
| `url("assets/` | `url("/assets/` |

---

### 方法2：创建部署专用版本

#### 1. 创建 `vercel.json` 配置文件

在项目根目录创建 `vercel.json`：
```json
{
  "routes": [
    { "src": "/(.*)", "dest": "/$1" },
    { "src": "/(.*)/", "dest": "/$1/index.html" }
  ],
  "build": {
    "env": {}
  }
}
```

#### 2. 在Vercel中配置构建命令

- Framework Preset: `Other`
- Build Command: 留空
- Output Directory: `.` (根目录)
- Install Command: 留空

---

## 📋 部署步骤（完整版）

### 1. 准备项目

#### 修复所有路径（重要！）

运行以下PowerShell脚本自动修复：

```powershell
# 保存为 fix-paths.ps1，然后运行
$rootPath = "c:\Users\Administrator\Documents\trae_projects\dongcheng"

# 修复HTML文件
Get-ChildItem -Path $rootPath -Recurse -Filter "*.html" | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $content = $content -replace 'href="assets/', 'href="/assets/'
    $content = $content -replace 'src="assets/', 'src="/assets/'
    $content = $content -replace 'href="dongcheng-', 'href="/dongcheng-'
    $content = $content -replace 'src="dongcheng-', 'src="/dongcheng-'
    Set-Content $_.FullName $content -NoNewline
}

# 修复CSS文件
Get-ChildItem -Path $rootPath -Recurse -Filter "*.css" | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $content = $content -replace "url\('assets/", "url('/assets/"
    $content = $content -replace 'url\("assets/', 'url("/assets/'
    Set-Content $_.FullName $content -NoNewline
}

Write-Host "路径修复完成！"
```

#### 创建 `vercel.json`

在项目根目录创建 `vercel.json`：
```json
{
  "version": 2,
  "builds": [
    { "src": "**/*", "use": "@vercel/static" }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "/$1" }
  ]
}
```

---

### 2. 部署到Vercel

#### 方式A：拖拽部署（最简单）

1. 访问 https://vercel.com
2. 登录后，直接拖拽 `dongcheng` 文件夹到网页
3. 等待部署完成（约1-2分钟）
4. 获得访问链接：`https://your-project.vercel.app`

#### 方式B：Git部署（推荐）

1. 在项目根目录初始化Git：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. 推送到GitHub/GitLab

3. 在Vercel中导入仓库

4. 配置：
   - Framework Preset: `Other`
   - Root Directory: `./`
   - Build Command: 留空
   - Output Directory: `.`

5. 点击 Deploy

---

### 3. 验证部署

部署完成后，访问获得的URL，检查：

- ✅ 首页样式正常
- ✅ 点击各学院链接能正常跳转
- ✅ 图片正常显示
- ✅ 控制台没有404错误

---

## 🔍 排查技巧

### 打开浏览器开发者工具（F12）

查看 Console 和 Network 标签页：

#### 常见错误1：样式文件404
```
GET https://xxx.vercel.app/assets/css/academy.css 404
```
**解决**：路径问题，按上面的方法修复

#### 常见错误2：图片404
```
GET https://xxx.vercel.app/assets/images/logo.png 404
```
**解决**：检查图片路径，确保使用绝对路径 `/assets/images/logo.png`

#### 常见错误3：空白页
**原因**：JavaScript错误
**解决**：查看Console标签页的错误信息

---

## 🆓 免费部署平台对比

| 平台 | 适合场景 | 国内访问 | 自定义域名 |
|------|----------|----------|------------|
| **Vercel** | 静态网站/前端项目 | 一般 | ✅ 免费 |
| **Netlify** | 静态网站 | 一般 | ✅ 免费 |
| **Cloudflare Pages** | 静态网站 | ✅ 快 | ✅ 免费 |
| **GitHub Pages** | 开源项目 | 慢 | ✅ 免费 |
| **腾讯云静态托管** | 国内访问 | ✅ 快 | ✅ 付费 |

---

## 💡 推荐方案

### 方案1：Vercel + 自定义域名（最佳）
- 免费部署
- 自动HTTPS
- 全球CDN
- 可绑定公司域名（如 `xueyuan.dongcheng.com`）

### 方案2：Cloudflare Pages（国内访问快）
- 免费
- 国内访问速度快
- 无限带宽

---

## 📞 需要帮助？

如果部署后仍有问题，请提供：

1. **Vercel部署日志**（截图或文本）
2. **浏览器控制台错误**（F12 → Console标签页）
3. **访问的URL**
4. **具体现象**（白屏/404/样式丢失/其他）

---

**东成大学 · 技术支持**
