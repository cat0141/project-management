const sequelize = require('../database');
const { Project, Document, CodeFile } = require('../models');

async function migrate() {
  try {
    console.log('🚀 开始数据库迁移...');
    
    // 同步所有模型（创建表）
    await sequelize.sync({ force: false });
    
    console.log('✅ 数据库迁移完成');
    console.log('📊 已创建的表:');
    console.log('  - projects');
    console.log('  - documents');
    console.log('  - code_files');
  } catch (error) {
    console.error('❌ 数据库迁移失败:', error);
    process.exit(1);
  }
}

migrate();
