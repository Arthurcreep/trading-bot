const { DataTypes } = require('sequelize');
const { sequelize } = require('../services/db/sequelize');

const DecisionLog = sequelize.define('DecisionLog', {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true
  },
  ticker: {
    type: DataTypes.STRING(32),
    allowNull: false
  },
  decisionType: {
    type: DataTypes.STRING(64),
    allowNull: false,
    field: 'decision_type'
  },
  reason: {
    type: DataTypes.STRING(128),
    allowNull: true
  },
  payload: {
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
  tableName: 'decision_logs',
  underscored: true,
  timestamps: false
});

module.exports = DecisionLog;