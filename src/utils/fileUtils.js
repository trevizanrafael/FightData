/**
 * src/utils/fileUtils.js
 * Utilitários compartilhados para manipulação de arquivos de upload.
 */
const path = require('path');
const fs   = require('fs');

/**
 * Remove o arquivo físico de um upload (silencioso em caso de erro).
 * @param {string|null} publicPath - Ex: "/uploads/opponents/file.jpg"
 */
function deleteUploadedFile(publicPath) {
  if (!publicPath) return;
  const abs = path.join(__dirname, '../../public', publicPath);
  fs.unlink(abs, () => {});
}

/**
 * Converte o objeto de arquivo do Multer em URL pública relativa.
 * @param {Express.Multer.File|undefined} file
 * @param {string} subfolder - Ex: 'opponents', 'championships'
 * @returns {string|null}
 */
function toPublicPath(file, subfolder) {
  if (!file) return null;
  return `/uploads/${subfolder}/${file.filename}`;
}

module.exports = { deleteUploadedFile, toPublicPath };
