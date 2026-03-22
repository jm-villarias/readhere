export const getRecommendations = (library, allManga) => {
  if (!library.length) return [];

  // Pick a random manga from library
  const base = library[Math.floor(Math.random() * library.length)];

  // Filter similar titles
  const recommendations = allManga.filter(manga =>
    manga.genre?.some(g => base.genre?.includes(g))
  );

  return recommendations.slice(0, 10);
};