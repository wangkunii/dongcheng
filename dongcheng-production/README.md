# 生产管理体系知识系统

## 项目概述

生产管理学院是东成大学九大专业学院之一，基于HTML/CSS构建的生产管理知识体系网站，全面展示生产管理的理念、方法、工具和实践案例。系统涵盖从精益生产、智能制造、计划排程到设备管理、成本控制的完整知识体系，适用于生产管理人员、工程师和企业管理者的学习和参考。

## 技术栈

- **前端框架**: 原生 HTML5 + CSS3（无需后端依赖）
- **设计风格**: 现代化卡片式布局，绿色主题配色，响应式设计
- **兼容性**: 支持桌面端、平板和手机端访问
- **部署方式**: 可部署至任意Web服务器或打包为移动APP

## 项目结构

```
dongcheng-production/
├── index.html                        # 首页总览
├── README.md                         # 项目说明文档
│
├── production-strategy/              # 生产战略模块
│   ├── index.html                    # 生产战略首页
│   ├── lean.html                     # 精益生产核心思想
│   ├── jit.html                      # JIT准时化生产
│   ├── rouxing.html                  # 柔性制造
│   └── zhineng.html                  # 智能制造
│
├── planning-scheduling/              # 计划与排程模块
│   ├── index.html                    # 计划排程首页
│   ├── mps.html                      # 主生产计划MPS
│   ├── mrp.html                      # 物料需求计划MRP
│   ├── capacity.html                 # 产能规划
│   └── scheduling.html               # 排程优化
│
├── process-management/               # 过程管理模块
│   ├── index.html                    # 过程管理首页
│   ├── sop.html                      # 标准作业SOP
│   ├── routing.html                  # 工艺路线
│   ├── takt.html                     # 节拍平衡
│   └── smed.html                     # 快速换模
│
├── equipment-management/             # 设备管理模块
│   ├── index.html                    # 设备管理首页
│   ├── tpm.html                      # TPM全员生产维护
│   ├── oee.html                      # OEE设备效率
│   └── inspection.html               # 设备点检
│
├── material-management/              # 物料管理模块
│   ├── index.html                    # 物料管理首页
│   ├── inventory.html                # 库存控制
│   ├── abc.html                      # ABC分类法
│   └── kanban.html                   # 看板管理
│
├── quality-control/                  # 质量控制模块
│   ├── index.html                    # 质量控制首页
│   ├── first.html                    # 首件检验
│   ├── inprocess.html                # 过程巡检
│   └── pokayoke.html                 # 防错技术
│
├── safety-environment/               # 安全与环境模块
│   ├── index.html                    # 安全环境首页
│   ├── responsibility.html           # 安全生产责任制
│   ├── hazard.html                   # 危险源辨识
│   └── 5s.html                       # 5S与目视化
│
├── performance-kpi/                  # 绩效指标模块
│   ├── index.html                    # 绩效指标首页
│   ├── kpi.html                      # KPI体系
│   ├── oee.html                      # OEE设备效率
│   └── delivery.html                 # 交付达成率
│
├── cost-management/                  # 成本管理模块
│   ├── index.html                    # 成本管理首页
│   ├── waste.html                    # 七大浪费
│   ├── standard.html                 # 标准成本
│   └── variance.html                 # 成本差异分析
│
├── digital-tools/                    # 数字化工具模块
│   └── index.html                    # 数字化工具首页
│
├── improvement-tools/                # 改善工具模块
│   ├── index.html                    # 改善工具首页
│   ├── ie.html                       # IE工业工程
│   ├── vsm.html                      # VSM价值流图
│   └── kaizen.html                   # 持续改善
│
└── innovation/                       # 创新迭代模块（新增）
    ├── index.html                    # 创新迭代首页
    ├── mass-customization.html       # 大规模定制
    ├── modular.html                  # 模块化制造
    ├── closed-loop.html              # 闭环供应链
    ├── cloud.html                    # 云制造
    └── agile/                        # 敏捷制造子模块
        ├── index.html                # 敏捷制造首页
        ├── agile-mindset.html        # 敏捷思维
        ├── agile-principles.html     # 敏捷原则
        ├── agile-methods.html        # 敏捷方法
        ├── agile-practices.html      # 敏捷实践
        ├── agile-organization.html   # 敏捷组织
        ├── agile-tools.html          # 敏捷工具
        └── lean-agile.html           # 精益敏捷结合
```

## 核心内容模块

### 1. 生产战略
深入解析精益生产理念、准时生产JIT、柔性制造和智能制造战略。

