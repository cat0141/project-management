# @invoice-skill/buyer

购买方补全 Skill - 根据购买方名称查询完整信息

## 安装

```bash
npm install @invoice-skill/buyer
```

## 快速开始

```javascript
const BuyerCompleteSkill = require('@invoice-skill/buyer');

const skill = new BuyerCompleteSkill();

const result = await skill.run({ buyer_name: 'XX 公司' });

console.log(result);
// { buyer_name: 'XX 公司', tax_id: '...', source: 'local', ... }
```

## 功能

- ✅ 从本地数据库查询客户信息
- ✅ 支持缓存机制
- ✅ 支持外部 API 查询（可选）
- ✅ 无需安装数据库软件

## 文档

完整文档：[skill.md](./skill.md)

## 测试

```bash
npm test
```

## 许可证

MIT
