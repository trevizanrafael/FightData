/**
 * src/models/User.js
 */
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define(
  'User',
  {
    id: {
      type:         DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey:   true,
    },

    googleId: {
      type:      DataTypes.STRING,
      allowNull: false,
      unique:    true,
    },

    displayName: {
      type:      DataTypes.STRING(255),
      allowNull: false,
    },

    email: {
      type:      DataTypes.STRING(255),
      allowNull: false,
      unique:    true,
      validate:  { isEmail: true },
    },

    // URL do avatar vindo do Google
    avatar: {
      type:      DataTypes.TEXT,
      allowNull: true,
    },

    // ── Campos de perfil do lutador ──────────────────────

    // Avatar local (upload) — tem prioridade sobre o do Google
    customAvatar: {
      type:      DataTypes.STRING(500),
      allowNull: true,
    },

    judoBelt: {
      type:      DataTypes.ENUM(
        'none',
        'white', 'blue', 'yellow', 'orange', 'green',
        'purple', 'brown', 'black', 'red-white', 'red'
      ),
      allowNull:    true,
      defaultValue: 'none',
    },

    jiuBelt: {
      type:      DataTypes.ENUM(
        'none',
        'white', 'blue', 'purple', 'brown', 'black',
        'red-black', 'red-white', 'red'
      ),
      allowNull: true,
      defaultValue: 'none',
    },

    birthDate: {
      type:      DataTypes.DATEONLY,
      allowNull: true,
    },

    favoriteSubmission: {
      type:      DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName:  'users',
    timestamps: true,
  }
);

module.exports = User;
