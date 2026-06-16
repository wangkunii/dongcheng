# 东成大学 · Dongcheng Corporate University

🏛️ 企业级系统化培训平台，参考华为大学架构，整合九大专业学院，打造完整的员工学习与发展生态。

---

## 📋 项目概述

东成大学是东成企业的人才发展与知识管理中心，承担着企业文化传承、员工能力发展、组织能力建设三大使命。本平台整合了九大专业学院，提供从入门到精通的系统化培训体系，涵盖管理、职业发展、生产、质量、测试、数字化、研发、供应链、营销等全业务领域。

---

## 🎯 九大专业学院

| 学院 | 目录 | 定位 | 核心内容 | 状态 |
|------|------|------|----------|------|
| 👔 **管理者学院** | `dongcheng-manager/` | 领导力与管理能力培养 | 管理概念、角色认知、17大工具方法、实战案例 | ✅ 完善 |
| 💼 **职业发展学院** | `dongcheng-career/` | 核心岗位技能提升 | 12大岗位通道、11门通用课程、49个实用工具 | ✅ 完善 |
| 🏭 **生产管理学院** | `dongcheng-production/` | 精益生产与制造管理 | 13个知识模块：精益生产、TPM、计划排程、成本控制 | ✅ 完善 |
| 🎯 **质量管理学院** | `dongcheng-quality/` | 质量体系与改进 | ISO体系、六西格玛、FMEA/SPC/DOE、15个模块 | ✅ 完善 |
| ⚡ **测试技术学院** | `dongcheng-test/` | 产品测试技术全领域 | 安规、EMC、可靠性、电池安全、10000+题库 | ✅ 完善 |
| 📊 **数字化学院** | `dongcheng-digital/` | 数据驱动与系统建设 | 数据仪表盘 + Vue3 LIMS实验室管理系统 | ✅ 完善 |
| 🔬 **研发技术学院** | `dongcheng-rd/` | 产品研发与技术创新 | IPD流程、TRIZ创新、项目管理、知识产权、设计/仿真工具 | ✅ 完善 |
| 🚚 **供应链学院** | `dongcheng-supply/` | 供应链管理优化 | 供应商管理、采购策略、仓储优化、物流配送、需求预测 | ✅ 完善 |
| 🎨 **营销学院** | `dongcheng-marketing/` | 市场营销与品牌建设 | 市场调研、品牌建设、渠道管理、数字营销、营销数据分析 | ✅ 完善 |

---

## 📁 项目结构

