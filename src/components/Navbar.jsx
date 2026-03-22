import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "rgba(0,0,0,0.82)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
          padding: "1rem 1.5rem",
        }}
      >
        <Link href="/" style={{ color: "#ef4444", fontSize: "clamp(1.35rem, 3vw, 1.8rem)", fontWeight: 800 }}>
          READHERE
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(0.75rem, 2vw, 1rem)", color: "#ffffff", fontSize: "clamp(0.92rem, 1.8vw, 1rem)", flexWrap: "wrap" }}>
          <Link href="/">Home</Link>
          <a href="#library">Library</a>
          <a href="#search">Search</a>
        </div>
      </div>
    </nav>
  );
}
