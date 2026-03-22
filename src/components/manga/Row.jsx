import Link from "next/link";
import { getFallbackCover } from "../../services/mangadex";

export default function Row({ title, items }) {
  return (
    <section style={{ marginBottom: "2.5rem", padding: "0 1.5rem" }}>
      <h2 style={{ fontSize: "clamp(1.05rem, 2.6vw, 1.35rem)", fontWeight: 700, marginBottom: "1rem" }}>{title}</h2>

      <div className="manga-row-scroll">
        {items.map((item) => {
          const cardStyle = { minWidth: "170px", display: "block", color: "inherit" };
          const content = (
            <>
              <img
                src={item.cover}
                alt={item.title}
                onError={(event) => {
                  event.currentTarget.src = getFallbackCover(item.title);
                }}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  borderRadius: "14px",
                  background: "#141414",
                  display: "block",
                  transition: "transform 180ms ease",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.transform = "scale(1.04)";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "scale(1)";
                }}
              />
              <p style={{ marginTop: "0.75rem", fontSize: "clamp(0.84rem, 1.8vw, 0.95rem)", lineHeight: 1.4, color: "#e5e5e5" }}>
                {item.title}
              </p>
            </>
          );

          if (item.href === null) {
            return (
              <div key={item.id} style={cardStyle}>
                {content}
              </div>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.href || `/manga/${item.id}`}
              style={cardStyle}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
