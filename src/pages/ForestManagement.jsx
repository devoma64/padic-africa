import BannerInner from "../components/common/BannerInner";
import { Link } from "react-router-dom";

export default function ForestManagement() {
  const approaches = [
    {
      subtitle: "Risk Management & Early Warning",
      title: "Predictive Monitoring & Rapid Alert Dispatch",
      description:
        "Combining seasonal weather forecasting, satellite thermal anomaly alerts, and community lookout towers across the Afi Mountain and Cross River National Park buffers to issue early-warning alerts to smallholder farmers before fires ignite.",
      icon: "lucide:bell-ring"
    },
    {
      subtitle: "Frontline Community Teams",
      title: "Eco-Guard Patrol Units & Firebreak Protection",
      description:
        "Equipping recruited local Forest Guardians across 16 communities with backpack water sprayers, fire swatters, uniform field kits, and GPS transceivers to patrol forest boundaries and establish wide protective green firebreaks.",
      icon: "lucide:shield-check"
    },
    {
      subtitle: "Customary Law Enforcement",
      title: "Chainsaw Interdictions & Traditional Village Charters",
      description:
        "Operating under ratified village conservation by-laws, Eco-Guards peacefully interdict unauthorized commercial logging syndicates. Confiscated chainsaws are surrendered to traditional councils, triggering customary sanctions.",
      icon: "lucide:axe"
    },
    {
      subtitle: "Canopy Regeneration",
      title: "Restoration of Burned & Degraded Forest Edges",
      description:
        "Partnering with local women and youth groups to collect native seeds and cultivate indigenous tree nurseries, transplanting saplings into fire-scarred fringes to heal the tropical rainforest canopy.",
      icon: "lucide:sprout"
    }
  ];

  return (
    <>
      <BannerInner
        title="Forest Management"
        breadcrumb="Saving Wildlife / Forest Management"
        bgImage="/assets/images/backgrounds/aboutus-banner.jpg"
      />

      <section className="py-5 py-lg-10 bg-white">
        <div className="container" style={{ maxWidth: "1140px" }}>
          {/* SMACON Top Headline & Problem Statement */}
          <div className="mb-5 pb-3">
            <span
              className="d-block fw-bold mb-2 text-uppercase"
              style={{ color: "#EB6100", fontSize: "0.95rem", letterSpacing: "0.06em" }}
            >
              CLIMATE &amp; FIRE RESILIENCE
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
              Community-led forest protection and wildfire prevention in Cross River State.
            </h1>

            <div className="row g-5 align-items-start pt-2">
              <div className="col-lg-7">
                <p className="fs-5 text-dark lh-base mb-4" style={{ fontWeight: 400, color: "#2B2B2B" }}>
                  Longer dry seasons and rising temperatures turn routine agricultural burns into runaway wildfires on the steep slopes of the Afi Mountain Wildlife Sanctuary and Cross River National Park, threatening endangered wildlife and forest communities.
                </p>
                <p className="fs-6 text-muted lh-base mb-4">
                  Simultaneously, illegal commercial logging cartels exploit unchecked forest fringes, carving illegal skids and felling ancient primary hardwood species. Without community-led stewardship, these compounding threats fragment critical wildlife corridors for Cross River gorillas, drills, and chimpanzees.
                </p>
                <p className="fs-6 text-muted lh-base">
                  PADIC-Africa works alongside 16 indigenous village communities and park authorities to replace top-down militarization with grassroots forest vigilance, establishing proactive fire defense, customary surveillance, and sustained livelihood alternatives.
                </p>
              </div>

              <div className="col-lg-5">
                {/* Impact Metric Box - SMACON Style */}
                <div
                  className="p-4 p-xl-5 rounded-3 text-white"
                  style={{ backgroundColor: "#072011", boxShadow: "0 10px 30px rgba(7,32,17,0.15)" }}
                >
                  <h4 className="fw-bold mb-4 text-uppercase fs-7 tracking-wider" style={{ color: "#EB6100" }}>
                    Field Impact Summary
                  </h4>
                  <div className="d-flex flex-column gap-3">
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>0</span>
                      <strong className="fs-7 text-white d-block">Wildfires in Monitored Sanctuary Zones</strong>
                      <small className="text-white text-opacity-75 fs-8">Across 5 consecutive dry seasons in Afi buffer</small>
                    </div>
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>80,000+</span>
                      <strong className="fs-7 text-white d-block">Hectares Under Protection</strong>
                      <small className="text-white text-opacity-75 fs-8">Covered by active Eco-Guard patrol units</small>
                    </div>
                    <div>
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>16</span>
                      <strong className="fs-7 text-white d-block">Partner Forest Communities</strong>
                      <small className="text-white text-opacity-75 fs-8">In Cross River State Rainforest Belt</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Landscape Photograph - SMACON Wildfire Banner Style */}
          <div className="mb-5 pb-4">
            <div className="position-relative overflow-hidden rounded-2 shadow-sm" style={{ maxHeight: "480px" }}>
              <img
                src="/assets/images/portfolio/forest-management-patrol.jpg"
                alt="Community Eco-Guards and Forest Management Team"
                className="w-100 object-fit-cover"
                style={{ height: "450px" }}
              />
              <div
                className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
              >
                <span className="fs-8 fw-medium">
                  <iconify-icon icon="lucide:map-pin" className="me-1" style={{ color: "#EB6100" }}></iconify-icon>
                  Afi Mountain Wildlife Sanctuary Buffer Zone &mdash; Community Eco-Guard Forest Patrol Team
                </span>
              </div>
            </div>
          </div>

          {/* OUR APPROACH Section - SMACON Multi-Pillar Architecture */}
          <div className="my-5 pt-3">
            <div className="mb-5">
              <span
                className="d-block fw-bold mb-2 text-uppercase"
                style={{ color: "#EB6100", fontSize: "0.95rem", letterSpacing: "0.06em" }}
              >
                OUR APPROACH
              </span>
              <h2
                className="fw-bold text-dark font-sans mb-3"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", letterSpacing: "-0.015em" }}
              >
                Comprehensive Community-Led Fire &amp; Canopy Defense
              </h2>
              <p className="text-muted fs-6" style={{ maxWidth: "760px", lineHeight: 1.7 }}>
                Stopping forest devastation requires more than reactive fire extinguishing. We combine predictive early-warning tools, equipped grassroots responders, customary legal enforcement, and post-fire canopy reforestation.
              </p>
            </div>

            <div className="row g-4">
              {approaches.map((item, idx) => (
                <div key={idx} className="col-md-6">
                  <div
                    className="p-4 p-xl-5 bg-light rounded-2 h-100 border-start border-4"
                    style={{ borderColor: "#EB6100" }}
                  >
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span
                        className="rounded-circle d-flex align-items-center justify-content-center text-white"
                        style={{ width: "42px", height: "42px", backgroundColor: "#EB6100" }}
                      >
                        <iconify-icon icon={item.icon} className="fs-5"></iconify-icon>
                      </span>
                      <span className="text-uppercase fw-bold fs-8 tracking-wider" style={{ color: "#EB6100" }}>
                        {item.subtitle}
                      </span>
                    </div>
                    <h3 className="fw-bold text-dark font-sans fs-5 mb-3">{item.title}</h3>
                    <p className="text-muted fs-6 mb-0 lh-base">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action Box - Clean SMACON Theme */}
          <div
            className="mt-5 p-4 p-lg-5 rounded-2 text-white"
            style={{ backgroundColor: "#072011" }}
          >
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="badge fw-bold text-dark text-uppercase px-3 py-1 mb-3" style={{ backgroundColor: "#EB6100" }}>
                  Support Frontline Forest Defenders
                </span>
                <h3 className="display-6 fw-bold font-sans text-white mb-2">
                  Help Us Equip 50 More Community Forest Guardians
                </h3>
                <p className="fs-6 text-white text-opacity-90 mb-0 lh-base">
                  Your direct contribution supplies backpack water pumps, safety gear, GPS transceivers, and seasonal patrol stipends to protect Cross River's ancient primary canopy.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <Link
                  to="/donate"
                  className="btn fw-bold text-white text-uppercase px-4 py-3 text-decoration-none"
                  style={{
                    backgroundColor: "#EB6100",
                    borderRadius: "2px",
                    letterSpacing: "0.04em",
                    fontSize: "0.95rem"
                  }}
                >
                  Donate to Forest Defense
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
