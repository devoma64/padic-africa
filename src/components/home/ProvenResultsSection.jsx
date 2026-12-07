import { Link } from "react-router-dom";

export default function ProvenResultsSection() {
  return (
    <section
      className="position-relative overflow-hidden text-white w-100"
      style={{
        backgroundColor: "#10260e",
        minHeight: "85vh",
      }}
    >
      {/* 1. Primary Rainforest Background from Footer */}
      <img
        src="/assets/images/backgrounds/forest-footer-bg.jpg"
        alt="Cross River Primary Rainforest"
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        style={{
          zIndex: 0,
          filter: "brightness(0.9) contrast(1.05)",
        }}
      />

      {/* 2. Baby Gorilla Overlay on Right */}
      <img
        src="/assets/images/wildlife/wcn-gorilla-baby-reach.jpg"
        alt="Protected Cross River Gorilla"
        className="position-absolute top-0 end-0 h-100 w-auto object-fit-cover d-none d-lg-block"
        style={{
          maxWidth: "52%",
          zIndex: 1,
          opacity: 0.95,
          maskImage: "linear-gradient(to right, transparent 0%, black 25%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 25%)",
        }}
      />

      {/* 3. Dark Left Vignette Gradient */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(90deg, rgba(16, 38, 14, 0.95) 0%, rgba(16, 38, 14, 0.88) 38%, rgba(16, 38, 14, 0.52) 60%, rgba(16, 38, 14, 0.15) 100%)",
          zIndex: 2,
        }}
      ></div>

      {/* 4. Section Content */}
      <div
        className="container position-relative d-flex flex-column justify-content-center"
        style={{
          minHeight: "85vh",
          paddingTop: "90px",
          paddingBottom: "90px",
          zIndex: 3,
        }}
      >
        <div className="row align-items-center">
          <div className="col-12 col-md-11 col-lg-8 col-xl-7">
            
            {/* Display Headline: Global Reach. Proven Results. */}
            <h2
              className="text-white fw-bold mb-3 mb-md-4"
              style={{
                fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)",
                lineHeight: 1.05,
                fontFamily: "'Roboto', sans-serif",
                letterSpacing: "-0.03em",
                textShadow: "0 4px 24px rgba(0, 0, 0, 0.6)",
              }}
            >
              Global Reach.<br />Proven Results.
            </h2>

            {/* Narrative Paragraph */}
            <p
              className="mb-4 mb-md-5"
              style={{
                fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)",
                lineHeight: 1.55,
                color: "rgba(255, 255, 255, 0.94)",
                maxWidth: "560px",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.5)",
              }}
            >
              From Nigeria’s last primary rainforests to transboundary wildlife corridors, PADIC-Africa’s community-led protection is securing the future of West Africa’s most endangered species.
            </p>

            {/* Brand Green Pill Button: Our Impact → */}
            <div>
              <Link
                to="/our-success-story"
                className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-lg transition-all"
                style={{
                  backgroundColor: "#6CA121",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "50px",
                  padding: "13px 34px",
                  fontSize: "1.02rem",
                  fontWeight: 700,
                  letterSpacing: "0.01em",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#5b891c";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#6CA121";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span>Our Impact</span>
                <span
                  className="ms-2 d-inline-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: "24px",
                    height: "24px",
                    backgroundColor: "rgba(255, 255, 255, 0.22)",
                    color: "#FFFFFF",
                  }}
                >
                  <iconify-icon icon="lucide:arrow-right" style={{ fontSize: "14px" }}></iconify-icon>
                </span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
