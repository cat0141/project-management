# 信息提取 Skill

从用户自然语言中提取开票关键信息，支持多种输入方式。

## 功能

- ✅ 从对话中提取购买方名称
- ✅ 提取开票金额（支持"万"单位转换）
- ✅ 提取商品/服务名称
- ✅ 识别发票类型（专票/普票/数电发票）
- ✅ 提取税号、电话等可选信息
- ✅ 返回置信度评分
- ✅ 支持 NLP 服务增强（可选）

## 输入

```javascript
{
  text: string  // 用户输入的自然语言文本
}
```

## 输出

```javascript
{
  data: {
    buyer_name?: string,     // 购买方名称
    invoice_type?: string,   // 发票类型
    amount?: number,         // 开票金额
    product_name?: string,   // 商品名称
    tax_id?: string,         // 税号
    phone?: string           // 电话
  },
  confidence: number,        // 置信度 0-1
  shouldContinue: boolean,   // 是否继续流程（confidence >= 0.6）
  missing_fields: string[],  // 缺失的必填字段
  raw_text: string           // 原始输入文本
}
```

## 使用示例

### 基础使用

```javascript
const ExtractSkill = require('@invoice-skill/extract');

const skill = new ExtractSkill();

// 示例 1：完整信息
const result1 = await skill.run({
  text: '帮 XX 公司开 1 万元技术服务费发票'
});
console.log(result1.data);
// { buyer_name: 'XX 公司', amount: 10000, product_name: '技术服务费', invoice_type: '专票' }

// 示例 2：部分信息
const result2 = await skill.run({
  text: '我要开票'
});
console.log(result2.shouldContinue); // false
console.log(result2.missing_fields); // ['buyer_name', 'amount', 'product_name']

// 示例 3：金额单位转换
const result3 = await skill.run({
  text: '开 5 万元发票'
});
console.log(result3.data.amount); // 50000
```

### 使用 NLP 服务增强

```javascript
const ExtractSkill = require('@invoice-skill/extract');
const AliyunNLP = require('aliyun-nlp');

const nlpService = new AliyunNLP({ apiKey: 'xxx' });
const skill = new ExtractSkill({ nlpService });

const result = await skill.run({
  text: '帮 XX 公司开 1 万元技术服务费发票'
});
console.log(result.confidence); // 更高（0.9+）
```

## 配置

```javascript
new ExtractSkill({
  confidence_threshold: 0.6,  // 置信度阈值，默认 0.6
  patterns_version: '2026.03'  // 规则库版本
});
```

## 依赖

- **必需依赖：** 无
- **可选依赖：** `nlpService` - 外部 NLP 服务（用于增强提取精度）

## 规则库

### 必填字段
| 字段 | 说明 | 示例 |
|------|------|------|
| buyer_name | 购买方名称 | XX 公司、XX 企业 |
| amount | 开票金额 | 10000、1 万 |
| product_name | 商品名称 | 技术服务费、软件开发费 |

### 可选字段
| 字段 | 说明 | 示例 |
|------|------|------|
| invoice_type | 发票类型 | 专票、普票、数电发票 |
| tax_id | 税号 | 18 位数字 |
| phone | 电话 | 021-XXXXXXXX |

## 置信度计算

```
置信度 = 必填字段提取数 / 3 + 可选字段提取数 × 0.1

示例：
- 提取到 3 个必填字段：置信度 = 1.0
- 提取到 2 个必填字段 + 1 个可选字段：置信度 = 0.67 + 0.1 = 0.77
- 提取到 1 个必填字段：置信度 = 0.33
```

## 降级策略

```
NLP 服务可用 → 使用 NLP 提取（置信度高）
    ↓ 失败
正则提取 → 使用内置规则库（置信度中）
    ↓ 无法提取
返回空结果 → 置信度 0，触发多轮对话
```

## 测试

```bash
npm test
```

## 版本

- v1.0.0 - 初始版本

## 许可证

MIT
