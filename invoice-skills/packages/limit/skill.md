# 限额检查 Skill

检查开票金额是否超过单张发票限额，并提供拆分建议。

## 功能

- ✅ 检查开票金额是否超限
- ✅ 支持不同发票类型的限额
- ✅ 自动计算拆分方案
- ✅ 可自定义限额配置

## 输入

```javascript
{
  amount: number,        // 开票金额
  invoice_type: string   // 发票类型：专票 | 普票 | 数电发票
}
```

## 输出

### 未超限

```javascript
{
  success: true,
  is_limited: false,
  single_limit: 100000,
  need_split: false,
  confidence: 1.0
}
```

### 超限

```javascript
{
  success: true,
  is_limited: true,
  single_limit: 100000,
  need_split: true,
  split_suggestion: {
    count: 10,
    amount_per_invoice: 100000,
    total_amount: 1000000
  },
  confidence: 1.0
}
```

## 使用示例

### 基础使用

```javascript
const CheckLimitSkill = require('@invoice-skill/limit');

const skill = new CheckLimitSkill();

// 未超限
const result1 = await skill.run({
  amount: 10000,
  invoice_type: '专票'
});

console.log(result1.is_limited); // false

// 超限
const result2 = await skill.run({
  amount: 1000000,
  invoice_type: '专票'
});

console.log(result2.need_split); // true
console.log(result2.split_suggestion.count); // 10
```

### 不同发票类型

```javascript
// 专票限额 10 万
const result1 = await skill.run({
  amount: 100000,
  invoice_type: '专票'
});

// 数电发票限额 100 万
const result2 = await skill.run({
  amount: 1000000,
  invoice_type: '数电发票'
});
```

### 自定义限额

```javascript
const skill = new CheckLimitSkill({
  limits: {
    '专票': 200000,  // 自定义专票限额 20 万
    '普票': 200000
  }
});
```

## 默认限额

| 发票类型 | 限额 |
|---------|------|
| **专票** | 100,000 元（10 万） |
| **普票** | 100,000 元（10 万） |
| **数电发票** | 1,000,000 元（100 万） |

## 配置

```javascript
new CheckLimitSkill({
  limits: {
    '专票': 100000,
    '普票': 100000,
    '数电发票': 1000000
  }
});
```

## 依赖

- **必需依赖：** 无
- **可选依赖：** 无

## 拆分方案计算

```
拆分数量 = ceil(总金额 / 单张限额)
单张金额 = 总金额 / 拆分数量
```

## 测试

```bash
npm test
```

## 版本

- v1.0.0 - 初始版本

## 许可证

MIT
