/**
 * 限额检查 Skill 单元测试
 */

const CheckLimitSkill = require('../src/check-limit-skill');

describe('CheckLimitSkill', () => {
  let skill;
  
  beforeEach(() => {
    skill = new CheckLimitSkill();
  });
  
  test '未超限：10000 元，专票', async () => {
    const result = await skill.run({
      amount: 10000,
      invoice_type: '专票'
    });
    
    expect(result.success).toBe(true);
    expect(result.is_limited).toBe(false);
    expect(result.need_split).toBe(false);
    expect(result.single_limit).toBe(100000);
  });
  
  test '超限：100 万元，专票', async () => {
    const result = await skill.run({
      amount: 1000000,
      invoice_type: '专票'
    });
    
    expect(result.success).toBe(true);
    expect(result.is_limited).toBe(true);
    expect(result.need_split).toBe(true);
    expect(result.split_suggestion.count).toBe(10);
    expect(result.split_suggestion.amount_per_invoice).toBe(100000);
  });
  
  test '数电发票限额：100 万', async () => {
    const result = await skill.run({
      amount: 500000,
      invoice_type: '数电发票'
    });
    
    expect(result.is_limited).toBe(false);
    expect(result.single_limit).toBe(1000000);
  });
  
  test '金额为空', async () => {
    const result = await skill.run({
      invoice_type: '专票'
    });
    
    expect(result.success).toBe(false);
    expect(result.error).toContain('不能为空');
  });
  
  test '拆分方案计算', async () => {
    const result = await skill.run({
      amount: 250000,
      invoice_type: '专票'
    });
    
    expect(result.split_suggestion.count).toBe(3);
    expect(result.split_suggestion.amount_per_invoice).toBe(83333.33);
  });
  
  test '获取限额配置', async () => {
    const limits = skill.getLimits();
    
    expect(limits['专票']).toBe(100000);
    expect(limits['普票']).toBe(100000);
    expect(limits['数电发票']).toBe(1000000);
  });
  
  test '更新限额配置', async () => {
    skill.updateLimits({
      '专票': 200000
    });
    
    const result = await skill.run({
      amount: 150000,
      invoice_type: '专票'
    });
    
    expect(result.is_limited).toBe(false);
    expect(result.single_limit).toBe(200000);
  });
});
