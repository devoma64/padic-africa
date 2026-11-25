import BannerInner from "../components/common/BannerInner";
import { Link } from "react-router-dom";

export default function Governance() {
  const approaches = [
    {
      subtitle: "Customary Village Assemblies",
      title: "Ratified Zero-Deforestation By-Laws",
      description:
        "Conservation mandates are never imposed from the top down. We organize village-wide town halls where traditional rulers, elders, women leaders, and youth collectively ratify customary conservation by-laws governing land-use, buffer zones, and timber bans.",
      icon: "lucide:landmark"
    },
    {
      subtitle: "Participatory Mapping",
      title: "Community Boundary Demarcation & Zoning",
      description:
        "Combining indigenous historical territorial knowledge with modern GIS satellite mapping to establish legally binding spatial boundaries between agricultural farming zones and protected community primary rainforest reserves.",
      icon: "lucide:map"
    },
    {
      subtitle: "Legal Defense & Advocacy",
      title: "Court Representation & Indigenous Rights Protection",
      description:
        "When illegal logging syndicates attempt unauthorized incursions into community lands, PADIC-Africa provides institutional and legal defense—as proven in the historic defense securing 33,600 ha of New Ekuri community rainforest.",
      icon: "lucide:scale"
    },
    {
      subtitle: "Grassroots Institutions",
      title: "Autonomous Community Management Bodies",
      description:
        "Facilitating the democratic establishment and official registration of local conservation management bodies (such as the Esai Conservation Organisation in Rhoko), guaranteeing long-term community sovereignty.",
      icon: "lucide:shield-check"
    }
  ];

  return (
    <>
      <BannerInner
        title="Customary Governance"
        breadcrumb="Saving Wildlife / Customary Governance"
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
              INDIGENOUS SOVEREIGNTY &amp; ENVIRONMENTAL JUSTICE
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
              Upholding traditional land rights and community forest by-laws.
            </h1>

            <div className="row g-5 align-items-start pt-2">
              <div className="col-lg-7">
                <p className="fs-5 text-dark lh-base mb-4" style={{ fontWeight: 400, color: "#2B2B2B" }}>
                  For over two decades, PADIC-Africa has championed the fundamental premise that indigenous and forest-edge communities are the most legitimate, vigilant guardians of the rainforest when their customary tenure rights are formally respected and defended.
                </p>
                <p className="fs-6 text-muted lh-base mb-4">
                  Without customary legal backing, rural communities are frequently pressured by industrial logging cartels and predatory commercial interests seeking concessions over ancestral land.
                </p>
                <p className="fs-6 text-muted lh-base">
                  PADIC-Africa provides participatory cartography, democratic governance frameworks, and legal representation to ensure that village councils hold the undisputed sovereign power to protect their forests from commercial exploitation.
                </p>
              </div>

              <div className="col-lg-5">
                {/* Impact Metric Box - SMACON Style */}
                <div
                  className="p-4 p-xl-5 rounded-3 text-white"
                  style={{ backgroundColor: "#072011", boxShadow: "0 10px 30px rgba(7,32,17,0.15)" }}
                >
                  <h4 className="fw-bold mb-4 text-uppercase fs-7 tracking-wider" style={{ color: "#EB6100" }}>
                    Legal Defense Milestones
                  </h4>
                  <div className="d-flex flex-column gap-3">
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>33,600</span>
                      <strong className="fs-7 text-white d-block">Hectares Secured in New Ekuri</strong>
                      <small className="text-white text-opacity-75 fs-8">Through legal victory before the State Assembly</small>
                    </div>
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>16</span>
                      <strong className="fs-7 text-white d-block">Ratified Village By-Laws</strong>
                      <small className="text-white text-opacity-75 fs-8">Enforcing zero-deforestation mandates</small>
                    </div>
                    <div>
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>100%</span>
                      <strong className="fs-7 text-white d-block">Customary Sovereignty Preserved</strong>
                      <small className="text-white text-opacity-75 fs-8">No concessions granted without free prior consent</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Photograph Banner */}
          <div className="mb-5 pb-4">
            <div className="position-relative overflow-hidden rounded-2 shadow-sm" style={{ maxHeight: "480px" }}>
              <img
                src="/assets/images/portfolio/portfolio-img-2.jpg"
                alt="Community Traditional Council Assembly"
                className="w-100 object-fit-cover"
                style={{ height: "450px" }}
              />
              <div
                className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
              >
                <span className="fs-8 fw-medium">
                  <iconify-icon icon="lucide:map-pin" className="me-1" style={{ color: "#EB6100" }}></iconify-icon>
                  New Ekuri &mdash; Community Traditional Council and Chiefs Assembling for Forest Protection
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
                Institutional Sovereignty from the Ground Up
              </h2>
              <p className="text-muted fs-6" style={{ maxWidth: "760px", lineHeight: 1.7 }}>
                By establishing democratic village governance, we ensure that conservation agreements remain permanent, transparent, and impervious to external economic coercion.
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
                  Defend Indigenous Land
                </span>
                <h3 className="display-6 fw-bold font-sans text-white mb-2">
                  Support Customary Legal Defense Funds
                </h3>
                <p className="fs-6 text-white text-opacity-90 mb-0 lh-base">
                  Help us defend forest communities facing unauthorized land exploitation and support village assemblies across the Cross River Rainforest Belt.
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
                  Support Legal Defense
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}