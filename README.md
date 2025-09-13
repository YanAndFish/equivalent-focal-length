# 等效焦距计算器 📸

一个功能完整、界面美观的相机等效焦距计算器，帮助摄影师在不同相机格式间转换焦距，并提供直观的视觉化对比效果。

![等效焦距计算器](https://img.shields.io/badge/React-19-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript) ![Vite](https://img.shields.io/badge/Vite-7.1-purple?logo=vite)

## ✨ 主要功能

### 🧮 精确计算
- **三种计算模式**：对角线、水平、垂直等效
- **等效焦距计算**：精确的数值转换
- **等效光圈计算**：考虑画幅差异的光圈等效
- **视角计算**：实时显示对角线、水平、垂直视角

### 📷 丰富的相机格式支持
- **全画幅系列**：35mm、Nikon Z9、Canon R5、Sony A7R等
- **APS-C系列**：Canon、Nikon、Sony、Fuji、Pentax等不同标准
- **微型四三**：Olympus、Panasonic等M43系统
- **中画幅**：Fuji GFX、Pentax 645D、Hasselblad等
- **大画幅**：4×5、5×7、8×10英寸等
- **手机相机**：iPhone 15 Pro、Samsung S24 Ultra、小米14 Ultra等
- **运动相机**：GoPro Hero 12、DJI Action 4等

### 🎨 现代化界面
- **深色主题**：护眼的渐变背景设计
- **毛玻璃效果**：现代化的视觉体验
- **响应式设计**：完美适配桌面和移动设备
- **流畅动画**：平滑的交互反馈

### 🖼️ 视觉化对比
- **三种场景模式**：风景、人像、街景
- **实时取景对比**：直观展示不同焦距的取景范围
- **动态裁切框**：视觉化显示画幅差异
- **CSS绘制场景**：精美的场景元素展示

### ⚡ 快速预设
- **6个常用转换**：一键设置常见格式组合
- **智能推荐**：覆盖最常用的转换场景
- **详细说明**：每个预设都有清晰的使用描述

## 🚀 在线体验

🌐 **[立即体验](https://your-netlify-url.netlify.app)**

## 🛠️ 技术栈

- **React 19** - 最新的React版本，支持并发特性
- **TypeScript 5.8** - 完整的类型安全
- **Vite 7.1** - 快速的构建工具
- **CSS3** - 现代化的样式设计
- **ESLint** - 严格的代码规范

## 📦 本地开发

### 环境要求
- Node.js 18+
- pnpm (推荐) 或 npm

### 安装依赖
```bash
# 使用 pnpm (推荐)
pnpm install

# 或使用 npm
npm install
```

### 启动开发服务器
```bash
pnpm dev
# 或
npm run dev
```

访问 `http://localhost:5173` 查看应用

### 构建生产版本
```bash
pnpm build
# 或
npm run build
```

### 代码检查
```bash
pnpm lint
# 或
npm run lint
```

## 🌐 部署到Netlify

### 方法一：GitHub集成（推荐）
1. 将代码推送到GitHub仓库
2. 登录 [Netlify](https://netlify.com)
3. 点击 "New site from Git"
4. 选择你的GitHub仓库
5. 配置构建设置：
   - **Build command**: `pnpm build` 或 `npm run build`
   - **Publish directory**: `dist`
6. 点击 "Deploy site"

### 方法二：手动部署
1. 本地构建项目：`pnpm build`
2. 将 `dist` 文件夹拖拽到Netlify部署页面

## 📁 项目结构

```
src/
├── components/          # React组件
│   ├── Calculator.tsx          # 主计算器组件
│   ├── CameraFormatSelector.tsx # 相机格式选择器
│   ├── CalculationModeSelector.tsx # 计算模式选择器
│   ├── InputControls.tsx       # 输入控件
│   ├── ResultDisplay.tsx       # 结果显示
│   ├── VisualComparison.tsx    # 视觉对比组件
│   └── QuickPresets.tsx        # 快速预设
├── data/               # 数据文件
│   └── cameraFormats.ts       # 相机格式数据
├── types/              # TypeScript类型定义
│   └── camera.ts              # 相机相关类型
├── utils/              # 工具函数
│   └── calculations.ts        # 计算相关函数
├── App.tsx             # 主应用组件
├── main.tsx            # 应用入口
└── App.css             # 样式文件
```

## 🤝 贡献

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的修改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 📝 许可证

本项目采用 MIT 许可证。详情请查看 [LICENSE](LICENSE) 文件。

## 🙏 致谢

- 感谢所有相机制造商提供的技术规格
- 参考了多个摄影社区的焦距转换需求
- 使用了现代化的Web开发技术栈

---

**如果这个工具对你有帮助，请给个 ⭐ Star 支持一下！**
