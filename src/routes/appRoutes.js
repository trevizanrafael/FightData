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
router.get('/dashboard', isAuthenticated, async (req, res, next) => {
  try {
    const Fight        = require('../models/Fight');
    const Opponent     = require('../models/Opponent');
    const Championship = require('../models/Championship');

    const [fights, opponents, championships] = await Promise.all([
      Fight.findAll({
        where: { userId: req.user.id },
        order: [['createdAt', 'DESC']],
      }),
      Opponent.findAll({ where: { userId: req.user.id } }),
      Championship.findAll({ where: { userId: req.user.id } }),
    ]);

    // Build lookup maps
    const oppMap   = {};
    const champMap = {};
    opponents.forEach(o     => { oppMap[o.id]   = o; });
    championships.forEach(c => { champMap[c.id] = c; });

    // Default sort: championship date — newest first, no-champ fights go to bottom
    fights.sort((a, b) => {
      const ca = a.championshipId ? champMap[a.championshipId] : null;
      const cb = b.championshipId ? champMap[b.championshipId] : null;
      const da = ca?.date ? new Date(ca.date) : new Date(0);
      const db = cb?.date ? new Date(cb.date) : new Date(0);
      return db - da;
    });

    res.render('pages/dashboard', {
      title:  'Dashboard — FightData',
      user:   req.user,
      fights,
      oppMap,
      champMap,
      championships,
    });
  } catch (err) { next(err); }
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
