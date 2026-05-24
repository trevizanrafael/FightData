const express              = require('express');
const appRoutes            = require('./appRoutes');
const authRoutes           = require('./authRoutes');
const opponentRoutes       = require('./opponentRoutes');
const championshipRoutes   = require('./championshipRoutes');
const fightRoutes          = require('./fightRoutes');

const router = express.Router();

router.use('/',              appRoutes);
router.use('/auth',          authRoutes);
router.use('/opponents',     opponentRoutes);
router.use('/championships', championshipRoutes);
router.use('/fights',        fightRoutes);

module.exports = router;

