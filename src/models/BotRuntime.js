const { DataTypes } = require('sequelize');
const { sequelize } = require('../services/db/sequelize');

const BotRuntime = sequelize.define('BotRuntime', {
  key: {
    type: DataTypes.STRING(128),
    primaryKey: true
  },
  value: {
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
  tableName: 'bot_runtime',
  underscored: true,
  timestamps: false
});

module.exports = BotRuntime;