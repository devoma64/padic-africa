import { Link } from "react-router-dom";
import { landscapesData } from "../data/landscapesData";

export default function Landscapes() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const scrollToLandscapes = (e) => {
    e.preventDefault();
    const target = document.getElementById("protected-landscapes");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white overflow-hidden">
      {/* =====================================================================
          1. LANDSCAPES HERO SECTION
          Clean, straight-edged full-width rainforest hero banner
         ===================================================================== */}
      <section
        className="position-relative w-100 overflow-hidden"
        style={{
          minHeight: "clamp(420px, 64vh, 580px)",
          backgroundImage: "url('/assets/images/landscapes/afi-mountain-forest.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundColor: "#10260e",
          borderRadius: "0px",
        }}
      >
        {/* Atmospheric Dark Overlay */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 28, 10, 0.55) 0%, rgba(0, 0, 0, 0.35) 45%, rgba(11, 28, 10, 0.72) 100%)",
            zIndex: 1,
          }}
        ></div>

        {/* Hero Headline Block (Straight Squared Alignment) */}
        <div
          className="container position-relative d-flex flex-column justify-content-end"
          style={{
            minHeight: "clamp(420px, 64vh, 580px)",
            paddingTop: "130px",
            paddingBottom: "clamp(48px, 7vw, 84px)",
            maxWidth: "1140px",
            zIndex: 4,
          }}
        >
          <a
            href="#protected-landscapes"
            onClick={scrollToLandscapes}
            className="text-decoration-none d-inline-block"
            style={{
              maxWidth: "760px",
            }}
          >
            <span
              className="d-inline-block text-uppercase fw-semibold mb-2"
              style={{
                color: "rgba(255, 255, 255, 0.85)",
                fontSize: "0.85rem",
                letterSpacing: "0.1em",
              }}
            >
              Where We Work &bull; Cross River State, Nigeria
            </span>
            <h1
              className="text-white fw-bold mb-2"
              style={{
                fontFamily: slabFont,
                fontSize: "clamp(2rem, 4.4vw, 3.35rem)",
                lineHeight: 1.18,
                textShadow: "0 4px 20px rgba(0, 0, 0, 0.45)",
              }}
            >
              Cross River Rainforest Landscapes: Defending Nigeria’s Last Primary Canopy
            </h1>
            <span
              className="d-inline-flex align-items-center gap-2 fw-bold mt-2"
              style={{
                color: "#9be15d",
                fontSize: "1.12rem",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
              }}
            >
              <span>Explore our landscapes</span>
              <iconify-icon icon="lucide:arrow-right" className="fs-5"></iconify-icon>
            </span>
          </a>
        </div>
      </section>

      {/* =====================================================================
          2. GREEN BOOTS 2-COLUMN ORGANIC FEATURE CARDS (.news-list / .project-card.alt)
          Soft sage #eef3ec organic-curved cards with top imagery & leaf-green pill buttons
         ===================================================================== */}
      <section className="py-5" style={{ paddingTop: "2.5rem", paddingBottom: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4 align-items-stretch">
            {/* Feature Card 1 */}
            <div className="col-12 col-md-6 d-flex">
              <article
                className="w-100 d-flex flex-column overflow-hidden"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  boxShadow: "0 10px 30px rgba(16, 38, 14, 0.05)",
                }}
              >
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                  <img
                    src="/assets/images/portfolio/forest-management-patrol.jpg"
                    alt="Indigenous Eco-Guard patrols in Cross River primary forest"
                    className="w-100 h-100 object-fit-cover"
                    style={{ transition: "transform 0.45s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1 justify-content-between">
                  <div>
                    <h4
                      className="fw-bold mb-3"
                      style={{
                        fontFamily: slabFont,
                        color: gbEarth,
                        fontSize: "1.38rem",
                        lineHeight: 1.3,
                      }}
                    >
                      80,000+ Hectares of Indigenous Forest Corridors
                    </h4>
                    <p
                      className="mb-4"
                      style={{
                        color: "#3a3a3a",
                        fontSize: "0.98rem",
                        lineHeight: 1.65,
                      }}
                    >
                      Indigenous communities play a central role in protecting Nigeria’s last contiguous primary rainforests. Across Boki, Akamkpa, and Obubra, PADIC-Africa equips village custodians to defend wildlife pathways linking community forests with Cross River National Park.
                    </p>
                  </div>
                  <div>
                    <Link
                      to="/forest-management"
                      className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                      style={{
                        backgroundColor: gbGreen,
                        border: "none",
                        borderRadius: "6rem",
                        padding: "0.8rem 1.6rem",
                        fontFamily: slabFont,
                        fontSize: "0.95rem",
                        transition: "background-color 0.25s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                    >
                      <span>Learn more</span>
                      <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                    </Link>
                  </div>
                </div>
              </article>
            </div>

            {/* Feature Card 2 */}
            <div className="col-12 col-md-6 d-flex">
              <article
                className="w-100 d-flex flex-column overflow-hidden"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  boxShadow: "0 10px 30px rgba(16, 38, 14, 0.05)",
                }}
              >
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                  <img
                    src="/assets/images/nursery/community-nursery-tending.jpg"
                    alt="Community tree nursery tending native seedlings"
                    className="w-100 h-100 object-fit-cover"
                    style={{ transition: "transform 0.45s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1 justify-content-between">
                  <div>
                    <h4
                      className="fw-bold mb-3"
                      style={{
                        fontFamily: slabFont,
                        color: gbEarth,
                        fontSize: "1.38rem",
                        lineHeight: 1.3,
                      }}
                    >
                      Become a Cross River Rainforest Hero!
                    </h4>
                    <p
                      className="mb-4"
                      style={{
                        color: "#3a3a3a",
                        fontSize: "0.98rem",
                        lineHeight: 1.65,
                      }}
                    >
                      For over two decades we have stood alongside local forest communities to halt illegal logging, nurture 25,000+ native hardwood seedlings, and secure primate sanctuaries. Together with you, we can protect even more primary canopy.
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
                        padding: "0.8rem 1.6rem",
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

          {/* Quick Jump Anchors Bar */}
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-5 pt-2">
            {landscapesData.map((loc) => (
              <a
                key={loc.id}
                href={`#${loc.id}`}
                className="text-decoration-none fw-semibold px-3 py-2"
                style={{
                  backgroundColor: gbSage,
                  color: gbEarth,
                  borderRadius: "6rem",
                  fontSize: "0.86rem",
                  fontFamily: slabFont,
                  border: "1px solid rgba(108, 161, 33, 0.25)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = gbGreen;
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = gbSage;
                  e.currentTarget.style.color = gbEarth;
                }}
              >
                {loc.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. GREEN BOOTS ALTERNATING EDITORIAL SECTIONS (.txl-phr & .txr-phl)
          50/50 Text & Organic-Framed Photography with Captions & Pill CTAs
         ===================================================================== */}
      <div id="protected-landscapes" style={{ scrollMarginTop: "100px" }}>
        {landscapesData.map((item, idx) => {
          const isPhotoLeft = idx % 2 === 1;

          return (
            <section
              key={item.id}
              id={item.id}
              style={{
                padding: idx === 0 ? "4.5rem 0 4.5rem 0" : "2rem 0 5rem 0",
                scrollMarginTop: "110px",
              }}
            >
              <div className="container" style={{ maxWidth: "1140px" }}>
                <div className="row align-items-center g-4 g-lg-5">
                  {/* Text Column */}
                  <div
                    className={`col-12 col-lg-6 ${
                      isPhotoLeft ? "order-2 order-lg-2 ps-lg-4" : "order-2 order-lg-1 pe-lg-4"
                    }`}
                  >
                    <h3
                      className="fw-bold mb-3"
                      style={{
                        fontFamily: slabFont,
                        color: gbEarth,
                        fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                        lineHeight: 1.2,
                      }}
                    >
                      {item.name}
                    </h3>

                    <p
                      className="mb-3"
                      style={{
                        color: "#333333",
                        fontSize: "1.02rem",
                        lineHeight: 1.72,
                      }}
                    >
                      {item.description}
                    </p>

                    {/* Key Species & Field Focus */}
                    <div
                      className="mb-4 ps-3"
                      style={{
                        borderLeft: `2px solid ${gbGreen}`,
                      }}
                    >
                      <div className="mb-2">
                        <span
                          className="d-block text-uppercase fw-bold mb-1"
                          style={{ fontSize: "0.75rem", color: gbEarth, letterSpacing: "0.06em" }}
                        >
                          Key Flagship Species
                        </span>
                        <div className="d-flex flex-wrap gap-1">
                          {item.species.map((sp, spIdx) => (
                            <span
                              key={spIdx}
                              className="px-2 py-1 fw-medium"
                              style={{
                                backgroundColor: gbSage,
                                color: "#10260e",
                                borderRadius: "4px",
                                fontSize: "0.8rem",
                              }}
                            >
                              {sp}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="mb-0" style={{ fontSize: "0.88rem", color: "#5c4a42", lineHeight: 1.55 }}>
                        <strong>Field Action:</strong> {item.interventions}
                      </p>
                    </div>

                    {/* Green Boots Signature Pill Button */}
                    <Link
                      to={item.ctaLink}
                      className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                      style={{
                        backgroundColor: gbGreen,
                        border: "none",
                        borderRadius: "6rem",
                        padding: "0.85rem 1.75rem",
                        fontFamily: slabFont,
                        fontSize: "0.95rem",
                        transition: "background-color 0.25s ease, transform 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = gbGreenHover;
                        e.currentTarget.style.transform = "translateY(-1px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = gbGreen;
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      <span>{item.ctaLabel}</span>
                      <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                    </Link>
                  </div>

                  {/* Squared Framed Photo Column */}
                  <div
                    className={`col-12 col-lg-6 ${
                      isPhotoLeft ? "order-1 order-lg-1" : "order-1 order-lg-2"
                    }`}
                  >
                    <figure className="mb-0">
                      <div
                        className="overflow-hidden shadow-sm"
                        style={{
                          borderRadius: "4px",
                          aspectRatio: "4 / 3",
                          backgroundColor: gbSage,
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-100 h-100 object-fit-cover"
                          style={{
                            transition: "transform 0.5s ease",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        />
                      </div>
                      <figcaption
                        className="mt-2 ps-3"
                        style={{
                          fontSize: "0.84rem",
                          color: gbEarth,
                          borderLeft: `1px solid ${gbGreen}`,
                        }}
                      >
                        {item.caption} &mdash; <em>{item.hectares}</em>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* =====================================================================
          4. GREEN BOOTS ORGANIC LEAD & SUPPORT BOX (.donation-box)
          Soft sage #eef3ec organic card with #ffe607 yellow highlight emphasis
         ===================================================================== */}
      <section className="py-5 mb-5">
        <div className="container" style={{ maxWidth: "960px" }}>
          <div
            className="p-4 p-md-5 text-center"
            style={{
              backgroundColor: gbSage,
              borderRadius: "8px",
              boxShadow: "0 14px 36px rgba(16, 38, 14, 0.06)",
            }}
          >
            <h3
              className="fw-bold mb-3"
              style={{
                fontFamily: slabFont,
                color: gbEarth,
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
              }}
            >
              Become part of Cross River Rainforest Protection
            </h3>
            <p
              className="mx-auto mb-4"
              style={{
                fontFamily: slabFont,
                fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)",
                lineHeight: 1.65,
                color: "#2c2c2c",
                maxWidth: "740px",
              }}
            >
              Together with indigenous communities,{" "}
              <em
                style={{
                  fontStyle: "normal",
                  fontWeight: 600,
                }}
              >
                we safeguard over 80,000 hectares of primary canopy
              </em>{" "}
              connecting Cross River National Park and Cameroon’s wildlife corridors. Partner with our field teams on GIS mapping, boundary demarcation, and community conservation covenants.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link
                to="/contact"
                className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                style={{
                  backgroundColor: gbGreen,
                  border: "none",
                  borderRadius: "6rem",
                  padding: "0.9rem 2rem",
                  fontFamily: slabFont,
                  fontSize: "1rem",
                  transition: "background-color 0.25s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
              >
                <span>Partner with us</span>
                <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
              </Link>

              <Link
                to="/donate"
                className="btn fw-semibold d-inline-flex align-items-center gap-2 text-decoration-none"
                style={{
                  backgroundColor: "#ffffff",
                  color: gbEarth,
                  border: `2px solid ${gbGreen}`,
                  borderRadius: "6rem",
                  padding: "0.85rem 1.9rem",
                  fontFamily: slabFont,
                  fontSize: "1rem",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = gbGreen;
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#ffffff";
                  e.currentTarget.style.color = gbEarth;
                }}
              >
                <span>Support field patrols</span>
                <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
