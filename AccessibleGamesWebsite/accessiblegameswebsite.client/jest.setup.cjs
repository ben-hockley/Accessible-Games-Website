// Suppress depreciation warnings when running React Tests.
// Depreciation is not harmful to our code, potentially fixable but not a priority for now.
const _origConsoleError = console.error;
console.error = (...args) => {
	// Ignore the specific deprecation that originates from react-dom test utils.
	// Match flexibly in case the message uses backticks or slightly different phrasing.
	if (typeof args[0] === 'string' && /ReactDOMTestUtils\.act[\s`\w\W]*deprecated/.test(args[0])) {
		return;
	}

	// Ignore React "not wrapped in act(...)" warnings that appear in tests
	if (typeof args[0] === 'string' && /(was not wrapped in act\(|wrap.*act\()/i.test(args[0])) {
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

// Provide a no-op spy for `window.scrollTo` because jsdom does not implement it.
// This prevents "Not implemented: window.scrollTo" errors in tests that call it.
// Also mock scrollBy and scrollIntoView to avoid similar not-implemented errors.
globalThis.scrollTo = jest.fn();
globalThis.scrollBy = jest.fn();
if (typeof Element !== 'undefined' && Element.prototype && !Element.prototype.scrollIntoView) {
	Element.prototype.scrollIntoView = jest.fn();
}

// Ensure `fetch` exists in the test environment (jsdom/node may not provide it).
// Use a lightweight default mock that returns an empty array result.
if (typeof global.fetch === 'undefined') {
	// `jest` globals are available in this setup file when running tests.
	// Tests that need custom fetch behavior should mock/override `global.fetch` explicitly.
	global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: async () => [] }));
}
