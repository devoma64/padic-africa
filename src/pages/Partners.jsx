import { Link } from "react-router-dom";
import { partnersData } from "../data/partnersData";

export default function Partners() {
  const brandGreen = "#6CA121";
  const brandGreenHover = "#5b891c";

  const topSponsors = partnersData.filter((p) => p.featured);
  const regularPartners = partnersData.filter((p) => !p.featured);

  return (
    <div className="bg-white">
      {/* 1. Full-Width Squared Photographic Banner (SMACON Sponsors & Partners Style) */}
      <section
        className="position-relative w-100 overflow-hidden d-flex align-items-center"
        style={{
          minHeight: "clamp(310px, 44vh, 420px)",
          paddingTop: "96px",
          paddingBottom: "48px",
          backgroundImage: "url('/assets/images/landscapes/afi-mountain-forest.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 42%",
          backgroundColor: "#10260e",
          borderRadius: "0px",
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background:
              "linear-gradient(90deg, rgba(10, 26, 9, 0.72) 0%, rgba(10, 26, 9, 0.42) 48%, rgba(10, 26, 9, 0.2) 100%)",
            zIndex: 1,
          }}
        ></div>

        <div className="container position-relative" style={{ maxWidth: "1140px", zIndex: 2 }}>
          <div
            style={{
              width: "58px",
              height: "7px",
              backgroundColor: brandGreen,
              marginBottom: "14px",
            }}
          ></div>

          <h1
            className="fw-bold text-uppercase mb-0"
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)",
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: "-0.015em",
            }}
          >
            <span className="d-block text-white">SPONSORS AND</span>
            <span className="d-block" style={{ color: "#9be15d" }}>
              PARTNERS
            </span>
          </h1>
        </div>
      </section>

      {/* 2. Centered Minimalist White Editorial Section & Logo Wall Grid */}
      <section
        className="bg-white"
        style={{
          paddingTop: "clamp(4rem, 7vw, 6rem)",
          paddingBottom: "clamp(4.5rem, 8vw, 6.5rem)",
        }}
      >
        <div className="container" style={{ maxWidth: "820px" }}>
          {/* Two-Column Header: Stacked Title Left + Compact Description Right */}
          <div className="row g-4 align-items-start mb-5 pb-2">
            <div className="col-12 col-md-5">
              <h2
                className="fw-bold text-uppercase mb-0"
                style={{
                  fontFamily: "'Roboto', sans-serif",
                  fontSize: "clamp(1.45rem, 2.3vw, 1.8rem)",
                  fontWeight: 900,
                  lineHeight: 1.2,
                  letterSpacing: "0.01em",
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
                  color: "#2c2c2c",
                  fontSize: "0.93rem",
                  lineHeight: 1.68,
                }}
              >
                Our sponsors and partners provide generous funding, technical collaboration, and
                institutional backing to support our rainforest protection, community Eco-Guards,
                and capacity-building programs across Cross River State. Our conservation impact is
                also strengthened by indigenous village councils and local forest stewards. We are
                incredibly grateful for their support.
              </p>
            </div>
          </div>

          {/* Top Sponsor Spotlight: Green Boots */}
          {topSponsors.length > 0 && (
            <div
              className="py-4 mb-5"
              style={{
                borderTop: "1px solid #e9eee8",
                borderBottom: "1px solid #e9eee8",
              }}
            >
              {topSponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
                  className="row g-4 align-items-center justify-content-center text-center text-md-start"
                >
                  <div className="col-12 col-md-4 d-flex justify-content-center">
                    <a
                      href={sponsor.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={sponsor.name}
                      className="d-inline-flex align-items-center justify-content-center text-decoration-none"
                    >
                      <img
                        src={sponsor.logo}
                        alt={sponsor.name}
                        title={`${sponsor.name} — ${sponsor.role}`}
                        className="img-fluid"
                        style={{
                          maxHeight: "128px",
                          width: "auto",
                          objectFit: "contain",
                          transition: "transform 0.22s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      />
                    </a>
                  </div>

                  <div className="col-12 col-md-8">
                    <div
                      className="fw-bold mb-1"
                      style={{
                        color: brandGreen,
                        fontSize: "0.84rem",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {sponsor.role}
                    </div>
                    <h3
                      className="fw-bold mb-2"
                      style={{
                        fontFamily: "'Roboto', sans-serif",
                        color: "#000000",
                        fontSize: "1.45rem",
                      }}
                    >
                      {sponsor.name}
                    </h3>
                    <p
                      className="mb-0"
                      style={{
                        color: "#3a3a3a",
                        fontSize: "0.93rem",
                        lineHeight: 1.65,
                      }}
                    >
                      As our lead conservation sponsor and partner, Green Boots directly empowers
                      PADIC-Africa’s frontline rainforest protection, community-elected Eco-Guard
                      patrols, and native reforestation initiatives across Cross River State.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Clean Pure-White Multi-Column Partner Logo Wall (5x2 Balanced Grid) */}
          <div className="row row-cols-2 row-cols-sm-3 row-cols-md-5 g-4 g-md-4 align-items-center justify-content-center pt-1">
            {regularPartners.map((partner) => {
              const isExternal = partner.url && partner.url.startsWith("http");
              const logoElement = (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  title={`${partner.name} — ${partner.focus}`}
                  className="img-fluid"
                  style={{
                    maxHeight: "74px",
                    maxWidth: "165px",
                    width: "auto",
                    height: "auto",
                    objectFit: "contain",
                    transition: "transform 0.22s ease, opacity 0.22s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.07)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
              );

              return (
                <div
                  key={partner.name}
                  className="col d-flex align-items-center justify-content-center py-2"
                >
                  {isExternal ? (
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={partner.name}
                      className="d-inline-flex align-items-center justify-content-center text-decoration-none"
                    >
                      {logoElement}
                    </a>
                  ) : (
                    <Link
                      to={partner.url || "/governance"}
                      aria-label={partner.name}
                      className="d-inline-flex align-items-center justify-content-center text-decoration-none"
                    >
                      {logoElement}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Subtle Bottom Partnership CTA */}
          <div
            className="text-center mt-5 pt-5"
            style={{ borderTop: "1px solid #ecefec" }}
          >
            <p
              className="mb-3 mx-auto"
              style={{
                color: "#4a4a4a",
                fontSize: "0.95rem",
                maxWidth: "560px",
                lineHeight: 1.6,
              }}
            >
              Interested in sponsoring frontline Eco-Guard patrols, native nurseries, or community
              conservation in Cross River State?
            </p>
            <Link
              to="/contact"
              className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
              style={{
                backgroundColor: brandGreen,
                border: "none",
                borderRadius: "6rem",
                padding: "0.8rem 2rem",
                fontFamily: "'Roboto', sans-serif",
                fontSize: "0.95rem",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brandGreenHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brandGreen)}
            >
              <span>Become a Partner</span>
              <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
