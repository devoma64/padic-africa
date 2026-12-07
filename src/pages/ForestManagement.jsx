import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { Link } from "react-router-dom";

export default function ForestManagement() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const approaches = [
    {
      title: "Predictive Monitoring & Rapid Alert Dispatch",
      description:
        "Combining seasonal weather forecasting, satellite thermal anomaly alerts, and community lookout towers across the Afi Mountain and Cross River National Park buffers to issue early-warning alerts to smallholder farmers before fires ignite.",
      icon: "lucide:bell-ring",
    },
    {
      title: "Eco-Guard Patrol Units & Firebreak Protection",
      description:
        "Equipping recruited local Forest Guardians across 16 communities with backpack water sprayers, fire swatters, uniform field kits, and GPS transceivers to patrol forest boundaries and establish wide protective green firebreaks.",
      icon: "lucide:shield-check",
    },
    {
      title: "Chainsaw Interdictions & Traditional Village Charters",
      description:
        "Operating under ratified village conservation by-laws, Eco-Guards peacefully interdict unauthorized commercial logging syndicates. Confiscated chainsaws are surrendered to traditional councils, triggering customary sanctions.",
      icon: "lucide:axe",
    },
    {
      title: "Restoration of Burned & Degraded Forest Edges",
      description:
        "Partnering with local women and youth groups to collect native seeds and cultivate indigenous tree nurseries, transplanting saplings into fire-scarred fringes to heal the tropical rainforest canopy.",
      icon: "lucide:sprout",
    },
  ];

  return (
    <div className="bg-white">
      <BannerInner
        title="Community-Led Forest Management & Wildfire Prevention"
        subtitle="Working alongside 16 indigenous village communities and Cross River National Park authorities to protect 80,000+ hectares of primary tropical rainforest."
        ctaLabel="Support Eco-Guard patrols"
        ctaTo="/donate"
        bgImage="/assets/images/portfolio/forest-management-patrol.jpg"
      />

      {/* Intro Split + Key Milestones */}
      <section className="py-5" style={{ paddingTop: "4rem", paddingBottom: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-7">
              <h2
                className="fw-bold mb-4"
                style={{
                  fontFamily: slabFont,
                  color: gbEarth,
                  fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)",
                  lineHeight: 1.2,
                }}
              >
                Replacing top-down enforcement with grassroots forest vigilance
              </h2>
              <p className="mb-3" style={{ fontSize: "1.05rem", lineHeight: 1.72, color: "#333333" }}>
                Longer dry seasons and rising temperatures turn routine agricultural burns into runaway wildfires on the steep slopes of the Afi Mountain Wildlife Sanctuary and Cross River National Park, threatening endangered wildlife and forest communities.
              </p>
              <p className="mb-3" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                Simultaneously, illegal commercial logging cartels exploit unchecked forest fringes, carving illegal skids and felling ancient primary hardwood species. Without community-led stewardship, these compounding threats fragment critical wildlife corridors for Cross River gorillas, drills, and chimpanzees.
              </p>
              <p className="mb-0" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                PADIC-Africa works alongside 16 indigenous village communities and park authorities to establish proactive fire defense, customary surveillance, and sustained livelihood alternatives.
              </p>
            </div>

            <div className="col-12 col-lg-5">
              <div
                className="p-4 p-xl-5"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  boxShadow: "0 10px 30px rgba(16, 38, 14, 0.05)",
                }}
              >
                <h3
                  className="fw-bold mb-4"
                  style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.35rem" }}
                >
                  Field Impact Summary
                </h3>
                <div className="d-flex flex-column gap-3">
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      0
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Wildfires in Monitored Sanctuary Zones
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Across 5 consecutive dry seasons in Afi buffer</small>
                  </div>
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      80,000+
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Hectares Under Protection
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Covered by active Eco-Guard patrol units</small>
                  </div>
                  <div>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      16
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Partner Forest Communities
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Across Cross River State Rainforest Belt</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Squared Field Photography Section */}
      <section className="py-4">
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4">
            <div className="col-12 col-md-6">
              <figure className="mb-0">
                <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                  <img
                    src="/assets/images/portfolio/forest-management-patrol.jpg"
                    alt="Community Eco-Guards on forest patrol"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <figcaption
                  className="mt-2 ps-3"
                  style={{ fontSize: "0.86rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                >
                  Afi Mountain Wildlife Sanctuary Buffer Zone &mdash; Community Eco-Guard Patrol Unit
                </figcaption>
              </figure>
            </div>
            <div className="col-12 col-md-6">
              <figure className="mb-0">
                <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                  <img
                    src="/assets/images/team/padic-eco-guards-elephant-monument.jpg"
                    alt="PADIC-Africa Eco-Guards at Cross River National Park"
                    className="w-100 h-100 object-fit-cover"
                    style={{ objectPosition: "center 25%" }}
                  />
                </div>
                <figcaption
                  className="mt-2 ps-3"
                  style={{ fontSize: "0.86rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                >
                  Joint forest protection assembly at Cross River National Park headquarters
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Four Strategic Pillars in Soft Sage Cards */}
      <section className="py-5" style={{ paddingTop: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="mb-5" style={{ maxWidth: "780px" }}>
            <h2
              className="fw-bold mb-3"
              style={{
                fontFamily: slabFont,
                color: gbEarth,
                fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                lineHeight: 1.2,
              }}
            >
              Comprehensive Community-Led Fire &amp; Canopy Defense
            </h2>
            <p className="mb-0" style={{ fontSize: "1.02rem", color: "#4a4a4a", lineHeight: 1.7 }}>
              Stopping forest devastation requires more than reactive fire extinguishing. We combine predictive early-warning tools, equipped grassroots responders, customary legal enforcement, and post-fire canopy reforestation.
            </p>
          </div>

          <div className="row g-4">
            {approaches.map((item, idx) => (
              <div key={idx} className="col-12 col-md-6 d-flex">
                <div
                  className="p-4 p-lg-5 w-100 d-flex flex-column justify-content-between"
                  style={{
                    backgroundColor: gbSage,
                    borderRadius: "6px",
                    borderLeft: `4px solid ${gbGreen}`,
                  }}
                >
                  <div>
                    <div
                      className="d-inline-flex align-items-center justify-content-center rounded-circle text-white mb-3"
                      style={{ width: "44px", height: "44px", backgroundColor: gbGreen }}
                    >
                      <iconify-icon icon={item.icon} className="fs-5"></iconify-icon>
                    </div>
                    <h3
                      className="fw-bold mb-3"
                      style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.28rem", lineHeight: 1.3 }}
                    >
                      {item.title}
                    </h3>
                    <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.97rem", lineHeight: 1.68 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <Link
              to="/landscapes"
              className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
              style={{
                backgroundColor: gbGreen,
                border: "none",
                borderRadius: "6rem",
                padding: "0.85rem 1.8rem",
                fontFamily: slabFont,
                fontSize: "0.95rem",
                transition: "background-color 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
            >
              <span>Explore protected landscapes</span>
              <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
            </Link>
          </div>
        </div>
      </section>

      <EditorialCallout
        title="Help Us Equip 50 More Community Forest Guardians"
        beforeHighlight="Your direct contribution supplies backpack water pumps, safety gear, GPS transceivers, and seasonal patrol stipends so "
        highlightText="indigenous Eco-Guards can defend Cross River’s primary canopy year-round"
        afterHighlight=" without commercial logging or dry-season wildfires."
        primaryLabel="Donate to Forest Defense"
        primaryTo="/donate"
        secondaryLabel="Partner With Us"
        secondaryTo="/contact"
      />
    </div>
  );
}
