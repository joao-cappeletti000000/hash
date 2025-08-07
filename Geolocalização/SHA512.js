const crypto = require('crypto');
const textoOriginal = 'Minha senha secreta 123';
const hash = crypto.createHash('sha512');
hash.update(textoOriginal);
const hashGerado = hash.digest('hex');
console.log(`O hash SHA-512 para "${textoOriginal}" é: ${hashGerado}`);
