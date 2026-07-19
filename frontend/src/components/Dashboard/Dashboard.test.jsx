import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import Dashboard from './Dashboard';

describe('Dashboard', () => {
  test('renders Dashboard component', async () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    const dashboardHeading = await screen.findByRole('heading', { name: /Dashboard/i });
    expect(dashboardHeading).toBeTruthy();
  });
});
