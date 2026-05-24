/**
 * src/controllers/profileController.js
 */
const User       = require('../models/User');
const { createUpload }        = require('../config/multer');
const { toPublicPath, deleteUploadedFile } = require('../utils/fileUtils');

const upload = createUpload('avatars');

/* ── GET /profile ─────────────────────────────────────────── */
exports.getProfile = (req, res) => {
  res.render('pages/profile', {
    title: 'Meu Perfil — FightData',
    user:  req.user,
    saved: req.query.saved === '1',
    error: req.query.error || null,
  });
};

/* ── POST /profile ────────────────────────────────────────── */
exports.updateProfile = [
  upload.single('customAvatar'),

  async (req, res, next) => {
    try {
      const user = req.user;

      // Display name
      const displayName = req.body.displayName?.trim();
      if (displayName) user.displayName = displayName;

      // Custom avatar (file upload)
      if (req.file) {
        // Delete old custom avatar if it was a local file
        if (user.customAvatar) deleteUploadedFile(user.customAvatar);
        user.customAvatar = toPublicPath(req.file, 'avatars');
      }

      // Belt selections
      const JUDO_BELTS = ['none','white','blue','yellow','orange','green','purple','brown','black','red-white','red'];
      const JIU_BELTS  = ['none','white','blue','purple','brown','black','red-black','red-white','red'];

      if (req.body.judoBelt && JUDO_BELTS.includes(req.body.judoBelt)) {
        user.judoBelt = req.body.judoBelt;
      }
      if (req.body.jiuBelt && JIU_BELTS.includes(req.body.jiuBelt)) {
        user.jiuBelt = req.body.jiuBelt;
      }

      // Birth date
      user.birthDate          = req.body.birthDate || null;
      user.favoriteSubmission = req.body.favoriteSubmission?.trim() || null;

      await user.save();

      // Refresh session user
      await new Promise((resolve, reject) => {
        req.login(user, err => err ? reject(err) : resolve());
      });

      res.redirect('/profile?saved=1');
    } catch (err) {
      next(err);
    }
  },
];
