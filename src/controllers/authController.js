/**
 * src/controllers/authController.js
 * Lógica de autenticação (logout, etc.)
 * O login é gerenciado diretamente pelo Passport nas rotas.
 */

/**
 * GET /logout
 * Encerra a sessão e redireciona para a página de login.
 */
exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.redirect('/');
    });
  });
};
