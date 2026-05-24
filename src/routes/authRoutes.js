/**
 * src/routes/authRoutes.js
 * Rotas de autenticação Google OAuth 2.0.
 */
const express = require('express');
const passport = require('passport');
const authController = require('../controllers/authController');

const router = express.Router();

/**
 * GET /auth/google
 * Inicia o fluxo OAuth — redireciona para o Google.
 */
router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    prompt: 'select_account', // Permite trocar de conta Google
  })
);

/**
 * GET /auth/google/callback
 * Callback após autenticação no Google.
 * Sucesso → /dashboard | Falha → /
 */
router.get(
  '/google/callback',
  passport.authenticate('google', {
    successRedirect: '/dashboard',
    failureRedirect: '/',
  })
);

/**
 * GET /logout
 * Encerra a sessão do usuário.
 */
router.get('/logout', authController.logout);

module.exports = router;
