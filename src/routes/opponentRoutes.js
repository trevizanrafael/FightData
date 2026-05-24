/**
 * src/routes/opponentRoutes.js
 * Rotas CRUD de oponentes com upload de imagem via Multer.
 */
const express            = require('express');
const isAuthenticated    = require('../middlewares/isAuthenticated');
const opponentController = require('../controllers/opponentController');
const { createUpload }   = require('../config/multer');

const router = express.Router();
const upload = createUpload('opponents');

// GET  /opponents          → lista oponentes
router.get('/',
  isAuthenticated,
  opponentController.list
);

// POST /opponents          → cria oponente (com upload opcional de foto)
router.post('/',
  isAuthenticated,
  upload.single('photo'),    // campo "photo" do form
  opponentController.create
);

// GET  /opponents/:id/edit → página de edição
router.get('/:id/edit',
  isAuthenticated,
  opponentController.editPage
);

// POST /opponents/:id      → atualiza oponente (com upload opcional)
router.post('/:id',
  isAuthenticated,
  upload.single('photo'),
  opponentController.update
);

// POST /opponents/:id/delete → remove oponente + arquivo
router.post('/:id/delete',
  isAuthenticated,
  opponentController.remove
);

module.exports = router;
