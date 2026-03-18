const { Sequelize } = require('sequelize');
const path = require('path');

// 数据库配置
const config = {
  development: {
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../data/projects.db'),
    logging: console.log,
  },
  production: {
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../data/projects.db'),
    logging: false,
  },
};

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

// 创建 Sequelize 实例
const sequelize = new Sequelize(dbConfig);

// 测试数据库连接
sequelize.authenticate()
  .then(() => console.log('✅ 数据库连接成功'))
  .catch(err => console.error('❌ 数据库连接失败:', err));

module.exports = sequelize;
