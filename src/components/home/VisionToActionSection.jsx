import { Link } from "react-router-dom";

export default function VisionToActionSection() {
  return (
    <section
      className="position-relative overflow-hidden text-white"
      style={{
        backgroundColor: "#162521",
        minHeight: "85vh",
      }}
    >
      {/* 1. Full-Bleed Afi Mountain Rainforest Background Image */}
      <img
        src="/assets/images/landscapes/afi-mountain-forest.jpg"
        alt="Afi Mountain Wildlife Sanctuary Rainforest Canopy"
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        style={{
          zIndex: 0,
          filter: "brightness(0.92) contrast(1.05)",
        }}
      />

      {/* 2. Cinematic Gradient Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(90deg, rgba(16, 28, 25, 0.95) 0%, rgba(16, 28, 25, 0.88) 38%, rgba(16, 28, 25, 0.55) 60%, rgba(16, 28, 25, 0.15) 100%)",
          zIndex: 1,
        }}
      ></div>

      {/* 3. Section Content */}
      <div
        className="container position-relative d-flex flex-column justify-content-center"
        style={{
          minHeight: "85vh",
          paddingTop: "90px",
          paddingBottom: "90px",
          zIndex: 2,
        }}
      >
        <div className="row align-items-center">
          <div className="col-12 col-md-11 col-lg-8 col-xl-7">
            
            {/* Headline: Turning Vision Into Action */}
            <h2
              className="text-white fw-bold mb-3 mb-md-4"
              style={{
                fontSize: "clamp(2.4rem, 5vw, 4.2rem)",
                lineHeight: 1.05,
                fontFamily: "'Roboto', sans-serif",
                letterSpacing: "-0.025em",
                textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
              }}
            >
              Turning Vision Into Action
            </h2>

            {/* Narrative Paragraph */}
            <p
              className="mb-4 mb-md-5"
              style={{
                fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)",
                lineHeight: 1.55,
                color: "rgba(255, 255, 255, 0.92)",
                maxWidth: "560px",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.4)",
              }}
            >
              By connecting indigenous communities, deploying field surveillance gear, and equipping customary Eco-Guards, we’re achieving zero deforestation across Cross River State’s key conservation corridors.
            </p>

            {/* Orange Pill Button: Our Approach → */}
            <div>
              <Link
                to="/approach"
                className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-lg transition-all"
                style={{
                  backgroundColor: "#f49c55",
                  color: "#162521",
                  border: "none",
                  borderRadius: "50px",
                  padding: "13px 34px",
                  fontSize: "1.02rem",
                  fontWeight: 700,
                  letterSpacing: "0.01em",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f18244";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#f49c55";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span>Our Approach</span>
                <span
                  className="ms-2 d-inline-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: "24px",
                    height: "24px",
                    backgroundColor: "#162521",
                    color: "#f49c55",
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
