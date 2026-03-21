# @invoice-skill/limit

限额检查 Skill - 检查开票金额是否超过单张发票限额

## 安装

```bash
npm install @invoice-skill/limit
```

## 快速开始

```javascript
const CheckLimitSkill = require('@invoice-skill/limit');

const skill = new CheckLimitSkill();

const result = await skill.run({
  amount: 1000000,
  invoice_type: '专票'
});

console.log(result);
// { is_limited: true, need_split: true, split_suggestion: {...} }
```

## 功能

- ✅ 检查开票金额是否超限
- ✅ 支持不同发票类型的限额
- ✅ 自动计算拆分方案

## 文档

完整文档：[skill.md](./skill.md)

## 测试

```bash
npm test
```

## 许可证

MIT
