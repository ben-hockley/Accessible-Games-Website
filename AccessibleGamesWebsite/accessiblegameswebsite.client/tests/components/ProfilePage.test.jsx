import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

// Mock react-router-dom's useNavigate so we can assert navigation
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock the authentication provider used by ProfilePage
const mockLogout = jest.fn();
jest.mock('@/components/AuthenticationProvider.jsx', () => ({
  useAuth: () => ({
    user: { username: 'testuser', email: 'test@example.com', id: 'user-1' },
    logout: mockLogout,
    token: 'fake-token',
    isLoggedIn: true,
  }),
}));

// Mock the favourites hook to return a list of favourites
jest.mock('@/hooks/useFavourites.js', () => ({
  useFavourites: () => ({ favourites: [{ gameId: 1 }, { gameId: 2 }, { gameId: 3 }] }),
}));

import ProfilePage from '@/components/ProfilePage.jsx';
// Test that the profile page displays the correct number of favourites.
describe('ProfilePage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    mockLogout.mockClear();
  });

  test('displays the correct number of favourite games', () => {
    render(<ProfilePage />);

    // favourites count is shown as '3 favourites' inside the Favourites box/link
    expect(screen.getByText(/3 favourites/i)).toBeInTheDocument();
  });
  
  // Test that the profile page displays the correct number of user reviews.
  test('displays the correct number of user reviews', async () => {
    // mock fetch to return two reviews
    const mockReviews = [{ reviewId: 1 }, { reviewId: 2 }];
    global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(mockReviews) }));

    render(<ProfilePage />);

    // the component shows '2 reviews' once the fetch resolves
    const reviewsText = await screen.findByText(/2 reviews/i);
    expect(reviewsText).toBeInTheDocument();

    // cleanup mock
    global.fetch.mockRestore?.();
    delete global.fetch;
  });

  test("shows the user's email in the email field", () => {
    render(<ProfilePage />);

    // the email input is readOnly and contains the user's email
    const emailInput = screen.getByDisplayValue('test@example.com');
    expect(emailInput).toBeInTheDocument();
    // And the label 'Email' is present
    expect(screen.getByText(/Email/i)).toBeInTheDocument();
  });
});
