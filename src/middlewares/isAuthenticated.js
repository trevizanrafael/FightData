/**
 * src/middlewares/isAuthenticated.js
 * Guarda de rota — bloqueia acesso a páginas protegidas.
 * Redireciona para a página de login se o usuário não estiver autenticado.
 */
module.exports = function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/');
};
