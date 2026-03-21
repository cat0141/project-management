# @invoice-skill/tax

税额计算 Skill - 根据金额和税率计算税额

## 安装

```bash
npm install @invoice-skill/tax
```

## 快速开始

```javascript
const CalculateTaxSkill = require('@invoice-skill/tax');

const skill = new CalculateTaxSkill();

// 含税价计算
const result = await skill.run({
  amount: 10000,
  tax_rate: 0.06,
  mode: 'tax_included'
});

console.log(result);
// { amount_without_tax: 9433.96, tax_amount: 566.04, ... }
```

## 功能

- ✅ 含税价计算（价税分离）
- ✅ 不含税价计算（价税合计）
- ✅ 支持多种税率
- ✅ 精确到 2 位小数

## 文档

完整文档：[skill.md](./skill.md)

## 测试

```bash
npm test
```

## 许可证

MIT
