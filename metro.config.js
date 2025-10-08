const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */

// Step 1: Add SVG to the list of asset extensions.
const defaultConfig = getDefaultConfig(__dirname);
const { assetExts, sourceExts } = defaultConfig.resolver;
const config = {
  transformer: {
    // Step 2: Add the SVG transformer.
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
  resolver: {
    // Step 3: Remove 'svg' from assetExts and add it to sourceExts.
    assetExts: assetExts.filter((ext) => ext !== 'svg'),
    sourceExts: [...sourceExts, 'svg'],
  },
};

module.exports = mergeConfig(defaultConfig, config);