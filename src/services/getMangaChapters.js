const CONTENT_RATING_QUERY =
  "contentRating[]=safe&contentRating[]=suggestive&contentRating[]=erotica";

async function fetchChapterFeed(mangaId, extraQuery = "") {
  const separator = extraQuery ? `&${extraQuery}` : "";
  const response = await fetch(
    `https://api.mangadex.org/manga/${mangaId}/feed?limit=500&${CONTENT_RATING_QUERY}${separator}&order[volume]=desc&order[chapter]=desc`
  );

  const data = await response.json();
  return Array.isArray(data.data) ? data.data : [];
}

function normalizeChapter(chapter) {
  return {
    id: chapter.id,
    chapter: chapter.attributes.chapter,
    title: chapter.attributes.title || `Chapter ${chapter.attributes.chapter}`,
    publishAt: chapter.attributes.publishAt,
    volume: chapter.attributes.volume,
    translatedLanguage: chapter.attributes.translatedLanguage || "unknown",
    pages: chapter.attributes.pages || 0,
    externalUrl: chapter.attributes.externalUrl || "",
  };
}

function prepareChapterList(feed) {
  return feed
    .filter((chapter) => chapter.attributes?.chapter)
    .filter((chapter) => {
      const pageCount = chapter.attributes?.pages || 0;
      const externalUrl = chapter.attributes?.externalUrl || "";
      return pageCount > 0 || Boolean(externalUrl);
    })
    .map(normalizeChapter)
    .sort((a, b) => parseFloat(b.chapter) - parseFloat(a.chapter));
}

export async function getMangaChapters(mangaId, options = {}) {
  const language = options.language || "en";

  try {
    const extraQuery = language === "all" ? "" : `translatedLanguage[]=${language}`;
    const feed = await fetchChapterFeed(mangaId, extraQuery);
    return prepareChapterList(feed);
  } catch (error) {
    console.error("Error fetching chapters:", error);
    return [];
  }
}
