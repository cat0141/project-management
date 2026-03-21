# 规则校验 Skill

校验完整开票数据是否符合业务规则。

## 功能

- ✅ 校验税号格式（18 位）
- ✅ 校验购买方类型（专票不能是自然人）
- ✅ 校验金额范围
- ✅ 校验税率有效性
- ✅ 校验商品名称
- ✅ 支持添加自定义规则

## 输入

```javascript
{
  buyer_name: string,     // 购买方名称
  tax_id: string,         // 税号
  amount: number,         // 金额
  tax_rate: number,       // 税率
  product_name: string,   // 商品名称
  invoice_type: string    // 发票类型
}
```

## 输出

### 校验通过

```javascript
{
  is_valid: true,
  errors: [],
  error_count: 0,
  confidence: 1.0
}
```

### 校验失败

```javascript
{
  is_valid: false,
  errors: [
    {
      field: 'tax_id',
      code: 'INVALID_TAX_ID',
      message: '税号格式错误，应为 18 位'
    }
  ],
  error_count: 1,
  confidence: 0
}
```

## 使用示例

### 基础使用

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

console.log(result.is_valid); // true
```

### 处理校验失败

```javascript
const result = await skill.run({
  buyer_name: '张三',  // 自然人不能开专票
  tax_id: '91310000XXXXXXXXXX',
  amount: 10000,
  tax_rate: 0.06,
  product_name: '技术服务费',
  invoice_type: '专票'
});

if (!result.is_valid) {
  console.log('校验失败：');
  result.errors.forEach(error => {
    console.log(`- ${error.field}: ${error.message}`);
  });
}
```

### 添加自定义规则

```javascript
skill.addRule({
  field: 'phone',
  validator: (value) => /^\d{11}$/.test(value),
  message: '手机号格式错误',
  code: 'INVALID_PHONE'
});
```

## 内置校验规则

| 字段 | 规则 | 错误码 |
|------|------|--------|
| **tax_id** | 18 位数字 | INVALID_TAX_ID |
| **buyer_name** | 专票不能是自然人 | BUYER_IS_INDIVIDUAL |
| **amount** | 0 < amount ≤ 99999999.99 | INVALID_AMOUNT |
| **tax_rate** | 13%、9%、6%、3%、1%、0 | INVALID_TAX_RATE |
| **product_name** | 1-100 字符 | INVALID_PRODUCT_NAME |

## 配置

```javascript
new ValidateSkill({
  rules: [
    // 自定义规则列表
  ]
});
```

## 依赖

- **必需依赖：** 无
- **可选依赖：** 无

## 测试

```bash
npm test
```

## 版本

- v1.0.0 - 初始版本

## 许可证

MIT
