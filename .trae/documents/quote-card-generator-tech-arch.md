## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[html2canvas库]
    C --> D[Canvas渲染]
    D --> E[图片下载]
    
    subgraph "前端层"
        B
        C
        D
    end
```

## 2. 技术描述

* **前端**：React\@18 + Tailwind CSS\@3 + Vite

* **初始化工具**：vite-init

* **核心库**：html2canvas\@1.4.1（图片生成）、react-qr-code\@2.0.11（二维码生成）

* **后端**：无（纯前端应用）

## 3. 路由定义

| 路由     | 用途         |
| ------ | ---------- |
| /      | 主页，金句卡片生成器 |
| /about | 关于页面，使用说明  |

## 4. 核心组件架构

### 4.1 主要组件结构

```typescript
interface QuoteCardProps {
  text: string;
  avatar?: string;
  userName: string;
  date: string;
  bookTitle: string;
  chapter: string;
  authors: string;
  showQRCode: boolean;
}

interface ConfigPanelProps {
  text: string;
  setText: (text: string) => void;
  avatar: string;
  setAvatar: (avatar: string) => void;
  userName: string;
  setUserName: (name: string) => void;
  date: string;
  setDate: (date: string) => void;
  bookTitle: string;
  setBookTitle: (title: string) => void;
  chapter: string;
  setChapter: (chapter: string) => void;
  authors: string;
  setAuthors: (authors: string) => void;
}
```

### 4.2 图片生成流程

```typescript
// 使用html2canvas生成图片
const generateImage = async (element: HTMLElement): Promise<string> => {
  const canvas = await html2canvas(element, {
    width: 1242,
    height: 1660,
    scale: 2, // 提高清晰度
    backgroundColor: '#1d1d1d',
    useCORS: true,
    allowTaint: true
  });
  return canvas.toDataURL('image/png', 1.0);
};
```

## 5. 样式规范

### 5.1 卡片样式定义

```css
.card-container {
  width: 1242px;
  height: 1660px;
  background-color: #1d1d1d;
  padding: 60px;
  display: flex;
  flex-direction: column;
  position: relative;
}

.text-content {
  color: #e7d9b5;
  font-size: 48px;
  line-height: 1.6;
  font-weight: 400;
  margin: 40px 0;
}

.watermark {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  color: #e7d9b5;
  font-size: 24px;
  opacity: 0.7;
}
```

### 5.2 响应式布局

* **桌面端**：左右分栏，左侧400px固定宽度配置面板

* **平板端**：上下布局，配置面板高度自适应

* **手机端**：单列布局，简化配置项

## 6. 性能优化

### 6.1 图片生成优化

* 使用Canvas 2倍缩放提高清晰度

* 预加载字体文件避免渲染延迟

* 异步生成避免阻塞UI

### 6.2 用户体验优化

* 实时预览防抖处理（300ms）

* 本地存储用户配置信息

* 图片生成进度指示器

## 7. 部署配置

### 7.1 构建配置

```javascript
// vite.config.js
export default {
  build: {
    target: 'es2015',
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          'html2canvas': ['html2canvas'],
          'qr-code': ['qrcode']
        }
      }
    }
  }
}
```

### 7.2 静态资源优化

* 字体文件子集化减少体积

* 图片资源WebP格式优化

* CDN加速静态资源

