import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { vi } from 'vitest';
import Profile from './Profile';

vi.mock('axios');

describe('Profile', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.setItem('auth_token', 'test-token');
  });

  afterEach(() => {
    localStorage.clear();
  });

  test('renders Profile component', async () => {
    axios.mockRejectedValueOnce(new Error('network'));

    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );

    const profileHeading = await screen.findByRole('heading', { name: /profile/i });
    expect(profileHeading).toBeTruthy();
  });

  test('shows read-only details and updates after Edit Profile', async () => {
    const user = userEvent.setup();

    axios
      .mockResolvedValueOnce({
        data: {
          user: {
            name: 'Test User',
            email: 'test@user.com',
            signupDate: '2026-01-01T00:00:00.000Z'
          }
        }
      })
      .mockResolvedValueOnce({
        data: {
          message: 'Profile updated successfully.',
          user: {
            name: 'Updated User',
            email: 'updated@user.com',
            signupDate: '2026-01-01T00:00:00.000Z'
          }
        }
      });

    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );

    expect(await screen.findByText('Test User')).toBeTruthy();
    expect(screen.getByText('test@user.com')).toBeTruthy();
    expect(screen.queryByLabelText(/username/i)).toBeNull();

    await user.click(screen.getByRole('button', { name: /edit profile/i }));

    const nameInput = await screen.findByLabelText(/username/i);
    const emailInput = screen.getByLabelText(/email/i);

    expect(nameInput).toHaveValue('Test User');
    expect(emailInput).toHaveValue('test@user.com');

    await user.clear(nameInput);
    await user.type(nameInput, 'Updated User');
    await user.clear(emailInput);
    await user.type(emailInput, 'updated@user.com');
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Profile updated successfully.');
    });

    expect(screen.getByText('Updated User')).toBeTruthy();
    expect(screen.getByText('updated@user.com')).toBeTruthy();
    expect(screen.getByRole('button', { name: /edit profile/i })).toBeTruthy();

    expect(axios).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        method: 'PUT',
        url: expect.stringContaining('/api/profile'),
        data: {
          name: 'Updated User',
          email: 'updated@user.com'
        },
        headers: expect.objectContaining({
          'auth-token': 'test-token'
        })
      })
    );
  });
});
