/**
 * 税额计算 Skill
 * 
 * 职责：根据金额和税率计算税额
 */

const Skill = require('@invoice-skill/base');

class CalculateTaxSkill extends Skill {
  constructor(config = {}) {
    super(config);
    
    // 必需依赖：无
    this.requiredDependencies = [];
    
    // 可选依赖：无
    this.optionalDependencies = [];
    
    // 内部配置
    this.defaultConfig = {
      precision: 2,  // 小数位数
      supported_tax_rates: [0.13, 0.09, 0.06, 0.03, 0.01, 0]  // 支持的税率
    };
    
    this.config = { ...this.defaultConfig, ...config };
  }
  
  /**
   * 执行 Skill
   * @param {object} input - 输入数据
   * @param {number} input.amount - 金额
   * @param {number} input.tax_rate - 税率（如 0.06 表示 6%）
   * @param {string} input.mode - 计算模式：tax_included（含税价）| tax_excluded（不含税价）
   * @returns {Promise<object>} 计算结果
   */
  async run(input) {
    const { amount, tax_rate, mode = 'tax_included' } = input;
    
    // 验证必填参数
    if (amount === undefined || amount === null) {
      return {
        success: false,
        error: '金额不能为空',
        confidence: 0
      };
    }
    
    if (tax_rate === undefined || tax_rate === null) {
      return {
        success: false,
        error: '税率不能为空',
        confidence: 0
      };
    }
    
    // 验证税率
    if (!this.config.supported_tax_rates.includes(tax_rate)) {
      return {
        success: false,
        error: `不支持的税率：${tax_rate}，支持的税率：${this.config.supported_tax_rates.join(', ')}`,
        confidence: 0
      };
    }
    
    let amount_without_tax, tax_amount, amount_with_tax;
    
    if (mode === 'tax_included') {
      // 含税价 → 不含税价
      amount_without_tax = this.round(amount / (1 + tax_rate));
      tax_amount = this.round(amount - amount_without_tax);
      amount_with_tax = amount;
    } else {
      // 不含税价 → 含税价
      amount_without_tax = amount;
      tax_amount = this.round(amount * tax_rate);
      amount_with_tax = this.round(amount + tax_amount);
    }
    
    return {
      success: true,
      amount_without_tax: amount_without_tax,
      tax_amount: tax_amount,
      amount_with_tax: amount_with_tax,
      tax_rate: tax_rate,
      calculation: this.generateCalculation(amount_without_tax, tax_rate, mode),
      mode: mode,
      confidence: 1.0
    };
  }
  
  /**
   * 四舍五入
   * @param {number} value - 数值
   * @returns {number} 四舍五入后的数值
   */
  round(value) {
    return Math.round(value * Math.pow(10, this.config.precision)) / Math.pow(10, this.config.precision);
  }
  
  /**
   * 生成计算公式
   * @param {number} amount - 金额
   * @param {number} tax_rate - 税率
   * @param {string} mode - 计算模式
   * @returns {string} 计算公式
   */
  generateCalculation(amount, tax_rate, mode) {
    if (mode === 'tax_included') {
      return `${amount} / ${1 + tax_rate} = ${this.round(amount / (1 + tax_rate))}`;
    } else {
      return `${amount} * ${tax_rate} = ${this.round(amount * tax_rate)}`;
    }
  }
  
  /**
   * 获取支持的税率列表
   * @returns {Array} 税率列表
   */
  getSupportedTaxRates() {
    return this.config.supported_tax_rates.map(rate => ({
      rate: rate,
      percentage: `${rate * 100}%`,
      description: this.getTaxRateDescription(rate)
    }));
  }
  
  /**
   * 获取税率说明
   * @param {number} rate - 税率
   * @returns {string} 税率说明
   */
  getTaxRateDescription(rate) {
    const descriptions = {
      0.13: '增值税基本税率，适用于商品销售、加工修理修配劳务等',
      0.09: '增值税低税率，适用于交通运输、建筑服务、不动产租赁等',
      0.06: '增值税低税率，适用于现代服务、金融服务、生活服务等',
      0.03: '增值税征收率，适用于小规模纳税人、医疗服务等',
      0.01: '增值税征收率，适用于小规模纳税人减按 1% 征收',
      0: '免税项目'
    };
    return descriptions[rate] || '未知税率';
  }
}

module.exports = CalculateTaxSkill;
