module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  transform: {
    '^.+\\.[tj]sx?$': 'babel-jest'
  },
  moduleFileExtensions: ['js', 'jsx', 'json', 'node'],
  // Look for tests in the accessibleGamesWebsite.client/tests folder
  testMatch: ['<rootDir>/tests/**'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.cjs']
};
