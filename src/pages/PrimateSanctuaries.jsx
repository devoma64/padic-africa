import BannerInner from "../components/common/BannerInner";
import { Link } from "react-router-dom";

export default function PrimateSanctuaries() {
  const approaches = [
    {
      subtitle: "Sanctuary Consolidation",
      title: "Rhoko 20,000-Hectare Primary Rainforest",
      description:
        "Securing 20,000 hectares of primary tropical lowland rainforest in Rhoko Forest (Iko-Esai community) in partnership with the Critical Ecosystem Partnership Fund (CEPF) to safeguard endangered drills, chimpanzees, and pangolins.",
      icon: "lucide:shield-check"
    },
    {
      subtitle: "Bio-Monitoring Transects",
      title: "Camera Traps & Primate Population Census",
      description:
        "Community Eco-Guards and researchers walk standardized biological transects, recording GPS coordinates, vocalizations, nest counts, and camera-trap captures of critically endangered Cross River gorillas and Nigeria-Cameroon chimpanzees.",
      icon: "lucide:camera"
    },
    {
      subtitle: "Demarcated Corridors",
      title: "Afi-Mbe-Cross River Wildlife Corridor Linkage",
      description:
        "Protecting migration stepping stones between Afi Mountain Wildlife Sanctuary, Mbe Mountains, and the Okwangwo Division of Cross River National Park, preventing genetic isolation among endangered primates.",
      icon: "lucide:map-pin"
    },
    {
      subtitle: "Anti-Poaching Demilitarization",
      title: "Community Enforcement & Wire Snare Clearing",
      description:
        "Replacing militarized punitive tactics with community-elected Eco-Guard patrols that systematically sweep forest floors to dismantle commercial wire snares and surrender poaching equipment to traditional village rulers.",
      icon: "lucide:axe"
    }
  ];

  return (
    <>
      <BannerInner
        title="Primate Sanctuaries"
        breadcrumb="Saving Wildlife / Primate Sanctuaries"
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
              ENDANGERED SPECIES CORRIDOR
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
              Protecting Africa’s rarest primates through community-managed sanctuaries.
            </h1>

            <div className="row g-5 align-items-start pt-2">
              <div className="col-lg-7">
                <p className="fs-5 text-dark lh-base mb-4" style={{ fontWeight: 400, color: "#2B2B2B" }}>
                  Cross River State’s tropical rainforests represent a globally unique hotspot of primate endemism. Yet commercial timber cartels, expanding cocoa skids, and commercial bushmeat hunting have severely fragmented their evolutionary refugia.
                </p>
                <p className="fs-6 text-muted lh-base mb-4">
                  Flagship species like the drill monkey (<em>Mandrillus leucophaeus</em>), the Nigeria-Cameroon chimpanzee, and the Cross River gorilla face acute survival threats when forest corridors are severed.
                </p>
                <p className="fs-6 text-muted lh-base">
                  PADIC-Africa works alongside indigenous forest custodians, the Esai Conservation Organisation, and international grantmakers like CEPF to establish permanent community-patrolled wildlife refuges, ensuring that primate corridors remain unfragmented and free of wire snares.
                </p>
              </div>

              <div className="col-lg-5">
                {/* Impact Metric Box - SMACON Style */}
                <div
                  className="p-4 p-xl-5 rounded-3 text-white"
                  style={{ backgroundColor: "#072011", boxShadow: "0 10px 30px rgba(7,32,17,0.15)" }}
                >
                  <h4 className="fw-bold mb-4 text-uppercase fs-7 tracking-wider" style={{ color: "#EB6100" }}>
                    Wildlife Sanctuary Metrics
                  </h4>
                  <div className="d-flex flex-column gap-3">
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>20,000</span>
                      <strong className="fs-7 text-white d-block">Hectares Secured in Rhoko</strong>
                      <small className="text-white text-opacity-75 fs-8">Under community conservation covenant</small>
                    </div>
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>4</span>
                      <strong className="fs-7 text-white d-block">IUCN Red List Species Monitored</strong>
                      <small className="text-white text-opacity-75 fs-8">Drills, chimps, gorillas &amp; pangolins</small>
                    </div>
                    <div>
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>80%</span>
                      <strong className="fs-7 text-white d-block">Deforestation Incursion Drop</strong>
                      <small className="text-white text-opacity-75 fs-8">In participating community sanctuary zones</small>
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
                src="/assets/images/portfolio/portfolio-img-4.jpg"
                alt="Rhoko Forest Primate Sanctuary"
                className="w-100 object-fit-cover"
                style={{ height: "450px" }}
              />
              <div
                className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
              >
                <span className="fs-8 fw-medium">
                  <iconify-icon icon="lucide:map-pin" className="me-1" style={{ color: "#EB6100" }}></iconify-icon>
                  Rhoko Forest, Iko-Esai &mdash; Core Drill and Chimpanzee Primary Canopy Sanctuary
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
                Grassroots Stewardship of Africa's Primates
              </h2>
              <p className="text-muted fs-6" style={{ maxWidth: "760px", lineHeight: 1.7 }}>
                By aligning customary land tenure with modern bio-monitoring, we prove that indigenous communities are the most effective custodians of threatened primates.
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
                  Protect Primates
                </span>
                <h3 className="display-6 fw-bold font-sans text-white mb-2">
                  Support Field Bio-Monitoring &amp; Snare Patrols
                </h3>
                <p className="fs-6 text-white text-opacity-90 mb-0 lh-base">
                  Direct contributions fund camera traps, GPS patrol logs, and monthly stipends for indigenous Eco-Guards safeguarding Rhoko's drills and chimpanzees.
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
                  Donate to Primate Sanctuaries
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}