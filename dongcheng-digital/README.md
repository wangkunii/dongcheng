# 数字化学院 📊

东成大学旗下专注于数据驱动决策与信息化系统建设的专业学院，涵盖数据仪表盘和智能LIMS两大核心产品。

---

## 📋 项目概述

数字化学院致力于培养员工的数字化能力，帮助企业实现数字化转型。学院包含两大子系统：
- **数字孪生智能驾驶舱**：集团级数据可视化平台，实时监控各业务部门核心指标
- **智能LIMS系统**：Vue3 + Element Plus 驱动的实验室信息管理系统

---

## 📁 项目结构

```
dongcheng-digital/
├── index.html                       # 数字化学院首页（科技蓝主题）
├── README.md                        # 本文档
│
├── dashboard/                       # 📊 数字孪生智能驾驶舱
│   ├── index.html                   # 仪表盘主页面
│   ├── server.js                    # Node.js 数据服务（端口3000）
│   ├── package.json                 # express + multer + xlsx
│   ├── create-pages.js              # 页面生成脚本
│   ├── create-templates.js          # 模板生成脚本
│   ├── import-excel.js              # Excel数据导入脚本
│   ├── pages/                       # 10个业务看板页面
│   │   ├── sales.html               # 销售看板
│   │   ├── finance.html             # 财务看板
│   │   ├── hr.html                  # HR看板
│   │   ├── production.html          # 生产看板
│   │   ├── purchase.html            # 采购看板
│   │   ├── quality.html             # 质量看板
│   │   ├── rdcenter.html            # 研发中心看板
│   │   ├── supply.html              # 供应链看板
│   │   ├── warehouse.html           # 仓储看板
│   │   └── testcenter.html          # 测试中心看板
│   ├── data/                        # JSON数据文件（10个）
│   └── origin/                      # Excel源数据文件（10个）
│
└── lims/                            # 🧪 智能实验室信息管理系统
    ├── README.md                    # LIMS详细文档
    ├── index.html                   # Vite入口HTML
    ├── package.json                 # Vue3 + Vite + Element Plus
    ├── vite.config.js               # Vite构建配置
    ├── netlify.toml                 # Netlify部署配置
    ├── src/                         # 源代码目录
    │   ├── main.js                  # 应用入口
    │   ├── App.vue                  # 根组件
    │   ├── router/index.js          # Vue Router路由配置
    │   ├── store/index.js           # Pinia状态管理
    │   ├── components/              # 公共组件
    │   │   ├── Layout.vue           # 全局布局
    │   │   ├── WorkFlow.vue         # 自研工作流引擎
    │   │   ├── Report.vue           # 自研报表引擎
    │   │   ├── CommonTable.vue      # 通用表格组件
    │   │   ├── SmartWorkflow.vue    # 智能流程可视化
    │   │   ├── SmartTable.vue       # 多维表格
    │   │   └── SmartNotification.vue # 智能通知中心
    │   └── views/                   # 业务页面（16个Vue组件）
    ├── public/                      # 静态资源
    │   ├── home.html                # 系统首页
    │   ├── intro.html               # 系统架构介绍
    │   └── _redirects               # Netlify路由配置
    └── dist/                        # 构建产物（已可部署）
```

---

## 🏗️ 核心功能

### 数字孪生智能驾驶舱

| 看板 | 核心指标 |
|------|----------|
| 📈 销售看板 | 销售额、达成率、客户分析、区域分布 |
| 💰 财务看板 | 收入/成本/利润、现金流、应收应付 |
| 👥 HR看板 | 人员编制、考勤、培训进度、绩效分布 |
| 🏭 生产看板 | 产量、设备状态、效率、良率 |
| 🛒 采购看板 | 采购进度、供应商绩效、成本、准时率 |
| ✅ 质量看板 | 不良率、合格率、客户投诉、质量成本 |
| 🔬 研发中心 | 项目进度、专利数、研发投入 |
| 🏬 仓储看板 | 库存状态、周转率、呆滞分析 |
| 🚚 供应链看板 | 交付准时率、物流成本 |
| 🧪 测试中心 | 测试任务、通过率、设备利用率 |

### 智能LIMS系统

详见 `lims/README.md`，核心功能包括：
- **业务流程**：合同评审 → 样品登记 → 任务分配 → 做样 → 审核 → 报告
- **资源管理**：设备/人员/材料全生命周期管理
- **质量管理**：符合ISO17025标准，内审/纠正预防措施
- **智能功能**：AI助手、飞书推送、流程可视化、多维表格
- **办公自动化**：公告管理、内部邮件

---

## 🛠️ 技术栈

| 子系统 | 技术栈 |
|--------|--------|
| 数字化学院首页 | 原生 HTML + CSS（科技蓝主题） |
| 数据仪表盘 | HTML + Node.js (Express) + ECharts + Excel |
| LIMS系统 | Vue 3 + Vite + Element Plus + Vue Router + Pinia + ECharts + Axios |

---

## 🚀 快速开始

### 浏览学院首页
```bash
# 直接打开
start dongcheng-digital/index.html
```

### 启动数据仪表盘
```bash
cd dongcheng-digital/dashboard
npm install
node server.js
# 访问: http://localhost:3000
```

### 启动LIMS系统
```bash
cd dongcheng-digital/lims
npm install
npm run dev
# 访问: http://localhost:3000
```

### 构建LIMS生产版本
```bash
cd dongcheng-digital/lims
npm run build
# 构建产物在 dist/ 目录
```

---

## 🎨 设计风格

| 元素 | 说明 |
|------|------|
| 学院首页 | 科技蓝主题（#4A90D9），深蓝Hero，绿色辅助 |
| 仪表盘 | 深蓝暗色主题，科技感数据大屏 |
| LIMS系统 | 马卡龙配色，柔和粉紫蓝渐变，圆角卡片 |

---

## 📊 页面统计

| 子系统 | 页面数 | 文件数 |
|--------|--------|--------|
| 学院首页 | 1 | 1 |
| 数据仪表盘 | 11+ | 30+ |
| LIMS系统 | 20+ | 150+ |
| **总计** | **32+** | **188** |

---

## 📝 开发说明

### 数据仪表盘
- 数据文件位于 `dashboard/data/`（JSON格式）
- Excel源数据在 `dashboard/origin/`，可通过 `import-excel.js` 导入
- 看板页面由 `create-pages.js` 自动生成

### LIMS系统
- 源代码在 `lims/src/`，使用 Vue 3 Composition API
- 已构建产物在 `lims/dist/`，可直接部署
- 支持 Netlify 一键部署（配置见 `netlify.toml`）

---

**数字化学院** | 数据驱动决策，智慧赋能未来  
© 2026 东成大学
