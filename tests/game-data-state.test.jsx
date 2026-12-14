import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import GameDataState from '../src/shared/GameDataState';

function renderState(status, data, retry = vi.fn()) {
  return render(
    <GameDataState request={{ status, data, retry }}>
      {(games) => <p>{games[0].title}</p>}
    </GameDataState>,
  );
}

test('shows loading while the catalog request is pending', () => {
  renderState('loading', null);
  expect(screen.getByRole('status')).toHaveTextContent('Loading games');
});

test('shows an error with a retry action when the request fails', async () => {
  const retry = vi.fn();
  renderState('error', null, retry);
  expect(screen.getByRole('alert')).toHaveTextContent('Unable to load games');
  await userEvent.setup().click(screen.getByRole('button', { name: 'Try again' }));
  expect(retry).toHaveBeenCalledTimes(1);
});

test('shows an empty state for a successful empty catalog', () => {
  renderState('success', []);
  expect(screen.getByRole('heading', { name: 'No games available' })).toBeVisible();
});

test('renders the loaded catalog after a successful request', () => {
  renderState('success', [{ id: 'test-game', title: 'Test game' }]);
  expect(screen.getByText('Test game')).toBeVisible();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});
