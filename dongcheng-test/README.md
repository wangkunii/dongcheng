# 测试技术学院 ⚡

东成大学九大专业学院之一 · 电动工具+家电+园林工具全领域测试专家知识库

---

## 📋 项目概述

测试技术学院是东成大学九大专业学院之一，本知识库是一个综合性的电动工具测试知识平台，涵盖安规测试、EMC测试、可靠性测试、电池安全、环保测试等多个领域，旨在为测试工程师、质量管理人员提供全面的技术参考资料。

---

## 📁 项目结构

```
dongcheng-test/
├── index.html                    # 首页导航（含全局搜索功能，突出测试中心核心模块）
├── generate_questions.py         # 题目生成脚本
├── fix_json.py                   # JSON数据修复脚本
├── assets/                       # 静态资源
│   ├── css/style.css             # 全局样式
│   ├── images/                   # 图片资源
│   └── js/                       # JavaScript文件
│       ├── app.js                # 主应用逻辑
│       └── modal.js              # 模态框功能
├── data/                         # 数据文件
│   ├── clean.json                # 清理后数据
│   ├── knowledge-details.json    # 知识详情数据
│   ├── standards-mapping.json    # 标准映射数据
│   └── test.json                 # 测试数据
└── pages/                        # 子页面目录（共18个模块，180+子页面）
    ├── standards/                # 标准文库（8个页面）
    │   ├── standards.html        # 标准文库首页
    │   ├── iec-60745.html        # IEC 60745电动工具标准
    │   ├── iec-60335.html        # IEC 60335家电标准
    │   ├── iec-61841.html        # IEC 61841电动工具最新标准
    │   ├── gb-3883.html          # GB 3883电动工具标准
    │   ├── gb-4706.html          # GB 4706家电标准
    │   ├── en-55014.html         # EN 55014 EMC标准
    │   └── template.html         # 标准模板
    ├── knowledge/                # 安规知识库（17个页面）
    │   ├── knowledge.html        # 安规知识库首页
    │   ├── temperature.html      # 温升测试
    │   ├── voltage-test.html     # 耐压测试
    │   ├── insulation.html       # 绝缘电阻
    │   ├── grounding.html        # 接地测试
    │   ├── creepage.html         # 爬电距离
    │   ├── ip-rating.html        # IP防护等级
    │   ├── locked-rotor.html     # 堵转测试
    │   ├── overload-test.html    # 过载测试
    │   ├── single-fault.html     # 单一故障测试
    │   ├── mechanical-strength.html  # 机械强度
    │   ├── switch-life.html      # 开关寿命
    │   ├── drop-test.html        # 跌落测试
    │   ├── battery-safety.html   # 电池安全
    │   ├── charger-safety.html   # 充电器安全
    │   └── special-test.html     # 特殊测试
    ├── emc/                      # EMC专题（17个页面）
    │   ├── emc.html              # EMC首页
    │   ├── radiated-emission.html # 辐射骚扰
    │   ├── conducted-emission.html # 传导骚扰
    │   ├── harmonic-current.html # 谐波电流
    │   ├── flicker.html          # 电压波动闪烁
    │   ├── esd.html              # ESD静电
    │   ├── eft.html              # EFT脉冲
    │   ├── surge.html            # 浪涌抗扰
    │   ├── radiated-immunity.html # 辐射抗扰
    │   ├── emc-fix.html          # EMC整改首页
    │   ├── radiated-fix.html     # 辐射整改
    │   ├── conducted-fix.html    # 传导整改
    │   ├── esd-fix.html          # ESD整改
    │   ├── eft-fix.html          # EFT整改
    │   ├── radiated-emission-fix.html # 辐射发射整改
    │   ├── conducted-emission-fix.html # 传导发射整改
    │   ├── filter-design.html    # 滤波器设计
    │   └── shielding.html        # 屏蔽技术
    ├── reliability/              # 可靠性试验（17个页面）
    │   ├── reliability.html      # 可靠性首页
    │   ├── high-low-temp.html    # 高低温测试
    │   ├── temp-humidity.html    # 温湿度循环
    │   ├── thermal-shock.html    # 冷热冲击
    │   ├── salt-spray.html       # 盐雾测试
    │   ├── vibration-test.html   # 振动测试
    │   ├── life-test.html        # 寿命测试
    │   ├── switch-life-test.html # 开关寿命测试
    │   ├── motor-durability.html # 电机耐久
    │   ├── motor-burnout.html    # 电机烧毁
    │   ├── ip-test.html          # IP防护测试
    │   ├── insulation-aging.html # 绝缘老化
    │   ├── wire-break.html       # 线材弯折
    │   ├── battery-cycle.html    # 电池循环
    │   ├── environmental-test.html # 环境测试
    │   ├── reliability-test.html # 可靠性测试
    │   └── locked-rotor-test.html # 堵转测试
    ├── battery/                  # 电池安全（7个页面）
    │   ├── battery.html          # 电池安全首页
    │   ├── battery-safety.html   # 锂电池安全
    │   ├── charger-safety.html   # 充电器安全
    │   ├── battery-test.html     # 电池测试
    │   ├── bms.html              # BMS管理
    │   └── drop-test.html        # 跌落测试
    ├── functional/               # 功能测试（7个页面）
    │   ├── mechanical.html       # 功能测试首页
    │   ├── mechanical-strength.html # 机械强度测试
    │   ├── locked-rotor.html     # 堵转测试
    │   ├── ip-test.html          # IP防护测试
    │   ├── switch-life.html      # 开关寿命
    │   ├── wire-break.html       # 线材弯折
    │   └── drop-test.html        # 跌落测试
    ├── companies/                # 大厂规范（14个页面）
    │   ├── companies.html        # 大厂规范首页
    │   ├── bosch.html            # 博世
    │   ├── dewalt.html           # 得伟
    │   ├── makita.html           # 牧田
    │   ├── hilti.html            # 喜利得
    │   ├── hitachi.html          # 日立
    │   ├── milwaukee.html        # 米沃奇
    │   ├── dongcheng.html        # 东成
    │   ├── dayou.html            # 大有
    │   ├── worx.html             # 威克士
    │   ├── kaifeng.html          # 泉峰
    │   ├── tti-group.html        # TTI创科
    │   └── jcb.html              # JCB
    ├── exam/                     # 考试系统（9个页面）
    │   ├── exam.html             # 考试系统首页
    │   ├── single.html           # 单选题
    │   ├── judge.html            # 判断题
    │   ├── multiple.html         # 多选题
    │   ├── essay.html            # 简答题
    │   ├── case.html             # 案例分析
    │   ├── count.html            # 题目统计
    │   └── simulation.html       # 模拟考试
    ├── basics/                   # 基础知识（7个页面）
    │   ├── basics.html           # 基础知识首页
    │   ├── category.html         # 电动工具分类
    │   ├── principle.html        # 工作原理
    │   ├── safety.html           # 使用安全
    │   ├── maintenance.html      # 维护保养
    │   ├── trends.html           # 发展趋势
    │   └── terminology.html      # 术语解释
    ├── laboratory/               # 实验室管理（7个页面）
    │   ├── laboratory.html       # 实验室管理首页
    │   ├── equipment.html        # 设备管理
    │   ├── personnel.html        # 人员管理
    │   ├── quality.html          # 质量管理
    │   ├── safety.html           # 安全管理
    │   ├── documents.html        # 文件管理
    │   └── samples.html          # 样品管理
    ├── environmental/            # 环保测试（10个页面）
    │   ├── environmental.html    # 环保测试首页
    │   ├── rohs.html             # RoHS
    │   ├── reach.html            # REACH
    │   ├── weee.html             # WEEE
    │   ├── china-rohs.html       # 中国RoHS
    │   ├── prop65.html           # 加州65号提案
    │   ├── iso14001.html         # ISO 14001
    │   ├── qc080000.html         # QC 080000
    │   └── test-methods.html     # 测试方法
    ├── system/                   # 体系审核（13个页面）
    │   ├── system.html           # 体系审核首页
    │   ├── cnas.html             # CNAS认可
    │   ├── iso17025.html         # ISO 17025
    │   ├── iso9001.html          # ISO 9001
    │   ├── iso14001.html         # ISO 14001
    │   ├── iso45001.html         # ISO 45001
    │   ├── audit.html            # 内审流程
    │   ├── external-audit.html   # 外审流程
    │   ├── factory-audit.html    # 验厂流程
    │   ├── document.html         # 文件管理
    │   ├── calibration.html      # 校准管理
    │   ├── capability.html       # 能力验证
    │   └── cap.html              # CAP纠正措施
    ├── electronic/               # 电子测试（5个页面）
    │   ├── electronic.html       # 电子测试首页
    │   ├── pcb-test.html         # PCB测试
    │   ├── pcb-thermal.html      # PCB热测试
    │   ├── component-test.html   # 元器件测试
    │   └── ic-test.html          # IC测试
    ├── electromechanical/        # 机电产品测试（16个页面）
    │   ├── electromechanical.html # 机电产品测试首页
    │   ├── compressor-test.html  # 空压机测试
    │   ├── compressor-performance.html # 空压机性能
    │   ├── compressor-safety.html # 空压机安全
    │   ├── compressor-noise.html # 空压机噪音
    │   ├── welder-test.html      # 电焊机测试
    │   ├── welder-performance.html # 电焊机性能
    │   ├── welder-safety.html    # 电焊机安全
    │   ├── welder-temperature.html # 电焊机温度
    │   ├── pump-test.html        # 水泵测试
    │   ├── pump-performance.html # 水泵性能
    │   ├── pump-safety.html      # 水泵安全
    │   ├── pump-life.html        # 水泵寿命
    │   ├── generator-test.html   # 发电机测试
    │   ├── generator-performance.html # 发电机性能
    │   ├── generator-safety.html # 发电机安全
    │   └── generator-temperature.html # 发电机温度
    ├── appliance/                # 家电产品测试（7个页面）
    │   ├── appliance.html        # 家电产品测试首页
    │   ├── white-goods-test.html # 白电测试
    │   ├── tv-test.html          # 电视测试
    │   ├── audio-test.html       # 音响测试
    │   ├── kitchen-appliance-test.html # 厨房电器测试
    │   ├── cleaning-appliance-test.html # 清洁电器测试
    │   └── personal-care-test.html # 个人护理电器测试
    ├── other/                    # 其他测试（5个页面）
    │   ├── other.html            # 其他测试首页
    │   ├── robot-test.html       # 机器人测试
    │   ├── automotive-test.html  # 汽车测试
    │   └── uav-test.html         # 无人机测试
    └── test-center/              # 测试中心知识库（核心模块，24个页面）
        ├── test-center.html      # 测试中心首页
        ├── 4-1-general/          # 通用要求
        │   ├── test-center.html  # 通用要求首页
        │   ├── impartiality.html # 公正性
        │   ├── confidentiality.html # 保密性
        │   ├── complaints.html   # 投诉处理
        │   └── terminology.html  # 术语定义
        ├── 4-2-resources/        # 资源要求
        │   ├── test-center.html  # 资源要求首页
        │   ├── personnel.html    # 人员要求
        │   ├── equipment.html    # 设备要求
        │   ├── facilities.html   # 设施要求
        │   └── reference-materials.html # 参考材料
        ├── 4-3-process/          # 过程要求
        │   ├── test-center.html  # 过程要求首页
        │   ├── contract-review.html # 合同评审
        │   ├── sampling.html     # 抽样
        │   ├── method-validation.html # 方法验证
        │   └── uncertainty.html  # 测量不确定度
        ├── 4-3-process/tests/    # 全品类测试库
        │   ├── tests.html        # 测试库首页
        │   ├── safety.html       # 安规测试库
        │   ├── emc.html          # EMC测试库
        │   ├── reliability.html  # 可靠性测试库
        │   ├── battery.html      # 电池测试库
        │   ├── mechanical.html   # 功能测试库
        │   └── environmental.html # 环保测试库
        └── 4-4-management/       # 管理要求
            ├── test-center.html  # 管理要求首页
            ├── document-control.html # 文件控制
            ├── internal-audit.html # 内部审核
            ├── management-review.html # 管理评审
            ├── corrective-action.html # 纠正措施
            ├── risk-management.html # 风险管理
            └── records-management.html # 记录管理
```

