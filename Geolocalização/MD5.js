const crypto = require('crypto');
const textoOriginal = 'Minha senha secreta 123';
const hash = crypto.createHash('md5');
hash.update(textoOriginal);
const hashGerado = hash.digest('hex');
console.log(`O hash MD5 para "${textoOriginal}" é: ${hashGerado}`);

