const morgan = require('morgan');

/**
 * Simple app logger. `httpLogger` can be mounted with app.use() for
 * request logging; `info` / `error` cover the rest of the app.
 */
const logger = {
  info: (...args) => console.log(...args),
  warn: (...args) => console.warn(...args),
  error: (...args) => console.error(...args),
  httpLogger: morgan('dev'),
};

module.exports = logger;