```
dongcheng/
├── index.html                         # 东成大学首页（企业大学统一入口）
├── 404.html                           # 自定义404错误页面
├── README.md                          # 项目总览文档
│
├── assets/                            # 首页公共静态资源
│   ├── css/academy.css                # 首页统一样式（深蓝+金色主题）
│   └── js/academy.js                  # 首页交互脚本（滚动动画、导航高亮）
│
├── dongcheng-manager/                 # 👔 管理者学院（81个文件）
│   ├── README.md                      # 详细文档
│   ├── index.html                     # 学院首页
│   ├── pages/                         # 26+个知识页面（概念/层级/工具/案例）
│   ├── css/style.css                  # 莫兰迪配色样式（50KB+）
│   └── js/main.js                     # 交互脚本
│
├── dongcheng-career/                  # 💼 职业发展学院（79个文件）
│   ├── index.html                     # "职业学习装备站"首页
│   ├── */                             # 12个岗位通道页面
│   ├── courses/                       # 11门通用技能课程
│   └── tools/                         # 49个实用工具页面
│
├── dongcheng-production/              # 🏭 生产管理学院（90个文件）
│   ├── README.md                      # 详细文档
│   ├── index.html                     # 绿色主题首页
│   └── [13个模块]/                    # 生产全链路知识体系
│
├── dongcheng-quality/                 # 🎯 质量管理学院（92个文件）
│   ├── README.md                      # 详细文档
│   ├── index.html                     # 紫色主题首页
│   └── [15个模块]/                    # 质量全流程知识体系
│
├── dongcheng-test/                    # ⚡ 测试技术学院（500+个文件）
│   ├── README.md                      # 详细文档
│   ├── index.html                     # 蓝色主题首页
│   ├── assets/                        # 样式、图片、脚本
│   ├── data/                          # JSON数据文件
│   └── pages/                         # 18个模块、180+个子页面
│
├── dongcheng-digital/                 # 📊 数字化学院（188个文件）
│   ├── index.html                     # 蓝色主题首页
│   ├── dashboard/                     # 数字孪生智能驾驶舱
│   │   ├── index.html                 # 仪表盘主页面
│   │   ├── server.js                  # Node.js数据服务（端口3000）
│   │   ├── package.json               # express + multer + xlsx
│   │   ├── pages/                     # 10个业务看板页面
│   │   └── data/                      # JSON数据 + Excel源数据
│   └── lims/                          # 智能实验室信息管理系统
│       ├── README.md                  # 详细文档
│       ├── index.html                 # Vite入口
│       ├── src/                       # Vue3 + Element Plus源代码
│       ├── dist/                      # 构建产物（已可部署）
│       └── public/                    # 静态页面（home.html, intro.html）
│
├── dongcheng-rd/                      # 🔬 研发技术学院（完善）
│   ├── index.html                     # 青蓝色主题首页（8个知识模块）
│   └── pages/                         # 8个详细页面
│       ├── ipd-process.html           # IPD集成产品开发流程
│       ├── triz-innovation.html       # TRIZ创新方法
│       ├── rd-project-management.html  # 研发项目管理（NPI）
│       ├── ip-protection.html          # 知识产权保护
│       ├── design-tools.html           # 设计工具（CAD/CAE）
│       ├── simulation-tools.html       # 仿真工具（FEA/CFD）
│       ├── project-mgmt-tools.html     # 项目管理工具（PLM）
│       └── doe-methods.html           # 实验设计（DOE）
│
├── dongcheng-supply/                  # 🚚 供应链学院（完善）
│   ├── index.html                     # 靛蓝色主题首页（8个知识模块）
│   └── pages/                         # 8个详细页面
│       ├── supplier-management.html    # 供应商管理（SQE/TQRDC）
│       ├── purchasing-strategy.html    # 采购策略（TCO/杠杆采购）
│       ├── warehouse-optimization.html # 仓储优化（WMS/布局）
│       ├── logistics-distribution.html # 物流配送（TMS/路径优化）
│       ├── supplier-collaboration.html # 供应商协同（VMI/SRM）
│       ├── inventory-collaboration.html # 库存协同（JIT/VMI）
│       ├── demand-forecasting.html    # 需求预测（时间序列/机器学习）
│       └── global-sourcing.html       # 全球化采购（INCOTERMS/风险）
│
└── dongcheng-marketing/               # 🎨 营销学院（完善）
    ├── index.html                     # 玫红色主题首页（8个知识模块）
    └── pages/                         # 8个详细页面
        ├── market-research.html       # 市场调研（定性/定量）
        ├── brand-building.html         # 品牌建设（定位/Identity）
        ├── channel-management.html     # 渠道管理（冲突/激励）
        ├── customer-relationship.html  # 客户关系管理（CRM/满意度）
        ├── social-media.html           # 社交媒体营销（内容/社群）
        ├── content-marketing.html      # 内容营销（故事/SEO）
        ├── seo-sem.html               # SEO/SEM（搜索优化/竞价）
        └── marketing-analytics.html    # 营销数据分析（ROI/归因）
```

---

## 🏗️ 培训体系架构

参考华为大学「任职资格体系」，构建五阶培训体系：

| 阶段 | 目标人群 | 核心能力 | 对应学院 |
|------|----------|----------|----------|
| **01** 新员工 | 入职0-6个月 | 文化融入、岗位基础 | 各学院入门课程 |
| **02** 骨干员工 | 业务能手 | 专业技能深化、项目经验 | 职业发展、生产、质量、测试 |
| **03** 一线管理者 | 班组长/主管 | 角色转换、任务管理、团队建设 | 管理者学院L1 |
| **04** 中层管理者 | 部门经理 | 战略拆解、跨部门协作、梯队建设 | 管理者学院L2 |
| **05** 高层管理者 | 总监/高管 | 战略规划、组织建设、文化塑造 | 管理者学院L3 |

