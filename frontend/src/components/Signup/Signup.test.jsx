import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { vi } from 'vitest';
import Signup from './Signup';

vi.mock('axios');

describe('Signup', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders Signup component', async () => {
    render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    );

    const signupHeading = await screen.findByRole('heading', { name: /welcome/i });
    expect(signupHeading).toBeTruthy();
  });

  test('has enabled Signup input elements and signup button', async () => {
    render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    );

    const usernameInput = await screen.findByPlaceholderText(/username/i);
    const emailInput = await screen.findByPlaceholderText(/email/i);
    const passwordInput = await screen.findAllByPlaceholderText(/password/i);
    const confirmPasswordInput = await screen.findByPlaceholderText(/confirm password/i);
    const signupButton = await screen.findByRole('button', { name: /sign up/i });

    expect(usernameInput).toBeEnabled();
    expect(emailInput).toBeEnabled();
    expect(passwordInput[0]).toBeEnabled();
    expect(confirmPasswordInput).toBeEnabled();
    expect(signupButton).toBeEnabled();
  });

  test('shows client error when passwords do not match', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    );

    await user.type(screen.getByPlaceholderText(/username/i), 'testuser');
    await user.type(screen.getByPlaceholderText(/email/i), 'user@example.com');
    await user.type(screen.getByPlaceholderText(/^password$/i), 'secret12');
    await user.type(screen.getByPlaceholderText(/confirm password/i), 'secret99');
    await user.click(screen.getByRole('button', { name: /sign up/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/passwords do not match/i);
    expect(axios).not.toHaveBeenCalled();
  });

  test('shows API error message when signup fails', async () => {
    const user = userEvent.setup();
    axios.mockRejectedValueOnce({
      response: {
        status: 422,
        data: { message: 'User with this email already exists.' },
      },
    });

    render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    );

    await user.type(screen.getByPlaceholderText(/username/i), 'testuser');
    await user.type(screen.getByPlaceholderText(/email/i), 'user@example.com');
    await user.type(screen.getByPlaceholderText(/^password$/i), 'secret12');
    await user.type(screen.getByPlaceholderText(/confirm password/i), 'secret12');
    await user.click(screen.getByRole('button', { name: /sign up/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('User with this email already exists.');
  });
});
