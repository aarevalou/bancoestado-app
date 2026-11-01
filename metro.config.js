// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Fuerza a Metro a revisar cambios si el File System Events falla
config.watcher.watchman = false;
config.watcher.healthCheck = {
  enabled: true,
};

module.exports = config;
