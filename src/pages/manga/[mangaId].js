import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import { getMangaById } from "../../services/mangadex";
import { getMangaChapters } from "../../services/getMangaChapters";

function ChapterList({ chapters, mangaId }) {
  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      {chapters.map((chapter) => (
        chapter.externalUrl ? (
          <a
            key={chapter.id}
            href={chapter.externalUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              borderRadius: "18px",
              border: "1px solid #262626",
              background: "#0a0a0a",
              padding: "1rem",
            }}
          >
            <div>
              <p style={{ fontWeight: 700, fontSize: "clamp(0.95rem, 2vw, 1rem)" }}>
                Chapter {chapter.chapter}
                {chapter.title && chapter.title !== `Chapter ${chapter.chapter}` ? `: ${chapter.title}` : ""}
              </p>
              <p style={{ fontSize: "clamp(0.8rem, 1.7vw, 0.9rem)", color: "#a3a3a3" }}>
                {chapter.translatedLanguage ? `${chapter.translatedLanguage.toUpperCase()} • ` : ""}
                {chapter.volume ? `Volume ${chapter.volume} • ` : ""}
                {chapter.pages ? `${chapter.pages} pages • ` : ""}
                {new Date(chapter.publishAt).toLocaleDateString()}
              </p>
            </div>

            <span style={{ color: "#f87171", fontWeight: 700, fontSize: "clamp(0.85rem, 1.8vw, 0.95rem)" }}>Open Source</span>
          </a>
        ) : (
          <Link
            key={chapter.id}
            href={`/manga/${mangaId}/chapter/${chapter.id}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              borderRadius: "18px",
              border: "1px solid #262626",
              background: "#0a0a0a",
              padding: "1rem",
            }}
          >
            <div>
              <p style={{ fontWeight: 700, fontSize: "clamp(0.95rem, 2vw, 1rem)" }}>
                Chapter {chapter.chapter}
                {chapter.title && chapter.title !== `Chapter ${chapter.chapter}` ? `: ${chapter.title}` : ""}
              </p>
              <p style={{ fontSize: "clamp(0.8rem, 1.7vw, 0.9rem)", color: "#a3a3a3" }}>
                {chapter.translatedLanguage ? `${chapter.translatedLanguage.toUpperCase()} • ` : ""}
                {chapter.volume ? `Volume ${chapter.volume} • ` : ""}
                {chapter.pages ? `${chapter.pages} pages • ` : ""}
                {new Date(chapter.publishAt).toLocaleDateString()}
              </p>
            </div>

            <span style={{ color: "#f87171", fontWeight: 700, fontSize: "clamp(0.85rem, 1.8vw, 0.95rem)" }}>Read</span>
          </Link>
        )
      ))}
    </div>
  );
}

export default function MangaDetailPage({ manga, chapters, fallbackChapters }) {
  const [showFallbackChapters, setShowFallbackChapters] = useState(false);
  const visibleChapters = chapters.length > 0 ? chapters : showFallbackChapters ? fallbackChapters : [];

  return (
    <div style={{ minHeight: "100vh", background: "#000000", color: "#ffffff" }}>
      <Navbar />

      <main style={{ padding: "7rem 1.5rem 3rem", maxWidth: "1100px", margin: "0 auto" }}>
        <section className="detail-layout">
          <img
            src={manga.cover}
            alt={manga.title}
            style={{ width: "100%", maxWidth: "280px", borderRadius: "24px", boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}
          />

          <div>
            <p style={{ fontSize: "clamp(0.72rem, 1.8vw, 0.85rem)", textTransform: "uppercase", letterSpacing: "0.3em", color: "#f87171", marginBottom: "0.75rem" }}>
              {manga.status} {manga.year ? `• ${manga.year}` : ""}
            </p>
            <h1 style={{ fontSize: "clamp(2.3rem, 5vw, 4.5rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.05 }}>{manga.title}</h1>
            <p style={{ color: "#d4d4d4", lineHeight: 1.8, maxWidth: "760px", fontSize: "clamp(0.95rem, 1.9vw, 1.05rem)" }}>{manga.description}</p>

            {manga.tags?.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1.5rem" }}>
                {manga.tags.slice(0, 8).map((tag) => (
                  <span key={tag} style={{ borderRadius: "999px", border: "1px solid #404040", padding: "0.4rem 0.75rem", fontSize: "clamp(0.78rem, 1.7vw, 0.9rem)", color: "#e5e5e5" }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        <section style={{ marginTop: "3rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", marginBottom: "1.25rem" }}>
            <h2 style={{ fontSize: "clamp(1.3rem, 3vw, 1.75rem)", fontWeight: 800 }}>Chapters</h2>
            <span style={{ fontSize: "clamp(0.85rem, 1.8vw, 0.95rem)", color: "#a3a3a3" }}>
              {chapters.length > 0 ? chapters.length : showFallbackChapters ? fallbackChapters.length : 0} available
            </span>
          </div>

          {chapters.length === 0 && !showFallbackChapters ? (
            <div style={{ display: "grid", gap: "0.9rem" }}>
              <p style={{ color: "#a3a3a3", fontSize: "clamp(0.95rem, 1.9vw, 1rem)" }}>
                No English chapters were returned for this series yet.
              </p>

              {fallbackChapters.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowFallbackChapters(true)}
                  style={{
                    width: "fit-content",
                    border: "1px solid #404040",
                    background: "#111111",
                    color: "#ffffff",
                    borderRadius: "999px",
                    padding: "0.8rem 1.2rem",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Show Other Languages
                </button>
              )}
            </div>
          ) : (
            <div style={{ display: "grid", gap: "0.9rem" }}>
              {showFallbackChapters && chapters.length === 0 && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                  <p style={{ color: "#a3a3a3", fontSize: "clamp(0.9rem, 1.8vw, 0.98rem)" }}>
                    Showing available chapters in other languages.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowFallbackChapters(false)}
                    style={{
                      border: "1px solid #404040",
                      background: "transparent",
                      color: "#ffffff",
                      borderRadius: "999px",
                      padding: "0.65rem 1rem",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  >
                    Back to English Only
                  </button>
                </div>
              )}

              <ChapterList chapters={visibleChapters} mangaId={manga.id} />
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export async function getServerSideProps({ params }) {
  try {
    const [manga, chapters, allChapters] = await Promise.all([
      getMangaById(params.mangaId),
      getMangaChapters(params.mangaId),
      getMangaChapters(params.mangaId, { language: "all" }),
    ]);
    const fallbackChapters = allChapters.filter((chapter) => chapter.translatedLanguage !== "en");

    return {
      props: {
        manga,
        chapters,
        fallbackChapters,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
}
