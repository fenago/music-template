const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Ensure audio assets are handled properly
config.resolver.assetExts.push("mp3", "wav", "m4a");

module.exports = withNativeWind(config, { input: "./global.css" });
