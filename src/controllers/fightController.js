/**
 * src/controllers/fightController.js
 */
const Fight        = require('../models/Fight');
const Opponent     = require('../models/Opponent');
const Championship = require('../models/Championship');
const { deletePhoto, toPath } = require('../utils/fileUtils');

/* ── helpers ──────────────────────────────────────────────── */
function pickFields(body, modality) {
  const base = {
    opponentName:   body.opponentName?.trim()   || null,
    opponentId:     body.opponentId             || null,
    championshipId: body.championshipId         || null,
    result:         body.result,
    modality,
  };

  if (modality === 'jiu-jitsu') {
    base.jiuMethod       = body.jiuMethod        || null;
    base.submissionDetail = (body.jiuMethod === 'finalizacao')
      ? (body.submissionDetail?.trim() || null)
      : null;
    // Clear judo fields
    base.wazari = null; base.ippon = null;
    base.yuko   = null; base.judoMethod = null;
  } else {
    const wazari = parseInt(body.wazari, 10) || 0;
    const ippon  = parseInt(body.ippon,  10) || 0;
    const yuko   = parseInt(body.yuko,   10) || 0;
    base.wazari     = wazari;
    base.ippon      = ippon;
    base.yuko       = yuko;
    base.judoMethod = (ippon === 1) ? (body.judoMethod?.trim() || null) : null;
    // Clear jiu fields
    base.jiuMethod        = null;
    base.submissionDetail = null;
  }

  return base;
}

async function getDropdowns(userId) {
  const [opponents, championships] = await Promise.all([
    Opponent.findAll({ where: { userId }, order: [['name', 'ASC']] }),
    Championship.findAll({ where: { userId }, order: [['name', 'ASC']] }),
  ]);
  return { opponents, championships };
}

/* ── List ─────────────────────────────────────────────────── */
exports.list = async (req, res, next) => {
  try {
    const { opponents, championships } = await getDropdowns(req.user.id);

    const fights = await Fight.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });

    // Build lookup maps for display
    const champMap = {};
    championships.forEach(c => { champMap[c.id] = c; });

    res.render('pages/fights', {
      title:         'Lutas — FightData',
      user:          req.user,
      fights,
      opponents,
      championships,
      champMap,
      error:         req.query.error || null,
    });
  } catch (err) { next(err); }
};

/* ── Create ───────────────────────────────────────────────── */
exports.create = async (req, res, next) => {
  try {
    const { result, modality } = req.body;

    if (!result || !modality) {
      return res.redirect('/fights?error=Resultado+e+modalidade+são+obrigatórios');
    }

    await Fight.create({
      userId: req.user.id,
      ...pickFields(req.body, modality),
    });

    res.redirect('/fights');
  } catch (err) { next(err); }
};

/* ── Edit page ────────────────────────────────────────────── */
exports.editPage = async (req, res, next) => {
  try {
    const fight = await Fight.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!fight) return res.redirect('/fights?error=Luta+não+encontrada');

    const { opponents, championships } = await getDropdowns(req.user.id);

    res.render('pages/fight-edit', {
      title:  'Editar Luta — FightData',
      user:   req.user,
      fight,
      opponents,
      championships,
      error:  null,
    });
  } catch (err) { next(err); }
};

/* ── Update ───────────────────────────────────────────────── */
exports.update = async (req, res, next) => {
  try {
    const fight = await Fight.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!fight) return res.redirect('/fights?error=Luta+não+encontrada');

    const { result, modality } = req.body;
    if (!result || !modality) {
      return res.redirect(`/fights/${fight.id}/edit?error=Dados+inválidos`);
    }

    await fight.update(pickFields(req.body, modality));
    res.redirect('/fights');
  } catch (err) { next(err); }
};

/* ── Remove ───────────────────────────────────────────────── */
exports.remove = async (req, res, next) => {
  try {
    const fight = await Fight.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (fight) await fight.destroy();
    res.redirect('/fights');
  } catch (err) { next(err); }
};
