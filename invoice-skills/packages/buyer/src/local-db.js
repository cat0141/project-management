/**
 * 简易本地数据库类
 * 使用 JSON 文件存储客户信息，无需安装数据库软件
 */

const fs = require('fs');
const path = require('path');

class SimpleLocalDB {
  /**
   * 构造函数
   * @param {string} filePath - JSON 文件路径（默认 ./customers.json）
   */
  constructor(filePath = './customers.json') {
    this.filePath = path.resolve(filePath);
    this.customers = this.load();
  }
  
  /**
   * 加载数据
   * @returns {Array} 客户列表
   */
  load() {
    try {
      if (fs.existsSync(this.filePath)) {
        const data = fs.readFileSync(this.filePath, 'utf-8');
        return JSON.parse(data);
      }
      return [];
    } catch (e) {
      console.error('加载客户数据失败:', e.message);
      return [];
    }
  }
  
  /**
   * 保存数据
   */
  save() {
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.filePath, JSON.stringify(this.customers, null, 2), 'utf-8');
    } catch (e) {
      console.error('保存客户数据失败:', e.message);
    }
  }
  
  /**
   * 查询客户
   * @param {string} name - 客户名称
   * @returns {Promise<object|null>} 客户信息或 null
   */
  async findOne(name) {
    const customer = this.customers.find(c => c.name === name);
    return customer || null;
  }
  
  /**
   * 添加客户
   * @param {object} customer - 客户信息
   * @returns {Promise<object>} 添加的客户
   */
  async add(customer) {
    // 检查是否已存在
    const existing = await this.findOne(customer.name);
    if (existing) {
      return existing;
    }
    
    // 生成 ID
    customer.id = customer.id || `buyer_${Date.now()}`;
    customer.created_at = customer.created_at || new Date().toISOString();
    customer.updated_at = customer.updated_at || new Date().toISOString();
    customer.source = customer.source || 'manual';
    
    // 添加到列表
    this.customers.push(customer);
    this.save();
    
    return customer;
  }
  
  /**
   * 更新客户
   * @param {string} name - 客户名称
   * @param {object} updates - 更新内容
   * @returns {Promise<object|null>} 更新后的客户或 null
   */
  async update(name, updates) {
    const index = this.customers.findIndex(c => c.name === name);
    if (index === -1) {
      return null;
    }
    
    // 更新客户信息
    this.customers[index] = {
      ...this.customers[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    
    this.save();
    return this.customers[index];
  }
  
  /**
   * 获取所有客户
   * @returns {Promise<Array>} 客户列表
   */
  async findAll() {
    return this.customers;
  }
  
  /**
   * 删除客户
   * @param {string} name - 客户名称
   * @returns {Promise<boolean>} 是否删除成功
   */
  async delete(name) {
    const index = this.customers.findIndex(c => c.name === name);
    if (index === -1) {
      return false;
    }
    
    this.customers.splice(index, 1);
    this.save();
    return true;
  }
  
  /**
   * 客户数量
   * @returns {number} 客户数量
   */
  count() {
    return this.customers.length;
  }
}

module.exports = SimpleLocalDB;
