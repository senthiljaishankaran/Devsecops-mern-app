import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Profile from './Profile';

vi.mock('axios', () => ({
  default: vi.fn(() => Promise.reject(new Error('network')))
}));

describe('Profile', () => {
  test('renders Profile component', async () => {
    render(
      <MemoryRouter>
        <Profile />
      </MemoryRouter>
    );

    const profileHeading = await screen.findByRole('heading', { name: /profile/i });
    expect(profileHeading).toBeTruthy();
  });
});
