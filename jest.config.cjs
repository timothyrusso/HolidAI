const preset = require('@timothyrusso/config-presets/jest');
const expoPreset = require('jest-expo/jest-preset');

const [babelJest, babelOptions] = expoPreset.transform['\\.[jt]sx?$'];

/**
 * The kit's Jest preset plus HolidAI's deltas:
 *
 * - The app's own code goes through the React Compiler, as in the Metro build (`reactCompiler` in
 *   `app.json`), so a hook the compiler skips fails a test before it crashes the app.
 *   `features/core/testing/__tests__/reactCompiler.test.ts` fails if the compiler stops running.
 * - `__mocks__/@sentry/react-native.ts` keeps the Sentry SDK from leaving a timer behind, and
 *   `jestAfterEnv.ts` resets the router, Convex and Clerk fakes the root `__mocks__/` hand out.
 * - Coverage is measured over `features/`, as Kinetiq does: the Convex functions run on Convex's
 *   servers and the Storybook config on Storybook's, not in the app.
 */
const config = {
  ...preset,
  transform: {
    '^(?!.*/node_modules/).+\\.[jt]sx?$': [
      babelJest,
      { ...babelOptions, caller: { ...babelOptions.caller, supportsReactCompiler: true } },
    ],
  },
  setupFilesAfterEnv: ['<rootDir>/features/core/testing/jestAfterEnv.ts'],
  collectCoverageFrom: [
    '<rootDir>/features/**/*.ts',
    ...preset.collectCoverageFrom.filter(pattern => pattern.startsWith('!')),
  ],
};

module.exports = config;
