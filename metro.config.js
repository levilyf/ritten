const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Termux/Android devices have a tight per-process memory budget.
// React Native's Flow parser creates a WebAssembly instance in Metro workers;
// limiting workers prevents parallel parser instances exhausting memory.
config.maxWorkers = 1;

module.exports = config;
