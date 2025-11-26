// Suppress depreciation warnings when running React Tests.
// Depreciation is not harmful to our code, potentially fixable but not a priority for now.
const _origConsoleError = console.error;
console.error = (...args) => {
	// Ignore the specific deprecation that originates from react-dom test utils.
	// Match flexibly in case the message uses backticks or slightly different phrasing.
	if (typeof args[0] === 'string' && /ReactDOMTestUtils\.act[\s`\w\W]*deprecated/.test(args[0])) {
		return;
	}
	_origConsoleError(...args);
};

// Polyfills for environment
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = global.TextEncoder || TextEncoder;
global.TextDecoder = global.TextDecoder || TextDecoder;

// Load jest-dom matchers
require('@testing-library/jest-dom');