---

## 🛠️ 技术架构

| 子项目 | 前端技术 | 构建方式 | 说明 |
|--------|----------|----------|------|
| **根首页** | 原生 HTML + CSS + JS | 静态文件 | 深蓝+金色主题 |
| **管理者学院** | 原生 HTML + CSS + JS | 静态文件 | 莫兰迪配色，独立样式系统 |
| **职业发展学院** | 原生 HTML + 内联CSS | 静态文件 | 咖啡色主题 |
| **生产管理学院** | 原生 HTML + 内联CSS | 静态文件 | 绿色主题 |
| **质量管理学院** | 原生 HTML + 内联CSS | 静态文件 | 紫色渐变主题 |
| **测试技术学院** | 原生 HTML + CSS + JS | 静态文件 + Python脚本 | 蓝色主题 |
| **数字化学院-仪表盘** | 原生 HTML + Node.js | `node server.js` | 数据看板服务 |
| **数字化学院-LIMS** | Vue 3 + Vite + Element Plus | `npm run build` | SPA应用，已构建 |
| **研发技术学院** | 原生 HTML + 内联CSS | 静态文件 | 青蓝色主题，8个知识模块 |
| **供应链学院** | 原生 HTML + 内联CSS | 静态文件 | 靛蓝色主题，8个知识模块 |
| **营销学院** | 原生 HTML + 内联CSS | 静态文件 | 玫红色主题，8个知识模块 |

---

## 🚀 快速开始

### 本地浏览（静态页面）
直接用浏览器打开 `index.html` 即可访问东成大学首页：

```bash
# 方式1：直接双击打开
start index.html

# 方式2：使用Python内置服务器（推荐，支持AJAX）
python -m http.server 8000
# 访问: http://localhost:8000
```

### 启动数据仪表盘（数字化学院）
```bash
cd dongcheng-digital/dashboard
npm install
node server.js
# 访问: http://localhost:3000
```

### 启动LIMS系统（数字化学院）
```bash
cd dongcheng-digital/lims
npm install
npm run dev
# 访问: http://localhost:3000
```

---

## 🎨 设计风格

| 子项目 | 主题色 | 风格 |
|--------|--------|------|
| 根首页 | #1e3a5f（深蓝）+ #c9a961（金色） | 稳重企业风 |
| 管理者学院 | #6b7a8f（雾灰蓝） | 莫兰迪色系 |
| 职业发展学院 | #8B7355（咖啡色） | 温暖质感 |
| 生产管理学院 | #2e7d32（深绿） | 工业科技感 |
| 质量管理学院 | 紫色渐变 | 专业严谨 |
| 测试技术学院 | 蓝色渐变 | 技术感 |
| 数字化学院 | #4A90D9（科技蓝） | 数据科技感 |
| 研发技术学院 | #00acc1（青蓝） | 创新未来感 |
| 供应链学院 | #3f51b5（靛蓝） | 高效协同感 |
| 营销学院 | #e91e63（玫红） | 活力创意感 |

---

## ✨ 功能特点

- **系统化架构**：九大专业学院，覆盖全业务岗位培训需求
- **制造业特色**：针对电动工具制造业的实际需求，内容实战可落地
- **完整覆盖**：从研发（IPD/TRIZ）到供应链（SQE/VMI）到营销（品牌/渠道）的全链路
- **实战导向**：每个工具都配真实案例，读完即可上手
- **路径清晰**：五阶成长路径，从新员工到高层管理者
- **知识关联**：跨学院知识点相互链接，形成知识网络
- **多技术栈**：涵盖静态页面、Vue SPA、Node.js服务等多种技术方案
- **双重通道**：管理通道 + 专业通道，双轨职业发展
- **智能系统**：LIMS实验室管理系统支持AI助手、飞书推送、流程可视化

---