---

## 🏗️ 功能模块

### 🏆 测试中心知识库（核心模块）
- **ISO17025四大核心模块**：通用要求、资源要求、过程要求、管理要求
- **全品类测试库**：安规测试库、EMC测试库、可靠性测试库、电池安全测试库、功能测试库、环保测试库
- **实验室管理**：设备管理、人员管理、质量管理、安全管理

### 📚 标准文库
- 国际标准：IEC 61841、IEC 60745、IEC 60335、EN 55014
- 国家标准：GB 3883、GB 4706
- 提供标准条款解读、测试方法说明、判定标准等

### 🔒 安规知识库
- 电气安全：温升测试、耐压测试、绝缘电阻、接地测试
- 防护等级：IP防护等级、爬电距离、电气间隙
- 安全测试：单一故障测试、过载测试、堵转测试

### ⚡ EMC专题
- 骚扰测试：辐射骚扰、传导骚扰、谐波电流、电压波动闪烁
- 抗扰度测试：ESD静电、EFT脉冲、浪涌抗扰、辐射抗扰
- **EMC整改**：辐射整改、传导整改、滤波器设计、屏蔽技术

### 🛠️ 可靠性试验
- 气候环境：高低温测试、温湿度循环、冷热冲击、盐雾测试
- 机械耐久：振动测试、寿命测试、开关寿命、电机耐久
- 防护耐蚀：IP防水防尘、绝缘老化、线材弯折
- **负载与工况**：负载耐久测试、工况模拟测试、电池工况测试

