import { Link } from "react-router-dom";

export default function OneHundredPercentSection() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  return (
    <section
      className="bg-white w-100"
      style={{
        paddingTop: "clamp(3.5rem, 6vw, 5.5rem)",
        paddingBottom: "clamp(3.5rem, 6vw, 5rem)",
      }}
    >
      <div className="container" style={{ maxWidth: "1140px" }}>
        {/* Green Boots Editorial Lead Highlight Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "820px" }}>
          <h2
            className="fw-bold mb-3"
            style={{
              fontFamily: slabFont,
              color: "#000000",
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              lineHeight: 1.08,
            }}
          >
            100% Direct Rainforest Protection
          </h2>
          <p
            className="mb-0"
            style={{
              fontFamily: slabFont,
              fontSize: "clamp(1.08rem, 1.8vw, 1.35rem)",
              lineHeight: 1.6,
              color: "#2c2c2c",
            }}
          >
            <em
              style={{
                fontStyle: "normal",
                fontWeight: 600,
              }}
            >
              100% of every designated dollar goes to protecting the forest and wildlife
            </em>{" "}
            through community-elected Eco-Guards, native nurseries, and village stewardship across Cross River State.
          </p>
        </div>

        {/* Green Boots 2-Column Feature Cards (.news-list / .project-card) */}
        <div className="row g-4 align-items-stretch">
          {/* Card 1: Our 100% Direct Conservation Model */}
          <div className="col-12 col-md-6 d-flex">
            <article
              className="w-100 d-flex flex-column overflow-hidden"
              style={{
                backgroundColor: gbSage,
                borderRadius: "6px",
                boxShadow: "0 10px 28px rgba(16, 38, 14, 0.05)",
              }}
            >
              <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                <img
                  src="/assets/images/portfolio/forest-management-patrol.jpg"
                  alt="Indigenous Eco-Guard patrols protecting primary Cross River rainforest"
                  className="w-100 h-100 object-fit-cover"
                  style={{ transition: "transform 0.45s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>

              <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1 justify-content-between">
                <div>
                  <h3
                    className="fw-bold mb-3"
                    style={{
                      fontFamily: slabFont,
                      color: gbEarth,
                      fontSize: "1.4rem",
                      lineHeight: 1.3,
                    }}
                  >
                    Indigenous Stewardship Protecting 80,000+ Hectares
                  </h3>
                  <p
                    className="mb-4"
                    style={{
                      color: "#3a3a3a",
                      fontSize: "0.98rem",
                      lineHeight: 1.68,
                    }}
                  >
                    Indigenous communities play a central role in protecting Nigeria’s last primary rainforests. Together with Cross River National Park and 16 village councils, PADIC-Africa equips local Eco-Guards to halt illegal logging, clear wire snares, and protect endangered primates.
                  </p>
                </div>

                <div>
                  <Link
                    to="/approach"
                    className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                    style={{
                      backgroundColor: gbGreen,
                      border: "none",
                      borderRadius: "6rem",
                      padding: "0.8rem 1.7rem",
                      fontFamily: slabFont,
                      fontSize: "0.95rem",
                      transition: "background-color 0.25s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                  >
                    <span>See How</span>
                    <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Card 2: Become a Rainforest Hero / Donate Now */}
          <div className="col-12 col-md-6 d-flex">
            <article
              className="w-100 d-flex flex-column overflow-hidden"
              style={{
                backgroundColor: gbSage,
                borderRadius: "6px",
                boxShadow: "0 10px 28px rgba(16, 38, 14, 0.05)",
              }}
            >
              <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                <img
                  src="/assets/images/nursery/community-nursery-tending.jpg"
                  alt="Community forest stewards nurturing indigenous hardwood tree seedlings"
                  className="w-100 h-100 object-fit-cover"
                  style={{ transition: "transform 0.45s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>

              <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1 justify-content-between">
                <div>
                  <h3
                    className="fw-bold mb-3"
                    style={{
                      fontFamily: slabFont,
                      color: gbEarth,
                      fontSize: "1.4rem",
                      lineHeight: 1.3,
                    }}
                  >
                    Become a Rainforest Hero!
                  </h3>
                  <p
                    className="mb-4"
                    style={{
                      color: "#3a3a3a",
                      fontSize: "0.98rem",
                      lineHeight: 1.68,
                    }}
                  >
                    We have been campaigning for rainforest conservation in Cross River State for over two decades! Together with you, we can equip more community rangers, plant 25,000+ native hardwood seedlings, and secure vital wildlife corridors. Support our work with your donation!
                  </p>
                </div>

                <div>
                  <Link
                    to="/donate"
                    className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                    style={{
                      backgroundColor: gbGreen,
                      border: "none",
                      borderRadius: "6rem",
                      padding: "0.8rem 1.7rem",
                      fontFamily: slabFont,
                      fontSize: "0.95rem",
                      transition: "background-color 0.25s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                  >
                    <span>Donate now!</span>
                    <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Centered Secondary Pill CTA matching Green Boots (.news-list .col-1 button) */}
        <div className="text-center mt-5">
          <Link
            to="/landscapes"
            className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
            style={{
              backgroundColor: gbGreen,
              border: "none",
              borderRadius: "6rem",
              padding: "0.85rem 2rem",
              fontFamily: slabFont,
              fontSize: "0.98rem",
              transition: "background-color 0.25s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
          >
            <span>Explore our protected landscapes</span>
            <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
          </Link>
        </div>
      </div>
    </section>
  );
}
