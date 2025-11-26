module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  transform: {
    '^.+\\.[tj]sx?$': 'babel-jest'
  },
  moduleFileExtensions: ['js', 'jsx', 'json', 'node'],
  // Map path alias `@/` used in source files to the `src/` folder
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1'
  },
  // Look for tests in the accessibleGamesWebsite.client/tests folder
  testMatch: ['<rootDir>/tests/**'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.cjs']
};
