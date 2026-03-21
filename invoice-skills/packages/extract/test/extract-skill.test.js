/**
 * 信息提取 Skill 单元测试
 */

const ExtractSkill = require('../src/extract-skill');

describe('ExtractSkill', () => {
  let skill;
  
  beforeEach(() => {
    skill = new ExtractSkill();
  });
  
  test('提取完整信息', async () => {
    const result = await skill.run({
      text: '帮 XX 公司开 1 万元技术服务费发票'
    });
    
    expect(result.data.buyer_name).toBe('XX 公司');
    expect(result.data.amount).toBe(10000);
    expect(result.data.product_name).toBe('技术服务费');
    expect(result.confidence).toBeGreaterThanOrEqual(0.6);
    expect(result.shouldContinue).toBe(true);
  });
  
  test('提取不完整信息', async () => {
    const result = await skill.run({
      text: '我要开票'
    });
    
    expect(result.data.buyer_name).toBeUndefined();
    expect(result.confidence).toBeLessThan(0.6);
    expect(result.shouldContinue).toBe(false);
    expect(result.missing_fields.length).toBeGreaterThan(0);
  });
  
  test('金额转换：万元', async () => {
    const result = await skill.run({
      text: '开 5 万元发票'
    });
    
    expect(result.data.amount).toBe(50000);
  });
  
  test('发票类型识别：专票', async () => {
    const result = await skill.run({
      text: '开专票'
    });
    
    expect(result.data.invoice_type).toBe('专票');
  });
  
  test('发票类型识别：普票', async () => {
    const result = await skill.run({
      text: '开普通发票'
    });
    
    expect(result.data.invoice_type).toBe('普票');
  });
  
  test('发票类型识别：数电发票', async () => {
    const result = await skill.run({
      text: '开数电发票'
    });
    
    expect(result.data.invoice_type).toBe('数电发票');
  });
  
  test('置信度计算：3 个必填字段', async () => {
    const result = await skill.run({
      text: '帮 XX 公司开 1 万元技术服务费'
    });
    
    // 3 个必填字段都提取到，置信度应该 >= 1.0
    expect(result.confidence).toBeGreaterThanOrEqual(1.0);
  });
  
  test('置信度计算：缺失字段', async () => {
    const result = await skill.run({
      text: '帮 XX 公司开票'
    });
    
    // 只提取到购买方，缺失金额和商品，置信度应该 < 0.6
    expect(result.confidence).toBeLessThan(0.6);
  });
  
  test('缺失字段列表', async () => {
    const result = await skill.run({
      text: '我要开票'
    });
    
    expect(result.missing_fields).toContain('buyer_name');
    expect(result.missing_fields).toContain('amount');
    expect(result.missing_fields).toContain('product_name');
  });
});
