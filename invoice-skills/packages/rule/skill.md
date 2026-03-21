# 开票规则 Skill

> 🎯 返回开票所需的必填字段和可选字段

## 功能说明

开票规则 Skill 用于返回不同类型发票（专票、普票、数电发票）的必填字段和可选字段列表，以及相关的业务规则说明。

## 触发词

- `/invoice-rule`
- `/开票规则`
- `/开票字段`

## 输入参数

```typescript
interface Input {
  invoice_type?: string;  // 发票类型：专票 | 普票 | 数电发票，默认"普票"
}
```

## 输出示例

### 输入：普票（默认）

```javascript
const result = await skill.run({});
```

**输出：**
```json
{
  "required_fields": [
    { "field": "buyer_name", "label": "购买方名称", "type": "text" },
    { "field": "amount", "label": "开票金额", "type": "number" },
    { "field": "product_name", "label": "商品名称", "type": "text" }
  ],
  "optional_fields": [
    { "field": "tax_id", "label": "纳税人识别号", "type": "text" },
    { "field": "address", "label": "地址电话", "type": "text" },
    { "field": "bank_info", "label": "开户行及账号", "type": "text" },
    { "field": "remark", "label": "备注", "type": "text" }
  ],
  "rules": [
    "普票只需填写购买方名称",
    "可以选填税号用于报销"
  ]
}
```

### 输入：专票

```javascript
const result = await skill.run({ invoice_type: "专票" });
```

**输出：**
```json
{
  "required_fields": [
    { "field": "buyer_name", "label": "购买方名称", "type": "text" },
    { "field": "tax_id", "label": "纳税人识别号", "type": "text", "pattern": "^\\d{18}$" },
    { "field": "amount", "label": "开票金额", "type": "number" },
    { "field": "product_name", "label": "商品名称", "type": "text" },
    { "field": "address", "label": "地址电话", "type": "text" },
    { "field": "bank_info", "label": "开户行及账号", "type": "text" }
  ],
  "optional_fields": [
    { "field": "remark", "label": "备注", "type": "text" }
  ],
  "rules": [
    "专票必须填写购买方名称、税号、地址电话、开户行",
    "购买方不能是自然人",
    "税号必须是 18 位统一社会信用代码"
  ]
}
```

## 使用场景

1. **开票前咨询** - 用户想知道开票需要哪些信息
2. **表单生成** - 根据返回的字段动态生成开票表单
3. **数据校验** - 根据必填字段校验用户输入

## 依赖

- 无必需依赖
- 无可选依赖

## 分类

- 财税
- 开票
- 规则

## 版本

- v1.0.0

## 作者

开发小王

## 许可证

MIT
