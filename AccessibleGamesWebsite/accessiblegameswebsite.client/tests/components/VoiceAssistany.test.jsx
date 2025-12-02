import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';

// capture commands from the hook
let capturedCommands = [];
const mockReset = jest.fn();
let mockTranscript = '';

jest.mock('react-speech-recognition', () => {
  return {
    __esModule: true,
    default: {
      startListening: jest.fn(() => {}),
      stopListening: jest.fn(() => {}),
      browserSupportsSpeechRecognition: true,
    },
    useSpeechRecognition: jest.fn((opts = {}) => {
      capturedCommands = opts.commands || [];
      return {
        transcript: mockTranscript,
        resetTranscript: mockReset,
      };
    }),
  };
});

import useVoiceAssistant from '../../src/hooks/useVoiceAssistant';

function TestHarness(props) {
  const { redirectUrl, isAwake, transcript, displayTranscript, isDictating } = useVoiceAssistant(props.micEnabled ?? true, props.options || {});
  return (
    <div>
      <div data-testid="awake">{String(isAwake)}</div>
      <div data-testid="display">{displayTranscript}</div>
      <div data-testid="redirect">{redirectUrl}</div>
      <div data-testid="dictating">{String(isDictating)}</div>
      <div data-testid="transcript">{transcript}</div>
    </div>
  );
}

