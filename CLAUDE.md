# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个基于 React 19 + TypeScript + Vite 的前端项目，用于计算等效焦距。项目使用现代化的工具链和最新的 React 版本。

## 开发命令

- **启动开发服务器**: `pnpm dev` 或 `npm run dev`
- **构建项目**: `pnpm build` 或 `npm run build`
- **代码检查**: `pnpm lint` 或 `npm run lint`
- **预览构建**: `pnpm preview` 或 `npm run preview`

## 项目架构

### 技术栈
- **前端框架**: React 19 (使用 StrictMode)
- **类型系统**: TypeScript (~5.8.3)
- **构建工具**: Vite 7.1.2
- **包管理器**: pnpm (根据 pnpm-lock.yaml)
- **代码规范**: ESLint 9.33.0 配置了 TypeScript、React Hooks 和 React Refresh 规则

### 目录结构
- `src/` - 源代码目录
  - `main.tsx` - 应用入口点，使用 React 19 的 createRoot API
  - `App.tsx` - 主应用组件
  - `assets/` - 静态资源
  - TypeScript 严格模式启用

### TypeScript 配置
- 使用项目引用 (Project References) 分离应用代码和构建工具配置
- `tsconfig.app.json` - 应用代码配置  
- `tsconfig.node.json` - Node.js 环境配置

### ESLint 配置
- 使用最新的 ESLint 9.x 扁平配置格式
- 集成 TypeScript ESLint、React Hooks 和 React Refresh 规则
- 忽略 `dist` 目录

## 开发注意事项

- 项目使用 React 19 的新特性，注意 API 变化
- 使用 pnpm 作为包管理器，确保使用正确的命令
- ESLint 配置较为严格，开发时注意代码规范
- Vite 提供 HMR 支持，修改代码时会自动刷新