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

  // tests that invalid password is rejected and valid passworda accepted.
  test('rejects invalid password then accepts valid password', async () => {
    // First: simulate backend rejecting the password as invalid
    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: false,
      json: async () => ({ errors: { Password: ["Password must be at least 8 characters."] } })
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

    // Fill with an invalid (too short) password
    fireEvent.change(username, { target: { value: 'testuser' } });
    fireEvent.change(email, { target: { value: 'test@example.com' } });
    fireEvent.change(password, { target: { value: 'short' } });
    fireEvent.change(confirm, { target: { value: 'short' } });
    fireEvent.click(submit);

    // Expect the backend error message to be shown and form not cleared
    await waitFor(() => expect(screen.getByText(/Password must be at least 8 characters./i)).toBeInTheDocument());
    expect(username.value).toBe('testuser');
    expect(email.value).toBe('test@example.com');

    // Now simulate a successful registration with an acceptable password
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({})
    });

    // Update fields to a valid password and submit again
    fireEvent.change(password, { target: { value: 'StrongPass1!' } });
    fireEvent.change(confirm, { target: { value: 'StrongPass1!' } });
    fireEvent.click(submit);

    await waitFor(() => expect(consoleSpy).toHaveBeenCalledWith('Register successfully'));
    consoleSpy.mockRestore();
  });

  //Test to confirm that password and confirm password must match.
  test('client rejects when passwords do not match and accepts when they match', async () => {
    // Spy on fetch so we can assert it is not called when passwords mismatch
    global.fetch = jest.fn();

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

    // Fill valid username/email but non-matching passwords
    fireEvent.change(username, { target: { value: 'mismatchuser' } });
    fireEvent.change(email, { target: { value: 'mismatch@example.com' } });
    fireEvent.change(password, { target: { value: 'Password1!' } });
    fireEvent.change(confirm, { target: { value: 'Password2!' } });
    fireEvent.click(submit);

    // Client-side validation should display the mismatch error and not call fetch
    expect(await screen.findByText(/Passwords do not match/i)).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();

    // Now mock a successful register response and submit with matching passwords
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({}) });

    // Make passwords match and submit again
    fireEvent.change(password, { target: { value: 'StrongPass1!' } });
    fireEvent.change(confirm, { target: { value: 'StrongPass1!' } });
    fireEvent.click(submit);

    // Should log success and clear the form
    await waitFor(() => expect(consoleSpy).toHaveBeenCalledWith('Register successfully'));
    expect(username.value).toBe('');
    expect(email.value).toBe('');
    expect(password.value).toBe('');
    expect(confirm.value).toBe('');

    consoleSpy.mockRestore();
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
