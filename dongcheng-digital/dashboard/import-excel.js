const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const excelPath = args[0];
const moduleName = args[1] || 'data';

if (!excelPath) {
  console.error('用法: node import-excel.js <Excel文件路径> [模块名称]');
  console.error('示例: node import-excel.js ./sales_data.xlsx sales');
  process.exit(1);
}

try {
  if (!fs.existsSync(excelPath)) {
    console.error(`错误: 文件不存在 - ${excelPath}`);
    process.exit(1);
  }

  const workbook = xlsx.readFile(excelPath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const jsonData = xlsx.utils.sheet_to_json(worksheet);

  if (jsonData.length === 0) {
    console.error('错误: Excel文件中没有数据');
    process.exit(1);
  }

  const dataDir = 'data';
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
  }

  const outputPath = path.join(dataDir, `${moduleName}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(jsonData, null, 2));

  console.log(`✓ 数据导入成功!`);
  console.log(`  文件: ${excelPath}`);
  console.log(`  模块: ${moduleName}`);
  console.log(`  记录数: ${jsonData.length}`);
  console.log(`  输出: ${outputPath}`);

} catch (error) {
  console.error(`✗ 导入失败: ${error.message}`);
  process.exit(1);
}