# @invoice-skill/extract

信息提取 Skill - 从用户自然语言中提取开票关键信息

## 安装

```bash
npm install @invoice-skill/extract
```

## 快速开始

```javascript
const ExtractSkill = require('@invoice-skill/extract');

const skill = new ExtractSkill();

const result = await skill.run({
  text: '帮 XX 公司开 1 万元技术服务费发票'
});

console.log(result.data);
// { buyer_name: 'XX 公司', amount: 10000, product_name: '技术服务费' }
```

## 功能

- ✅ 从对话中提取购买方名称
- ✅ 提取开票金额（支持"万"单位转换）
- ✅ 提取商品/服务名称
- ✅ 识别发票类型（专票/普票/数电发票）
- ✅ 返回置信度评分

## 文档

完整文档：[skill.md](./skill.md)

## 测试

```bash
npm test
```

## 许可证

MIT
