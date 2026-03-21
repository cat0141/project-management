/**
 * 购买方补全 Skill
 * 
 * 职责：根据购买方名称查询完整信息
 */

const Skill = require('@invoice-skill/base');
const SimpleLocalDB = require('./local-db');

class BuyerCompleteSkill extends Skill {
  constructor(config = {}) {
    super(config);
    
    // 必需依赖：无（使用内置简易数据库）
    this.requiredDependencies = [];
    
    // 可选依赖
    this.optionalDependencies = [
      { name: 'localDB', description: '自定义本地数据库（默认使用内置简易数据库）' },
      { name: 'qccAPI', description: '企查查 API（可选，用于查询企业信息）' },
      { name: 'tycAPI', description: '天眼查 API（可选，用于查询企业信息）' }
    ];
    
    // 内部配置
    this.defaultConfig = {
      cache_enabled: true,
      cache_ttl_seconds: 3600,
      local_db_path: './customers.json'
    };
    
    this.config = { ...this.defaultConfig, ...config };
    
    // 初始化数据库
    this.db = config.localDB || new SimpleLocalDB(this.config.local_db_path);
    
    // 初始化缓存
    this.cache = new Map();
    this.cacheTTL = this.config.cache_ttl_seconds * 1000;
  }
  
  /**
   * 执行 Skill
   * @param {object} input - 输入数据
   * @param {string} input.buyer_name - 购买方名称
   * @returns {Promise<object>} 查询结果
   */
  async run(input) {
    const buyerName = input.buyer_name;
    
    if (!buyerName) {
      return {
        buyer_name: '',
        source: 'error',
        message: '购买方名称不能为空',
        confidence: 0
      };
    }
    
    // 检查缓存
    if (this.config.cache_enabled) {
      const cached = this.cache.get(buyerName);
      if (cached && Date.now() - cached.timestamp < this.cacheTTL) {
        return {
          ...cached.data,
          message: '从缓存获取'
        };
      }
    }
    
    // 1. 先查本地数据库
    let customer = await this.db.findOne(buyerName);
    if (customer) {
      const result = {
        buyer_id: customer.id,
        buyer_name: customer.name,
        tax_id: customer.tax_id,
        address: customer.address,
        phone: customer.phone,
        bank_info: customer.bank_info,
        source: 'local',
        confidence: 1.0
      };
      
      // 更新缓存
      this._updateCache(buyerName, result);
      
      return result;
    }
    
    // 2. 本地没有，查外部 API（如果配置了）
    if (this.dependencies.qccAPI) {
      customer = await this.dependencies.qccAPI.search(buyerName);
      if (customer) {
        // 保存到本地
        await this.db.add(customer);
        
        const result = {
          buyer_id: customer.id,
          buyer_name: customer.name,
          tax_id: customer.tax_id,
          address: customer.address,
          phone: customer.phone,
          bank_info: customer.bank_info,
          source: 'qcc',
          confidence: 0.9
        };
        
        // 更新缓存
        this._updateCache(buyerName, result);
        
        return result;
      }
    }
    
    // 3. 外部 API 也没有，让用户手动填写
    return {
      buyer_name: buyerName,
      source: 'manual',
      message: '未找到企业信息，需要手动填写',
      required_fields: [
        'tax_id',
        'address',
        'phone',
        'bank_info'
      ],
      confidence: 0
    };
  }
  
  /**
   * 添加客户（供主流程调用）
   * @param {object} customer - 客户信息
   * @returns {Promise<object>} 添加的客户
   */
  async addCustomer(customer) {
    const result = await this.db.add(customer);
    
    // 清除缓存
    this.cache.clear();
    
    return result;
  }
  
  /**
   * 更新客户（供主流程调用）
   * @param {string} name - 客户名称
   * @param {object} updates - 更新内容
   * @returns {Promise<object|null>} 更新后的客户或 null
   */
  async updateCustomer(name, updates) {
    const result = await this.db.update(name, updates);
    
    // 清除缓存
    this.cache.clear();
    
    return result;
  }
  
  /**
   * 获取所有客户
   * @returns {Promise<Array>} 客户列表
   */
  async getAllCustomers() {
    return await this.db.findAll();
  }
  
  /**
   * 更新缓存
   * @param {string} key - 缓存键
   * @param {object} value - 缓存值
   */
  _updateCache(key, value) {
    if (this.config.cache_enabled) {
      this.cache.set(key, {
        data: value,
        timestamp: Date.now()
      });
    }
  }
}

module.exports = BuyerCompleteSkill;
