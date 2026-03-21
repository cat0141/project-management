# @invoice-skill/validate

规则校验 Skill - 校验完整开票数据是否符合业务规则

## 安装

```bash
npm install @invoice-skill/validate
```

## 快速开始

```javascript
const ValidateSkill = require('@invoice-skill/validate');

const skill = new ValidateSkill();

const result = await skill.run({
  buyer_name: 'XX 公司',
  tax_id: '91310000XXXXXXXXXX',
  amount: 10000,
  tax_rate: 0.06,
  product_name: '技术服务费',
  invoice_type: '专票'
});

console.log(result.is_valid); // true or false
```

## 功能

- ✅ 校验税号格式
- ✅ 校验购买方类型
- ✅ 校验金额范围
- ✅ 校验税率有效性
- ✅ 支持自定义规则

## 文档

完整文档：[skill.md](./skill.md)

## 测试

```bash
npm test
```

## 许可证

MIT
