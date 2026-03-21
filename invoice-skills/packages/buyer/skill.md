# 购买方补全 Skill

根据购买方名称查询完整信息，支持本地存储和外部 API 查询。

## 功能

- ✅ 从本地数据库查询客户信息
- ✅ 支持缓存机制（减少重复查询）
- ✅ 支持外部 API 查询（企查查/天眼查）
- ✅ 自动保存新客户到本地
- ✅ 无需安装数据库软件（JSON 文件存储）

## 输入

```javascript
{
  buyer_name: string  // 购买方名称
}
```

## 输出

### 客户存在（本地）

```javascript
{
  buyer_id: "buyer_001",
  buyer_name: "XX 公司",
  tax_id: "91310000XXXXXXXXXX",
  address: "上海市 XX 区 XX 路 XX 号",
  phone: "021-XXXXXXXX",
  bank_info: "工商银行 XX 支行 1234567890123456789",
  source: "local",
  message: "从本地历史数据获取",
  confidence: 1.0
}
```

### 客户存在（外部 API）

```javascript
{
  buyer_id: "buyer_002",
  buyer_name: "YY 企业",
  tax_id: "91320000YYYYYYYYYY",
  address: "北京市 XX 区 XX 街 XX 号",
  phone: "010-XXXXXXXX",
  bank_info: null,
  source: "qcc",
  message: "从企查查获取",
  confidence: 0.9
}
```

### 客户不存在（需手动填写）

```javascript
{
  buyer_name: "ZZ 公司",
  source: "manual",
  message: "未找到企业信息，需要手动填写",
  required_fields: [
    "tax_id",
    "address",
    "phone",
    "bank_info"
  ],
  confidence: 0
}
```

## 使用示例

### 基础使用

```javascript
const BuyerCompleteSkill = require('@invoice-skill/buyer');

const skill = new BuyerCompleteSkill();

// 查询客户
const result = await skill.run({ buyer_name: 'XX 公司' });

if (result.source === 'manual') {
  // 需要手动填写
  console.log('需要填写:', result.required_fields);
} else {
  // 自动填充
  console.log('税号:', result.tax_id);
}
```

### 添加新客户

```javascript
// 用户填写信息后保存
const newCustomer = {
  name: 'ZZ 公司',
  tax_id: '91330000ZZZZZZZZZZ',
  address: '深圳市 XX 区 XX 路 XX 号',
  phone: '0755-XXXXXXXX',
  bank_info: '招商银行 XX 支行 111222333444555666'
};

await skill.addCustomer(newCustomer);
```

### 使用外部 API

```javascript
const BuyerCompleteSkill = require('@invoice-skill/buyer');
const QccAPI = require('qcc-api'); // 假设的企查查 API

const qccAPI = new QccAPI({ apiKey: 'xxx' });

const skill = new BuyerCompleteSkill({
  qccAPI: qccAPI
});

const result = await skill.run({ buyer_name: 'YY 企业' });
// 如果本地没有，会自动查询企查查
```

### 自定义数据库路径

```javascript
const skill = new BuyerCompleteSkill({
  local_db_path: './my-customers.json'
});
```

## 配置

```javascript
new BuyerCompleteSkill({
  cache_enabled: true,          // 是否启用缓存（默认 true）
  cache_ttl_seconds: 3600,      // 缓存过期时间（默认 3600 秒）
  local_db_path: './customers.json'  // 数据库文件路径
});
```

## 依赖

- **必需依赖：** 无
- **可选依赖：**
  - `localDB` - 自定义本地数据库
  - `qccAPI` - 企查查 API
  - `tycAPI` - 天眼查 API

## 数据存储

数据存储在 JSON 文件中，无需安装数据库软件。

**文件位置：** `./customers.json`（可配置）

**数据结构：**

```json
[
  {
    "id": "buyer_001",
    "name": "XX 公司",
    "tax_id": "91310000XXXXXXXXXX",
    "address": "上海市 XX 区 XX 路 XX 号",
    "phone": "021-XXXXXXXX",
    "bank_info": "工商银行 XX 支行 1234567890123456789",
    "created_at": "2026-03-21T21:00:00Z",
    "updated_at": "2026-03-21T21:00:00Z",
    "source": "manual"
  }
]
```

## 查询优先级

```
1. 本地数据库（历史开票记录）
   ↓ 没有
2. 外部 API（企查查/天眼查）
   ↓ 没有
3. 用户手动填写
```

## 测试

```bash
npm test
```

## 版本

- v1.0.0 - 初始版本

## 许可证

MIT
