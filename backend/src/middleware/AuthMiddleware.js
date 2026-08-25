const AppError = require('../exceptions/AppError');

const validateAuth = (event) => {
  const authHeader = event.headers?.Authorization || event.headers?.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw AppError.unauthorized('Missing or invalid Authorization header');
  }

  const token = authHeader.split(' ')[1];
  const expectedToken = process.env.AUTH_TOKEN;

  if (token !== expectedToken) {
    throw AppError.unauthorized('Invalid token');
  }
};

module.exports = { validateAuth };