import BannerInner from "../components/common/BannerInner";
import { Link } from "react-router-dom";
import { landscapesData } from "../data/landscapesData";

export default function Landscapes() {
  return (
    <>
      <BannerInner
        title="Landscapes"
        breadcrumb="Where We Work / Landscapes"
        bgImage="/assets/images/backgrounds/aboutus-banner.jpg"
      />

      <section className="py-5 py-lg-10 bg-white">
        <div className="container" style={{ maxWidth: "1140px" }}>
          {/* Header */}
          <div className="mb-5 pb-3">
            <span
              className="d-block fw-bold mb-2 text-uppercase"
              style={{ color: "#EB6100", fontSize: "0.95rem", letterSpacing: "0.06em" }}
            >
              WHERE WE WORK
            </span>
            <h1
              className="fw-bold text-dark font-sans mb-4"
              style={{
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                lineHeight: 1.2,
                maxWidth: "850px",
                letterSpacing: "-0.015em"
              }}
            >
              Primary tropical rainforest landscapes across Cross River State.
            </h1>
            <p className="fs-5 text-dark lh-base" style={{ maxWidth: "800px", color: "#2B2B2B" }}>
              Spanning over 80,000 hectares, PADIC-Africa partners with indigenous village custodians to secure contiguous rainforest canopy corridors, vital primate sanctuaries, and critical watersheds connecting Nigeria and Cameroon.
            </p>
          </div>

          {/* Landscapes List Styled with SMACON Overlap Architecture */}
          <div className="d-flex flex-column" style={{ gap: "clamp(4.5rem, 7vw, 7rem)" }}>
            {landscapesData.map((item) => (
              <div
                key={item.id}
                id={item.id}
                className="position-relative w-100"
                style={{ scrollMarginTop: "115px" }}
              >
                {/* Desktop Overlapping Pattern */}
                <div className="position-relative d-none d-lg-block" style={{ minHeight: "470px" }}>
                  <div
                    className="position-relative overflow-hidden"
                    style={{
                      marginLeft: "240px",
                      height: "470px",
                      backgroundColor: "#072011"
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-100 h-100 object-fit-cover"
                      style={{ filter: "brightness(0.92) contrast(1.05)" }}
                    />
                    <div
                      className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                      style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
                    >
                      <span className="fs-8 fw-medium">
                        <iconify-icon icon="lucide:map-pin" className="me-1" style={{ color: "#EB6100" }}></iconify-icon>
                        {item.location} &mdash; {item.hectares}
                      </span>
                    </div>
                  </div>

                  <div
                    className="position-absolute bg-white d-flex flex-column justify-content-center"
                    style={{
                      top: "28px",
                      left: "0",
                      width: "480px",
                      padding: "36px 42px 36px 0",
                      zIndex: 3
                    }}
                  >
                    <span
                      className="d-block text-dark fw-semibold mb-2"
                      style={{ fontSize: "0.85rem", letterSpacing: "0.02em" }}
                    >
                      {item.hectares} &bull; {item.location}
                    </span>

                    <h3
                      className="font-sans mb-3 text-capitalize"
                      style={{
                        color: "#EB6100",
                        fontSize: "clamp(2rem, 3.2vw, 2.7rem)",
                        fontWeight: 800,
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em"
                      }}
                    >
                      {item.name}
                    </h3>

                    <p
                      className="text-dark fs-6 mb-3"
                      style={{ fontSize: "0.95rem", lineHeight: 1.6, color: "#2C2C2C" }}
                    >
                      {item.description}
                    </p>

                    <div className="mb-3">
                      <strong className="fs-8 text-uppercase tracking-wider d-block mb-1" style={{ color: "#EB6100" }}>
                        Key Threatened Species:
                      </strong>
                      <div className="d-flex flex-wrap gap-1">
                        {item.species.slice(0, 3).map((sp, i) => (
                          <span key={i} className="badge bg-light text-dark border fs-8">
                            {sp}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Link
                        to="/forest-management"
                        className="btn fw-bold text-white text-capitalize d-inline-flex align-items-center justify-content-center text-decoration-none shadow-none"
                        style={{
                          backgroundColor: "#EB6100",
                          borderColor: "#EB6100",
                          borderRadius: "2px",
                          padding: "9px 22px",
                          fontSize: "0.9rem",
                          fontWeight: 600,
                          letterSpacing: "0.02em"
                        }}
                      >
                        Explore Protection Plan
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Mobile / Tablet View */}
                <div className="d-lg-none bg-white overflow-hidden">
                  <div className="position-relative mb-3" style={{ height: "240px" }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-100 h-100 object-fit-cover rounded-2"
                    />
                    <div className="position-absolute bottom-0 start-0 w-100 p-2 bg-dark bg-opacity-75 text-white fs-8">
                      {item.location}
                    </div>
                  </div>
                  <div>
                    <span className="d-block text-muted fw-semibold mb-1 fs-8">
                      {item.hectares}
                    </span>
                    <h3 className="font-sans mb-2" style={{ color: "#EB6100", fontSize: "1.8rem", fontWeight: 800 }}>
                      {item.name}
                    </h3>
                    <p className="text-muted fs-6 mb-3 lh-base">
                      {item.description}
                    </p>
                    <Link
                      to="/forest-management"
                      className="btn fw-bold text-white text-capitalize"
                      style={{
                        backgroundColor: "#EB6100",
                        borderColor: "#EB6100",
                        borderRadius: "2px",
                        padding: "8px 20px",
                        fontSize: "0.85rem"
                      }}
                    >
                      Explore Protection Plan
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Call to Action */}
          <div
            className="mt-5 p-4 p-lg-5 rounded-2 text-white"
            style={{ backgroundColor: "#072011" }}
          >
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="badge fw-bold text-dark text-uppercase px-3 py-1 mb-3" style={{ backgroundColor: "#EB6100" }}>
                  Defend Landscapes
                </span>
                <h3 className="display-6 fw-bold font-sans text-white mb-2">
                  Partner with Us to Protect Cross River’s High-Value Canopy
                </h3>
                <p className="fs-6 text-white text-opacity-90 mb-0 lh-base">
                  Connect with our field teams to support landscape-level GIS mapping, boundary demarcation, and community conservation covenants.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <Link
                  to="/contact"
                  className="btn fw-bold text-white text-uppercase px-4 py-3 text-decoration-none"
                  style={{
                    backgroundColor: "#EB6100",
                    borderRadius: "2px",
                    letterSpacing: "0.04em",
                    fontSize: "0.95rem"
                  }}
                >
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}