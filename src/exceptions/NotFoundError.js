// NotFoundError.js
const ClientError = require('./ClientError');

class NotFoundError extends ClientError {
  constructor(message) {
    // NotFoundError = 404
    super(message, 404);
    this.name = 'NotFoundError';
  }
}

module.exports = NotFoundError;
