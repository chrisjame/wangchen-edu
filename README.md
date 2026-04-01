# 南京望宸教育科技有限公司官网

> 官方网站 - 中外合作办学 | 海外留学申请专家

## 项目简介

本项目为南京望宸教育科技有限公司的官方网站，采用纯 HTML + CSS + JS 构建，兼容 GitHub Pages 静态托管。

## 网站结构

```
website-wangchen/
├── index.html          # 首页（包含所有页面区块）
├── css/
│   └── style.css       # 全部样式
├── js/
│   └── main.js         # 交互逻辑
├── assets/
│   └── images/         # 图片资源（可选）
└── README.md           # 说明文档
```

## 页面内容

- **首页 (Hero)** - 公司介绍、核心卖点、数据展示
- **服务介绍** - 中外合作办学、海外留学、院校资源、留学规划
- **合作院校** - 英国/美国/澳洲/加拿大/亚洲院校标签页
- **成功案例** - 4个真实学生案例展示
- **关于我们** - 公司介绍、优势、团队照片
- **联系我们** - 联系信息 + 咨询表单

## 本地运行

### 方式一：直接打开
直接双击 `index.html` 在浏览器中打开。

### 方式二：本地服务器
```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# 然后访问 http://localhost:8000
```

## 部署到 GitHub Pages

### 步骤 1：创建 GitHub 仓库

1. 登录 GitHub，点击右上角 **+** → **New repository**
2. 仓库名称填写：`wangchen-edu`（或你喜欢的名称）
3. 选择 **Private** 或 **Public**
4. 点击 **Create repository**

### 步骤 2：初始化 Git 并推送代码

在项目文件夹中执行以下命令：

```bash
# 1. 进入项目目录
cd /Users/frankliu/.openclaw/workspace/website-wangchen

# 2. 初始化 Git 仓库
git init

# 3. 添加所有文件
git add .

# 4. 提交
git commit -m "Initial commit: 望宸教育官网 v1.0"

# 5. 重命名分支为 main
git branch -M main

# 6. 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/wangchen-edu.git

# 7. 推送代码
git push -u origin main
```

### 步骤 3：启用 GitHub Pages

1. 进入仓库页面
2. 点击 **Settings**（设置）
3. 左侧菜单找到 **Pages**
4. 在 **Source** 下选择：
   - Branch: `main`
   - Folder: `/ (root)`
5. 点击 **Save**

### 步骤 4：访问网站

等待 1-2 分钟，网站将发布到：

```
https://YOUR_USERNAME.github.io/wangchen-edu/
```

> 注意：将 `YOUR_USERNAME` 替换为你的 GitHub 用户名

## 绑定自定义域名（可选）

如果你有自定义域名（如 `www.wangchen-edu.com`）：

1. 在域名服务商处添加 CNAME 记录，指向 `YOUR_USERNAME.github.io`
2. 在 GitHub Pages 设置中添加自定义域名
3. 勾选 **Enforce HTTPS**（强制HTTPS）

## 二次开发

### 修改内容

1. **修改文字内容** - 直接编辑 `index.html` 中的中文文本
2. **修改样式** - 编辑 `css/style.css`
3. **修改交互逻辑** - 编辑 `js/main.js`

### 添加新页面

如需添加新页面（如 `about.html`），参考 `index.html` 的结构，在导航菜单中添加链接即可。

## 技术栈

- HTML5 语义化标签
- CSS3（Flexbox + Grid + CSS Variables）
- Vanilla JavaScript（ES6+）
- Google Fonts（Inter + Noto Sans SC）
- Unsplash 图片素材

## 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 许可证

本项目为南京望宸教育科技有限公司所有，保留所有权利。

---

**© 2024 南京望宸教育科技有限公司**
