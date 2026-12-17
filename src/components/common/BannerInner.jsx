export default function BannerInner({
  title = "",
  titleTop,
  titleAccent,
  bgImage = "/assets/images/backgrounds/subhero-eco-guards-stream.jpg",
}) {
  const brandGreen = "#6CA121";

  // Split a single title cleanly into Line 1 (white) and Line 2 (accent green)
  const splitTitle = (rawTitle) => {
    const clean = (rawTitle || "").trim();
    if (!clean) return { top: "", accent: "" };

    const words = clean.split(/\s+/);
    if (words.length === 1) {
      return { top: clean, accent: "" };
    }

    // Prefer splitting cleanly right after "&" or "and" when near the middle
    const ampIdx = words.findIndex(
      (w, idx) =>
        (w === "&" || w.toLowerCase() === "and") &&
        idx >= 1 &&
        idx < words.length - 1
    );
    if (ampIdx !== -1 && words.length <= 7) {
      return {
        top: words.slice(0, ampIdx + 1).join(" "),
        accent: words.slice(ampIdx + 1).join(" "),
      };
    }

    // For 2-3 words: put first 1-2 words on top, final word in accent green
    if (words.length === 2) {
      return { top: words[0], accent: words[1] };
    }
    if (words.length === 3) {
      return { top: words.slice(0, 2).join(" "), accent: words[2] };
    }

    // For longer titles: split evenly by word count
    const mid = Math.ceil(words.length / 2);
    return {
      top: words.slice(0, mid).join(" "),
      accent: words.slice(mid).join(" "),
    };
  };

  const resolved =
    titleTop !== undefined || titleAccent !== undefined
      ? { top: titleTop || "", accent: titleAccent || "" }
      : splitTitle(title);

  const totalLength = `${resolved.top} ${resolved.accent}`.trim().length;
  const isLongTitle = totalLength > 42;

  return (
    <section
      className="position-relative w-100 overflow-hidden d-flex align-items-center"
      style={{
        minHeight: "clamp(310px, 44vh, 420px)",
        paddingTop: "96px",
        paddingBottom: "48px",
        backgroundImage: `url('${bgImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center 35%",
        backgroundColor: "#10260e",
        borderRadius: "0px",
      }}
    >
      {/* Horizontal Rainforest Gradient Scrim matching Sponsors & Partners Banner */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(90deg, rgba(10, 26, 9, 0.72) 0%, rgba(10, 26, 9, 0.42) 48%, rgba(10, 26, 9, 0.2) 100%)",
          zIndex: 1,
        }}
      ></div>

      <div className="container position-relative" style={{ maxWidth: "1140px", zIndex: 2 }}>
        <div style={{ maxWidth: isLongTitle ? "900px" : "820px" }}>
          {/* Crisp #6CA121 Accent Bar */}
          <div
            style={{
              width: "58px",
              height: "7px",
              backgroundColor: brandGreen,
              marginBottom: "14px",
            }}
          ></div>

          {/* Bold Uppercase Two-Tone Stacked Display Title */}
          <h1
            className="fw-bold text-uppercase mb-0"
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: isLongTitle
                ? "clamp(1.75rem, 3.2vw, 2.65rem)"
                : "clamp(2.2rem, 4.6vw, 3.6rem)",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.015em",
            }}
          >
            {resolved.top && <span className="d-block text-white">{resolved.top}</span>}
            {resolved.accent && (
              <span className="d-block" style={{ color: "#9be15d" }}>
                {resolved.accent}
              </span>
            )}
          </h1>
        </div>
      </div>
    </section>
  );
}
