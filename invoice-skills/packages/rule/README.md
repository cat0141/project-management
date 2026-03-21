# @invoice-skill/rule

开票规则 Skill - 返回开票所需的必填字段和可选字段

## 安装

```bash
npm install @invoice-skill/rule
```

## 使用

```javascript
const InvoiceRuleSkill = require('@invoice-skill/rule');

const skill = new InvoiceRuleSkill();

// 获取普票规则
const result1 = await skill.run({});
console.log('普票规则:', result1);

// 获取专票规则
const result2 = await skill.run({ invoice_type: '专票' });
console.log('专票规则:', result2);

// 获取数电发票规则
const result3 = await skill.run({ invoice_type: '数电发票' });
console.log('数电发票规则:', result3);
```

## 输入输出

### 输入

```typescript
interface Input {
  invoice_type?: string;  // 发票类型：专票 | 普票 | 数电发票，默认"普票"
}
```

### 输出

```typescript
interface Output {
  required_fields: FieldDefinition[];  // 必填字段列表
  optional_fields: FieldDefinition[];  // 可选字段列表
  rules: string[];                     // 业务规则说明
}
```

## 测试

```bash
npm test
```

## 依赖

- 无必需依赖
- 无可选依赖

## 文档

详细设计文档：http://120.26.127.160:8080/api/documents/doc/doc-1774081965512-959z3wl5
