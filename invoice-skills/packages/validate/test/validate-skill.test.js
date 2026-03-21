/**
 * 规则校验 Skill 单元测试
 */

const ValidateSkill = require('../src/validate-skill');

describe('ValidateSkill', () => {
  let skill;
  
  beforeEach(() => {
    skill = new ValidateSkill();
  });
  
  test '校验通过：完整数据', async () => {
    const result = await skill.run({
      buyer_name: 'XX 公司',
      tax_id: '91310000XXXXXXXXXX',
      amount: 10000,
      tax_rate: 0.06,
      product_name: '技术服务费',
      invoice_type: '专票'
    });
    
    expect(result.is_valid).toBe(true);
    expect(result.error_count).toBe(0);
    expect(result.confidence).toBe(1.0);
  });
  
  test '税号格式错误', async () => {
    const result = await skill.run({
      buyer_name: 'XX 公司',
      tax_id: '123456',  // 错误的税号
      amount: 10000,
      tax_rate: 0.06,
      product_name: '技术服务费',
      invoice_type: '专票'
    });
    
    expect(result.is_valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.errors[0].code).toBe('INVALID_TAX_ID');
  });
  
  test '专票购买方为自然人', async () => {
    const result = await skill.run({
      buyer_name: '张三',  // 自然人
      tax_id: '91310000XXXXXXXXXX',
      amount: 10000,
      tax_rate: 0.06,
      product_name: '技术服务费',
      invoice_type: '专票'
    });
    
    expect(result.is_valid).toBe(false);
    expect(result.errors.some(e => e.code === 'BUYER_IS_INDIVIDUAL')).toBe(true);
  });
  
  test '金额超出范围', async () => {
    const result = await skill.run({
      buyer_name: 'XX 公司',
      tax_id: '91310000XXXXXXXXXX',
      amount: 100000000,  // 超过 99999999.99
      tax_rate: 0.06,
      product_name: '技术服务费',
      invoice_type: '专票'
    });
    
    expect(result.is_valid).toBe(false);
    expect(result.errors.some(e => e.code === 'INVALID_AMOUNT')).toBe(true);
  });
  
  test '税率无效', async () => {
    const result = await skill.run({
      buyer_name: 'XX 公司',
      tax_id: '91310000XXXXXXXXXX',
      amount: 10000,
      tax_rate: 0.15,  // 不支持的税率
      product_name: '技术服务费',
      invoice_type: '专票'
    });
    
    expect(result.is_valid).toBe(false);
    expect(result.errors.some(e => e.code === 'INVALID_TAX_RATE')).toBe(true);
  });
  
  test '缺少必填字段', async () => {
    const result = await skill.run({
      buyer_name: 'XX 公司',
      tax_id: '91310000XXXXXXXXXX',
      // 缺少 amount、tax_rate、product_name
      invoice_type: '专票'
    });
    
    expect(result.is_valid).toBe(false);
    expect(result.errors.some(e => e.code === 'MISSING_FIELD')).toBe(true);
  });
  
  test '添加自定义规则', async () => {
    skill.addRule({
      field: 'phone',
      validator: (value) => /^\d{11}$/.test(value),
      message: '手机号格式错误',
      code: 'INVALID_PHONE'
    });
    
    const result = await skill.run({
      buyer_name: 'XX 公司',
      tax_id: '91310000XXXXXXXXXX',
      amount: 10000,
      tax_rate: 0.06,
      product_name: '技术服务费',
      invoice_type: '专票',
      phone: '12345'  // 错误的手机号
    });
    
    expect(result.is_valid).toBe(false);
    expect(result.errors.some(e => e.code === 'INVALID_PHONE')).toBe(true);
  });
  
  test '获取所有规则', async () => {
    const rules = skill.getRules();
    
    expect(rules.length).toBeGreaterThan(0);
    expect(rules[0].field).toBeDefined();
    expect(rules[0].validator).toBeDefined();
  });
});
