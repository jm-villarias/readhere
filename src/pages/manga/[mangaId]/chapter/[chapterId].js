import Link from "next/link";
import Navbar from "../../../../components/Navbar";
import { getChapterPages, getMangaById } from "../../../../services/mangadex";

export default function ChapterReaderPage({ pages, chapterId, mangaTitle, cover, language, pageCount, readerError, mangaId }) {
  return (
    <div style={{ minHeight: "100vh", background: "#080808", color: "#ffffff" }}>
      <Navbar />

      <main style={{ padding: "7rem 1rem 4rem", maxWidth: "920px", margin: "0 auto" }}>
        <section
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
            borderRadius: "20px",
            border: "1px solid #262626",
            background: "#0a0a0a",
            padding: "1rem",
          }}
        >
          {cover ? (
            <img src={cover} alt={mangaTitle} style={{ height: "96px", width: "64px", borderRadius: "12px", objectFit: "cover" }} />
          ) : null}

          <div>
            <p style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.3em", color: "#f87171" }}>Reader</p>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 800 }}>{mangaTitle || "Manga Chapter"}</h1>
            <p style={{ color: "#a3a3a3" }}>
              Chapter ID: {chapterId}
              {language ? ` • ${language.toUpperCase()}` : ""}
              {pageCount ? ` • ${pageCount} pages` : ""}
            </p>
          </div>
        </section>

        {pages.length === 0 ? (
          <div style={{ borderRadius: "20px", border: "1px solid #262626", background: "#0a0a0a", padding: "1.5rem", color: "#d4d4d4" }}>
            {readerError || "No page images were returned for this chapter."}
          </div>
        ) : (
          <div style={{ display: "grid", gap: "1rem" }}>
            {pages.map((page, index) => (
              <img
                key={page.fileName}
                src={page.url}
                alt={`${mangaTitle || "Manga"} page ${index + 1}`}
                style={{ width: "100%", borderRadius: "18px", background: "#171717", display: "block" }}
                loading={index === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
        )}

        <div style={{ marginTop: "2rem" }}>
          <Link href={mangaId ? `/manga/${mangaId}` : "/"} style={{ color: "#f87171", fontWeight: 700 }}>
            Back to chapters
          </Link>
        </div>
      </main>
    </div>
  );
}

export async function getServerSideProps({ params, query }) {
  let manga = null;

  try {
    const [pages, mangaData] = await Promise.all([
      getChapterPages(params.chapterId),
      getMangaById(params.mangaId),
    ]);
    manga = mangaData;

    return {
      props: {
        pages,
        chapterId: params.chapterId,
        mangaId: params.mangaId,
        mangaTitle: manga.title || query.title || "",
        cover: manga.cover || query.cover || "",
        language: query.lang || "",
        pageCount: Number(query.pages || 0),
        readerError: "",
      },
    };
  } catch (error) {
    try {
      manga = await getMangaById(params.mangaId);
    } catch (mangaError) {
      manga = null;
    }

    return {
      props: {
        pages: [],
        chapterId: params.chapterId,
        mangaId: params.mangaId,
        mangaTitle: manga?.title || query.title || "Manga Chapter",
        cover: manga?.cover || query.cover || "",
        language: query.lang || "",
        pageCount: Number(query.pages || 0),
        readerError: "This chapter exists in the feed, but MangaDex did not return readable page images for it.",
      },
    };
  }
}
