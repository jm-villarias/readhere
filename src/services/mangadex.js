const API_BASE_URL = "https://api.mangadex.org";
const UPLOADS_BASE_URL = "https://uploads.mangadex.org";
const REQUEST_TIMEOUT_MS = 6000;

const DEFAULT_CONTENT_RATINGS = ["safe", "suggestive", "erotica"];

function buildQueryString(params) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => searchParams.append(key, item));
      return;
    }

    searchParams.set(key, value);
  });

  return searchParams.toString();
}

async function fetchJson(path, params = {}) {
  const query = buildQueryString(params);
  const url = query ? `${API_BASE_URL}${path}?${query}` : `${API_BASE_URL}${path}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;

  try {
    response = await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new Error(`MangaDex request failed with status ${response.status}`);
  }

  return response.json();
}

function pickLocalizedText(value) {
  if (!value) return "";
  return value.en || value["ja-ro"] || value.ja || Object.values(value)[0] || "";
}

function cleanDescriptionText(value = "") {
  return value
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\*+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getCoverFileName(relationships = []) {
  const cover = relationships.find((relationship) => relationship.type === "cover_art");
  return cover?.attributes?.fileName || null;
}

function normalizeTitleForMatch(value = "") {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function scoreMangaMatch(query, manga) {
  const normalizedQuery = normalizeTitleForMatch(query);
  const normalizedTitle = normalizeTitleForMatch(manga.title);
  const rawTitle = (manga.title || "").toLowerCase();
  let score = 0;

  if (normalizedTitle === normalizedQuery) {
    score += 120;
  }

  if (normalizedTitle.startsWith(normalizedQuery)) {
    score += 50;
  }

  if (normalizedTitle.includes(normalizedQuery)) {
    score += 25;
  }

  if (manga.latestUploadedChapter) {
    score += 12;
  }

  if (manga.status === "ongoing" || manga.status === "completed") {
    score += 6;
  }

  const penalizedTerms = ["book version", "novel", "promo", "oneshot", "side story", "anthology"];
  penalizedTerms.forEach((term) => {
    if (rawTitle.includes(term)) {
      score -= 40;
    }
  });

  return score;
}

function pickBestSearchMatch(query, matches = []) {
  if (!matches.length) {
    return null;
  }

  return [...matches].sort((left, right) => scoreMangaMatch(query, right) - scoreMangaMatch(query, left))[0];
}

function buildPlaceholderCover(title = "No Cover") {
  const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420">
      <rect width="300" height="420" fill="#111111"/>
      <rect x="16" y="16" width="268" height="388" rx="18" fill="#1f1f1f" stroke="#343434"/>
      <text x="150" y="200" text-anchor="middle" fill="#f5f5f5" font-family="Arial, sans-serif" font-size="24" font-weight="700">${safeTitle}</text>
      <text x="150" y="234" text-anchor="middle" fill="#a3a3a3" font-family="Arial, sans-serif" font-size="16">Cover unavailable</text>
    </svg>`
  )}`;
}

export function getCoverImage(mangaId, fileName, size = "256") {
  if (!mangaId || !fileName) {
    return buildPlaceholderCover();
  }

  if (!size) {
    return `${UPLOADS_BASE_URL}/covers/${mangaId}/${fileName}`;
  }

  return `${UPLOADS_BASE_URL}/covers/${mangaId}/${fileName}`;
}

export function normalizeManga(manga) {
  const coverFileName = getCoverFileName(manga.relationships);
  const description = cleanDescriptionText(pickLocalizedText(manga.attributes?.description));
  const tags = (manga.attributes?.tags || []).map((tag) => pickLocalizedText(tag.attributes?.name)).filter(Boolean);

  return {
    id: manga.id,
    title: pickLocalizedText(manga.attributes?.title) || "No Title",
    description: description || "No description available yet.",
    cover: getCoverImage(manga.id, coverFileName),
    coverFileName,
    tags,
    status: manga.attributes?.status || "unknown",
    year: manga.attributes?.year || null,
    latestUploadedChapter: manga.attributes?.latestUploadedChapter || null,
  };
}

export function getFallbackCover(title) {
  return buildPlaceholderCover(title);
}

export async function getPopularManga(limit = 24) {
  const data = await fetchJson("/manga", {
    limit,
    "includes[]": ["cover_art"],
    "contentRating[]": DEFAULT_CONTENT_RATINGS,
    "order[followedCount]": "desc",
  });

  return (data.data || []).map(normalizeManga);
}

export async function searchManga(query, limit = 12) {
  const data = await fetchJson("/manga", {
    title: query,
    limit,
    "includes[]": ["cover_art"],
    "contentRating[]": DEFAULT_CONTENT_RATINGS,
    "order[relevance]": "desc",
  });

  return (data.data || []).map(normalizeManga);
}

export async function getCuratedMangaByTitles(titles = []) {
  const results = await Promise.all(
    titles.map(async (title) => {
      try {
        const matches = await searchManga(title, 5);

        if (!matches.length) {
          return null;
        }

        return pickBestSearchMatch(title, matches);
      } catch (error) {
        console.error(`Error fetching curated manga "${title}":`, error);
        return null;
      }
    })
  );

  const seen = new Set();

  return results.filter((item) => {
    if (!item || seen.has(item.id)) {
      return false;
    }

    seen.add(item.id);
    return true;
  });
}

export async function getCuratedMangaMapByTitles(titles = []) {
  const entries = await Promise.all(
    titles.map(async (title) => {
      try {
        const matches = await searchManga(title, 5);

        if (!matches.length) {
          return [title, null];
        }

        return [title, pickBestSearchMatch(title, matches)];
      } catch (error) {
        console.error(`Error fetching curated manga "${title}":`, error);
        return [title, null];
      }
    })
  );

  return new Map(entries);
}

export async function getMangaById(mangaId) {
  const data = await fetchJson(`/manga/${mangaId}`, {
    "includes[]": ["cover_art"],
  });

  return normalizeManga(data.data);
}

export async function getChapterPages(chapterId, dataSaver = false) {
  const data = await fetchJson(`/at-home/server/${chapterId}`);
  const chapter = data.chapter || {};
  const imageFolder = dataSaver ? "data-saver" : "data";
  const files = dataSaver ? chapter.dataSaver || [] : chapter.data || [];

  return files.map((fileName) => ({
    fileName,
    url: `${data.baseUrl}/${imageFolder}/${chapter.hash}/${fileName}`,
  }));
}
