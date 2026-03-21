# @invoice-skill/product

商品编码匹配 Skill - 根据商品名称匹配税收分类编码

## 安装

```bash
npm install @invoice-skill/product
```

## 快速开始

```javascript
const ProductMatchSkill = require('@invoice-skill/product');

const skill = new ProductMatchSkill();

const result = await skill.run({
  product_name: '技术服务费'
});

console.log(result);
// { product_code: '3040101010000000000', tax_rate: 0.06, ... }
```

## 功能

- ✅ 从内部编码库匹配商品编码
- ✅ 支持精确匹配和模糊匹配
- ✅ 支持外部 API 查询
- ✅ 返回税率和简称

## 文档

完整文档：[skill.md](./skill.md)

## 测试

```bash
npm test
```

## 许可证

MIT
