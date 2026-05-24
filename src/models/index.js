/**
 * src/models/index.js
 * Importa e exporta todos os models, garantindo que
 * sequelize.sync() crie todas as tabelas.
 */
const User         = require('./User');
const Opponent     = require('./Opponent');
const Championship = require('./Championship');
const Fight        = require('./Fight');

module.exports = { User, Opponent, Championship, Fight };
