const fs = require('fs');
const path = require('path');

const pagesDir = 'pages';
if (!fs.existsSync(pagesDir)) fs.mkdirSync(pagesDir);

function createPage(pageName, title, icon, content) {
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>${title} - 江苏东成集团</title>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  background: linear-gradient(180deg, #050a12 0%, #081220 100%);
  color: #fff;
  font-family: "Microsoft YaHei", sans-serif;
  padding: 20px;
  min-height: 100vh;
}
.header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 15px 30px;
  background: rgba(0, 212, 255, 0.08);
  border-radius: 12px;
  margin-bottom: 20px;
}
.title { font-size: 22px; font-weight: bold; color: #00d4ff; }
.back-btn {
  padding: 8px 20px;
  background: rgba(0, 212, 255, 0.2);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 20px;
  color: #00d4ff;
  cursor: pointer;
}
.stats-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;
  margin-bottom: 20px;
}
.stat-card {
  background: rgba(8, 20, 40, 0.9);
  border-radius: 12px; padding: 20px;
  border: 1px solid rgba(0, 212, 255, 0.2);
}
.stat-icon { font-size: 28px; margin-bottom: 10px; }
.stat-value { font-size: 26px; font-weight: bold; color: #00d4ff; }
.stat-label { font-size: 12px; color: #8ec5fc; margin-top: 4px; }
.table-container {
  background: rgba(8, 20, 40, 0.9);
  border-radius: 12px;
  border: 1px solid rgba(0, 212, 255, 0.2);
  padding: 20px;
  margin-bottom: 15px;
}
.table-title { color: #00d4ff; font-size: 16px; margin-bottom: 15px; }
.data-table {
  width: 100%; border-collapse: collapse;
}
.data-table th, .data-table td {
  padding: 12px; text-align: left;
  border-bottom: 1px solid rgba(0, 212, 255, 0.15);
}
.data-table th { color: #00d4ff; font-size: 13px; }
.data-table td { color: #8ec5fc; font-size: 13px; }
.chart-container {
  background: rgba(8, 20, 40, 0.9);
  border-radius: 12px;
  border: 1px solid rgba(0, 212, 255, 0.2);
  padding: 20px;
}
.chart-title { color: #00d4ff; font-size: 16px; margin-bottom: 15px; }
.chart-canvas { width: 100%; height: 300px; }
</style>
</head>
<body>
<div class="header">
  <div class="title">${icon} ${title}</div>
  <button class="back-btn" onclick="window.location.href='../index.html'">← 返回总览</button>
</div>
${content}
</body>
</html>`;

  fs.writeFileSync(path.join(pagesDir, `${pageName}.html`), html);
  console.log(`✓ 创建页面: ${pageName}.html`);
}

const pages = {
  purchase: {
    title: '采购管理',
    icon: '🛒',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">💰</div><div class="stat-value">18.5亿</div><div class="stat-label">采购总额</div></div>
  <div class="stat-card"><div class="stat-icon">🏭</div><div class="stat-value">234家</div><div class="stat-label">供应商</div></div>
  <div class="stat-card"><div class="stat-icon">✅</div><div class="stat-value">98.5%</div><div class="stat-label">准时交付</div></div>
  <div class="stat-card"><div class="stat-icon">📉</div><div class="stat-value">3.2%</div><div class="stat-label">成本下降</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 供应商列表</div>
  <table class="data-table">
    <tr><th>供应商</th><th>采购额(万)</th><th>占比</th><th>交付率</th><th>评级</th><th>合作年限</th></tr>
    <tr><td>博世（中国）有限公司</td><td>28000</td><td>15.1%</td><td>99.5%</td><td>A</td><td>12年</td></tr>
    <tr><td>日本电产株式会社</td><td>21000</td><td>11.4%</td><td>98.8%</td><td>A</td><td>8年</td></tr>
    <tr><td>三星SDI</td><td>18000</td><td>9.7%</td><td>99.2%</td><td>A</td><td>6年</td></tr>
    <tr><td>江苏上上电缆集团</td><td>12500</td><td>6.7%</td><td>98.5%</td><td>A</td><td>10年</td></tr>
    <tr><td>浙江正泰电器</td><td>11800</td><td>6.4%</td><td>97.8%</td><td>B+</td><td>8年</td></tr>
  </table>
</div>`
  },
  sales: {
    title: '销售管理',
    icon: '📦',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">💰</div><div class="stat-value">68.65亿</div><div class="stat-label">销售总额</div></div>
  <div class="stat-card"><div class="stat-icon">🏬</div><div class="stat-value">3万家</div><div class="stat-label">国内门店</div></div>
  <div class="stat-card"><div class="stat-icon">🌍</div><div class="stat-value">1万家</div><div class="stat-label">海外专卖角</div></div>
  <div class="stat-card"><div class="stat-icon">📈</div><div class="stat-value">13.79亿</div><div class="stat-label">海外营收</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 产品销售分布</div>
  <table class="data-table">
    <tr><th>产品类别</th><th>销售额(亿)</th><th>占比</th><th>销量(万台)</th><th>同比增长</th><th>区域</th></tr>
    <tr><td>电动工具</td><td>45.2</td><td>65.8%</td><td>1850</td><td>↑5.2%</td><td>国内</td></tr>
    <tr><td>园林工具</td><td>12.8</td><td>18.6%</td><td>520</td><td>↑3.1%</td><td>国内</td></tr>
    <tr><td>测量工具</td><td>6.5</td><td>9.5%</td><td>280</td><td>↑2.8%</td><td>国内</td></tr>
    <tr><td>配件耗材</td><td>4.15</td><td>6.1%</td><td>297</td><td>↑4.5%</td><td>国内</td></tr>
    <tr><td>海外市场</td><td>13.79</td><td>20.4%</td><td>680</td><td>↑8.2%</td><td>海外</td></tr>
  </table>
</div>`
  },
  production: {
    title: '生产管理',
    icon: '🏭',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">⚙️</div><div class="stat-value">75%</div><div class="stat-label">产能负荷</div></div>
  <div class="stat-card"><div class="stat-icon">🔄</div><div class="stat-value">88%</div><div class="stat-label">稼动率</div></div>
  <div class="stat-card"><div class="stat-icon">📊</div><div class="stat-value">85%</div><div class="stat-label">OEE</div></div>
  <div class="stat-card"><div class="stat-icon">✅</div><div class="stat-value">98.5%</div><div class="stat-label">良品率</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 车间生产情况</div>
  <table class="data-table">
    <tr><th>车间</th><th>厂区</th><th>产量(万台)</th><th>产能负荷</th><th>稼动率</th><th>OEE</th><th>良品率</th><th>状态</th></tr>
    <tr><td>东成科技</td><td>天汾总部</td><td>1250</td><td>82%</td><td>89%</td><td>85%</td><td>98.8%</td><td>运行中</td></tr>
    <tr><td>东成机电</td><td>天汾总部</td><td>980</td><td>78%</td><td>85%</td><td>82%</td><td>98.2%</td><td>运行中</td></tr>
    <tr><td>锂电车间</td><td>南星桥厂区</td><td>420</td><td>65%</td><td>78%</td><td>72%</td><td>97.5%</td><td>运行中</td></tr>
    <tr><td>电机车间</td><td>南星桥厂区</td><td>147</td><td>58%</td><td>72%</td><td>68%</td><td>97.8%</td><td>运行中</td></tr>
    <tr><td>组装车间</td><td>通州湾厂区</td><td>297</td><td>70%</td><td>82%</td><td>78%</td><td>98.1%</td><td>运行中</td></tr>
  </table>
</div>`
  },
  supply: {
    title: '供应链',
    icon: '🔗',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">❤️</div><div class="stat-value">92%</div><div class="stat-label">健康度</div></div>
  <div class="stat-card"><div class="stat-icon">📦</div><div class="stat-value">45天</div><div class="stat-label">平均交期</div></div>
  <div class="stat-card"><div class="stat-icon">🔄</div><div class="stat-value">12次</div><div class="stat-label">库存周转</div></div>
  <div class="stat-card"><div class="stat-icon">⚠️</div><div class="stat-value">0.8%</div><div class="stat-label">缺货率</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 供应商状态</div>
  <table class="data-table">
    <tr><th>供应商</th><th>物料类别</th><th>平均交期(天)</th><th>准时交付率</th><th>质量合格率</th><th>健康度</th><th>状态</th></tr>
    <tr><td>博世（中国）</td><td>电机</td><td>30</td><td>99.5%</td><td>99.2%</td><td>优秀</td><td>稳定</td></tr>
    <tr><td>日本电产</td><td>轴承</td><td>35</td><td>98.8%</td><td>99.0%</td><td>优秀</td><td>稳定</td></tr>
    <tr><td>三星SDI</td><td>锂电池</td><td>40</td><td>99.2%</td><td>98.8%</td><td>优秀</td><td>稳定</td></tr>
    <tr><td>国内供应商</td><td>五金件</td><td>15</td><td>97.5%</td><td>98.5%</td><td>良好</td><td>稳定</td></tr>
    <tr><td>进口供应商</td><td>芯片</td><td>45</td><td>98.0%</td><td>99.5%</td><td>良好</td><td>关注</td></tr>
  </table>
</div>`
  },
  quality: {
    title: '质量管理',
    icon: '✅',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">✅</div><div class="stat-value">97.2%</div><div class="stat-label">安规通过率</div></div>
  <div class="stat-card"><div class="stat-icon">🎯</div><div class="stat-value">98.5%</div><div class="stat-label">良品率</div></div>
  <div class="stat-card"><div class="stat-icon">⚠️</div><div class="stat-value">1.1%</div><div class="stat-label">EMC不合格</div></div>
  <div class="stat-card"><div class="stat-icon">⚡</div><div class="stat-value">0.5%</div><div class="stat-label">耐压不合格</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 检测项目详情</div>
  <table class="data-table">
    <tr><th>检测项目</th><th>合格率</th><th>不合格率</th><th>不合格原因</th><th>样本数</th><th>改进措施</th></tr>
    <tr><td>EMC测试</td><td>98.9%</td><td>1.1%</td><td>电磁干扰</td><td>25000</td><td>优化屏蔽设计</td></tr>
    <tr><td>温升测试</td><td>99.2%</td><td>0.8%</td><td>散热不足</td><td>25000</td><td>增加散热片</td></tr>
    <tr><td>耐压测试</td><td>99.5%</td><td>0.5%</td><td>绝缘不良</td><td>25000</td><td>改进工艺</td></tr>
    <tr><td>功能测试</td><td>99.8%</td><td>0.2%</td><td>软件bug</td><td>25000</td><td>固件升级</td></tr>
    <tr><td>外观检查</td><td>99.6%</td><td>0.4%</td><td>划伤/瑕疵</td><td>25000</td><td>加强质检</td></tr>
  </table>
</div>`
  },
  warehouse: {
    title: '仓储管理',
    icon: '🏬',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">💰</div><div class="stat-value">1.87亿</div><div class="stat-label">库存总量</div></div>
  <div class="stat-card"><div class="stat-icon">🔄</div><div class="stat-value">8.5次</div><div class="stat-label">周转率</div></div>
  <div class="stat-card"><div class="stat-icon">📅</div><div class="stat-value">15天</div><div class="stat-label">平均库存</div></div>
  <div class="stat-card"><div class="stat-icon">⚠️</div><div class="stat-value">2.1%</div><div class="stat-label">呆滞库存</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 库存分类</div>
  <table class="data-table">
    <tr><th>类别</th><th>金额(万)</th><th>占比</th><th>数量(万件)</th><th>周转天数</th><th>状态</th></tr>
    <tr><td>原材料</td><td>8500</td><td>45.5%</td><td>1200</td><td>25</td><td>正常</td></tr>
    <tr><td>半成品</td><td>3200</td><td>17.1%</td><td>450</td><td>12</td><td>正常</td></tr>
    <tr><td>成品</td><td>5800</td><td>31.0%</td><td>320</td><td>8</td><td>正常</td></tr>
    <tr><td>备件</td><td>1200</td><td>6.4%</td><td>85</td><td>90</td><td>关注</td></tr>
    <tr><td>呆滞库存</td><td>393</td><td>2.1%</td><td>45</td><td>180</td><td>处理中</td></tr>
  </table>
</div>`
  },
  finance: {
    title: '财务管理',
    icon: '💰',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">💰</div><div class="stat-value">68.65亿</div><div class="stat-label">营收总额</div></div>
  <div class="stat-card"><div class="stat-icon">📈</div><div class="stat-value">8.23亿</div><div class="stat-label">净利润</div></div>
  <div class="stat-card"><div class="stat-icon">📊</div><div class="stat-value">12%</div><div class="stat-label">利润率</div></div>
  <div class="stat-card"><div class="stat-icon">🌍</div><div class="stat-value">13.79亿</div><div class="stat-label">海外营收</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 财务指标</div>
  <table class="data-table">
    <tr><th>指标</th><th>数值(亿)</th><th>同比增长</th><th>环比增长</th><th>预算达成</th><th>备注</th></tr>
    <tr><td>营业收入</td><td>68.65</td><td>↑4.4%</td><td>↑2.1%</td><td>102.1%</td><td>超出预算</td></tr>
    <tr><td>净利润</td><td>8.23</td><td>↑3.8%</td><td>↑1.5%</td><td>101.5%</td><td>超出预算</td></tr>
    <tr><td>经营现金流</td><td>15.8</td><td>↑8.2%</td><td>↑3.2%</td><td>105.0%</td><td>良好</td></tr>
    <tr><td>应收账款</td><td>9.2</td><td>↓2.1%</td><td>↓1.8%</td><td>98.5%</td><td>控制良好</td></tr>
    <tr><td>应付账款</td><td>6.5</td><td>↑3.5%</td><td>↑1.2%</td><td>100.0%</td><td>正常</td></tr>
  </table>
</div>`
  },
  hr: {
    title: '人力资源',
    icon: '👥',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">👥</div><div class="stat-value">5800</div><div class="stat-label">员工总数</div></div>
  <div class="stat-card"><div class="stat-icon">✅</div><div class="stat-value">96.2%</div><div class="stat-label">出勤率</div></div>
  <div class="stat-card"><div class="stat-icon">🎂</div><div class="stat-value">28岁</div><div class="stat-label">平均年龄</div></div>
  <div class="stat-card"><div class="stat-icon">🎓</div><div class="stat-value">35%</div><div class="stat-label">大专以上</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 部门人员分布</div>
  <table class="data-table">
    <tr><th>部门</th><th>人数</th><th>出勤率</th><th>平均年龄</th><th>大专以上</th><th>绩效优秀率</th></tr>
    <tr><td>生产部</td><td>3200</td><td>97.5%</td><td>28</td><td>8%</td><td>15.2%</td></tr>
    <tr><td>研发部</td><td>850</td><td>94.8%</td><td>32</td><td>85%</td><td>18.5%</td></tr>
    <tr><td>销售部</td><td>680</td><td>95.2%</td><td>30</td><td>65%</td><td>16.8%</td></tr>
    <tr><td>采购部</td><td>180</td><td>96.8%</td><td>35</td><td>72%</td><td>14.5%</td></tr>
    <tr><td>财务部</td><td>120</td><td>98.5%</td><td>38</td><td>88%</td><td>14.2%</td></tr>
    <tr><td>管理部</td><td>200</td><td>98.1%</td><td>40</td><td>92%</td><td>14.8%</td></tr>
  </table>
</div>`
  },
  testcenter: {
    title: '测试中心',
    icon: '🧪',
    content: `
<div class="stats-grid">
  <div class="stat-card"><div class="stat-icon">✅</div><div class="stat-value">97.2%</div><div class="stat-label">安规通过率</div></div>
  <div class="stat-card"><div class="stat-icon">🧪</div><div class="stat-value">50万+</div><div class="stat-label">年测试量</div></div>
  <div class="stat-card"><div class="stat-icon">🏢</div><div class="stat-value">3个</div><div class="stat-label">测试实验室</div></div>
  <div class="stat-card"><div class="stat-icon">🛠️</div><div class="stat-value">200+</div><div class="stat-label">测试设备</div></div>
</div>
<div class="table-container">
  <div class="table-title">📊 测试实验室</div>
  <table class="data-table">
    <tr><th>实验室</th><th>位置</th><th>面积(㎡)</th><th>设备数</th><th>认证资质</th><th>负责人</th></tr>
    <tr><td>天汾测试中心</td><td>江苏启东</td><td>5000</td><td>85</td><td>CNAS/CCC</td><td>张伟</td></tr>
    <tr><td>苏州EMC实验室</td><td>江苏苏州</td><td>3200</td><td>65</td><td>CNAS</td><td>李明</td></tr>
    <tr><td>上海可靠性实验室</td><td>上海浦东</td><td>2800</td><td>50</td><td>CNAS</td><td>王强</td></tr>
  </table>
</div>
<div class="table-container">
  <div class="table-title">📊 测试项目</div>
  <table class="data-table">
    <tr><th>测试项目</th><th>标准</th><th>通过率</th><th>月均测试</th><th>周期</th><th>状态</th></tr>
    <tr><td>EMC电磁兼容</td><td>GB/T 17626</td><td>98.9%</td><td>2500</td><td>3-5天</td><td>正常</td></tr>
    <tr><td>温升测试</td><td>GB 3836</td><td>99.2%</td><td>3200</td><td>2-3天</td><td>正常</td></tr>
    <tr><td>耐压测试</td><td>GB/T 12113</td><td>99.5%</td><td>3500</td><td>1-2天</td><td>正常</td></tr>
    <tr><td>可靠性测试</td><td>GB/T 2423</td><td>98.5%</td><td>800</td><td>7-14天</td><td>正常</td></tr>
    <tr><td>环境测试</td><td>GB/T 2423</td><td>99.1%</td><td>600</td><td>5-7天</td><td>正常</td></tr>
  </table>
</div>`
  }
};

console.log('正在创建模块独立页面...\n');
Object.keys(pages).forEach(name => {
  createPage(name, pages[name].title, pages[name].icon, pages[name].content);
});
console.log('\n✓ 所有页面创建完成！');

const testCenterData = [
  {"实验室名称": "天汾测试中心", "位置": "江苏启东", "面积(㎡)": 5000, "设备数": 85, "认证资质": "CNAS/CCC", "负责人": "张伟"},
  {"实验室名称": "苏州EMC实验室", "位置": "江苏苏州", "面积(㎡)": 3200, "设备数": 65, "认证资质": "CNAS", "负责人": "李明"},
  {"实验室名称": "上海可靠性实验室", "位置": "上海浦东", "面积(㎡)": 2800, "设备数": 50, "认证资质": "CNAS", "负责人": "王强"}
];

fs.writeFileSync('data/testcenter.json', JSON.stringify(testCenterData, null, 2));
console.log('\n✓ 创建测试中心数据: data/testcenter.json');

const qualityData = [
  {"检测项目": "EMC测试", "合格率": "98.9%", "不合格率": "1.1%", "不合格原因": "电磁干扰", "样本数": 25000, "改进措施": "优化屏蔽设计"},
  {"检测项目": "温升测试", "合格率": "99.2%", "不合格率": "0.8%", "不合格原因": "散热不足", "样本数": 25000, "改进措施": "增加散热片"},
  {"检测项目": "耐压测试", "合格率": "99.5%", "不合格率": "0.5%", "不合格原因": "绝缘不良", "样本数": 25000, "改进措施": "改进工艺"},
  {"检测项目": "功能测试", "合格率": "99.8%", "不合格率": "0.2%", "不合格原因": "软件bug", "样本数": 25000, "改进措施": "固件升级"},
  {"检测项目": "外观检查", "合格率": "99.6%", "不合格率": "0.4%", "不合格原因": "划伤/瑕疵", "样本数": 25000, "改进措施": "加强质检"}
];

fs.writeFileSync('data/quality.json', JSON.stringify(qualityData, null, 2));
console.log('✓ 更新质量管理数据: data/quality.json');

console.log('\n页面位置: pages/ 文件夹');
console.log('数据位置: data/ 文件夹');
