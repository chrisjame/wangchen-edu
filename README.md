# 南京望宸教育科技有限公司官网

> 官方网站 - 中外合作办学 | 海外留学申请专家

## 项目简介

本项目为南京望宸教育科技有限公司的官方网站，采用纯 HTML + CSS + JS 构建，兼容 GitHub Pages 静态托管。

## 网站结构

```
wangchen-edu/
├── index.html          # 首页
├── services.html       # 服务项目
├── universities.html   # 合作院校
├── cases.html          # 成功案例
├── about.html          # 关于我们 + 联系我们
├── css/
│   └── style.css       # 全部样式
├── js/
│   └── main.js         # 交互逻辑
├── images/
│   ├── case-zhang.jpg   # 案例头像
│   ├── case-li.jpg     # 案例头像
│   ├── case-wang.jpg   # 案例头像
│   ├── case-chen.jpg   # 案例头像
│   └── team.jpg        # 团队照片
├── .nojekyll           # GitHub Pages 兼容配置
└── README.md           # 说明文档
```

## 页面内容

- **index.html** - 首页（Hero + 服务摘要 + 案例预览 + CTA横幅）
- **services.html** - 服务项目（4大服务卡片含完整列表）
- **universities.html** - 合作院校（5国院校标签页切换）
- **cases.html** - 成功案例（4个真实学生故事）
- **about.html** - 关于我们 + 联系我们（表单）

## 功能特性

- 响应式设计（支持手机/平板/桌面）
- SVG Logo（替代emoji）
- 图片本地化（所有Unsplash外链已下载）
- 页面淡入动画
- 返回顶部按钮
- 动态页脚年份
- 可点击拨打电话链接
- 表单验证与成功提示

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

### 方式一：使用 GitHub Actions（自动部署）

首次推送后，GitHub Actions 会自动部署。

### 方式二：手动推送更新

```bash
git add .
git commit -m "Update website"
git push
```

## 二次开发

### 修改内容
1. **修改文字内容** - 直接编辑对应的 HTML 文件
2. **修改样式** - 编辑 `css/style.css`
3. **修改交互逻辑** - 编辑 `js/main.js`

### 添加新页面
复制任意 HTML 文件，修改内容和导航链接即可。

## 技术栈

- HTML5 语义化标签
- CSS3（Flexbox + Grid + CSS Variables）
- Vanilla JavaScript（ES6+）
- Google Fonts（Inter + Noto Sans SC）
- 本地图片素材

## 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

---

**© 南京望宸教育科技有限公司**
