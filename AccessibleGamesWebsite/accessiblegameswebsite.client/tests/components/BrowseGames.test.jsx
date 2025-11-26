import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import BrowseGames from '../../src/components/BrowseGames.jsx';
import { MemoryRouter } from 'react-router-dom';
import * as GameCardModule from '../../src/components/ui/GameCard';

describe('BrowseGames component', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  // Checks that mock information is displayed to the user.
  test('shows mocked games with title and description', async () => {
    const mockGames = [
      { gameId: 1, gameName: 'Accessible Racer', description: 'A fast and friendly racing game' },
      { gameId: 2, gameName: 'Puzzle Buddy', description: 'Train your brain with accessible puzzles' }
    ];

    jest.spyOn(GameCardModule, 'populateGameData').mockResolvedValue(mockGames);

    render(
      <MemoryRouter>
        <BrowseGames initialGames={[]} />
      </MemoryRouter>
    );

    // Wait for the populateGameData effect to complete and GameCard render
    await waitFor(() => expect(screen.getByText(/Accessible Racer/i)).toBeInTheDocument());
    expect(screen.getByText(/A fast and friendly racing game/i)).toBeInTheDocument();

    expect(screen.getByText(/Puzzle Buddy/i)).toBeInTheDocument();
    expect(screen.getByText(/Train your brain with accessible puzzles/i)).toBeInTheDocument();
  });
});
