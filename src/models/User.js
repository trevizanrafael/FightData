/**
 * src/models/User.js
 * Model Sequelize para usuários autenticados via Google OAuth.
 */
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    // ID único retornado pelo Google
    googleId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    displayName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },

    // URL do avatar do Google
    avatar: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    // Futuro: campos de perfil de lutador
    // nickname, weightClass, mainStyle, etc.
  },
  {
    tableName: 'users',
    timestamps: true, // createdAt e updatedAt automáticos
  }
);

module.exports = User;