describe('useVoiceAssistant (frontend voice behavior)', () => {
  afterEach(() => {
    jest.clearAllMocks();
    capturedCommands = [];
    mockTranscript = '';
  });

  function findCommandContaining(text) {
    return capturedCommands.find(c => {
      const arr = Array.isArray(c.command) ? c.command : [c.command];
      return arr.some(p => typeof p === 'string' && p.includes(text));
    });
  }

  function findCommandExact(text) {
    return capturedCommands.find(c => {
      const arr = Array.isArray(c.command) ? c.command : [c.command];
      return arr.some(p => typeof p === 'string' && p.trim() === text);
    });
  }

  // wake up command test
  test('wake up command sets assistant awake and shows transcript', async () => {
    render(<TestHarness micEnabled={true} />);

    // ensure commands captured
    const cmd = findCommandContaining('wake up');
    expect(cmd).toBeDefined();

    // invoke callback
    if (cmd.callback instanceof Function) {
      await cmd.callback();
    }

    await waitFor(() => {
      expect(screen.getByTestId('awake').textContent).toBe('true');
      expect(screen.getByTestId('display').textContent).toMatch(/Assistant is now awake/i);
    });
  });

  //testing that commands are ignored when mic is disabled
  test('commands are ignored when mic is disabled', async () => {
    render(<TestHarness micEnabled={false} />);

    const cmd = findCommandContaining('wake up');
    expect(cmd).toBeDefined();

    if (cmd.callback instanceof Function) {
      await cmd.callback();
    }

    await waitFor(() => {
      // still asleep
      expect(screen.getByTestId('awake').textContent).toBe('false');
      expect(screen.getByTestId('display').textContent).toBe('');
    });
  });

  // navigation command test
  test('navigation command maps to a redirect and displays navigating text', async () => {
    render(<TestHarness micEnabled={true} />);

    // prefer exact match for the generic navigation command (avoid 'open game *')
    const navCmd = findCommandExact('open *') || findCommandContaining('open *');
    expect(navCmd).toBeDefined();

    // simulate first waking assistant because navigation requires isAwake in some commands
    const wake = findCommandContaining('wake up');
    if (wake && typeof wake.callback === 'function') {
      await wake.callback();
      // wait for the awake state before sending navigation command
      await waitFor(() => {
        expect(screen.getByTestId('awake').textContent).toBe('true');
      });
    }

    // Try the preferred navigation callback first. If it doesn't work, try others.
    let navSucceeded = false;

    async function tryCallback(cb) {
      if (typeof cb !== 'function') return false;
      await cb('privacy');
      try {
        await waitFor(() => {
          const d = screen.getByTestId('display').textContent;
          const r = screen.getByTestId('redirect').textContent;
          if (/Navigating to privacy/i.test(d) || ['privacy policy', 'privacy'].includes(r)) return true;
          throw new Error('not yet');
        }, { timeout: 300 });
        return true;
      } catch (e) {
        return false;
      }
    }

    if (await tryCallback(navCmd.callback)) {
      navSucceeded = true;
    } else {
      // Fallback: scan other commands to find one that performs navigation
      for (const c of capturedCommands) {
        if (c === navCmd) continue;
        const arr = Array.isArray(c.command) ? c.command : [c.command];
        // prefer commands that look like navigation patterns
        if (arr.some(p => typeof p === 'string' && /open|go to|navigate to|take me to/.test(p))) {
          if (await tryCallback(c.callback)) {
            navSucceeded = true;
            break;
          }
        }
      }
    }

    expect(navSucceeded).toBe(true);

    // final assertions: ensure display or redirect contains expected values
    await waitFor(() => {
      expect(screen.getByTestId('display').textContent || screen.getByTestId('redirect').textContent).toMatch(/privacy/i);
    });
  });

  //dictation tests
  test('dictation start sets isDictating and pushes transcript to setVoiceReviewText', async () => {
    
    mockTranscript = 'This is my dictation text';
    const setVoiceReviewText = { current: jest.fn() };
    const focusReviewBox = { current: jest.fn() };

    render(<TestHarness micEnabled={true} options={{ setVoiceReviewText, focusReviewBox }} />);

    const dictateCmd = findCommandContaining('start dictation') || findCommandContaining('start writing') || findCommandContaining('write review');
    expect(dictateCmd).toBeDefined();

    if (typeof dictateCmd.callback === 'function') {
      await dictateCmd.callback();
    }

    await waitFor(() => {
      expect(screen.getByTestId('dictating').textContent).toBe('true');
      expect(screen.getByTestId('display').textContent).toMatch(/Dictation started/i);
      expect(setVoiceReviewText.current).toHaveBeenCalledWith('This is my dictation text');
    });
  });

  // stop dictation test
  test('stop dictation sets final review text (cleaned) and stops dictation', async () => {
    // initial transcript then start dictation
    mockTranscript = 'I enjoyed this game stop review';
    const setVoiceReviewText = { current: jest.fn() };
    const focusReviewBox = { current: jest.fn() };

    render(<TestHarness micEnabled={true} options={{ setVoiceReviewText, focusReviewBox }} />);

    const startCmd = findCommandContaining('start dictation') || findCommandContaining('start writing') || findCommandContaining('write review');
    expect(startCmd).toBeDefined();
    if (typeof startCmd.callback === 'function') {
      await startCmd.callback();
    }

    await waitFor(() => expect(screen.getByTestId('dictating').textContent).toBe('true'));

    // update transcript to include stop phrase and call stop command
    mockTranscript = 'I enjoyed this game stop review';
    const stopCmd = findCommandContaining('stop review') || findCommandContaining('end review') || findCommandContaining('stop writing');
    expect(stopCmd).toBeDefined();

    if (typeof stopCmd.callback === 'function') {
      await stopCmd.callback();
    }

    await waitFor(() => {
      expect(screen.getByTestId('dictating').textContent).toBe('false');
      expect(screen.getByTestId('display').textContent).toMatch(/Dictation stopped/i);
      expect(setVoiceReviewText.current).toHaveBeenCalled();
      const lastArg = setVoiceReviewText.current.mock.calls.slice(-1)[0][0];
      expect(lastArg).toMatch(/I enjoyed this game/i);
      expect(lastArg).not.toMatch(/stop review/i);
    });
  });

  // select game command test
  test('select game by name calls navigate with the game id and shows opening text', async () => {
    const games = [{ gameId: 42, gameName: 'Super Puzzle!' }];
    const navigate = jest.fn();

    render(<TestHarness micEnabled={true} options={{ games, navigate }} />);

    const selectCmd = findCommandContaining('open game') || findCommandContaining('select game') || findCommandContaining('show game');
    expect(selectCmd).toBeDefined();

    if (typeof selectCmd.callback === 'function') {
      await selectCmd.callback('Super Puzzle');
    }

    await waitFor(() => {
      expect(navigate).toHaveBeenCalled();
      expect(navigate.mock.calls[0][0]).toBe('/game/42');
      expect(screen.getByTestId('display').textContent).toMatch(/Opening Super Puzzle/i);
    });
  });

  // filtering commands test
  test('filtering commands call the appropriate setters for genres and accessibilities', async () => {
    const setSelectedGenres = jest.fn();
    const setSelectedAccessibilities = jest.fn();
    const genreMap = { puzzle: 3 };
    const accessibilityMap = { hearing: 1 };

    render(<TestHarness micEnabled={true} options={{ setSelectedGenres, setSelectedAccessibilities, genreMap, accessibilityMap }} />);

    const filterCmd = findCommandContaining('filter *') || findCommandContaining('filter by *');
    expect(filterCmd).toBeDefined();

    if (typeof filterCmd.callback === 'function') {
      await filterCmd.callback('puzzle');
    }

    await waitFor(() => {
      expect(setSelectedGenres).toHaveBeenCalled();
    });

    // accessibility
    if (typeof filterCmd.callback === 'function') {
      await filterCmd.callback('hearing');
    }

    await waitFor(() => {
      expect(setSelectedAccessibilities).toHaveBeenCalled();
    });
  });
});
