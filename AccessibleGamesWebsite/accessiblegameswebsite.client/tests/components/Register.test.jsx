import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Register from '../../src/components/Register.jsx';

describe('Register component', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test('renders required input fields', () => {
    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Create account/i })).toBeInTheDocument();
  });

  test('successful registration clears form and logs success', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({})
    });

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>
    );

    const username = screen.getByLabelText(/Username/i);
    const email = screen.getByLabelText(/Email/i);
    const password = screen.getByLabelText(/^Password$/i);
    const confirm = screen.getByLabelText(/Confirm password/i);
    const submit = screen.getByRole('button', { name: /Create account/i });

    fireEvent.change(username, { target: { value: 'newuser' } });
    fireEvent.change(email, { target: { value: 'new@example.com' } });
    fireEvent.change(password, { target: { value: 'StrongPass1!' } });
    fireEvent.change(confirm, { target: { value: 'StrongPass1!' } });
    fireEvent.click(submit);

    // Wait for console.log to be called (component logs on success)
    await waitFor(() => expect(consoleSpy).toHaveBeenCalledWith('Register successfully'));

    // Form fields should be cleared
    expect(username.value).toBe('');
    expect(email.value).toBe('');
    expect(password.value).toBe('');
    expect(confirm.value).toBe('');

    consoleSpy.mockRestore();
  });

  test('registration with invalid password shows error', async () => {
    // server returns validation errors in `errors` object
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ errors: { password: ['Password too weak'] } })
    });

    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>
    );

    const username = screen.getByLabelText(/Username/i);
    const email = screen.getByLabelText(/Email/i);
    const password = screen.getByLabelText(/^Password$/i);
    const confirm = screen.getByLabelText(/Confirm password/i);
    const submit = screen.getByRole('button', { name: /Create account/i });

    fireEvent.change(username, { target: { value: 'newuser' } });
    fireEvent.change(email, { target: { value: 'new@example.com' } });
    fireEvent.change(password, { target: { value: 'weak' } });
    fireEvent.change(confirm, { target: { value: 'weak' } });
    fireEvent.click(submit);

    await waitFor(() => expect(screen.getByText(/Password too weak/i)).toBeInTheDocument());
  });

  // Integration test: after successful registration the Navbar should show the user's email
  // This test renders the Register form together with the Navbar wrapped by the
  // `AuthenticationProvider` so that when Register calls `login()` it updates
  // the shared auth context and the Navbar reflects the logged-in user.
  test('navbar shows user email after successful registration', async () => {
    // Mock the register endpoint to return tokens and username (simulate backend returning tokens)
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ accessToken: 'reg-token-123', refreshToken: 'ref-456', username: 'newuser@example.com' })
    });

    const { default: Navbar } = await import('../../src/components/navbar.jsx');
    const { AuthenticationProvider } = await import('../../src/components/AuthenticationProvider.jsx');

    // Render Navbar + Register inside AuthenticationProvider so they share auth state
    render(
      <AuthenticationProvider>
        <MemoryRouter>
          <Navbar dark={false} setDark={() => {}} micEnabled={false} setMicEnabled={() => {}} />
          <Register />
        </MemoryRouter>
      </AuthenticationProvider>
    );

    // Fill and submit the registration form
    fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'newuser' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'newuser@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'StrongPass1!' } });
    fireEvent.change(screen.getByLabelText(/Confirm password/i), { target: { value: 'StrongPass1!' } });
    fireEvent.click(screen.getByRole('button', { name: /Create account/i }));

    // Wait for the Navbar to update and show the username/email
    await waitFor(() => expect(screen.getByText(/newuser@example.com/i)).toBeInTheDocument());
  });
});
