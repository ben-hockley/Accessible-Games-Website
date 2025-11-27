import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import BrowseGames from '../../src/components/BrowseGames.jsx';
import { MemoryRouter } from 'react-router-dom';
import * as GameCardModule from '../../src/components/ui/GameCard';

describe('BrowseGames component', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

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

    await waitFor(() => expect(screen.getByText(/Accessible Racer/i)).toBeInTheDocument());
    expect(screen.getByText(/A fast and friendly racing game/i)).toBeInTheDocument();

    expect(screen.getByText(/Puzzle Buddy/i)).toBeInTheDocument();
    expect(screen.getByText(/Train your brain with accessible puzzles/i)).toBeInTheDocument();
  });

  test('loads and displays games from populateGameData', async () => {
    const mockGames = [
      { gameId: 1, gameName: 'Accessible Racer', description: 'A fast racing game' },
      { gameId: 2, gameName: 'Puzzle Buddy', description: 'Accessible puzzles' }
    ];
    jest.spyOn(GameCardModule, 'populateGameData').mockResolvedValue(mockGames);

    render(
        <MemoryRouter>
          <BrowseGames initialGames={[]} />
        </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText(/Accessible Racer/i)).toBeInTheDocument());
    expect(screen.getByText(/A fast racing game/i)).toBeInTheDocument();
    expect(screen.getByText(/Puzzle Buddy/i)).toBeInTheDocument();
  });

  
  //GENRE FILTER TEST
  test('genre checkbox filters results', async () => {
    const mockGames = [
      { gameId: 1, gameName: 'Racer', categoryId: 1, description: 'fast' }, 
      { gameId: 2, gameName: 'SportsFun', categoryId: 6, description: 'play' } 
    ];
    jest.spyOn(GameCardModule, 'populateGameData').mockResolvedValue(mockGames);

    const { container } = render(
        <MemoryRouter>
          <BrowseGames initialGames={[]} />
        </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText(/Racer/i)).toBeInTheDocument());

    const actionCheckbox = screen.getByLabelText('Action');
    fireEvent.click(actionCheckbox);

    expect(screen.getByText(/Racer/i)).toBeInTheDocument();
    expect(screen.queryByText(/SportsFun/i)).toBeNull();
  });
  
  //ACCESSIBILITY FILTER TEST
  test('accessibility checkbox filters results', async () => {
    const mockGames = [
      { gameId: 1, gameName: 'Hearable', accessibilitiesIds: 1, description: 'hearing friendly' },
      { gameId: 2, gameName: 'DexGame', accessibilitiesIds: 2, description: 'dexterity friendly' }  
    ];
    jest.spyOn(GameCardModule, 'populateGameData').mockResolvedValue(mockGames);

    render(
        <MemoryRouter>
          <BrowseGames initialGames={[]} />
        </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText(/Hearable/i)).toBeInTheDocument());

    const hearingCheckbox = screen.getByLabelText('Hearing Impairment');
    fireEvent.click(hearingCheckbox);

    expect(screen.getByText(/Hearable/i)).toBeInTheDocument();
    expect(screen.queryByText(/DexGame/i)).toBeNull();
  });

  test('search input filters by title, description and genre text', async () => {
    const mockGames = [
      { gameId: 1, gameName: 'Space Quest', description: 'Explore the void', categoryId: 2 }, 
      { gameId: 2, gameName: 'Brain Tease', description: 'Puzzles galore', categoryId: 10 }  
    ];
    jest.spyOn(GameCardModule, 'populateGameData').mockResolvedValue(mockGames);

    render(
        <MemoryRouter>
          <BrowseGames initialGames={[]} />
        </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText(/Space Quest/i)).toBeInTheDocument());

    const search = screen.getByLabelText('Search games');
    //sEARCH BY TITLE
    fireEvent.change(search, { target: { value: 'brain' } });
    expect(screen.getByText(/Brain Tease/i)).toBeInTheDocument();
    expect(screen.queryByText(/Space Quest/i)).toBeNull();

    //SEARCH BY DESCRIPTION
    fireEvent.change(search, { target: { value: 'void' } });
    expect(screen.getByText(/Space Quest/i)).toBeInTheDocument();

    //SEARCH BY GENRE
    fireEvent.change(search, { target: { value: 'puzzle' } });
    expect(screen.getByText(/Brain Tease/i)).toBeInTheDocument();
  });

  
  // SORTING TEST
  test('sorting changes displayed order (A-Z / Z-A)', async () => {
    const mockGames = [
      { gameId: 1, gameName: 'Alpha' },
      { gameId: 2, gameName: 'Charlie' },
      { gameId: 3, gameName: 'Bravo' }
    ];
    jest.spyOn(GameCardModule, 'populateGameData').mockResolvedValue(mockGames);

    const { container } = render(
        <MemoryRouter>
          <BrowseGames initialGames={[]} />
        </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText(/Alpha/i)).toBeInTheDocument());
    const select = container.querySelector('#sort-select');
    expect(select).toBeInTheDocument();
    fireEvent.change(select, { target: { value: 'za' } });
    await waitFor(() => {
      const titles = Array.from(container.querySelectorAll('h3[id^="game-title-"]')).map(h => h.textContent.trim());
      expect(titles[0]).toMatch(/Charlie/i);
      expect(titles[1]).toMatch(/Bravo/i);
      expect(titles[2]).toMatch(/Alpha/i);
    });
  });

});
