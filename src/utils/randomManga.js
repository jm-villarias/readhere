export const getRandomManga = (list) => {
  return list[Math.floor(Math.random() * list.length)];
};