const { DataTypes } = require('sequelize');
const { sequelize } = require('../services/db/sequelize');

const SignalEvent = sequelize.define('SignalEvent', {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true
  },
  ticker: {
    type: DataTypes.STRING(32),
    allowNull: false
  },
  signal: {
    type: DataTypes.STRING(32),
    allowNull: true
  },
  eventType: {
    type: DataTypes.STRING(64),
    allowNull: true,
    field: 'event_type'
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
  tableName: 'signal_events',
  underscored: true,
  timestamps: false
});

module.exports = SignalEvent;