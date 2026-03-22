import Link from "next/link";
import { getFallbackCover } from "../../services/mangadex";

export default function HeroBanner({ manga }) {
  if (!manga) return null;

  return (
    <section style={{ position: "relative", height: "70vh", width: "100%", minHeight: "420px" }}>
      <img
        src={manga.cover}
        alt={manga.title}
        onError={(event) => {
          event.currentTarget.src = getFallbackCover(manga.title);
        }}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.5), rgba(0,0,0,0.15))",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "clamp(1rem, 4vw, 2.5rem)",
          right: "clamp(1rem, 4vw, 2.5rem)",
          bottom: "clamp(1rem, 4vw, 2.5rem)",
          maxWidth: "720px",
          zIndex: 2,
        }}
      >
        <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.05 }}>
          {manga.title}
        </h1>

        <p
          className="hero-description"
          style={{ color: "#d4d4d4", marginBottom: "1.25rem", fontSize: "clamp(0.95rem, 2vw, 1rem)", lineHeight: 1.65 }}
        >
          {manga.description}
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link
            href={`/manga/${manga.id}`}
            style={{
              background: "#ffffff",
              color: "#111111",
              padding: "0.82rem 1.2rem",
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "clamp(0.9rem, 1.9vw, 1rem)",
            }}
          >
            ▶ Read Again
          </Link>

          <button
            type="button"
            style={{
              background: "rgba(64,64,64,0.95)",
              color: "#ffffff",
              padding: "0.82rem 1.2rem",
              borderRadius: "999px",
              border: "1px solid #525252",
              cursor: "pointer",
              fontSize: "clamp(0.9rem, 1.9vw, 1rem)",
            }}
          >
            + My List
          </button>
        </div>
      </div>
    </section>
  );
}
