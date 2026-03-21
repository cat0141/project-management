/**
 * 信息提取 Skill
 * 
 * 职责：从用户自然语言中提取开票关键信息
 */

const Skill = require('@invoice-skill/base');

class ExtractSkill extends Skill {
  constructor(config = {}) {
    super(config);
    this.requiredDependencies = [];
    this.optionalDependencies = [
      { name: 'nlpService', description: '外部 NLP 服务（用于增强提取精度）' }
    ];
    this.defaultConfig = {
      confidence_threshold: 0.6,
      patterns_version: '2026.03'
    };
    
    // 正则表达式规则库
    this.PATTERNS = {
      buyer_name: /(?:帮 | 给 | 为 | 开)?([^\s,，]+ 公司|[^\s,，]+ 企业|[^\s,，]+ 厂|[^\s,，]+ 店)/,
      invoice_type: /((?:专用 | 普通 | 数电)?发票)/,
      amount: /(\d+(?:\.\d+)?)[万 元]?/,
      product_name: /(?:开 | 发票 | 服务)?([^\s,，]+ 费|[^\s,，]+ 服务|[^\s,，]+ 商品|[^\s,，]+ 软件)/,
      tax_id: /\b(\d{18})\b/,
      phone: /(\d{3,4}-?\d{7,8})/,
    };
  }
  
  /**
   * 执行 Skill
   * @param {object} input - 输入数据
   * @param {string} input.text - 用户输入的自然语言文本
   * @returns {Promise<object>} 提取结果
   */
  async run(input) {
    const text = input.text;
    let entities = {};
    let confidence = 0;
    
    // 优先使用外部 NLP 服务
    if (this.dependencies.nlpService) {
      try {
        entities = await this.dependencies.nlpService.extract(text);
        confidence = entities.confidence || 0.8;
      } catch (error) {
        console.error('NLP 服务失败，降级到正则提取:', error);
        entities = this.regexExtract(text);
        confidence = this.calculateConfidence(entities);
      }
    } else {
      // 降级：使用内部正则提取
      entities = this.regexExtract(text);
      confidence = this.calculateConfidence(entities);
    }
    
    return {
      data: entities,
      confidence: confidence,
      shouldContinue: confidence >= this.defaultConfig.confidence_threshold,
      missing_fields: this.getMissingFields(entities),
      raw_text: text
    };
  }
  
  /**
   * 使用正则表达式提取实体
   * @param {string} text - 输入文本
   * @returns {object} 提取的实体
   */
  regexExtract(text) {
    const entities = {};
    
    for (const [key, pattern] of Object.entries(this.PATTERNS)) {
      const match = text.match(pattern);
      if (match) {
        entities[key] = match[1];
      }
    }
    
    // 金额转换（"1 万" → 10000）
    if (entities.amount) {
      const amountStr = entities.amount;
      if (amountStr.includes('万')) {
        entities.amount = parseFloat(amountStr.replace('万', '')) * 10000;
      } else {
        entities.amount = parseFloat(amountStr);
      }
    }
    
    // 发票类型标准化
    if (entities.invoice_type) {
      const type = entities.invoice_type;
      if (type.includes('专用')) {
        entities.invoice_type = '专票';
      } else if (type.includes('普通')) {
        entities.invoice_type = '普票';
      } else if (type.includes('数电')) {
        entities.invoice_type = '数电发票';
      } else {
        entities.invoice_type = '专票'; // 默认
      }
    }
    
    return entities;
  }
  
  /**
   * 计算置信度
   * @param {object} entities - 提取的实体
   * @returns {number} 置信度 0-1
   */
  calculateConfidence(entities) {
    const requiredFields = ['buyer_name', 'amount', 'product_name'];
    const extractedCount = requiredFields.filter(f => entities[f]).length;
    
    let confidence = extractedCount / requiredFields.length;
    
    // 额外加分：提取到可选字段
    const optionalFields = ['tax_id', 'invoice_type', 'phone'];
    const optionalCount = optionalFields.filter(f => entities[f]).length;
    confidence += optionalCount * 0.1;
    
    return Math.min(confidence, 1.0);
  }
  
  /**
   * 获取缺失的必填字段
   * @param {object} entities - 提取的实体
   * @returns {string[]} 缺失字段列表
   */
  getMissingFields(entities) {
    const requiredFields = ['buyer_name', 'amount', 'product_name'];
    return requiredFields.filter(f => !entities[f]);
  }
}

module.exports = ExtractSkill;
