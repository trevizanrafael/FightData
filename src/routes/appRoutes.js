/**
 * src/routes/appRoutes.js
 * Rotas da aplicação (páginas).
 */
const express = require('express');
const isAuthenticated = require('../middlewares/isAuthenticated');
const profileController = require('../controllers/profileController');

const router = express.Router();

/**
 * GET /
 * Página de login — redireciona para /dashboard se já logado.
 */
router.get('/', (req, res) => {
  if (req.isAuthenticated()) {
    return res.redirect('/dashboard');
  }
  res.render('pages/login', {
    title: 'FightData — Login',
  });
});

/**
 * GET /dashboard
 * Painel principal — protegido por autenticação.
 */
router.get('/dashboard', isAuthenticated, (req, res) => {
  res.render('pages/dashboard', {
    title: 'Dashboard — FightData',
    user: req.user,
  });
});

/**
 * GET /profile
 * Perfil do lutador — protegido.
 */
router.get('/profile', isAuthenticated, profileController.getProfile);

/**
 * POST /profile
 * Atualiza perfil — protegido.
 */
router.post('/profile', isAuthenticated, profileController.updateProfile);

module.exports = router;
