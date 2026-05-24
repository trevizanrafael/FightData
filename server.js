/**
 * server.js — Entry point
 * Apenas inicializa o servidor. Toda configuração fica em app.js.
 */
require('dotenv').config();
const app = require('./app');
const sequelize = require('./src/config/database');

// Importa todos os models para que sequelize.sync() crie todas as tabelas
require('./src/models/index');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Conecta ao banco de dados e sincroniza models
    await sequelize.authenticate();
    console.log('✅  Conectado ao PostgreSQL com sucesso.');

    // sync({ alter: true }) atualiza tabelas sem dropar dados
    await sequelize.sync({ alter: true });
    console.log('✅  Models sincronizados com o banco de dados.');

    app.listen(PORT, () => {
      console.log(`\n🥊  FightData rodando em http://localhost:${PORT}`);
      console.log(`    Ambiente: ${process.env.NODE_ENV}\n`);
    });
  } catch (error) {
    console.error('❌  Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

startServer();
