/**
 * src/controllers/opponentController.js
 * CRUD de oponentes com upload de foto via Multer.
 * Cada usuário só acessa os seus próprios oponentes.
 */
const path     = require('path');
const fs       = require('fs');
const Opponent = require('../models/Opponent');
const { deleteUploadedFile, toPublicPath } = require('../utils/fileUtils');

/* ── Helpers locais mantidos por compatibilidade ──────────── */
function deletePhoto(photoPath) { deleteUploadedFile(photoPath); }
function toPath(file)           { return toPublicPath(file, 'opponents'); }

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
      if (req.file) deletePhoto(toPath(req.file));
      return res.redirect('/opponents?error=Nome+é+obrigatório');
    }

    await Opponent.create({
      name:    name.trim(),
      photo:   toPath(req.file),   // null se nenhum arquivo enviado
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
      newPhoto = toPath(req.file);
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
