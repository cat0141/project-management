/**
 * 商品编码匹配 Skill 单元测试
 */

const ProductMatchSkill = require('../src/product-match-skill');

describe('ProductMatchSkill', () => {
  let skill;
  
  beforeEach(() => {
    skill = new ProductMatchSkill();
  });
  
  test('精确匹配：技术服务费', async () => {
    const result = await skill.run({
      product_name: '技术服务费'
    });
    
    expect(result.product_code).toBe('3040101010000000000');
    expect(result.tax_rate).toBe(0.06);
    expect(result.short_name).toBe('技术服务');
    expect(result.confidence).toBe(1.0);
  });
  
  test('精确匹配：软件开发费', async () => {
    const result = await skill.run({
      product_name: '软件开发费'
    });
    
    expect(result.product_code).toBe('3040201010000000000');
    expect(result.tax_rate).toBe(0.06);
    expect(result.confidence).toBe(1.0);
  });
  
  test('模糊匹配：包含关键词', async () => {
    const result = await skill.run({
      product_name: 'XX 技术服务'
    });
    
    expect(result.tax_rate).toBe(0.06);
    expect(result.confidence).toBeGreaterThanOrEqual(0.7);
  });
  
  test '未匹配：返回手动选择', async () => {
    const result = await skill.run({
      product_name: '未知商品 XYZ'
    });
    
    expect(result.source).toBe('manual');
    expect(result.message).toContain('需要手动选择');
    expect(result.confidence).toBe(0);
  });
  
  test '商品名称为空', async () => {
    const result = await skill.run({
      product_name: ''
    });
    
    expect(result.message).toContain('不能为空');
    expect(result.confidence).toBe(0);
  });
  
  test '获取所有编码', async () => {
    const codes = skill.getAllCodes();
    
    expect(codes.length).toBeGreaterThan(0);
    expect(codes[0].product_name).toBeDefined();
    expect(codes[0].code).toBeDefined();
    expect(codes[0].tax_rate).toBeDefined();
  });
  
  test '添加自定义编码', async () => {
    skill.addCustomCode('自定义商品', {
      code: '9999999999999999999',
      tax_rate: 0.13,
      short_name: '自定义'
    });
    
    const result = await skill.run({
      product_name: '自定义商品'
    });
    
    expect(result.product_code).toBe('9999999999999999999');
    expect(result.tax_rate).toBe(0.13);
    expect(result.confidence).toBe(1.0);
  });
  
  test '不同税率商品', async () => {
    // 13% 税率
    const result1 = await skill.run({ product_name: '电子产品' });
    expect(result1.tax_rate).toBe(0.13);
    
    // 9% 税率
    const result2 = await skill.run({ product_name: '运输费' });
    expect(result2.tax_rate).toBe(0.09);
    
    // 6% 税率
    const result3 = await skill.run({ product_name: '咨询服务费' });
    expect(result3.tax_rate).toBe(0.06);
    
    // 3% 税率
    const result4 = await skill.run({ product_name: '医疗费' });
    expect(result4.tax_rate).toBe(0.03);
  });
});
