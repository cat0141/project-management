/**
 * 商品编码匹配 Skill
 * 
 * 职责：根据商品名称匹配税收分类编码
 */

const Skill = require('@invoice-skill/base');

class ProductMatchSkill extends Skill {
  constructor(config = {}) {
    super(config);
    
    // 必需依赖：无
    this.requiredDependencies = [];
    
    // 可选依赖
    this.optionalDependencies = [
      { name: 'productCodeAPI', description: '外部商品编码查询 API（可选）' }
    ];
    
    // 内部配置
    this.defaultConfig = {
      min_confidence: 0.6,
      internal_db_size: 1000
    };
    
    this.config = { ...this.defaultConfig, ...config };
    
    // 内部编码库（常用商品）
    this.internalDB = {
      // 技术服务类
      '技术服务费': { code: '3040101010000000000', tax_rate: 0.06, short_name: '技术服务' },
      '软件开发费': { code: '3040201010000000000', tax_rate: 0.06, short_name: '软件服务' },
      '信息技术服务费': { code: '3040301010000000000', tax_rate: 0.06, short_name: '信息技术' },
      '咨询服务费': { code: '3040401010000000000', tax_rate: 0.06, short_name: '咨询服务' },
      '设计服务费': { code: '3040501010000000000', tax_rate: 0.06, short_name: '设计服务' },
      
      // 商品销售类
      '商品销售': { code: '1010101010000000000', tax_rate: 0.13, short_name: '商品销售' },
      '电子产品': { code: '1010201010000000000', tax_rate: 0.13, short_name: '电子产品' },
      '机械设备': { code: '1010301010000000000', tax_rate: 0.13, short_name: '机械设备' },
      
      // 运输服务类
      '运输费': { code: '3050101010000000000', tax_rate: 0.09, short_name: '运输服务' },
      '货物运输费': { code: '3050102010000000000', tax_rate: 0.09, short_name: '货物运输' },
      '物流服务费': { code: '3050201010000000000', tax_rate: 0.09, short_name: '物流服务' },
      
      // 建筑服务类
      '建筑服务费': { code: '3060101010000000000', tax_rate: 0.09, short_name: '建筑服务' },
      '工程服务费': { code: '3060201010000000000', tax_rate: 0.09, short_name: '工程服务' },
      '安装费': { code: '3060301010000000000', tax_rate: 0.09, short_name: '安装服务' },
      
      // 餐饮服务类
      '餐饮费': { code: '3070101010000000000', tax_rate: 0.06, short_name: '餐饮服务' },
      '住宿费': { code: '3070201010000000000', tax_rate: 0.06, short_name: '住宿服务' },
      
      // 租赁服务类
      '租赁费': { code: '3080101010000000000', tax_rate: 0.13, short_name: '租赁服务' },
      '房屋租金': { code: '3080201010000000000', tax_rate: 0.09, short_name: '房屋租赁' },
      
      // 广告服务类
      '广告费': { code: '3090101010000000000', tax_rate: 0.06, short_name: '广告服务' },
      '展览费': { code: '3090201010000000000', tax_rate: 0.06, short_name: '展览服务' },
      
      // 培训服务类
      '培训费': { code: '3100101010000000000', tax_rate: 0.06, short_name: '培训服务' },
      '教育服务费': { code: '3100201010000000000', tax_rate: 0.06, short_name: '教育服务' },
      
      // 金融服务类
      '手续费': { code: '3110101010000000000', tax_rate: 0.06, short_name: '金融服务' },
      '咨询费': { code: '3110201010000000000', tax_rate: 0.06, short_name: '咨询服务' },
      
      // 医疗服务类
      '医疗费': { code: '3120101010000000000', tax_rate: 0.03, short_name: '医疗服务' },
      '药品费': { code: '3120201010000000000', tax_rate: 0.13, short_name: '药品销售' }
    };
  }
  
