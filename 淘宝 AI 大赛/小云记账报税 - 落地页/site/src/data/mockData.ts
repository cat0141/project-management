// 小云记账报税落地页 - 所有文案和数据

export const mockData = {
  // Hero 首屏
  hero: {
    title: 'AI 小云记账报税',
    subtitle: '智能财税自动化专家，让记账像聊天一样简单',
    ctaPrimary: '免费试用',
    ctaSecondary: '观看演示',
    trustBadge: '10000+ 企业正在使用',
  },

  // 3 个角色卡片
  roles: [
    {
      icon: '👔',
      title: '老板',
      description: '随时查看经营数据，手机掌握公司财务状况',
    },
    {
      icon: '📊',
      title: '会计',
      description: '自动化记账，效率提升 10 倍，告别加班',
    },
    {
      icon: '📋',
      title: '税务负责人',
      description: '一键报税，零差错，税务风险实时预警',
    },
  ],

  // 8 大核心功能
  features: [
    {
      icon: '🧾',
      title: '自动采集发票',
      description: '智能 OCR 识别，自动归类存档',
    },
    {
      icon: '📝',
      title: '自动生成日记账',
      description: '银行流水自动匹配，日记账一键生成',
    },
    {
      icon: '🏦',
      title: '自动采集流水',
      description: '多银行对接，实时同步交易数据',
    },
    {
      icon: '✅',
      title: '一键自动报税',
      description: '个税、增值税、企业所得税全自动申报',
    },
    {
      icon: '📈',
      title: '实时财务报表',
      description: '资产负债表、利润表实时生成',
    },
    {
      icon: '🤖',
      title: '智能税务筹划',
      description: 'AI 分析最优纳税方案，合理节税',
    },
    {
      icon: '📄',
      title: '一键工商年报',
      description: '年报自动填报，避免逾期罚款',
    },
    {
      icon: '🔍',
      title: '一键工商年检',
      description: '年检流程自动化，省时省力',
    },
  ],

  // 3 大场景
  scenes: [
    {
      icon: '🛒',
      title: '电商企业',
      description: '多平台订单自动对账，库存成本精准核算',
    },
    {
      icon: '🏢',
      title: '小微企业',
      description: '零会计基础也能用，3 分钟完成月度报税',
    },
    {
      icon: '🚀',
      title: '初创企业',
      description: '低成本专业财税服务，专注核心业务',
    },
  ],

  // 三步完成
  steps: [
    {
      number: '01',
      title: '连接数据',
      description: '对接银行、发票平台，自动采集数据',
    },
    {
      number: '02',
      title: 'AI 处理',
      description: '智能分类、自动记账、实时核算',
    },
    {
      number: '03',
      title: '一键报税',
      description: '核对无误后，一键完成税务申报',
    },
  ],

  // 用户评价（6 条）
  testimonials: [
    {
      avatar: '👨‍💼',
      name: '张总',
      company: '某电商公司',
      content: '以前每个月报税要加班 3 天，现在 1 小时搞定！太省心了',
      time: '使用 6 个月',
    },
    {
      avatar: '👩‍💼',
      name: '李会计',
      company: '财务代理公司',
      content: '同时管理 50 家客户的账务，效率提升不止 10 倍',
      time: '使用 1 年',
    },
    {
      avatar: '👨‍🔧',
      name: '王总',
      company: '科技公司',
      content: '税务筹划功能帮我们合理节税 30%，太值了',
      time: '使用 8 个月',
    },
    {
      avatar: '👩‍🍳',
      name: '陈老板',
      company: '餐饮连锁',
      content: '多门店对账再也不头疼了，数据实时同步',
      time: '使用 4 个月',
    },
    {
      avatar: '👨‍⚕️',
      name: '刘医生',
      company: '诊所',
      content: '不懂会计也能自己报税，界面超级友好',
      time: '使用 3 个月',
    },
    {
      avatar: '👩‍🎨',
      name: '赵设计',
      company: '设计工作室',
      content: '价格实惠，功能强大，强烈推荐给同行',
      time: '使用 5 个月',
    },
  ],

  // 5 大服务保障
  guarantees: [
    {
      icon: '🔒',
      title: '数据安全',
      description: '银行级加密，多重备份',
    },
    {
      icon: '🛡️',
      title: '有保障',
      description: 'PICC 承保，使用无忧',
    },
    {
      icon: '💬',
      title: '技术支持',
      description: '7×24 小时在线客服',
    },
    {
      icon: '🔄',
      title: '持续更新',
      description: '每月功能迭代，紧跟政策',
    },
    {
      icon: '👥',
      title: '专业服务',
      description: '资深会计师团队支持',
    },
  ],

  // CTA Footer
  ctaFooter: {
    title: '现在开始，几分钟完成记账报税',
    subtitle: '10000+ 企业正在使用',
    ctaText: '免费试用 30 天',
    noCreditCard: '无需信用卡 · 随时取消',
  },

  // 导航
  navigation: {
    logo: '小云记账',
    links: ['功能', '场景', '评价', '价格'],
  },
} as const;
