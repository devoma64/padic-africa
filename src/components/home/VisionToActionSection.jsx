import { Link } from "react-router-dom";

export default function VisionToActionSection() {
  return (
    <section
      className="bg-white w-100 overflow-hidden"
      style={{
        paddingTop: "clamp(3.5rem, 6vw, 5.5rem)",
        paddingBottom: "clamp(3.5rem, 6vw, 5.5rem)",
      }}
    >
      <div className="container" style={{ maxWidth: "1240px" }}>
        {/* Desktop Asymmetric Overlapping Photo & White Panel Layout */}
        <div
          className="position-relative d-none d-lg-block w-100"
          style={{ minHeight: "560px" }}
        >
          {/* Tall Right-Aligned Squared Photograph (PADIC-Africa Leadership & Eco-Guards Field Team) */}
          <div
            className="position-relative overflow-hidden"
            style={{
              marginLeft: "365px",
              height: "560px",
              backgroundColor: "#10260e",
              borderRadius: "0px",
            }}
          >
            <img
              src="/assets/images/team/padic-vision-field-team.jpg"
              alt="PADIC-Africa leadership, field partners, and community Eco-Guards with forest boundary pillars"
              className="w-100 h-100 object-fit-cover"
              style={{
                objectPosition: "center 35%",
                filter: "brightness(1.02) contrast(1.03)",
              }}
            />
          </div>

          {/* Left Crisp White Overlapping Content Block */}
          <div
            className="position-absolute bg-white d-flex flex-column justify-content-center"
            style={{
              top: "26px",
              bottom: "0",
              left: "0",
              width: "400px",
              padding: "44px 48px 44px 12px",
              zIndex: 3,
            }}
          >
            <h2
              className="fw-bold mb-4"
              style={{
                color: "#EB6100",
                fontSize: "clamp(2.5rem, 3.6vw, 3.35rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 800,
              }}
            >
              Turning Vision
              <br />
              Into Action
            </h2>

            <p
              className="mb-4"
              style={{
                color: "#222222",
                fontSize: "0.98rem",
                lineHeight: 1.7,
                maxWidth: "320px",
              }}
            >
              By connecting indigenous communities, deploying field surveillance gear, and equipping customary Eco-Guards, we’re achieving zero deforestation across Cross River State’s key conservation corridors.
            </p>

            <div className="pt-2">
              <Link
                to="/approach"
                className="btn fw-semibold text-white d-inline-flex align-items-center justify-content-center text-decoration-none shadow-none"
                style={{
                  backgroundColor: "#6CA121",
                  border: "none",
                  borderRadius: "2px",
                  padding: "11px 24px",
                  fontSize: "0.92rem",
                  letterSpacing: "0.02em",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
              >
                Our Approach
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Stacked View */}
        <div className="d-lg-none bg-white">
          <div className="overflow-hidden mb-4" style={{ aspectRatio: "16 / 10" }}>
            <img
              src="/assets/images/team/padic-vision-field-team.jpg"
              alt="PADIC-Africa leadership, field partners, and community Eco-Guards with forest boundary pillars"
              className="w-100 h-100 object-fit-cover"
              style={{ objectPosition: "center 35%" }}
            />
          </div>
          <div className="px-1">
            <h2
              className="fw-bold mb-3"
              style={{
                color: "#EB6100",
                fontSize: "2.25rem",
                lineHeight: 1.1,
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 800,
              }}
            >
              Turning Vision Into Action
            </h2>
            <p className="mb-4" style={{ color: "#222222", fontSize: "0.98rem", lineHeight: 1.68 }}>
              By connecting indigenous communities, deploying field surveillance gear, and equipping customary Eco-Guards, we’re achieving zero deforestation across Cross River State’s key conservation corridors.
            </p>
            <Link
              to="/approach"
              className="btn fw-semibold text-white d-inline-flex align-items-center justify-content-center text-decoration-none"
              style={{
                backgroundColor: "#6CA121",
                border: "none",
                borderRadius: "2px",
                padding: "10px 24px",
                fontSize: "0.92rem",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
            >
              Our Approach
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
