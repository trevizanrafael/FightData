/**
 * src/routes/index.js
 * Agrega todas as rotas da aplicação em um único Router.
 */
const express = require('express');
const appRoutes      = require('./appRoutes');
const authRoutes     = require('./authRoutes');
const opponentRoutes = require('./opponentRoutes');

const router = express.Router();

// Rotas de páginas (/, /dashboard, /profile, etc.)
router.use('/', appRoutes);

// Rotas de autenticação (/auth/google, /auth/google/callback, /logout)
router.use('/auth', authRoutes);

// Rotas de oponentes (/opponents, /opponents/:id/edit, etc.)
router.use('/opponents', opponentRoutes);

module.exports = router;

