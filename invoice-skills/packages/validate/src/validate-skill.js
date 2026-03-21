/**
 * 规则校验 Skill
 * 
 * 职责：校验完整开票数据是否符合业务规则
 */

const Skill = require('@invoice-skill/base');

class ValidateSkill extends Skill {
  constructor(config = {}) {
    super(config);
    
    // 必需依赖：无
    this.requiredDependencies = [];
    
    // 可选依赖：无
    this.optionalDependencies = [];
    
    // 内部配置 - 校验规则
    this.defaultConfig = {
      rules: [
        {
          field: 'tax_id',
          validator: (value) => /^\d{18}$/.test(value),
          message: '税号格式错误，应为 18 位',
          code: 'INVALID_TAX_ID'
        },
        {
          field: 'buyer_name',
          validator: (value, data) => {
            // 专票购买方不能是自然人
            if (data.invoice_type === '专票' && !value.includes('公司') && !value.includes('企业')) {
              return false;
            }
            return true;
          },
          message: '购买方为自然人，不得开具专票',
          code: 'BUYER_IS_INDIVIDUAL'
        },
        {
          field: 'amount',
          validator: (value) => value > 0 && value <= 99999999.99,
          message: '金额超出有效范围',
          code: 'INVALID_AMOUNT'
        },
        {
          field: 'tax_rate',
          validator: (value) => [0.13, 0.09, 0.06, 0.03, 0.01, 0].includes(value),
          message: '税率不在有效范围内',
          code: 'INVALID_TAX_RATE'
        },
        {
          field: 'product_name',
          validator: (value) => value && value.length > 0 && value.length <= 100,
          message: '商品名称不能为空且不超过 100 字符',
          code: 'INVALID_PRODUCT_NAME'
        }
      ]
    };
    
    this.config = { ...this.defaultConfig, ...config };
  }
  
  /**
   * 执行 Skill
   * @param {object} input - 输入数据
   * @param {string} input.buyer_name - 购买方名称
   * @param {string} input.tax_id - 税号
   * @param {number} input.amount - 金额
   * @param {number} input.tax_rate - 税率
   * @param {string} input.product_name - 商品名称
   * @param {string} input.invoice_type - 发票类型
   * @returns {Promise<object>} 校验结果
   */
  async run(input) {
    const errors = [];
    
    for (const rule of this.config.rules) {
      const value = input[rule.field];
      
      // 检查必填字段
      if (value === undefined || value === null) {
        errors.push({
          field: rule.field,
          code: 'MISSING_FIELD',
          message: `缺少必填字段：${rule.field}`
        });
        continue;
      }
      
      // 执行校验规则
      try {
        const isValid = rule.validator(value, input);
        if (!isValid) {
          errors.push({
            field: rule.field,
            code: rule.code,
            message: rule.message
          });
        }
      } catch (error) {
        errors.push({
          field: rule.field,
          code: 'VALIDATION_ERROR',
          message: `校验出错：${error.message}`
        });
      }
    }
    
    return {
      is_valid: errors.length === 0,
      errors: errors,
      error_count: errors.length,
      confidence: errors.length === 0 ? 1.0 : 0
    };
  }
  
  /**
   * 添加自定义校验规则
   * @param {object} rule - 校验规则
   */
  addRule(rule) {
    this.config.rules.push(rule);
  }
  
  /**
   * 获取所有校验规则
   * @returns {Array} 规则列表
   */
  getRules() {
    return this.config.rules;
  }
}

module.exports = ValidateSkill;
