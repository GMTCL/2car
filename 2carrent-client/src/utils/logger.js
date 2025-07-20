// Logger utility for development/production
const isDevelopment = import.meta.env.DEV;
const isProduction = import.meta.env.PROD;
const isDebugMode = import.meta.env.VITE_DEBUG_MODE === 'true';

// Override console methods in production
if (isProduction && !isDebugMode) {
  // Completely disable all console methods in production
  console.log = () => {};
  console.error = () => {};
  console.warn = () => {};
  console.info = () => {};
  console.debug = () => {};
  console.trace = () => {};
  console.group = () => {};
  console.groupEnd = () => {};
  console.groupCollapsed = () => {};
  console.table = () => {};
  console.time = () => {};
  console.timeEnd = () => {};
  console.timeLog = () => {};
  console.count = () => {};
  console.countReset = () => {};
  console.clear = () => {};
  console.dir = () => {};
  console.dirxml = () => {};
  console.assert = () => {};
  console.profile = () => {};
  console.profileEnd = () => {};
  console.timeStamp = () => {};
  console.memory = {};
}

// Create a logger that can be disabled in production
export const logger = {
  log: (...args) => {
    if (isDevelopment || isDebugMode) {
      console.log(...args);
    }
  },
  error: (...args) => {
    if (isDevelopment || isDebugMode) {
      console.error(...args);
    }
  },
  warn: (...args) => {
    if (isDevelopment || isDebugMode) {
      console.warn(...args);
    }
  },
  info: (...args) => {
    if (isDevelopment || isDebugMode) {
      console.info(...args);
    }
  },
  debug: (...args) => {
    if (isDevelopment || isDebugMode) {
      console.debug(...args);
    }
  }
};

// Export individual functions for convenience
export const log = logger.log;
export const error = logger.error;
export const warn = logger.warn;
export const info = logger.info;
export const debug = logger.debug; 