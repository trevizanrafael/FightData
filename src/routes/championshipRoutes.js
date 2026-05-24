/**
 * src/routes/championshipRoutes.js
 * Rotas CRUD de campeonatos com upload de imagem via Multer.
 */
const express                  = require('express');
const isAuthenticated          = require('../middlewares/isAuthenticated');
const championshipController   = require('../controllers/championshipController');
const { createUpload }         = require('../config/multer');

const router = express.Router();
const upload = createUpload('championships');

router.get('/',           isAuthenticated, championshipController.list);
router.post('/',          isAuthenticated, upload.single('photo'), championshipController.create);
router.get('/:id/edit',   isAuthenticated, championshipController.editPage);
router.post('/:id',       isAuthenticated, upload.single('photo'), championshipController.update);
router.post('/:id/delete',isAuthenticated, championshipController.remove);

module.exports = router;
