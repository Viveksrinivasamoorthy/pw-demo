// Usage: node scripts/excel-to-spec.js test-cases.xlsx specs/saucedemo-plan.md
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const [, , input = 'test-cases.xlsx', output = 'specs/from-excel.md'] = process.argv;

const workbook = XLSX.readFile(input);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });

const lines = (text) => String(text).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

let md = '# Test Plan from Excel\n\n';
md += '## Application Overview\n\nSauce Demo shopping site: https://www.saucedemo.com\n\n';
md += '## Test Scenarios\n\n### 1. Scenarios from the Excel sheet\n\n';
md += '**Seed:** `tests/seed.spec.js`\n\n';

rows.forEach((row, i) => {
  md += `#### 1.${i + 1} ${row.TC_ID}: ${row.Title}\n\n`;
  if (row.Preconditions) md += `**Preconditions:** ${row.Preconditions}\n\n`;
  md += '**Steps:**\n';
  lines(row.Steps).forEach((step, n) => {
    md += `  ${n + 1}. ${step.replace(/^\d+[.)]\s*/, '')}\n`;
  });
  md += '\n**Expected Results:**\n';
  lines(row['Expected Result']).forEach((line) => {
    md += `  - ${line}\n`;
  });
  md += '\n';
});

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, md);
console.log(`Wrote ${rows.length} scenarios to ${output}`);