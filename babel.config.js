module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Must be listed last. Reanimated 4 moved its worklet transform into
      // the separate react-native-worklets package/plugin.
      'react-native-worklets/plugin',
    ],
  };
};
