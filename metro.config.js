const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
// const exclusionList = require('metro-config/src/defaults/exclusionList');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);

const config = {
  resolver: {
    assetExts: [...defaultConfig.resolver.assetExts, 'lottie'],
    // blockList: exclusionList([
    //   /node_modules\/.*\/android\/build\/.*/,
    //   /node_modules\/.*\/ios\/build\/.*/,
    // ]),
  },
};

module.exports = mergeConfig(defaultConfig, config);
