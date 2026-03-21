/**
 * 税额计算 Skill 单元测试
 */

const CalculateTaxSkill = require('../src/calculate-tax-skill');

describe('CalculateTaxSkill', () => {
  let skill;
  
  beforeEach(() => {
    skill = new CalculateTaxSkill();
  });
  
  test('含税价计算：10000 元，6% 税率', async () => {
    const result = await skill.run({
      amount: 10000,
      tax_rate: 0.06,
      mode: 'tax_included'
    });
    
    expect(result.success).toBe(true);
    expect(result.amount_without_tax).toBe(9433.96);
    expect(result.tax_amount).toBe(566.04);
    expect(result.amount_with_tax).toBe(10000);
    expect(result.confidence).toBe(1.0);
  });
  
  test '不含税价计算：10000 元，6% 税率', async () => {
    const result = await skill.run({
      amount: 10000,
      tax_rate: 0.06,
      mode: 'tax_excluded'
    });
    
    expect(result.success).toBe(true);
    expect(result.amount_without_tax).toBe(10000);
    expect(result.tax_amount).toBe(600);
    expect(result.amount_with_tax).toBe(10600);
  });
  
  test '13% 税率计算', async () => {
    const result = await skill.run({
      amount: 11300,
      tax_rate: 0.13,
      mode: 'tax_included'
    });
    
    expect(result.amount_without_tax).toBe(10000);
    expect(result.tax_amount).toBe(1300);
  });
  
  test '9% 税率计算', async () => {
    const result = await skill.run({
      amount: 10900,
      tax_rate: 0.09,
      mode: 'tax_included'
    });
    
    expect(result.amount_without_tax).toBe(10000);
    expect(result.tax_amount).toBe(900);
  });
  
  test '金额为空', async () => {
    const result = await skill.run({
      tax_rate: 0.06
    });
    
    expect(result.success).toBe(false);
    expect(result.error).toContain('金额不能为空');
  });
  
  test '税率为空', async () => {
    const result = await skill.run({
      amount: 10000
    });
    
    expect(result.success).toBe(false);
    expect(result.error).toContain('税率不能为空');
  });
  
  test '不支持的税率', async () => {
    const result = await skill.run({
      amount: 10000,
      tax_rate: 0.15  // 不支持的税率
    });
    
    expect(result.success).toBe(false);
    expect(result.error).toContain('不支持的税率');
  });
  
  test '获取支持的税率列表', async () => {
    const rates = skill.getSupportedTaxRates();
    
    expect(rates.length).toBe(6);
    expect(rates[0].percentage).toBe('13%');
    expect(rates[0].description).toBeDefined();
  });
  
  test '计算公式生成', async () => {
    const result = await skill.run({
      amount: 10000,
      tax_rate: 0.06,
      mode: 'tax_included'
    });
    
    expect(result.calculation).toContain('10000 / 1.06');
  });
});
