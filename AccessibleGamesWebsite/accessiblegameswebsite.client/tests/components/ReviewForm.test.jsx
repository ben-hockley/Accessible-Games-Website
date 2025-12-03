import React from "react";
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ReviewForm from '../../src/components/ui/ReviewForm.jsx';
import { useAuth } from '../../src/components/AuthenticationProvider.jsx';
import { useNavigate } from 'react-router-dom';

jest.mock('../../src/components/AuthenticationProvider.jsx');
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

describe('ReviewForm component', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  const mockAuth = (values) => {
    useAuth.mockReturnValue({
      isLoggedIn: true,
      token: 'mock-token',
      ...values,
    });
  };

  const mockNavigate = () => {
    const navigate = jest.fn();
    useNavigate.mockReturnValue(navigate);
    return navigate;
  };

  test('asks the user to log in when not authenticated', () => {
    useAuth.mockReturnValue({ isLoggedIn: false });

    const navigate = mockNavigate();

    render(
      <MemoryRouter>
        <ReviewForm gameId={1} />
      </MemoryRouter>
    );

    expect(screen.getByText(/Please log in to submit a review/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Log In/i }));
    expect(navigate).toHaveBeenCalledWith('/login');
  });

  test('renders star rating and textarea when logged in', () => {
    mockAuth({});
    mockNavigate();

    render(
      <MemoryRouter>
        <ReviewForm gameId={1} />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/Your review/i)).toBeInTheDocument();
    expect(screen.getAllByRole('radio').length).toBe(5);
  });

  test('rejects submission when no rating selected', async () => {
    mockAuth({});
    mockNavigate();

    render(
      <MemoryRouter>
        <ReviewForm gameId={1} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /submit review/i }));

    expect(await screen.findByText(/please select a rating/i)).toBeInTheDocument();
  });

  test('rejects submission when no review text entered', async () => {
    mockAuth({});
    mockNavigate();

    render(
      <MemoryRouter>
        <ReviewForm gameId={1} />
      </MemoryRouter>
    );

    // choose a rating
    fireEvent.click(screen.getByLabelText(/1 star/i));

    fireEvent.click(screen.getByRole('button', { name: /submit review/i }));

    expect(await screen.findByText(/Please enter your review text/i)).toBeInTheDocument();
  });

  test('submits successfully after entering rating + text', async () => {
    mockAuth({});
    mockNavigate();

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({}),
    });

    // prevent actual alert
    jest.spyOn(window, 'alert').mockImplementation(() => {});

    render(
      <MemoryRouter>
        <ReviewForm gameId={1} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByLabelText(/5 stars/i));

    fireEvent.change(screen.getByLabelText(/Your review/i), {
      target: { value: 'Great game!' },
    });

    fireEvent.click(screen.getByRole('button', { name: /submit review/i }));

    await waitFor(() =>
      expect(window.alert).toHaveBeenCalledWith('Review submitted successfully!')
    );
  });

  test('shows server error on failed submission', async () => {
    mockAuth({});
    mockNavigate();

    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ message: 'Failed to submit review' }),
    });

    render(
      <MemoryRouter>
        <ReviewForm gameId={1} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByLabelText(/4 stars/i));

    fireEvent.change(screen.getByLabelText(/Your review/i), {
      target: { value: 'Pretty good.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /submit review/i }));

    expect(await screen.findByText(/Failed to submit review/i)).toBeInTheDocument();
  });

  test('voice control refs are initialized', () => {
    mockAuth({});
    mockNavigate();

    const voiceControls = {
      focusReviewBox: { current: null },
      setReviewRating: { current: null },
      setVoiceReviewText: { current: null },
      submitReview: { current: null },
      clearReview: { current: null },
    };
    render(
      <MemoryRouter>
        <ReviewForm gameId={1} voiceControls={voiceControls} />
      </MemoryRouter>
    );

    expect(typeof voiceControls.focusReviewBox.current).toBe('function');
    expect(typeof voiceControls.setReviewRating.current).toBe('function');
    expect(typeof voiceControls.setVoiceReviewText.current).toBe('function');
    expect(typeof voiceControls.submitReview.current).toBe('function');
    expect(typeof voiceControls.clearReview.current).toBe('function');
  });
});