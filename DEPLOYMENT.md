# 部署说明

## 🚀 已完成部署

### GitHub Pages
- **访问地址：** [https://gosunny2050.github.io/calculator/](https://gosunny2050.github.io/calculator/)
- **状态：** ✅ 已成功部署
- **分支：** gh-pages
- **最后部署时间：** 2026-03-30

## 项目结构

```
calculator/
├── src/
│   ├── App.jsx          # 计算器主组件
│   ├── index.css        # 样式文件
│   └── main.jsx         # 入口文件
├── app.py               # Python后端API
├── requirements.txt     # Python依赖
├── package.json         # React项目配置
├── vite.config.js       # Vite配置
├── README.md            # 项目说明
├── start.sh             # 启动脚本
└── dist/                # 构建产物（已部署）
```

## 本地运行

### 方式一：使用启动脚本
```bash
./start.sh
```

### 方式二：手动启动

#### 前端
```bash
npm install
npm run dev
```
访问：http://localhost:25741

#### 后端
```bash
pip install -r requirements.txt
python app.py
```
访问：http://localhost:5000

## 构建与部署

### 构建前端
```bash
npm run build
```
产物将生成在 `dist` 目录

### 部署到GitHub Pages
```bash
npm run build
gh-pages -d dist
```

## 技术栈

- **前端框架：** React 18
- **构建工具：** Vite 5
- **后端框架：** Flask 2
- **语言：** Python 3.x, JavaScript
- **样式：** CSS3
- **部署平台：** GitHub Pages

## 功能特性

- ✨ 现代化渐变UI设计
- 🧮 基础算术运算（+、-、×、÷）
- 📱 响应式布局，支持移动端
- 🎨 流畅的动画效果
- 🚀 轻量级，快速加载

## 常见问题

### Q: GitHub Pages无法访问？
A: 部署后可能需要等待1-5分钟生效。如果仍无法访问，请检查：
1. GitHub仓库设置中的Pages配置
2. gh-pages分支是否存在
3. 是否有自定义域名配置

### Q: 前端与后端如何通信？
A: 前端通过API调用后端服务，配置在vite.config.js中的代理设置

### Q: 如何更新部署？
A: 执行以下命令：
```bash
npm run build
gh-pages -d dist
```

## 维护

- **代码仓库：** https://github.com/gosunny2050/calculator
- **分支：** main（源码），gh-pages（部署）
- **更新频率：** 按需更新