import { Link } from "react-router-dom";

export default function EditorialCallout({
  title,
  beforeHighlight,
  highlightText,
  afterHighlight,
  primaryLabel = "Support Our Work",
  primaryTo = "/donate",
  secondaryLabel = "Partner With Us",
  secondaryTo = "/contact",
}) {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  return (
    <section className="py-5 mb-4">
      <div className="container" style={{ maxWidth: "960px" }}>
        <div
          className="p-4 p-md-5 text-center"
          style={{
            backgroundColor: gbSage,
            borderRadius: "8px",
            boxShadow: "0 14px 36px rgba(16, 38, 14, 0.06)",
          }}
        >
          <h3
            className="fw-bold mb-3"
            style={{
              fontFamily: slabFont,
              color: gbEarth,
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
            }}
          >
            {title}
          </h3>

          <p
            className="mx-auto mb-4"
            style={{
              fontFamily: slabFont,
              fontSize: "clamp(1.02rem, 1.5vw, 1.2rem)",
              lineHeight: 1.65,
              color: "#2c2c2c",
              maxWidth: "740px",
            }}
          >
            {beforeHighlight}
            {highlightText && (
              <em
                style={{
                  fontStyle: "normal",
                  fontWeight: 600,
                }}
              >
                {highlightText}
              </em>
            )}
            {afterHighlight}
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            {primaryLabel && primaryTo && (
              <Link
                to={primaryTo}
                className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                style={{
                  backgroundColor: gbGreen,
                  border: "none",
                  borderRadius: "6rem",
                  padding: "0.9rem 2rem",
                  fontFamily: slabFont,
                  fontSize: "0.98rem",
                  transition: "background-color 0.25s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
              >
                <span>{primaryLabel}</span>
                <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
              </Link>
            )}

            {secondaryLabel && secondaryTo && (
              <Link
                to={secondaryTo}
                className="btn fw-semibold d-inline-flex align-items-center gap-2 text-decoration-none"
                style={{
                  backgroundColor: "#ffffff",
                  color: gbEarth,
                  border: `2px solid ${gbGreen}`,
                  borderRadius: "6rem",
                  padding: "0.85rem 1.9rem",
                  fontFamily: slabFont,
                  fontSize: "0.98rem",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = gbGreen;
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#ffffff";
                  e.currentTarget.style.color = gbEarth;
                }}
              >
                <span>{secondaryLabel}</span>
                <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
