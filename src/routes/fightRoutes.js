/**
 * src/routes/fightRoutes.js
 */
const express          = require('express');
const router           = express.Router();
const ctrl             = require('../controllers/fightController');
const isAuthenticated  = require('../middlewares/isAuthenticated');

router.use(isAuthenticated);

router.get ('/',           ctrl.list);
router.post('/',           ctrl.create);
router.get ('/:id/edit',   ctrl.editPage);
router.post('/:id',        ctrl.update);
router.post('/:id/delete', ctrl.remove);

module.exports = router;
