const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const CodeFile = sequelize.define('CodeFile', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  projectId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'projects',
      key: 'id',
    },
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  path: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  size: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  folder: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'code_files',
  timestamps: true,
  indexes: [
    { fields: ['projectId'] },
    { fields: ['folder'] },
  ],
});

module.exports = CodeFile;
