/**
 * 开票规则 Skill
 * 
 * 职责：返回开票所需的必填字段和可选字段
 */

const Skill = require('@invoice-skill/base');

class InvoiceRuleSkill extends Skill {
  constructor(config = {}) {
    super(config);
    this.requiredDependencies = [];
    this.optionalDependencies = [];
    this.defaultConfig = {
      invoice_types: ['专票', '普票', '数电发票']
    };
  }
  
  /**
   * 执行 Skill
   * @param {object} input - 输入数据
   * @param {string} [input.invoice_type] - 发票类型，默认"普票"
   * @returns {Promise<object>} 开票规则
   */
  async run(input = {}) {
    const invoiceType = input.invoice_type || '普票';
    const rules = this.getRules(invoiceType);
    
    return {
      required_fields: this.getFieldDefinitions(rules.required),
      optional_fields: this.getFieldDefinitions(rules.optional),
      rules: this.getRuleDescriptions(invoiceType)
    };
  }
  
  /**
   * 获取规则
   * @param {string} invoiceType - 发票类型
   * @returns {object} 规则对象
   */
  getRules(invoiceType) {
    const rules = {
      专票: {
        required: ['buyer_name', 'tax_id', 'amount', 'product_name', 'address', 'bank_info'],
        optional: ['remark']
      },
      普票: {
        required: ['buyer_name', 'amount', 'product_name'],
        optional: ['tax_id', 'address', 'bank_info', 'remark']
      },
      数电发票: {
        required: ['buyer_name', 'amount', 'product_name'],
        optional: ['tax_id']
      }
    };
    return rules[invoiceType] || rules.普票;
  }
  
  /**
   * 获取字段定义
   * @param {string[]} fields - 字段列表
   * @returns {object[]} 字段定义列表
   */
  getFieldDefinitions(fields) {
    const fieldMap = {
      buyer_name: { 
        field: "buyer_name", 
        label: "购买方名称", 
        type: "text", 
        example: "XX 公司" 
      },
      tax_id: { 
        field: "tax_id", 
        label: "纳税人识别号", 
        type: "text", 
        pattern: "^\\d{18}$",
        example: "91310000XXXXXXXXXX" 
      },
      amount: { 
        field: "amount", 
        label: "开票金额", 
        type: "number", 
        example: "10000" 
      },
      product_name: { 
        field: "product_name", 
        label: "商品名称", 
        type: "text", 
        example: "技术服务费" 
      },
      address: { 
        field: "address", 
        label: "地址电话", 
        type: "text", 
        example: "上海市 XX 区 XX 路 XX 号" 
      },
      bank_info: { 
        field: "bank_info", 
        label: "开户行及账号", 
        type: "text", 
        example: "工商银行 XX 支行 1234567890123456789" 
      },
      remark: { 
        field: "remark", 
        label: "备注", 
        type: "text", 
        example: "合同编号 XXX" 
      }
    };
    
    return fields.map(f => fieldMap[f]);
  }
  
  /**
   * 获取规则描述
   * @param {string} invoiceType - 发票类型
   * @returns {string[]} 规则描述列表
   */
  getRuleDescriptions(invoiceType) {
    const ruleMap = {
      专票: [
        '专票必须填写购买方名称、税号、地址电话、开户行',
        '购买方不能是自然人',
        '税号必须是 18 位统一社会信用代码'
      ],
      普票: [
        '普票只需填写购买方名称',
        '可以选填税号用于报销'
      ],
      数电发票: [
        '数电发票无需税控设备',
        '自动交付购买方'
      ]
    };
    
    return ruleMap[invoiceType] || [];
  }
}

module.exports = InvoiceRuleSkill;
