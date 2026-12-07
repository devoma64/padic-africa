import { Link } from "react-router-dom";

export default function BannerInner({
  title,
  subtitle,
  ctaLabel,
  ctaTo,
  bgImage = "/assets/images/landscapes/afi-mountain-forest.jpg",
}) {
  const slabFont = "'Roboto', sans-serif";

  return (
    <section
      className="position-relative w-100 overflow-hidden"
      style={{
        minHeight: "clamp(380px, 56vh, 520px)",
        backgroundImage: `url('${bgImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundColor: "#10260e",
        borderRadius: "0px",
      }}
    >
      {/* Atmospheric Dark Forest Wash */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(180deg, rgba(11, 28, 10, 0.55) 0%, rgba(0, 0, 0, 0.36) 45%, rgba(11, 28, 10, 0.78) 100%)",
          zIndex: 1,
        }}
      ></div>

      {/* Straight Squared Hero Content */}
      <div
        className="container position-relative d-flex flex-column justify-content-end"
        style={{
          minHeight: "clamp(380px, 56vh, 520px)",
          paddingTop: "130px",
          paddingBottom: "clamp(44px, 6vw, 76px)",
          maxWidth: "1140px",
          zIndex: 3,
        }}
      >
        <div style={{ maxWidth: "780px" }}>
          <h1
            className="text-white fw-bold mb-2"
            style={{
              fontFamily: slabFont,
              fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
              lineHeight: 1.18,
              textShadow: "0 4px 20px rgba(0, 0, 0, 0.45)",
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              className="mb-0 mt-2"
              style={{
                color: "rgba(255, 255, 255, 0.92)",
                fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
                lineHeight: 1.55,
                maxWidth: "680px",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.4)",
              }}
            >
              {subtitle}
            </p>
          )}

          {ctaLabel && ctaTo && (
            <Link
              to={ctaTo}
              className="d-inline-flex align-items-center gap-2 fw-bold text-decoration-none mt-3"
              style={{
                color: "#9be15d",
                fontSize: "1.05rem",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
              }}
            >
              <span>{ctaLabel}</span>
              <iconify-icon icon="lucide:arrow-right" className="fs-5"></iconify-icon>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