## 📊 项目统计

| 指标 | 数量 |
|------|------|
| 专业学院 | 9个 |
| 总文件数 | 1200+ |
| 核心岗位通道 | 20+ |
| 系统课程 | 300+ |
| 知识模块 | 110+ |
| 管理工具 | 70+ |
| 实战案例 | 80+ |
| 题库规模 | 10000+ |
| EXCEL数据看板 | 10个 |
| 详细子页面 | 150+ |

**各学院页面统计：**
- 管理者学院：26+ 页面
- 职业发展学院：72 页面（12通道+11课程+49工具）
- 生产管理学院：13+ 页面
- 质量管理学院：15+ 页面
- 测试技术学院：180+ 页面
- 数字化学院：10+ 页面
- **研发技术学院：8 页面** ✅
- **供应链学院：8 页面** ✅
- **营销学院：8 页面** ✅

---

## 📝 开发说明

### 添加新学院
1. 在根目录创建新文件夹：`dongcheng-new/`
2. 创建首页：`index.html`
3. 在顶层 `index.html` 中添加学院卡片入口
4. 创建该学院的 README.md 文档
5. 更新本 README 文档

### 修改样式
- 首页样式：`assets/css/academy.css`
- 管理者学院样式：`dongcheng-manager/css/style.css`
- 其他学院样式：各学院内联样式或独立CSS文件

---

## 📚 各学院详细架构

### 🔬 研发技术学院（dongcheng-rd）
面向电动工具制造业的研发人员，涵盖从概念到量产的完整产品开发流程。

**核心模块：**
1. **IPD集成产品开发流程** - 概念、计划、开发、验证、发布、生命周期
2. **TRIZ创新方法** - 40个发明原理、矛盾矩阵、物场分析
3. **研发项目管理** - NPI流程、项目计划、风险管理
4. **知识产权保护** - 专利布局、侵权风险、商业秘密
5. **设计工具** - SolidWorks、Creo、AutoCAD、电气设计
6. **仿真工具** - ANSYS、Abaqus、Fluent、模态分析
7. **项目管理工具** - PLM系统、需求管理、配置管理
8. **实验设计** - DOE方法、正交试验、参数优化

---

### 🚚 供应链学院（dongcheng-supply）
构建高效协同的供应链体系，降低总成本，提升响应速度。

**核心模块：**
1. **供应商管理** - 准入评估、SQE、TQRDC评分、绩效改进
2. **采购策略** - TCO总拥有成本、杠杆采购、战略供应商
3. **仓储优化** - WMS系统、布局设计、入库出库流程
4. **物流配送** - TMS系统、路径优化、运费谈判
5. **供应商协同** - SRM系统、VMI、EDI数据交换
6. **库存协同** - JIT准时制、安全库存、库存周转率
7. **需求预测** - 时间序列、机器学习、促销影响
8. **全球化采购** - INCOTERMS、汇率风险、海外供应商

---

### 🎨 营销学院（dongcheng-marketing）
提升品牌影响力和市场占有率的系统化营销能力。

**核心模块：**
1. **市场调研** - 定性研究、定量研究、用户画像、竞品分析
2. **品牌建设** - 品牌定位、Identity系统、品牌资产管理
3. **渠道管理** - 经销商选择、冲突处理、激励政策
4. **客户关系管理** - CRM系统、满意度调查、忠诚计划
5. **社交媒体营销** - 内容策略、社群运营、KOL合作
6. **内容营销** - 故事叙述、白皮书、视频营销
7. **SEO/SEM** - 搜索优化、Google Ads、关键词策略
8. **营销数据分析** - ROI计算、归因模型、A/B测试

---

---

## 🔗 相关链接

- **华为大学**：https://www.huawei.com/cn/about-huawei/university
- **海尔大学**：https://www.haier.net/cn/about/haier_university/

---

**东成大学 · Dongcheng Corporate University**  
使命：让每一位东成人都拥有持续成长的路径  
愿景：成为中国制造业最具价值的企业培训平台

---

*仅供企业内部学习交流使用*  
*© 2026 东成大学*
