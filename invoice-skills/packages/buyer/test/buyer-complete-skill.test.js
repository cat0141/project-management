/**
 * 购买方补全 Skill 单元测试
 */

const BuyerCompleteSkill = require('../src/buyer-complete-skill');
const SimpleLocalDB = require('../src/local-db');
const fs = require('fs');
const path = require('path');

describe('BuyerCompleteSkill', () => {
  let skill;
  let testDbPath;
  
  beforeEach(() => {
    // 使用临时数据库文件
    testDbPath = path.join(__dirname, 'test-customers.json');
    
    // 创建测试数据
    const testData = [
      {
        id: 'buyer_001',
        name: 'XX 公司',
        tax_id: '91310000XXXXXXXXXX',
        address: '上海市 XX 区 XX 路 XX 号',
        phone: '021-XXXXXXXX',
        bank_info: '工商银行 XX 支行 1234567890123456789',
        source: 'manual'
      }
    ];
    fs.writeFileSync(testDbPath, JSON.stringify(testData, null, 2));
    
    skill = new BuyerCompleteSkill({
      local_db_path: testDbPath
    });
  });
  
  afterEach(() => {
    // 清理测试文件
    if (fs.existsSync(testDbPath)) {
      fs.unlinkSync(testDbPath);
    }
  });
  
  test('查询存在的客户', async () => {
    const result = await skill.run({ buyer_name: 'XX 公司' });
    
    expect(result.source).toBe('local');
    expect(result.buyer_id).toBe('buyer_001');
    expect(result.tax_id).toBe('91310000XXXXXXXXXX');
    expect(result.confidence).toBe(1.0);
  });
  
  test('查询不存在的客户', async () => {
    const result = await skill.run({ buyer_name: 'YY 公司' });
    
    expect(result.source).toBe('manual');
    expect(result.message).toContain('需要手动填写');
    expect(result.required_fields).toContain('tax_id');
    expect(result.confidence).toBe(0);
  });
  
  test('购买方名称为空', async () => {
    const result = await skill.run({ buyer_name: '' });
    
    expect(result.source).toBe('error');
    expect(result.message).toContain('不能为空');
  });
  
  test('添加新客户', async () => {
    const newCustomer = {
      name: 'YY 公司',
      tax_id: '91320000YYYYYYYYYY',
      address: '北京市 XX 区 XX 街 XX 号',
      phone: '010-XXXXXXXX',
      bank_info: '建设银行 XX 支行 9876543210987654321'
    };
    
    const result = await skill.addCustomer(newCustomer);
    
    expect(result.id).toBeDefined();
    expect(result.name).toBe('YY 公司');
    expect(result.source).toBe('manual');
    
    // 验证可以查询到
    const queryResult = await skill.run({ buyer_name: 'YY 公司' });
    expect(queryResult.source).toBe('local');
  });
  
  test '缓存命中', async () => {
    // 第一次查询
    await skill.run({ buyer_name: 'XX 公司' });
    
    // 修改数据库文件（模拟外部修改）
    const testData = [
      {
        id: 'buyer_001',
        name: 'XX 公司',
        tax_id: 'CHANGED', // 修改税号
        address: '上海市 XX 区 XX 路 XX 号',
        phone: '021-XXXXXXXX',
        bank_info: '工商银行 XX 支行 1234567890123456789',
        source: 'manual'
      }
    ];
    fs.writeFileSync(testDbPath, JSON.stringify(testData, null, 2));
    
    // 第二次查询（缓存命中，应该返回旧数据）
    const result = await skill.run({ buyer_name: 'XX 公司' });
    expect(result.tax_id).toBe('91310000XXXXXXXXXX'); // 旧数据
  });
  
  test '获取所有客户', async () => {
    const customers = await skill.getAllCustomers();
    
    expect(customers.length).toBe(1);
    expect(customers[0].name).toBe('XX 公司');
  });
  
  test '更新客户信息', async () => {
    const updates = {
      phone: '021-NEWNUMBER',
      address: '上海市 NEW 区 NEW 路 NEW 号'
    };
    
    const result = await skill.updateCustomer('XX 公司', updates);
    
    expect(result).not.toBeNull();
    expect(result.phone).toBe('021-NEWNUMBER');
    expect(result.address).toBe('上海市 NEW 区 NEW 路 NEW 号');
    
    // 验证查询结果
    const queryResult = await skill.run({ buyer_name: 'XX 公司' });
    expect(queryResult.phone).toBe('021-NEWNUMBER');
  });
});
