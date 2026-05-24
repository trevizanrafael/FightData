/**
 * src/models/Fight.js
 */
const { DataTypes } = require('sequelize');
const sequelize     = require('../config/database');

const Fight = sequelize.define('Fight', {
  id: {
    type:         DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey:   true,
  },
  userId: {
    type:      DataTypes.UUID,
    allowNull: false,
  },

  /* ── Oponente ──────────────────────────────────────────── */
  opponentName: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },
  opponentId: {
    type:      DataTypes.UUID,
    allowNull: true,
  },

  /* ── Campeonato ────────────────────────────────────────── */
  championshipId: {
    type:      DataTypes.UUID,
    allowNull: true,
  },

  /* ── Core ──────────────────────────────────────────────── */
  result: {
    type:      DataTypes.ENUM('W', 'L', 'D', 'C'),
    allowNull: false,
  },
  modality: {
    type:      DataTypes.ENUM('jiu-jitsu', 'judo'),
    allowNull: false,
  },

  /* ── Jiu-jítsu ─────────────────────────────────────────── */
  jiuMethod: {
    type:      DataTypes.ENUM('finalizacao', 'pontuacao', 'desclassificacao'),
    allowNull: true,
  },
  submissionDetail: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },

  /* ── Judô ──────────────────────────────────────────────── */
  wazari: {
    type:         DataTypes.INTEGER,
    allowNull:    true,
    defaultValue: 0,
  },
  ippon: {
    type:         DataTypes.INTEGER,
    allowNull:    true,
    defaultValue: 0,
  },
  yuko: {
    type:         DataTypes.INTEGER,
    allowNull:    true,
    defaultValue: 0,
  },
  judoMethod: {
    type:      DataTypes.STRING(255),
    allowNull: true,
  },
}, {
  tableName:  'fights',
  timestamps: true,
});

module.exports = Fight;