**核心内容**：
- 精益生产五大原则：价值、价值流、流动、拉动、完美
- 精益屋架构详解
- 十大精益工具
- JIT准时化生产与看板系统

### 2. 计划与排程
涵盖主生产计划MPS、物料需求计划MRP、产能规划和APS高级排程。

### 3. 过程管理
关注标准作业SOP、工艺路线优化、节拍平衡和快速换模SMED。

### 4. 设备管理
基于TPM全员生产维护的设备管理体系。

### 5. 物料管理
优化库存控制、看板管理和物料配送。

### 6. 质量控制
生产过程质量管理工具和方法。

### 7. 安全与环境
EHS管理体系和现场管理。

### 8. 绩效指标
生产KPI体系设计和数据分析。

### 9. 成本管理
生产成本控制和降本增效方法。

### 10. 数字化工具
MES、WMS、APS等数字化系统应用。

### 11. 改善工具
IE工业工程和持续改善方法。

### 12. 创新迭代（新增）
前沿生产理念与创新方法：
- **敏捷制造**：敏捷思维、快速响应、迭代开发
- **大规模定制**：个性化定制+规模经济
- **模块化制造**：产品模块化、即插即用
- **闭环供应链**：循环经济、绿色制造
- **云制造**：分布式制造、资源共享

## 首页结构

首页采用逻辑分组展示，包含六大板块：

| 板块 | 模块 | 描述 |
|------|------|------|
| 🏆 生产战略 | 精益生产、JIT、柔性制造、智能制造 | 生产管理核心理念 |
| 💡 核心理念 | 七大目标、七大浪费、PDCA循环 | 基础管理思想 |
| 📅 日常管理 | 计划排程、过程管理、设备管理 | 日常运营管理 |
| 🔒 质量安全 | 质量控制、安全环境 | 质量安全保障 |
| 📊 绩效成本 | 绩效指标、成本管理 | 绩效与成本控制 |
| 🚀 创新迭代 | 敏捷制造、大规模定制、云制造 | 前沿创新理念 |

## 功能特点

### 1. 模块化架构
- 13个独立知识模块（含创新迭代）
- 每个模块有独立首页和详细子页面
- 支持模块间快速跳转和内容关联

### 2. 丰富的知识内容
- 每个主题包含：概念解释、核心内容、实施步骤
- 提供检查清单和案例分析
- 涵盖实用工具和计算方法

### 3. 完善的导航系统
- 首页模块导航卡片
- 模块首页主题列表
- 页面内面包屑导航
- 返回链接快速跳转

### 4. 响应式设计
- 自适应桌面端、平板、手机
- 优化的触摸操作体验
- 适合移动办公和学习

### 5. 美观的视觉设计
- 现代化卡片式布局
- 绿色渐变主题配色
- 清晰的层次结构

## 使用方法

### 本地浏览
直接用浏览器打开 `index.html` 即可访问全部内容

### 部署到服务器
```bash
# 上传整个 production-management 文件夹到Web服务器
scp -r production-management user@server:/var/www/html/
```

### 打包为移动APP
项目可配置Capacitor打包为Android/iOS应用。

## 主题配色

```css
/* 生产管理体系 - 绿色主题 */
:root {
    --primary-color: #2e7d32;      /* 深绿 */
    --secondary-color: #43a047;    /* 中绿 */
    --accent-color: #66bb6a;       /* 浅绿 */
    --background: #e8f5e9;         /* 背景绿 */
    --text-primary: #1b5e20;       /* 文字深绿 */
}
```

## 页面内容结构

每个详细页面通常包含以下内容：
1. **📖 概念解释** - 定义、核心思想、基本原理
2. **💡 核心内容** - 方法论、工具、步骤详解
3. **🔧 实施工具** - 具体工具、表格、方法应用
4. **📊 应用案例** - 真实案例、效果数据
5. **📝 检查清单** - 实施检查项、评估标准

## 项目统计

| 指标 | 数量 |
|------|------|
| 总模块数 | 13个 |
| 核心主题 | 60+个 |
| 详细页面 | 80+个 |
| 核心工具 | 15+种 |

## 开发说明

### 添加新页面
1. 在对应模块目录下创建HTML文件
2. 参考现有页面的结构模板
3. 确保包含标准的内容区块
4. 更新模块首页的链接

### 自定义主题
修改CSS变量可以快速更换主题配色。

---

**生产管理体系** | 精益求精，追求卓越 | 持续改善，永无止境