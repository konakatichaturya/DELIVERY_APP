const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Some packages (e.g. zustand's ESM build) reference `import.meta` for bundler
// feature-detection (Vite/webpack). Metro's classic <script> output can't
// support `import.meta`, so we disable package "exports" resolution and let
// Metro fall back to each package's CJS "main"/"react-native" entry instead.
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
