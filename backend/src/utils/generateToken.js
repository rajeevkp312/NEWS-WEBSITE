const jwt = require('jsonwebtoken');

function generateToken(id) {
  const secret = process.env.JWT_SECRET || 'changeme';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id }, secret, { expiresIn });
}

module.exports = generateToken;