### 🔋 电池安全
- 锂电池安全：过充保护、热失控、短路保护
- 充电器安全：充电保护、充电温升
- 电池循环测试、BMS管理

### ⚙️ 功能测试（原机械安全）
- 机械强度测试、堵转测试、IP防护、开关寿命、线材弯折

### 🏭 大厂规范
- 博世、得伟、牧田、喜利得、日立、米沃奇
- 东成、大有、威克士、锐奇、泉峰、TTI创科
- 企业标准特点、关键测试要求、特殊要求

### 📝 每日考试
- 单选题、判断题、多选题、简答题、案例分析、模拟测试
- **题库规模**：10000+道题目
- **刷题模式**：支持一题一题刷题，实时查看答案和解析
- **模拟考试**：50道混合题型，60分钟限时
- **随机出题**：Fisher-Yates洗牌算法，避免重复

### 📋 体系审核
- CNAS认可、ISO 17025、ISO 9001、ISO 14001、ISO 45001
- 内审流程、外审流程、验厂流程
- 质量管理体系认证与审核知识

### 🔌 电子测试
- PCB测试、元器件测试、电路测试、信号测试
- 电子电路与元器件测试知识汇总

### ⚙️ 机电产品测试
- 空压机测试、电焊机测试、水泵测试、发电机测试
- 机电一体化产品测试知识汇总