  /**
   * 执行 Skill
   * @param {object} input - 输入数据
   * @param {string} input.product_name - 商品名称
   * @returns {Promise<object>} 匹配结果
   */
  async run(input) {
    const productName = input.product_name;
    
    if (!productName) {
      return {
        product_name: '',
        message: '商品名称不能为空',
        confidence: 0
      };
    }
    
    // 1. 优先使用外部 API
    if (this.dependencies.productCodeAPI) {
      try {
        const result = await this.dependencies.productCodeAPI.search(productName);
        if (result) {
          return {
            product_code: result.code,
            product_name: result.name || productName,
            tax_rate: result.tax_rate,
            short_name: result.short_name,
            source: 'api',
            confidence: result.confidence || 0.9
          };
        }
      } catch (error) {
        console.error('外部 API 失败，降级到内部编码库:', error.message);
      }
    }
    
    // 2. 使用内部编码库
    return this.internalMatch(productName);
  }
  
  /**
   * 内部匹配
   * @param {string} productName - 商品名称
   * @returns {object} 匹配结果
   */
  internalMatch(productName) {
    // 精确匹配
    if (this.internalDB[productName]) {
      const match = this.internalDB[productName];
      return {
        product_code: match.code,
        product_name: productName,
        tax_rate: match.tax_rate,
        short_name: match.short_name,
        source: 'internal',
        confidence: 1.0
      };
    }
    
    // 模糊匹配
    const match = this.fuzzyMatch(productName);
    if (match) {
      return {
        product_code: match.code,
        product_name: productName,
        tax_rate: match.tax_rate,
        short_name: match.short_name,
        source: 'internal',
        confidence: 0.7
      };
    }
    
    // 未匹配
    return {
      product_name: productName,
      source: 'manual',
      message: '未找到匹配的编码，需要手动选择',
      confidence: 0
    };
  }
  
  /**
   * 模糊匹配
   * @param {string} productName - 商品名称
   * @returns {object|null} 匹配结果
   */
  fuzzyMatch(productName) {
    // 关键词匹配
    const keywords = [
      { keyword: '技术', codes: ['3040101010000000000', 0.06, '技术服务'] },
      { keyword: '软件', codes: ['3040201010000000000', 0.06, '软件服务'] },
      { keyword: '咨询', codes: ['3040401010000000000', 0.06, '咨询服务'] },
      { keyword: '设计', codes: ['3040501010000000000', 0.06, '设计服务'] },
      { keyword: '运输', codes: ['3050101010000000000', 0.09, '运输服务'] },
      { keyword: '建筑', codes: ['3060101010000000000', 0.09, '建筑服务'] },
      { keyword: '餐饮', codes: ['3070101010000000000', 0.06, '餐饮服务'] },
      { keyword: '住宿', codes: ['3070201010100000000', 0.06, '住宿服务'] },
      { keyword: '广告', codes: ['3090101010000000000', 0.06, '广告服务'] },
      { keyword: '培训', codes: ['3100101010000000000', 0.06, '培训服务'] }
    ];
    
    for (const { keyword, codes } of keywords) {
      if (productName.includes(keyword)) {
        return {
          code: codes[0],
          tax_rate: codes[1],
          short_name: codes[2]
        };
      }
    }
    
    // 包含匹配
    for (const [name, data] of Object.entries(this.internalDB)) {
      if (name.includes(productName) || productName.includes(name)) {
        return data;
      }
    }
    
    return null;
  }
  
  /**
   * 获取所有编码
   * @returns {Array} 编码列表
   */
  getAllCodes() {
    return Object.entries(this.internalDB).map(([name, data]) => ({
      product_name: name,
      ...data
    }));
  }
  
  /**
   * 添加自定义编码
   * @param {string} productName - 商品名称
   * @param {object} codeData - 编码数据
   */
  addCustomCode(productName, codeData) {
    this.internalDB[productName] = codeData;
  }
}

module.exports = ProductMatchSkill;
