/**
 * src/middlewares/errorHandler.js
 * Handler global de erros 404 e 500.
 */

// 404 — Rota não encontrada
function notFound(req, res, next) {
  res.status(404).render('pages/error', {
    code: 404,
    message: 'Página não encontrada.',
    user: req.user || null,
  });
}

// 500 — Erro interno
function errorHandler(err, req, res, next) {
  console.error('[ERROR]', err.stack || err.message);
  res.status(err.status || 500).render('pages/error', {
    code: err.status || 500,
    message:
      process.env.NODE_ENV === 'development'
        ? err.message
        : 'Erro interno do servidor.',
    user: req.user || null,
  });
}

module.exports = { notFound, errorHandler };
