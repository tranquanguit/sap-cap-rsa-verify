const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const privateKey = fs.readFileSync(path.join(__dirname, '../keys/private.pem'), 'utf8');
const publicKey = fs.readFileSync(path.join(__dirname, '../keys/public.pem'), 'utf8');

function signData(data) {
    const sign = crypto.createSign('RSA-SHA256');
    sign.update(data);
    sign.end();
    return sign.sign(privateKey, 'base64');
}

function verifyData(data, signature) {
    const verify = crypto.createVerify('RSA-SHA256');
    verify.update(data);
    verify.end();
    return verify.verify(publicKey, signature, 'base64');
}

module.exports = { signData, verifyData };