import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { expect, test, vi } from 'vitest';
import GameCatalog from '../src/widgets/GameCatalog';
import { ThemeProvider } from '../src/context/ThemeContext';
import { AuthProvider } from '../src/context/AuthContext';
import { WishlistProvider } from '../src/context/WishlistContext';

// Isolate catalog filtering from the game card's cart and wishlist dependencies.
vi.mock('../src/entities/game/GameCard', () => ({
  default: ({ game }) => <article><h3>{game.title}</h3></article>,
}));

const games = [
  { id: 'alpha', title: 'Alpha Quest', genres: ['RPG'], price: 40, discount: 50, rating: 4.5, releaseDate: '2024-01-01' },
  { id: 'beta', title: 'Beta Racing', genres: ['Racing'], price: 30, discount: 0, rating: 4.2, releaseDate: '2024-02-01' },
];

function renderCatalog(props = {}) {
  return render(
    <ThemeProvider>
      <AuthProvider>
        <WishlistProvider>
          <MemoryRouter>
            <GameCatalog games={games} {...props} />
          </MemoryRouter>
        </WishlistProvider>
      </AuthProvider>
    </ThemeProvider>,
  );
}

test('typing a search filters the catalog and clearing it restores games', async () => {
  const user = userEvent.setup();
  renderCatalog();
  expect(screen.getAllByRole('article')).toHaveLength(2);
  await user.type(screen.getByLabelText('Search games'), 'Alpha');
  await waitFor(() => {
    expect(screen.getByRole('heading', { name: 'Alpha Quest' })).toBeVisible();
    expect(screen.queryByRole('heading', { name: 'Beta Racing' })).not.toBeInTheDocument();
  });
  await user.click(screen.getByRole('button', { name: 'Clear search' }));
  expect(await screen.findByRole('heading', { name: 'Beta Racing' })).toBeVisible();
});

test('selecting a genre filters games and resetting restores the catalog', async () => {
  const user = userEvent.setup();
  renderCatalog();
  await user.selectOptions(screen.getByRole('combobox', { name: 'Genre' }), 'RPG');
  expect(screen.getByRole('heading', { name: 'Alpha Quest' })).toBeVisible();
  expect(screen.queryByRole('heading', { name: 'Beta Racing' })).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Reset all' }));
  expect(screen.getAllByRole('article')).toHaveLength(2);
});

test('deals only displays discounted games and hides the redundant sale filter', () => {
  renderCatalog({ dealsOnly: true });
  expect(screen.getByRole('heading', { name: 'Alpha Quest' })).toBeVisible();
  expect(screen.queryByRole('heading', { name: 'Beta Racing' })).not.toBeInTheDocument();
  expect(screen.queryByRole('checkbox', { name: 'On sale only' })).not.toBeInTheDocument();
});
