import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../../src/components/Login.jsx';

describe('Login component', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });



  // Tests that login form renders and that text can be entered into the input fields.
  test('renders email, password and login button and accepts input', () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/Email/i);
    const passwordInput = screen.getByLabelText(/Password/i);
    const submitButton = screen.getByRole('button', { name: /Login/i });

    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    expect(emailInput.value).toBe('test@example.com');
    expect(passwordInput.value).toBe('password123');
  });


  // Tests that successful login works.
  test('successful login stores tokens and clears form', async () => {
    // Mock fetch to return success
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ accessToken: 'abc123', refreshToken: 'ref456' })
    });

    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/Email/i);
    const passwordInput = screen.getByLabelText(/Password/i);
    const submitButton = screen.getByRole('button', { name: /Login/i });

    fireEvent.change(emailInput, { target: { value: 'user@mock.com' } });
    fireEvent.change(passwordInput, { target: { value: 'correct-password' } });
    fireEvent.click(submitButton);

    // Wait for localStorage.setItem calls
    await waitFor(() => expect(setItemSpy).toHaveBeenCalledWith('accessToken', 'abc123'));
    expect(setItemSpy).toHaveBeenCalledWith('refreshToken', 'ref456');

    // After successful login form fields should be cleared
    await waitFor(() => expect(emailInput.value).toBe(''));
    expect(passwordInput.value).toBe('');
  });


  // Tests that failed login shows an error message.
  test('failed login shows error message', async () => {
    // Mock fetch to return failure
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Invalid credentials' })
    });

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/Email/i);
    const passwordInput = screen.getByLabelText(/Password/i);
    const submitButton = screen.getByRole('button', { name: /Login/i });

    fireEvent.change(emailInput, { target: { value: 'user@mock.com' } });
    fireEvent.change(passwordInput, { target: { value: 'wrong-password' } });
    fireEvent.click(submitButton);

    // Error text should appear
    await waitFor(() => expect(screen.getByText(/Invalid credentials/i)).toBeInTheDocument());
  });
});
