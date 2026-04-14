const { DataTypes } = require('sequelize');
const { sequelize } = require('../services/db/sequelize');

const Position = sequelize.define('Position', {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true
  },
  ticker: {
    type: DataTypes.STRING(32),
    allowNull: false
  },
  figi: {
    type: DataTypes.STRING(64),
    allowNull: true
  },
  instrumentUid: {
    type: DataTypes.STRING(64),
    allowNull: true,
    field: 'instrument_uid'
  },
  entryPrice: {
    type: DataTypes.DECIMAL(18, 6),
    allowNull: false,
    field: 'entry_price'
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  lots: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  buyCommission: {
    type: DataTypes.DECIMAL(18, 6),
    allowNull: false,
    defaultValue: 0,
    field: 'buy_commission'
  },
  exitPrice: {
    type: DataTypes.DECIMAL(18, 6),
    allowNull: true,
    field: 'exit_price'
  },
  sellCommission: {
    type: DataTypes.DECIMAL(18, 6),
    allowNull: true,
    field: 'sell_commission'
  },
  netReturnPct: {
    type: DataTypes.DECIMAL(10, 4),
    allowNull: true,
    field: 'net_return_pct'
  },
  status: {
    type: DataTypes.STRING(16),
    allowNull: false,
    defaultValue: 'OPEN'
  },
  openedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'opened_at'
  },
  closedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'closed_at'
  }
}, {
  tableName: 'positions',
  underscored: true,
  timestamps: false
});

module.exports = Position;