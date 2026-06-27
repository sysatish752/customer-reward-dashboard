const isProd = process.env.NODE_ENV === 'production';

/* eslint-disable no-console */
const logger = {
  info: (...args) => { if (!isProd) console.info('[INFO]', ...args); },
  warn: (...args) => { if (!isProd) console.warn('[WARN]', ...args); },
  error: (...args) => console.error('[ERROR]', ...args),
};
/* eslint-enable no-console */

export default logger;
