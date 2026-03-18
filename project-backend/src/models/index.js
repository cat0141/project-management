const Project = require('./Project');
const Document = require('./Document');
const CodeFile = require('./CodeFile');

// 定义模型关系
Project.hasMany(Document, { 
  foreignKey: 'projectId', 
  as: 'documents',
  onDelete: 'CASCADE',
});
Document.belongsTo(Project, { 
  foreignKey: 'projectId', 
  as: 'project' 
});

Project.hasMany(CodeFile, { 
  foreignKey: 'projectId', 
  as: 'codeFiles',
  onDelete: 'CASCADE',
});
CodeFile.belongsTo(Project, { 
  foreignKey: 'projectId', 
  as: 'project' 
});

module.exports = {
  Project,
  Document,
  CodeFile,
};
