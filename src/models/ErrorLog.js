const { DataTypes } = require('sequelize');
const { sequelize } = require('../services/db/sequelize');

const ErrorLog = sequelize.define('ErrorLog', {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true
  },
  level: {
    type: DataTypes.STRING(16),
    allowNull: false,
    defaultValue: 'ERROR'
  },
  scope: {
    type: DataTypes.STRING(64),
    allowNull: true
  },
  ticker: {
    type: DataTypes.STRING(32),
    allowNull: true
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  details: {
    type: DataTypes.JSONB,
    allowNull: true
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'created_at'
  }
}, {
  tableName: 'error_logs',
  underscored: true,
  timestamps: false
});

module.exports = ErrorLog;