import { Link } from "react-router-dom";

export default function TrustVerificationRibbon() {
  return (
    <section
      className="py-5 py-lg-9 position-relative"
      style={{
        backgroundColor: "transparent",
      }}
    >
      <div
        className="container py-2"
        style={{
          maxWidth: "1140px", // Exact WCN container width constraint
        }}
      >
        
        {/* ========================================================
            TOP BANNER: WCN Top-Rated Conservation Charity Banner
            Warm Cream/Yellow Card with Wildlife Image on Right
           ======================================================== */}
        <div
          className="rounded-4 overflow-hidden mb-4 shadow-lg"
          style={{
            backgroundColor: "#f5c57a", // WCN Warm Golden Ochre
          }}
        >
          <div className="row g-0 align-items-stretch">
            
            {/* Left Content Column */}
            <div className="col-12 col-lg-6 p-4 p-md-5 d-flex flex-column justify-content-center text-start">
              <h2
                className="fw-bold mb-3"
                style={{
                  color: "#10260e",
                  fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
                  lineHeight: 1.1,
                  fontFamily: "'Roboto', sans-serif",
                  letterSpacing: "-0.025em",
                }}
              >
                PADIC-Africa is a Top-Rated Conservation NGO
              </h2>

              <p
                className="mb-4"
                style={{
                  color: "#2c3d38",
                  fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)",
                  lineHeight: 1.55,
                  maxWidth: "500px",
                }}
              >
                PADIC-Africa is proud to maintain the highest standards of governance, registered under <strong>CAC/IT/NO 18919</strong>, accredited with <strong>SCUML / EFCC</strong>, and partnered with international grantmakers and the Cross River State Forestry Commission.
              </p>

              <div>
                <Link
                  to="/donate"
                  className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-sm transition-all"
                  style={{
                    backgroundColor: "#6CA121",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "50px",
                    padding: "12px 30px",
                    fontSize: "0.95rem",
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
                  <span>Donate with Confidence</span>
                  <span
                    className="ms-2 d-inline-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: "22px",
                      height: "22px",
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      color: "#ffffff",
                    }}
                  >
                    <iconify-icon icon="lucide:arrow-right" style={{ fontSize: "13px" }}></iconify-icon>
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Photographic Image */}
            <div className="col-12 col-lg-6 position-relative" style={{ minHeight: "360px", maxHeight: "480px", overflow: "hidden" }}>
              <img
                src="/assets/images/team/eco-guard-waterfall-patrol.jpg"
                alt="PADIC-Africa Community Eco-Guard patrolling a Cross River rainforest waterfall"
                className="w-100 h-100 object-fit-cover"
                style={{
                  minHeight: "360px",
                  objectPosition: "center 48%",
                  filter: "brightness(1.04) contrast(1.03)",
                }}
              />
            </div>

          </div>
        </div>

        {/* ========================================================
            BOTTOM 2-CARD GRID (Excluding Sea Otter Fund as requested)
            Card 1: 2026 Community Forest Summit (Teal Card #7dd3b6)
            Card 2: Ways to Get Involved (Sky Blue Card #a2d8f9)
           ======================================================== */}
        <div className="row g-4">
          
          {/* Card 1: 2026 Conservation Gathering / Community Summit (Teal #7dd3b6) */}
          <div className="col-12 col-md-6">
            <div
              className="rounded-4 overflow-hidden h-100 d-flex flex-column justify-content-between shadow-lg"
              style={{
                backgroundColor: "#7dd3b6", // WCN Seafoam Teal
                transition: "transform 0.25s ease",
              }}
            >
              {/* Card Photo */}
              <div style={{ height: "240px", overflow: "hidden" }}>
                <img
                  src="/assets/images/backgrounds/subhero-eco-guards-stream.jpg"
                  alt="Community Forest Conservation Assembly"
                  className="w-100 h-100 object-fit-cover"
                  style={{
                    objectPosition: "center 40%",
                    filter: "brightness(0.98)",
                    transition: "transform 0.4s ease",
                  }}
                />
              </div>

              {/* Card Body */}
              <div className="p-4 p-md-5 d-flex flex-column justify-content-between flex-grow-1 text-start">
                <div>
                  <h3
                    className="fw-bold mb-2"
                    style={{
                      color: "#10260e",
                      fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)",
                      lineHeight: 1.2,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    Community Forest Assemblies
                  </h3>
                  <p
                    className="mb-4"
                    style={{
                      color: "#2c3d38",
                      fontSize: "0.95rem",
                      lineHeight: 1.5,
                    }}
                  >
                    Join indigenous chiefs, customary Eco-Guard rangers, and conservation partners uniting to safeguard Cross River’s primary rainforest corridors.
                  </p>
                </div>

                <div>
                  <Link
                    to="/governance"
                    className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-sm"
                    style={{
                      backgroundColor: "#6CA121",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "50px",
                      padding: "10px 24px",
                      fontSize: "0.88rem",
                      fontWeight: 700,
                      letterSpacing: "0.01em",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                  >
                    <span>Explore Customary By-Laws</span>
                    <span
                      className="ms-2 d-inline-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "20px",
                        height: "20px",
                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                        color: "#ffffff",
                      }}
                    >
                      <iconify-icon icon="lucide:arrow-right" style={{ fontSize: "12px" }}></iconify-icon>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Ways to Get Involved (Sky Blue #a2d8f9) */}
          <div className="col-12 col-md-6">
            <div
              className="rounded-4 overflow-hidden h-100 d-flex flex-column justify-content-between shadow-lg"
              style={{
                backgroundColor: "#a2d8f9", // WCN Sky Blue
                transition: "transform 0.25s ease",
              }}
            >
              {/* Card Photo: Community Tree Nursery Tending */}
              <div style={{ height: "240px", overflow: "hidden" }}>
                <img
                  src="/assets/images/nursery/community-nursery-tending.jpg"
                  alt="Community tree nursery stewardship"
                  className="w-100 h-100 object-fit-cover"
                  style={{
                    filter: "brightness(0.95)",
                    transition: "transform 0.4s ease",
                  }}
                />
              </div>

              {/* Card Body */}
              <div className="p-4 p-md-5 d-flex flex-column justify-content-between flex-grow-1 text-start">
                <div>
                  <h3
                    className="fw-bold mb-2"
                    style={{
                      color: "#10260e",
                      fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)",
                      lineHeight: 1.2,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    Ways to Get Involved
                  </h3>
                  <p
                    className="mb-4"
                    style={{
                      color: "#2c3d38",
                      fontSize: "0.95rem",
                      lineHeight: 1.5,
                    }}
                  >
                    Opportunities to sponsor native hardwood nurseries, equip indigenous patrol units, and partner with grassroots rainforest guardians.
                  </p>
                </div>

                <div>
                  <Link
                    to="/approach"
                    className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-sm"
                    style={{
                      backgroundColor: "#6CA121",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "50px",
                      padding: "10px 24px",
                      fontSize: "0.88rem",
                      fontWeight: 700,
                      letterSpacing: "0.01em",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                  >
                    <span>Get Involved</span>
                    <span
                      className="ms-2 d-inline-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "20px",
                        height: "20px",
                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                        color: "#ffffff",
                      }}
                    >
                      <iconify-icon icon="lucide:arrow-right" style={{ fontSize: "12px" }}></iconify-icon>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
