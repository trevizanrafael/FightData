/**
 * src/controllers/championshipController.js
 * CRUD de campeonatos com upload de foto via Multer.
 */
const Championship                      = require('../models/Championship');
const { deleteUploadedFile, toPublicPath } = require('../utils/fileUtils');

/* ── LIST ─────────────────────────────────────────────────── */
exports.list = async (req, res, next) => {
  try {
    const championships = await Championship.findAll({
      where: { userId: req.user.id },
      order: [['date', 'DESC'], ['name', 'ASC']],
    });

    res.render('pages/championships', {
      title: 'Campeonatos — FightData',
      user:  req.user,
      championships,
      error: req.query.error || null,
    });
  } catch (err) {
    next(err);
  }
};

/* ── CREATE ───────────────────────────────────────────────── */
exports.create = async (req, res, next) => {
  try {
    const { name, city, lat, lng, date } = req.body;

    if (!name || !name.trim()) {
      if (req.file) deleteUploadedFile(toPublicPath(req.file, 'championships'));
      return res.redirect('/championships?error=Nome+é+obrigatório');
    }

    await Championship.create({
      name:   name.trim(),
      photo:  toPublicPath(req.file, 'championships'),
      city:   city?.trim()   || null,
      lat:    lat   ? parseFloat(lat)   : null,
      lng:    lng   ? parseFloat(lng)   : null,
      date:   date  || null,
      userId: req.user.id,
    });

    res.redirect('/championships');
  } catch (err) {
    next(err);
  }
};

/* ── EDIT PAGE ────────────────────────────────────────────── */
exports.editPage = async (req, res, next) => {
  try {
    const championship = await Championship.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!championship) return res.redirect('/championships');

    res.render('pages/championship-edit', {
      title: `Editar ${championship.name} — FightData`,
      user:  req.user,
      championship,
    });
  } catch (err) {
    next(err);
  }
};

/* ── UPDATE ───────────────────────────────────────────────── */
exports.update = async (req, res, next) => {
  try {
    const { name, city, lat, lng, date } = req.body;

    const championship = await Championship.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!championship) return res.redirect('/championships');

    let newPhoto = championship.photo;
    if (req.file) {
      deleteUploadedFile(championship.photo);
      newPhoto = toPublicPath(req.file, 'championships');
    }

    await championship.update({
      name:  name?.trim() || championship.name,
      photo: newPhoto,
      city:  city?.trim()  || null,
      lat:   lat  ? parseFloat(lat)  : championship.lat,
      lng:   lng  ? parseFloat(lng)  : championship.lng,
      date:  date || null,
    });

    res.redirect('/championships');
  } catch (err) {
    next(err);
  }
};

/* ── DELETE ───────────────────────────────────────────────── */
exports.remove = async (req, res, next) => {
  try {
    const championship = await Championship.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (championship) {
      deleteUploadedFile(championship.photo);
      await championship.destroy();
    }

    res.redirect('/championships');
  } catch (err) {
    next(err);
  }
};
