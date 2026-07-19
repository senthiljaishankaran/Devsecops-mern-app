import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { vi } from 'vitest';
import Login from './Login';

vi.mock('axios');

describe('Login', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders Login component with input elements and login button', async () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const loginHeading = await screen.findByRole('heading', { name: /welcome back/i });
    expect(loginHeading).toBeTruthy();
  });

  test('has enabled Login input elements and login button', async () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const emailInput = await screen.findByPlaceholderText(/email/i);
    const passwordInput = await screen.findByPlaceholderText(/password/i);
    const loginButton = await screen.findByRole('button', { name: /login/i });

    expect(emailInput).toBeEnabled();
    expect(passwordInput).toBeEnabled();
    expect(loginButton).toBeEnabled();
  });

  test('shows API error message when login fails', async () => {
    const user = userEvent.setup();
    axios.mockRejectedValueOnce({
      response: {
        status: 403,
        data: { message: 'Email or password is wrong.' },
      },
    });

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    await user.type(screen.getByPlaceholderText(/email/i), 'user@example.com');
    await user.type(screen.getByPlaceholderText(/password/i), 'secret12');
    await user.click(screen.getByRole('button', { name: /login/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Email or password is wrong.');
  });
});
