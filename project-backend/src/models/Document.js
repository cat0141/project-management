const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Document = sequelize.define('Document', {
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
    type: DataTypes.ENUM('md', 'html', 'pdf', 'docx', 'other'),
    defaultValue: 'md',
  },
  size: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  folder: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  isPublic: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'documents',
  timestamps: true,
  indexes: [
    { fields: ['projectId'] },
    { fields: ['folder'] },
  ],
});

module.exports = Document;
