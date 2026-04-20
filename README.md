# Rainbow 的个人主页

这是一个简洁、轻量的个人项目展示网站，使用纯静态 HTML + Tailwind CSS 构建。

## 功能特性

- 🎨 现代化 UI 设计，采用 Tailwind CSS
- 📱 完全响应式，适配移动端、平板和桌面
- ⚡ 轻量级，无构建工具依赖
- 🚀 快速加载，通过 CDN 引入样式
- 🌈 渐变色 Hero 区域，视觉吸引力强
- 💡 动态项目卡片展示
- 🎯 平滑滚动和交互动画

## 技术栈

- HTML5
- Tailwind CSS (CDN)
- Vanilla JavaScript

## 项目结构

```
thcpdd-profile/
├── index.html          # 主页面
├── js/
│   └── app.js         # 项目数据和交互逻辑
├── favicon.svg        # 网站 Logo
└── README.md          # 项目说明
```

## 本地运行

1. 克隆或下载本项目
2. 直接在浏览器中打开 `index.html` 文件
3. 或使用本地服务器：
   ```bash
   # 使用 Python
   python -m http.server 8000

   # 使用 Node.js
   npx serve
   ```
4. 在浏览器访问 `http://localhost:8000`

## 部署

### GitHub Pages

1. 将项目推送到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages
3. 选择主分支作为发布源
4. 访问 `https://yourusername.github.io/repository-name`

### Vercel

1. 登录 [Vercel](https://vercel.com)
2. 导入 GitHub 仓库
3. 自动部署完成

### Netlify

1. 登录 [Netlify](https://netlify.com)
2. 拖拽项目文件夹到 Netlify
3. 自动部署完成

## 自定义配置

### 修改项目数据

编辑 `js/app.js` 文件中的 `projects` 数组：

```javascript
const projects = [
    {
        name: "项目名称",
        description: "项目描述",
        stars: 0,
        language: "技术语言",
        techStack: ["技术1", "技术2"],
        githubUrl: "GitHub 链接",
        demoUrl: "演示链接（可选）"
    }
];
```

### 修改备案信息

编辑 `index.html` 文件中的页脚部分：

```html
<a href="https://beian.miit.gov.cn/" target="_blank">您的ICP备案号</a>
```

### 修改个人信息

编辑 `index.html` 中的 Hero Section 和关于我部分。

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License

## 联系方式

- GitHub: [@thcpdd](https://github.com/thcpdd)
- 博客: [https://www.thcpdd.com](https://www.thcpdd.com)
