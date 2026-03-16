# 小云记账报税 - 产品营销落地页

基于 React + Vite + TypeScript + Tailwind CSS 的现代化落地页项目。

---

## 🚀 快速开始

### 1. 安装依赖

```bash
cd site
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看效果

### 3. 构建生产版本

```bash
npm run build
```

构建产物在 `dist/` 目录

### 4. 预览生产版本

```bash
npm run preview
```

---

## 📂 项目结构

```
site/
├── src/
│   ├── components/          # React 组件
│   │   ├── Header.tsx       # 顶部导航
│   │   ├── Hero.tsx         # Hero 首屏
│   │   ├── RoleCards.tsx    # 角色卡片
│   │   ├── FeatureGrid.tsx  # 功能网格
│   │   ├── SceneCards.tsx   # 场景卡片
│   │   ├── StepsSection.tsx # 三步流程
│   │   ├── Testimonials.tsx # 用户评价
│   │   ├── GuaranteeGrid.tsx # 服务保障
│   │   ├── CTAFooter.tsx    # CTA 底部
│   │   └── index.ts         # 组件导出
│   ├── data/
│   │   └── mockData.ts      # 所有文案数据
│   ├── styles/
│   │   └── globals.css      # 全局样式
│   ├── App.tsx              # 主应用组件
│   └── main.tsx             # 入口文件
├── index.html
├── package.json
├── tailwind.config.js       # Tailwind 配置
├── vite.config.ts           # Vite 配置
└── tsconfig.json            # TypeScript 配置
```

---

## 🎨 设计系统

### 色彩

- **主色：** `#4A6CF7`（科技蓝）
- **辅助色：** `#E8F0FE`（清新蓝）、`#F5F7FA`（柔和蓝灰）
- **功能色：** 成功绿 `#52C41A`、警示橙 `#FA8C16`

### 组件

- **卡片圆角：** 12px - 16px
- **按钮圆角：** 24px（pill-shaped）
- **阴影：** 轻阴影 `0 2px 8px rgba(0,0,0,0.06)`

### 排版

- **H1：** 28-32px Bold
- **H2：** 22-24px SemiBold
- **Body：** 14-16px Regular

---

## ✏️ 修改文案

所有文案都在 `src/data/mockData.ts` 文件中，直接修改即可。

例如修改 Hero 标题：

```typescript
hero: {
  title: '你的新标题',  // 修改这里
  subtitle: '你的新副标题',
  // ...
}
```

---

## 🎯 页面结构（8 个区块）

1. **Hero 首屏** - 品牌 + 主标题 + CTA
2. **角色定位** - 3 个角色卡片（老板/会计/税务负责人）
3. **8 大核心功能** - 4×2 网格布局
4. **三大场景** - 3 列卡片（电商/小微/初创）
5. **三步完成** - 步骤列表 + 手机截图
6. **用户评价** - 6 条评价瀑布流
7. **五大保障** - 2×3 网格布局
8. **CTA Footer** - 行动号召

---

## 🛠️ 技术栈

- **框架：** React 18.3 + TypeScript 5.5
- **构建工具：** Vite 5.3
- **样式：** Tailwind CSS 3.4
- **包管理器：** npm 10.9

---

## 📱 响应式设计

- **移动端优先：** 默认单列布局
- **平板：** 2 列网格（≥640px）
- **桌面：** 3-4 列网格（≥1024px）

---

## 🚀 后续优化建议

### 可以添加的功能

1. **动效增强**
   - 滚动动画（AOS / Framer Motion）
   - 元素渐入效果
   - 数字计数动画

2. **表单功能**
   - 注册表单
   - 预约演示表单
   - 联系表单

3. **数据分析**
   - Google Analytics
   - 百度统计
   - 转化追踪

4. **SEO 优化**
   - Meta 标签完善
   - Sitemap
   - 结构化数据

5. **性能优化**
   - 图片懒加载
   - 代码分割
   - CDN 部署

---

## 📄 许可证

本项目为淘宝 AI 大赛参赛作品。

---

**创建日期：** 2026-03-16  
**版本：** 1.0.0
