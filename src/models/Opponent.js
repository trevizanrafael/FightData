/**
 * src/models/Opponent.js
 * Model Sequelize para oponentes cadastrados pelo usuário.
 */
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Opponent = sequelize.define(
  'Opponent',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    // FK para o usuário dono do oponente
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { notEmpty: true },
    },

    // URL da foto do oponente (opcional)
    photo: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    // Academia / clube do oponente
    academy: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName: 'opponents',
    timestamps: true,
  }
);

module.exports = Opponent;
