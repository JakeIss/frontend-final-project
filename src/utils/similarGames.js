export function getSimilarGames(games, game, limit = 4) {
  return games
    .filter((item) => item.id !== game.id)
    .map((item) => ({
      item,
      shared: item.genres.filter((genre) => game.genres.includes(genre)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || b.item.rating - a.item.rating)
    .slice(0, limit)
    .map(({ item }) => item);
}