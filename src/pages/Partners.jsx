import { Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import { partnersData } from "../data/partnersData";

export default function Partners() {
  const brandGreen = "#6CA121";
  const brandGreenHover = "#5b891c";

  const topSponsors = partnersData.filter((p) => p.featured);
  const regularPartners = partnersData.filter((p) => !p.featured);

  return (
    <div className="bg-white">
      {/* 1. Full-Width Squared Photographic Banner */}
      <BannerInner
        titleTop="SPONSORS AND"
        titleAccent="PARTNERS"
      />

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

          {/* Top Sponsors & Lead Partners Spotlight: Green Boots & Rainforest Rescue */}
          {topSponsors.length > 0 && (
            <div
              className="py-4 mb-5"
              style={{
                borderTop: "1px solid #e9eee8",
                borderBottom: "1px solid #e9eee8",
              }}
            >
              <div className="text-center mb-4">
                <span
                  className="fw-bold text-uppercase"
                  style={{
                    color: brandGreen,
                    fontSize: "0.82rem",
                    letterSpacing: "0.08em",
                  }}
                >
                  Top Sponsors &amp; Lead Partners
                </span>
              </div>

              <div className="row row-cols-1 row-cols-md-2 g-4 align-items-stretch">
                {topSponsors.map((sponsor) => (
                  <div key={sponsor.name} className="col d-flex">
                    <div
                      className="w-100 p-4 text-center d-flex flex-column align-items-center justify-content-between"
                      style={{
                        backgroundColor: "#f8faf7",
                        border: "1px solid #e7eee5",
                        borderRadius: "6px",
                      }}
                    >
                      <div className="d-flex flex-column align-items-center">
                        <a
                          href={sponsor.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={sponsor.name}
                          className="d-inline-flex align-items-center justify-content-center text-decoration-none mb-3"
                          style={{ height: "120px" }}
                        >
                          <img
                            src={sponsor.logo}
                            alt={sponsor.name}
                            title={`${sponsor.name} — ${sponsor.role}`}
                            className="img-fluid"
                            style={{
                              maxHeight: "112px",
                              maxWidth: "160px",
                              width: "auto",
                              objectFit: "contain",
                              transition: "transform 0.22s ease",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
                            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                          />
                        </a>

                        <h3
                          className="fw-bold mb-2"
                          style={{
                            fontFamily: "'Roboto', sans-serif",
                            color: "#000000",
                            fontSize: "1.3rem",
                          }}
                        >
                          {sponsor.name}
                        </h3>
                        <p
                          className="mb-0"
                          style={{
                            color: "#3a3a3a",
                            fontSize: "0.9rem",
                            lineHeight: 1.62,
                          }}
                        >
                          {sponsor.description || sponsor.focus}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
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
