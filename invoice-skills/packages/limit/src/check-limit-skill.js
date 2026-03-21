/**
 * 限额检查 Skill
 * 
 * 职责：检查开票金额是否超过单张发票限额
 */

const Skill = require('@invoice-skill/base');

class CheckLimitSkill extends Skill {
  constructor(config = {}) {
    super(config);
    
    // 必需依赖：无
    this.requiredDependencies = [];
    
    // 可选依赖：无
    this.optionalDependencies = [];
    
    // 内部配置
    this.defaultConfig = {
      limits: {
        '专票': 100000,      // 专票限额 10 万
        '普票': 100000,      // 普票限额 10 万
        '数电发票': 1000000  // 数电发票限额 100 万
      }
    };
    
    this.config = { ...this.defaultConfig, ...config };
  }
  
  /**
   * 执行 Skill
   * @param {object} input - 输入数据
   * @param {number} input.amount - 开票金额
   * @param {string} input.invoice_type - 发票类型：专票 | 普票 | 数电发票
   * @returns {Promise<object>} 检查结果
   */
  async run(input) {
    const { amount, invoice_type = '普票' } = input;
    
    // 验证必填参数
    if (amount === undefined || amount === null) {
      return {
        success: false,
        error: '开票金额不能为空',
        confidence: 0
      };
    }
    
    // 获取限额
    const singleLimit = this.config.limits[invoice_type] || this.config.limits['普票'];
    const isLimited = amount > singleLimit;
    
    if (isLimited) {
      // 计算拆分方案
      const count = Math.ceil(amount / singleLimit);
      const amountPerInvoice = this.round(amount / count);
      
      return {
        success: true,
        is_limited: true,
        single_limit: singleLimit,
        need_split: true,
        split_suggestion: {
          count: count,
          amount_per_invoice: amountPerInvoice,
          total_amount: amountPerInvoice * count
        },
        confidence: 1.0
      };
    } else {
      return {
        success: true,
        is_limited: false,
        single_limit: singleLimit,
        need_split: false,
        confidence: 1.0
      };
    }
  }
  
  /**
   * 四舍五入
   * @param {number} value - 数值
   * @returns {number} 四舍五入后的数值
   */
  round(value) {
    return Math.round(value * 100) / 100;
  }
  
  /**
   * 获取所有限额配置
   * @returns {object} 限额配置
   */
  getLimits() {
    return this.config.limits;
  }
  
  /**
   * 更新限额配置
   * @param {object} limits - 新的限额配置
   */
  updateLimits(limits) {
    this.config.limits = { ...this.config.limits, ...limits };
  }
}

module.exports = CheckLimitSkill;