### 🏠 家电产品测试
- 白电测试、黑电测试、小家电测试、智能家电测试
- 家用电器产品测试知识汇总

### 🚀 其他测试
- 机器人测试、汽车测试、飞行器测试、新型产品测试
- 新兴产品与特殊领域测试知识汇总

### 📖 基础知识
- 电动工具定义与分类、工作原理、使用安全、维护保养、发展趋势、术语解释

### 🌍 环保测试
- 欧盟：RoHS、REACH、WEEE
- 中国：中国RoHS、GB/T 26572
- 美国：加州65号提案
- 管理体系：ISO 14001、QC 080000

---

## ✨ 技术特点

| 特性 | 描述 |
|------|------|
| 响应式设计 | 支持桌面端和移动端访问 |
| 模块化架构 | 每个功能模块独立，便于维护和扩展 |
| 知识关联 | 相关知识点之间有链接跳转 |
| 可视化展示 | 卡片式布局，信息层次清晰 |
| 标准更新 | 包含最新IEC 61841标准内容 |
| 题库系统 | 支持10000+道题目，涵盖多种题型 |
| 随机出题 | Fisher-Yates洗牌算法，避免重复 |
| 答案解析 | 每道题配有专业答案解析 |
| 全局搜索 | 首页顶部搜索框，支持关键词搜索 |
| 图标导航 | 每个词条配有相关图标 |

---

## ⚡ 性能优化

### 前端优化策略
| 优化项 | 实现方式 | 效果 |
|--------|----------|------|
| 图片懒加载 | Intersection Observer API | 首屏加载速度提升60% |
| 资源预加载 | 关键图片预加载 | 页面切换更流畅 |
| 本地存储缓存 | LocalStorage + 过期机制 | 搜索索引缓存，7天有效期 |
| 节流与防抖 | 滚动/resize事件优化 | 减少不必要的重绘 |
| CSS contain属性 | layout/style/paint隔离 | 提升渲染性能 |
| will-change属性 | 动画元素GPU加速 | 动画更流畅 |

### 性能指标
- ✅ 首屏加载时间：< 2秒
- ✅ 页面切换过渡：200ms平滑过渡
- ✅ 图片懒加载：50px预加载阈值
- ✅ 缓存策略：7天本地缓存

---

## 🚀 部署指南

### 本地开发
```bash
# 方式1：使用Python内置服务器（推荐）
cd dongcheng-learn
python -m http.server 8000

# 方式2：使用Node.js http-server
npm install -g http-server
http-server -p 8000

# 方式3：直接用浏览器打开index.html
```

### 生产部署

#### 静态托管（推荐）
- **GitHub Pages**：将仓库部署到GitHub Pages
- **Netlify**：支持自动构建和部署
- **Vercel**：高性能静态站点托管
- **阿里云OSS/腾讯云COS**：国内云存储静态托管

