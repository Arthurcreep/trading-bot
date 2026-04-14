const { DataTypes } = require('sequelize');
const { sequelize } = require('../services/db/sequelize');

const StrategyState = sequelize.define('StrategyState', {
  ticker: {
    type: DataTypes.STRING(32),
    primaryKey: true
  },
  state: {
    type: DataTypes.JSONB,
    allowNull: false
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'updated_at'
  }
}, {
  tableName: 'strategy_states',
  underscored: true,
  timestamps: false
});

module.exports = StrategyState;