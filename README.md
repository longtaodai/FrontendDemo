# 物联网能源管理后台系统

基于 React + TypeScript + Ant Design 构建的现代化能源管理平台。

## 🚀 技术栈

### 核心框架
- **React 18.2+** - 现代化UI框架
- **TypeScript 5.0+** - 类型安全
- **Vite 5.0+** - 极速构建工具

### UI框架
- **Ant Design 5.x** - 企业级UI组件库
- **@ant-design/icons** - 图标库

### 路由
- **React Router v6** - 路由管理

### 状态管理
- **Zustand** - 轻量级状态管理
- **React Query** - 服务端状态管理

### 数据可视化
- **ECharts** - 图表库
- **echarts-for-react** - React封装

### 工具库
- **Axios** - HTTP客户端
- **dayjs** - 日期处理
- **WebSocket** - 实时通信

## 📦 安装

```bash
# 安装依赖
npm install

# 或使用 yarn
yarn install

# 或使用 pnpm
pnpm install
```

## 🛠️ 开发

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint

# 代码格式化
npm run format
```

## 📁 项目结构

```
src/
├── api/              # API接口
│   ├── auth.ts      # 认证相关
│   └── energy.ts    # 能源数据相关
├── assets/          # 静态资源
├── components/      # 公共组件
├── contexts/        # React Context
│   └── AuthContext.tsx
├── layouts/         # 布局组件
│   └── MainLayout/  # 主布局
├── pages/           # 页面组件
│   ├── Login/       # 登录页
│   └── Dashboard/   # 仪表板
├── router/          # 路由配置
├── styles/          # 样式文件
├── types/           # TypeScript类型
├── utils/           # 工具函数
│   ├── auth.ts      # 认证工具
│   ├── request.ts   # HTTP请求
│   └── websocket.ts # WebSocket客户端
├── config/          # 配置文件
├── App.tsx          # 根组件
└── main.tsx         # 入口文件
```

## 🔧 配置

### 环境变量

创建 `.env` 文件：

```env
VITE_API_BASE_URL=https://www.iot-safe.com:8443
VITE_WS_BASE_URL=wss://www.iot-safe.com:8443
VITE_AMAP_KEY=your_amap_key
```

## ✨ 功能特性

- ✅ 用户认证（手机/邮箱 + 验证码登录）
- ✅ 响应式布局（侧边栏可折叠）
- ✅ 数据可视化（多种图表展示）
- ✅ 实时数据推送（WebSocket）
- ✅ 路由守卫（权限控制）
- ✅ TypeScript 类型安全
- ✅ 代码分割和懒加载
- ✅ 现代化UI设计

## 📝 开发规范

### 代码风格
- 使用 ESLint 进行代码检查
- 使用 Prettier 进行代码格式化
- 遵循 React Hooks 最佳实践

### 提交规范
- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码格式
- refactor: 重构
- test: 测试
- chore: 构建/工具

## 📄 许可证

Apache License 2.0

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
