const bcrypt = require('bcryptjs');

const password = 'admin123';
const hash = process.env.ADMIN_PASSWORD_HASH;
console.log('Read hash from env:', hash);

try {
    const isValid = bcrypt.compareSync(password, hash);
    console.log('Is Valid?', isValid);
} catch (e) {
    console.error('Error comparing:', e);
}

const newHash = bcrypt.hashSync(password, 10);
console.log('New hash generated:', newHash);
