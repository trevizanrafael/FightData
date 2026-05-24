/**
 * src/config/multer.js
 * Factory de instâncias Multer — reutilizável por qualquer módulo de upload.
 * Uso: const upload = createUpload('opponents');
 *      router.post('/', upload.single('photo'), handler);
 */
const multer = require('multer');
const path   = require('path');
const fs     = require('fs');

const fileFilter = (_req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Apenas imagens são aceitas (JPG, PNG, GIF, WEBP)'), false);
  }
};

/**
 * Cria uma instância Multer configurada para um subdiretório específico.
 * @param {string} subfolder - Ex: 'opponents', 'championships'
 * @returns {import('multer').Multer}
 */
function createUpload(subfolder) {
  const uploadDir = path.join(__dirname, `../../public/uploads/${subfolder}`);

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename:    (_req, file, cb) => {
      const ext    = path.extname(file.originalname).toLowerCase();
      const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      cb(null, unique);
    },
  });

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  });
}

module.exports = { createUpload };