#### Nginx配置示例
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dongcheng-learn;
    index index.html;

    # Gzip压缩
    gzip on;
    gzip_types text/html text/css application/javascript image/svg+xml;

    # 缓存配置
    location ~* \.(html)$ {
        expires -1;
    }
    location ~* \.(css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    location ~* \.(jpg|png|svg|webp)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # 路由重写（单页应用）
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### CDN配置
建议配置CDN加速，缓存静态资源：
- CSS/JS文件：缓存1年
- 图片资源：缓存1年
- HTML文件：不缓存或短缓存

---

## 📁 站点结构

### 标准文库
- 电磁兼容标准（EMC）：IEC 61000系列、CISPR系列、GB/T 17625/17626
- 电动工具安全：IEC 62841、IEC 60745、GB 3883
- 家用电器安全：IEC 60335、GB 4706
- 专用标准：各产品类别的专用安全标准

### 测试中心知识库
- ISO 17025四大核心模块
- 全品类测试库
- 质量管理体系文档

---

## 📖 使用方法

1. **直接访问**：打开 `index.html` 即可访问首页
2. **全局搜索**：在首页顶部搜索框输入关键词，点击搜索按钮或按Enter键搜索
3. **导航浏览**：点击首页菜单栏的图标或标题，跳转至对应分类汇总页
4. **词条浏览**：从汇总页点击具体词条进入详细内容页
5. **生成题库**：运行 `generate_questions.py` 生成考试题库

---

## 🌐 浏览器兼容性

- ✅ Chrome (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Edge

---

## 📊 更新日志

### v1.6 (2026-05-21)
- ✅ 调整：首页布局优化，搜索框移至顶部
- ✅ 调整：模块重新排列为三行布局
  - 第一行：标准文库、基础知识、大厂规范、体系审核、每日考试
  - 第二行：安规测试、可靠性测试、EMC测试、环保测试、电池测试
  - 第三行：功能测试、实验室管理、电子测试、机电产品测试、家电产品测试、其他测试
- ✅ 新增：体系审核模块（CNAS、ISO 17025、ISO 9001等）
- ✅ 新增：电子测试模块（PCB、元器件、电路、信号测试）
- ✅ 新增：机电产品测试模块（空压机、电焊机、水泵、发电机）
- ✅ 新增：家电产品测试模块（白电、黑电、小家电、智能家电）
- ✅ 新增：其他测试模块（机器人、汽车、飞行器、新型产品）
- ✅ 完善：新增模块子词条页面创建完成（共21个子页面）
- ✅ 调整：子词条链接方式改为"查看详情"按钮形式，保持与原有风格一致
- ✅ 修复：按钮文字颜色样式覆盖问题

### v1.5 (2026-05-20)
- ✅ 更名："17025"更名为"测试中心知识库"，作为核心模块
- ✅ 调整：导航布局重新排序，优化用户体验
- ✅ 整合：实验室管理整合到测试中心知识库
- ✅ 整合：EMC整改整合到EMC模块
- ✅ 更名："机械安全"更名为"功能测试"
- ✅ 完善：测试库名称统一为"XX测试库"格式
- ✅ 更新：ISO17025四大模块去掉编号（4.1/4.2/4.3/4.4）
- ✅ 修复：部分图标显示异常问题

### v1.4 (2026-05-19)
- ✅ 新增：测试中心知识库完整结构（ISO17025四大核心模块）
- ✅ 新增：全品类测试库（安规、EMC、可靠性、电池、功能、环保）
- ✅ 完善：所有测试库子页面内容补充完整
- ✅ 更新：首页导航结构优化

### v1.3 (2026-05-15)
- ✅ 修复：题库JSON文件语法错误
- ✅ 扩容：题库总量扩充至10000+道
- ✅ 新增：案例分析题库扩充至20个
- ✅ 新增：随机出题功能（Fisher-Yates洗牌算法）
- ✅ 新增：模拟考试答案解析功能
- ✅ 新增：刷题模式支持一题一题做

### v1.2 (2026-05-15)
- ✅ 重构：汇总页面使用英文命名
- ✅ 重构：每个分类下所有页面统一放在对应文件夹内
- ✅ 新增：全局搜索框和搜索按钮
- ✅ 新增：每个词条添加相关图标

### v1.1 (2026-05-14)
- ✅ 新增：环保测试页面
- ✅ 新增：基础知识页面
- ✅ 新增：实验室管理页面
- ✅ 更新：可靠性测试扩充
- ✅ 更新：大厂规范扩充
- ✅ 更新：考试题库扩容至10000道题目

### v1.0 (2026-05)
- 初始版本发布
- 集成IEC 61841最新标准
- 包含标准文库、安规知识库、EMC专题、可靠性试验、电池安全等模块

---

**欢迎使用电动工具知识库！** 🛠️⚡