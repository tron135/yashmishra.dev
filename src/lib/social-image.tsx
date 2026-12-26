import { siteConfig } from "@/lib/site-config";

const dotIndexes = Array.from({ length: 120 }, (_, index) => index);

export function SocialImage() {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        padding: "48px 64px 42px",
        backgroundColor: "#0B1120",
        backgroundImage:
          "radial-gradient(ellipse at 78% 28%, rgba(56, 189, 248, 0.11), transparent 52%)",
        color: "#F1F5F9",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          display: "flex",
        }}
      >
        {dotIndexes.map((index) => (
          <span
            key={index}
            style={{
              position: "absolute",
              top: 22 + Math.floor(index / 20) * 34,
              left: 590 + (index % 20) * 30,
              width: 2,
              height: 2,
              borderRadius: 2,
              backgroundColor: "rgba(148, 163, 184, 0.2)",
            }}
          />
        ))}
      </div>

      <header
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 20,
          borderBottom: "1px solid #243244",
        }}
      >
        <span style={{ color: "#38BDF8", fontSize: 28, fontWeight: 700 }}>YM.</span>
        <span style={{ color: "#94A3B8", fontSize: 19 }}>{siteConfig.domain}</span>
      </header>

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          paddingTop: 8,
          paddingBottom: 8,
        }}
      >
        <span
          style={{
            color: "#38BDF8",
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: 2,
          }}
        >
          PROFESSIONAL PORTFOLIO
        </span>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            marginTop: 18,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.08,
          }}
        >
          Yash Mishra<span style={{ color: "#38BDF8" }}>.</span>
        </div>
        <span style={{ marginTop: 14, fontSize: 30, fontWeight: 500 }}>
          {siteConfig.jobTitle}
        </span>
        <span style={{ marginTop: 18, color: "#94A3B8", fontSize: 20 }}>
          Full-Stack Development · Data Science · AI Exploration
        </span>
      </div>

      <footer
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 18,
          borderTop: "1px solid #243244",
          color: "#94A3B8",
          fontSize: 16,
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 8,
              backgroundColor: "#38BDF8",
            }}
          />
          PORTFOLIO COMING SOON
        </span>
        <span>{siteConfig.country}</span>
      </footer>
    </div>
  );
}