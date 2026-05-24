/**
 * src/controllers/opponentController.js
 * CRUD de oponentes com upload de foto via Multer.
 * Cada usuário só acessa os seus próprios oponentes.
 */
const path     = require('path');
const fs       = require('fs');
const Opponent = require('../models/Opponent');

/* ── Helpers ──────────────────────────────────────────────── */

/** Remove o arquivo físico de uma foto (ignora erro silenciosamente) */
function deletePhoto(photoPath) {
  if (!photoPath) return;
  // photoPath está no formato "/uploads/opponents/filename.ext"
  const abs = path.join(__dirname, '../../public', photoPath);
  fs.unlink(abs, () => {});
}

/** Converte o caminho do arquivo Multer em URL relativa servida pelo Express */
function toPublicPath(file) {
  if (!file) return null;
  return `/uploads/opponents/${file.filename}`;
}

/* ── LIST ─────────────────────────────────────────────────── */
exports.list = async (req, res, next) => {
  try {
    const opponents = await Opponent.findAll({
      where: { userId: req.user.id },
      order: [['name', 'ASC']],
    });

    res.render('pages/opponents', {
      title: 'Oponentes — FightData',
      user: req.user,
      opponents,
      error: req.query.error || null,
    });
  } catch (err) {
    next(err);
  }
};

/* ── CREATE ───────────────────────────────────────────────── */
exports.create = async (req, res, next) => {
  try {
    const { name, academy } = req.body;

    if (!name || !name.trim()) {
      if (req.file) deletePhoto(toPublicPath(req.file));
      return res.redirect('/opponents?error=Nome+é+obrigatório');
    }

    await Opponent.create({
      name:    name.trim(),
      photo:   toPublicPath(req.file),   // null se nenhum arquivo enviado
      academy: academy?.trim() || null,
      userId:  req.user.id,
    });

    res.redirect('/opponents');
  } catch (err) {
    next(err);
  }
};

/* ── EDIT PAGE ────────────────────────────────────────────── */
exports.editPage = async (req, res, next) => {
  try {
    const opponent = await Opponent.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!opponent) return res.redirect('/opponents');

    res.render('pages/opponent-edit', {
      title: `Editar ${opponent.name} — FightData`,
      user: req.user,
      opponent,
    });
  } catch (err) {
    next(err);
  }
};

/* ── UPDATE ───────────────────────────────────────────────── */
exports.update = async (req, res, next) => {
  try {
    const { name, academy } = req.body;

    const opponent = await Opponent.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!opponent) return res.redirect('/opponents');

    // Se um novo arquivo foi enviado, deleta o antigo e usa o novo
    let newPhoto = opponent.photo;
    if (req.file) {
      deletePhoto(opponent.photo);
      newPhoto = toPublicPath(req.file);
    }

    await opponent.update({
      name:    name?.trim() || opponent.name,
      photo:   newPhoto,
      academy: academy?.trim() || null,
    });

    res.redirect('/opponents');
  } catch (err) {
    next(err);
  }
};

/* ── DELETE ───────────────────────────────────────────────── */
exports.remove = async (req, res, next) => {
  try {
    const opponent = await Opponent.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (opponent) {
      deletePhoto(opponent.photo); // Remove arquivo físico
      await opponent.destroy();
    }

    res.redirect('/opponents');
  } catch (err) {
    next(err);
  }
};
