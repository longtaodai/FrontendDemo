# 部署指南

项目已成功构建，生产文件在 `dist/` 目录中。

## 🚀 部署方式

### 方式一：Vercel 部署（推荐，最简单）

**步骤：**

1. **安装 Vercel CLI**（如果还没有）
```bash
npm install -g vercel
```

2. **登录 Vercel**
```bash
vercel login
```

3. **部署项目**
```bash
vercel --prod
```

或者直接访问 [vercel.com](https://vercel.com)，通过 GitHub 导入项目自动部署。

**优点：**
- ✅ 免费
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 自动部署（GitHub 推送自动部署）
- ✅ 自定义域名

---

### 方式二：Netlify 部署

**步骤：**

1. **安装 Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **登录 Netlify**
```bash
netlify login
```

3. **部署项目**
```bash
netlify deploy --prod --dir=dist
```

或者访问 [netlify.com](https://netlify.com)，拖拽 `dist` 文件夹到页面即可。

**优点：**
- ✅ 免费
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 表单处理功能

---

### 方式三：GitHub Pages 部署

**步骤：**

1. **安装 gh-pages**
```bash
npm install -D gh-pages
```

2. **在 package.json 添加部署脚本**
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. **部署**
```bash
npm run deploy
```

**注意：** 需要在 `vite.config.ts` 中设置 `base: '/your-repo-name/'`

---

### 方式四：传统服务器部署

**使用 Nginx：**

1. **将 dist 目录上传到服务器**
```bash
scp -r dist/* user@your-server:/var/www/html/
```

2. **配置 Nginx**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

3. **重启 Nginx**
```bash
sudo nginx -s reload
```

---

### 方式五：Docker 部署

**创建 Dockerfile：**

```dockerfile
FROM nginx:alpine
COPY dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**创建 nginx.conf：**

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**构建和运行：**
```bash
docker build -t iot-energy-management .
docker run -d -p 80:80 iot-energy-management
```

---

## 📝 环境变量配置

部署前，确保配置了正确的环境变量：

### Vercel
在 Vercel 项目设置中添加环境变量：
- `VITE_API_BASE_URL`
- `VITE_WS_BASE_URL`
- `VITE_AMAP_KEY`

### Netlify
在 Netlify 项目设置中添加环境变量（同上）

### 其他平台
根据平台要求配置环境变量

---

## 🔧 快速部署命令

### Vercel（推荐）
```bash
# 一键部署到 Vercel
npx vercel --prod
```

### Netlify
```bash
# 一键部署到 Netlify
npx netlify-cli deploy --prod --dir=dist
```

---

## ✅ 部署检查清单

- [ ] 构建成功（`npm run build`）
- [ ] 检查 `dist` 目录文件
- [ ] 配置环境变量
- [ ] 测试生产环境
- [ ] 配置自定义域名（可选）
- [ ] 配置 HTTPS（自动）
- [ ] 设置自动部署（可选）

---

## 🎯 推荐方案

**对于快速部署：** 使用 Vercel（最简单，5分钟搞定）

**对于企业部署：** 使用自己的服务器 + Nginx

**对于学习项目：** 使用 GitHub Pages（免费）

---

## 📞 需要帮助？

如果部署遇到问题，请检查：
1. 构建是否成功
2. 环境变量是否正确配置
3. 路由配置是否正确（SPA 需要重定向到 index.html）

