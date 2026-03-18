const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 100],
    },
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  type: {
    type: DataTypes.ENUM('web', 'skill', 'document', 'backend', 'other'),
    defaultValue: 'web',
  },
  status: {
    type: DataTypes.ENUM('running', 'stopped', 'development', 'archived'),
    defaultValue: 'development',
  },
  port: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  accessUrl: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  localUrl: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  path: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  stars: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  forks: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  watchers: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  isPublic: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'projects',
  timestamps: true,
  indexes: [
    { fields: ['status'] },
    { fields: ['type'] },
    { fields: ['isPublic'] },
  ],
});

module.exports = Project;
