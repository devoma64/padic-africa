import { Link } from "react-router-dom";
import { partnersData } from "../../data/partnersData";

export default function PartnersSection() {
  const brandGreen = "#6CA121";
  const brandGreenHover = "#5b891c";
  const topSponsors = partnersData.filter((p) => p.featured);
  const regularPartners = partnersData.filter((p) => !p.featured);

  return (
    <section
      className="partners bg-white"
      style={{
        paddingTop: "clamp(3rem, 5vw, 4.5rem)",
        paddingBottom: "clamp(3rem, 5vw, 4.5rem)",
      }}
    >
      <div className="container" style={{ maxWidth: "960px" }}>
        {/* Compact Two-Column Header matching Partners page */}
        <div className="row g-3 align-items-center mb-4 pb-2">
          <div className="col-12 col-md-5">
            <h2
              className="fw-bold text-uppercase mb-0"
              style={{
                fontFamily: "'Roboto', sans-serif",
                fontSize: "clamp(1.45rem, 2.4vw, 1.85rem)",
                fontWeight: 900,
                lineHeight: 1.18,
                color: "#000000",
              }}
            >
              <span className="d-block">SPONSORS</span>
              <span className="d-block">
                AND <span style={{ color: brandGreen }}>PARTNERS</span>
              </span>
            </h2>
          </div>

          <div className="col-12 col-md-7">
            <p
              className="mb-0"
              style={{
                fontFamily: "'Roboto', sans-serif",
                color: "#333333",
                fontSize: "0.93rem",
                lineHeight: 1.62,
              }}
            >
              Our sponsors and institutional partners empower community-elected Eco-Guards, native
              reforestation, and wildlife protection across Cross River State.
            </p>
          </div>
        </div>

        {/* Compact Top Sponsors Strip: Green Boots & Rainforest Rescue */}
        {topSponsors.length > 0 && (
          <div
            className="py-4 mb-4"
            style={{
              borderTop: "1px solid #e9eee8",
              borderBottom: "1px solid #e9eee8",
            }}
          >
            <div className="text-center mb-3">
              <span
                className="fw-bold text-uppercase"
                style={{ color: brandGreen, fontSize: "0.78rem", letterSpacing: "0.08em" }}
              >
                Top Sponsors &amp; Lead Partners
              </span>
            </div>

            <div className="d-flex flex-wrap align-items-center justify-content-center gap-4 gap-md-5">
              {topSponsors.map((sponsor) => (
                <Link
                  key={sponsor.name}
                  to="/partners"
                  className="d-inline-flex align-items-center gap-3 text-decoration-none px-3 py-2"
                >
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    title={`${sponsor.name} — ${sponsor.role}`}
                    className="img-fluid"
                    style={{
                      maxHeight: "82px",
                      maxWidth: "100px",
                      width: "auto",
                      objectFit: "contain",
                      transition: "transform 0.22s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                  <div className="text-start">
                    <div className="fw-bold" style={{ color: brandGreen, fontSize: "0.76rem" }}>
                      Lead Partner
                    </div>
                    <div
                      className="fw-bold"
                      style={{
                        color: "#000000",
                        fontSize: "1.12rem",
                        fontFamily: "'Roboto', sans-serif",
                      }}
                    >
                      {sponsor.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Balanced 5x2 Partner Logo Wall */}
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-5 g-3 g-md-4 align-items-center justify-content-center">
          {regularPartners.map((partner) => (
            <div
              key={partner.name}
              className="col d-flex align-items-center justify-content-center py-2"
            >
              <Link
                to="/partners"
                aria-label={partner.name}
                className="d-inline-flex align-items-center justify-content-center text-decoration-none"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  title={partner.name}
                  className="img-fluid"
                  style={{
                    maxHeight: "62px",
                    maxWidth: "145px",
                    width: "auto",
                    height: "auto",
                    objectFit: "contain",
                    transition: "transform 0.22s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.07)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </Link>
            </div>
          ))}
        </div>

        {/* Clean Link CTA to Full Partners Page */}
        <div className="text-center mt-4 pt-2">
          <Link
            to="/partners"
            className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
            style={{
              backgroundColor: brandGreen,
              border: "none",
              borderRadius: "6rem",
              padding: "0.7rem 1.75rem",
              fontFamily: "'Roboto', sans-serif",
              fontSize: "0.9rem",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brandGreenHover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brandGreen)}
          >
            <span>Explore All Partners</span>
            <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
          </Link>
        </div>
      </div>
    </section>
  );
}
