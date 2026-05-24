/**
 * src/models/Championship.js
 * Model Sequelize para campeonatos cadastrados pelo usuário.
 * name NÃO é unique — pode haver múltiplos com o mesmo nome (ex: Paulistano 2024, 2025).
 */
const { DataTypes } = require('sequelize');
const sequelize     = require('../config/database');

const Championship = sequelize.define(
  'Championship',
  {
    id: {
      type:         DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey:   true,
    },

    userId: {
      type:      DataTypes.UUID,
      allowNull: false,
    },

    name: {
      type:      DataTypes.STRING(255),
      allowNull: false,
      validate:  { notEmpty: true },
      // SEM unique:true — mesmo nome pode existir em anos diferentes
    },

    photo: {
      type:      DataTypes.TEXT,
      allowNull: true,
    },

    city: {
      type:      DataTypes.STRING(255),
      allowNull: true,
    },

    // Coordenadas geocodificadas para o mapa (preenchidas via Nominatim)
    lat: {
      type:      DataTypes.FLOAT,
      allowNull: true,
    },

    lng: {
      type:      DataTypes.FLOAT,
      allowNull: true,
    },

    date: {
      type:      DataTypes.DATEONLY, // Armazena apenas YYYY-MM-DD
      allowNull: true,
    },
  },
  {
    tableName:  'championships',
    timestamps: true,
  }
);

module.exports = Championship;
