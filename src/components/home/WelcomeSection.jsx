import { Link } from "react-router-dom";

export default function WelcomeSection() {
  const points = [
    "Biodiversity conservation",
    "Livelihood/youths empowerment",
    "Health",
    "Good governance"
  ];

  return (
    <section className="welcome-section py-5 py-lg-11 bg-white">
      <div className="container">
        {/* Top Centered Header - Clean Minimalist Style */}
        <div className="mb-5">
          <span
            className="d-block fw-bold mb-2 text-uppercase"
            style={{ color: "#EB6100", fontSize: "0.95rem", letterSpacing: "0.06em" }}
          >
            ABOUT PADIC-AFRICA
          </span>
          <h2
            className="fw-bold mb-3 text-dark"
            style={{
              fontSize: "clamp(1.85rem, 3.2vw, 2.6rem)",
              letterSpacing: "-0.015em"
            }}
          >
            Two decades of community-rooted rainforest defense.
          </h2>
        </div>

        {/* Two-Column Layout */}
        <div className="row align-items-center g-5 justify-content-between">
          {/* Left Column: Mission, Description, Checklist, and Button */}
          <div className="col-lg-6 col-xl-6">
            <div className="pe-lg-3">
              <h3
                className="fw-bold mb-3 font-sans"
                style={{
                  color: "#0F471E",
                  fontSize: "clamp(1.25rem, 2vw, 1.55rem)",
                  lineHeight: 1.35
                }}
              >
                Our vision is to see a physically and environmentally healthy society with sustained economy.
              </h3>

              <p
                className="fs-6 mb-4"
                style={{
                  color: "#4B5563",
                  lineHeight: 1.75,
                  fontSize: "0.98rem"
                }}
              >
                Panacea For Developmental &amp; Infrastructural Challenges For Africa Initiative
                (PADIC-AFRICA ) formerly known as DEVCON is a nongovernmental
                organization geared towards improving the quality of rural environments, better
                living standards in rural communities, and ensuring a society where all
                stakeholders are able to play their part as agents of sustainable development.
              </p>

              {/* Checklist */}
              <div className="d-flex flex-column gap-3 mb-5">
                {points.map((point, index) => (
                  <div key={index} className="d-flex align-items-center gap-3">
                    <span
                      className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{
                        width: "24px",
                        height: "24px",
                        border: "2px solid #1F2937",
                        color: "#1F2937"
                      }}
                    >
                      <iconify-icon icon="lucide:check" className="fs-7 fw-bold"></iconify-icon>
                    </span>
                    <span
                      className="fw-bold text-dark font-sans"
                      style={{ fontSize: "1.05rem", color: "#1F2937" }}
                    >
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* Call-to-action button */}
              <div>
                <Link
                  to="/about"
                  className="btn px-4 py-3 rounded-pill fw-bold text-uppercase text-white shadow-sm text-decoration-none d-inline-flex align-items-center"
                  style={{
                    backgroundColor: "#6CA121",
                    letterSpacing: "1px",
                    fontSize: "0.85rem",
                    transition: "all 0.25s ease"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                >
                  SEE OUR PROFILE
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: PADIC - AFRICA Logo */}
          <div className="col-lg-5 col-xl-5 text-center">
            <div className="p-3">
              <img
                src="/assets/images/logos/padic-africa-logo.png"
                alt="PADIC - AFRICA"
                className="img-fluid"
                style={{
                  maxWidth: "360px",
                  height: "auto",
                  filter: "drop-shadow(0 10px 20px rgba(0, 0, 0, 0.04))"
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
