# 商品编码匹配 Skill

根据商品名称匹配税收分类编码，支持精确匹配和模糊匹配。

## 功能

- ✅ 从内部编码库匹配商品编码
- ✅ 支持精确匹配和模糊匹配
- ✅ 支持外部 API 查询（可选）
- ✅ 返回税率和简称
- ✅ 支持添加自定义编码

## 输入

```javascript
{
  product_name: string  // 商品名称
}
```

## 输出

### 匹配成功

```javascript
{
  product_code: "3040101010000000000",
  product_name: "技术服务费",
  tax_rate: 0.06,
  short_name: "技术服务",
  source: "internal",
  confidence: 1.0
}
```

### 需要手动选择

```javascript
{
  product_name: "未知商品",
  source: "manual",
  message: "未找到匹配的编码，需要手动选择",
  confidence: 0
}
```

## 使用示例

### 基础使用

```javascript
const ProductMatchSkill = require('@invoice-skill/product');

const skill = new ProductMatchSkill();

const result = await skill.run({
  product_name: '技术服务费'
});

console.log(result);
// { product_code: '3040101010000000000', tax_rate: 0.06, ... }
```

### 使用外部 API

```javascript
const ProductMatchSkill = require('@invoice-skill/product');
const TaxAPI = require('tax-code-api'); // 假设的税局 API

const taxAPI = new TaxAPI({ apiKey: 'xxx' });

const skill = new ProductMatchSkill({
  productCodeAPI: taxAPI
});

const result = await skill.run({
  product_name: '技术服务费'
});
// 优先使用外部 API，失败则降级到内部编码库
```

### 添加自定义编码

```javascript
const skill = new ProductMatchSkill();

skill.addCustomCode('我的商品', {
  code: '9999999999999999999',
  tax_rate: 0.13,
  short_name: '我的商品'
});

const result = await skill.run({
  product_name: '我的商品'
});
```

## 支持的税率

| 税率 | 适用场景 |
|------|---------|
| **13%** | 商品销售、电子产品、机械设备、租赁服务等 |
| **9%** | 运输服务、建筑服务、房屋租赁等 |
| **6%** | 技术服务、软件服务、咨询服务、设计服务等 |
| **3%** | 医疗服务等 |

## 配置

```javascript
new ProductMatchSkill({
  min_confidence: 0.6  // 最小置信度（默认 0.6）
});
```

## 依赖

- **必需依赖：** 无
- **可选依赖：**
  - `productCodeAPI` - 外部商品编码查询 API

## 内置编码库

内置 20+ 种常用商品编码：

| 商品名称 | 编码 | 税率 | 简称 |
|---------|------|------|------|
| 技术服务费 | 3040101010000000000 | 6% | 技术服务 |
| 软件开发费 | 3040201010000000000 | 6% | 软件服务 |
| 咨询服务费 | 3040401010000000000 | 6% | 咨询服务 |
| 运输费 | 3050101010000000000 | 9% | 运输服务 |
| 建筑服务费 | 3060101010000000000 | 9% | 建筑服务 |
| 餐饮费 | 3070101010000000000 | 6% | 餐饮服务 |
| 电子产品 | 1010201010000000000 | 13% | 电子产品 |
| ... | ... | ... | ... |

## 匹配规则

### 1. 精确匹配
商品名称完全匹配 → 置信度 1.0

### 2. 模糊匹配
- 关键词匹配（如"技术"→技术服务）
- 包含匹配（如"XX 技术服务"→技术服务）
- 置信度 0.7

### 3. 未匹配
返回 manual 状态，需要手动选择

## 测试

```bash
npm test
```

## 版本

- v1.0.0 - 初始版本

## 许可证

MIT
