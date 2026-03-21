/**
 * 开票规则 Skill 单元测试
 */

const InvoiceRuleSkill = require('../src/invoice-rule-skill');

describe('InvoiceRuleSkill', () => {
  let skill;
  
  beforeEach(() => {
    skill = new InvoiceRuleSkill();
  });
  
  test('默认返回普票规则', async () => {
    const result = await skill.run({});
    expect(result.required_fields.length).toBe(3);
    expect(result.required_fields.map(f => f.field)).toEqual(
      expect.arrayContaining(['buyer_name', 'amount', 'product_name'])
    );
  });
  
  test('返回专票规则', async () => {
    const result = await skill.run({ invoice_type: '专票' });
    expect(result.required_fields.length).toBe(6);
    expect(result.required_fields.map(f => f.field)).toEqual(
      expect.arrayContaining(['buyer_name', 'tax_id', 'amount', 'product_name', 'address', 'bank_info'])
    );
  });
  
  test('返回数电发票规则', async () => {
    const result = await skill.run({ invoice_type: '数电发票' });
    expect(result.required_fields.length).toBe(3);
  });
  
  test('税号字段有正则校验', async () => {
    const result = await skill.run({ invoice_type: '专票' });
    const taxIdField = result.required_fields.find(f => f.field === 'tax_id');
    expect(taxIdField.pattern).toBe('^\\d{18}$');
  });
  
  test('返回规则描述', async () => {
    const result = await skill.run({ invoice_type: '专票' });
    expect(result.rules.length).toBeGreaterThan(0);
    expect(result.rules[0]).toContain('专票');
  });
});
