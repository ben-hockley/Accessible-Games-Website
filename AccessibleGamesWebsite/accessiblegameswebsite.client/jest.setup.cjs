// Polyfills for environment
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = global.TextEncoder || TextEncoder;
global.TextDecoder = global.TextDecoder || TextDecoder;

// Load jest-dom matchers
require('@testing-library/jest-dom');
