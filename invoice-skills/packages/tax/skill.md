# 税额计算 Skill

根据金额和税率计算税额，支持含税价和不含税价两种模式。

## 功能

- ✅ 含税价计算（价税分离）
- ✅ 不含税价计算（价税合计）
- ✅ 支持多种税率（13%、9%、6%、3%、1%、0%）
- ✅ 精确到 2 位小数
- ✅ 返回计算公式

## 输入

```javascript
{
  amount: number,       // 金额
  tax_rate: number,     // 税率（如 0.06 表示 6%）
  mode: string          // 计算模式：tax_included（含税价）| tax_excluded（不含税价）
}
```

## 输出

### 计算成功

```javascript
{
  success: true,
  amount_without_tax: 9433.96,  // 不含税金额
  tax_amount: 566.04,           // 税额
  amount_with_tax: 10000,       // 含税金额
  tax_rate: 0.06,               // 税率
  calculation: "10000 / 1.06 = 9433.96",
  mode: "tax_included",
  confidence: 1.0
}
```

### 计算失败

```javascript
{
  success: false,
  error: "金额不能为空",
  confidence: 0
}
```

## 使用示例

### 基础使用

```javascript
const CalculateTaxSkill = require('@invoice-skill/tax');

const skill = new CalculateTaxSkill();

// 含税价计算
const result1 = await skill.run({
  amount: 10000,
  tax_rate: 0.06,
  mode: 'tax_included'
});

console.log(result1);
// { amount_without_tax: 9433.96, tax_amount: 566.04, ... }

// 不含税价计算
const result2 = await skill.run({
  amount: 10000,
  tax_rate: 0.06,
  mode: 'tax_excluded'
});

console.log(result2);
// { tax_amount: 600, amount_with_tax: 10600, ... }
```

### 不同税率

```javascript
// 13% 税率（商品销售）
const result1 = await skill.run({
  amount: 11300,
  tax_rate: 0.13,
  mode: 'tax_included'
});
// 不含税金额：10000，税额：1300

// 9% 税率（运输服务）
const result2 = await skill.run({
  amount: 10900,
  tax_rate: 0.09,
  mode: 'tax_included'
});
// 不含税金额：10000，税额：900

// 6% 税率（技术服务）
const result3 = await skill.run({
  amount: 10600,
  tax_rate: 0.06,
  mode: 'tax_included'
});
// 不含税金额：10000，税额：600
```

### 获取支持的税率

```javascript
const rates = skill.getSupportedTaxRates();

console.log(rates);
// [
//   { rate: 0.13, percentage: '13%', description: '增值税基本税率...' },
//   { rate: 0.09, percentage: '9%', description: '增值税低税率...' },
//   ...
// ]
```

## 支持的税率

| 税率 | 适用场景 |
|------|---------|
| **13%** | 商品销售、加工修理修配劳务等 |
| **9%** | 交通运输、建筑服务、不动产租赁等 |
| **6%** | 现代服务、金融服务、生活服务等 |
| **3%** | 小规模纳税人、医疗服务等 |
| **1%** | 小规模纳税人减按 1% 征收 |
| **0%** | 免税项目 |

## 配置

```javascript
new CalculateTaxSkill({
  precision: 2,  // 小数位数（默认 2）
  supported_tax_rates: [0.13, 0.09, 0.06, 0.03, 0.01, 0]
});
```

## 依赖

- **必需依赖：** 无
- **可选依赖：** 无

## 计算公式

### 含税价 → 不含税价

```
不含税金额 = 含税金额 / (1 + 税率)
税额 = 含税金额 - 不含税金额
```

### 不含税价 → 含税价

```
税额 = 不含税金额 × 税率
含税金额 = 不含税金额 + 税额
```

## 测试

```bash
npm test
```

## 版本

- v1.0.0 - 初始版本

## 许可证

MIT
