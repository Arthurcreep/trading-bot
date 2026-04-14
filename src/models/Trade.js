const { DataTypes } = require('sequelize');
const { sequelize } = require('../services/db/sequelize');

const Trade = sequelize.define('Trade', {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true
  },
  positionId: {
    type: DataTypes.BIGINT,
    allowNull: true,
    field: 'position_id'
  },
  ticker: {
    type: DataTypes.STRING(32),
    allowNull: false
  },
  side: {
    type: DataTypes.STRING(8),
    allowNull: false
  },
  price: {
    type: DataTypes.DECIMAL(18, 6),
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  lots: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  commission: {
    type: DataTypes.DECIMAL(18, 6),
    allowNull: false,
    defaultValue: 0
  },
  brokerOrderId: {
    type: DataTypes.STRING(128),
    allowNull: true,
    field: 'broker_order_id'
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'created_at'
  }
}, {
  tableName: 'trades',
  underscored: true,
  timestamps: false
});

module.exports = Trade;