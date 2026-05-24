/**
 * src/controllers/profileController.js
 * Lógica futura de perfil do lutador.
 * Placeholder para expansão posterior.
 */

/**
 * GET /profile
 * Exibe o perfil do lutador autenticado.
 */
exports.getProfile = (req, res) => {
  res.render('pages/profile', {
    title: 'Meu Perfil — FightData',
    user: req.user,
  });
};

/**
 * POST /profile
 * Atualiza dados do perfil do lutador.
 */
exports.updateProfile = async (req, res, next) => {
  try {
    // TODO: implementar atualização de perfil
    res.redirect('/profile');
  } catch (err) {
    next(err);
  }
};
