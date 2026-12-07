import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";

export default function PrimateSanctuaries() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const flagshipSpecies = [
    {
      name: "Cross River Gorilla",
      latin: "Gorilla gorilla diehli",
      image: "/assets/images/wildlife/cross-river-gorilla.jpg",
      note: "Fewer than 300 individuals remain globally across the Afi–Mbe–Cross River highlands.",
    },
    {
      name: "Drill Monkey",
      latin: "Mandrillus leucophaeus",
      image: "/assets/images/wildlife/drill-monkey.jpg",
      note: "One of Africa’s rarest primates, thriving inside the 20,000-hectare Rhoko sanctuary.",
    },
    {
      name: "Nigeria-Cameroon Chimpanzee",
      latin: "Pan troglodytes ellioti",
      image: "/assets/images/wildlife/nigeria-cameroon-chimpanzee.jpg",
      note: "The most threatened chimpanzee subspecies on Earth, safeguarded by community patrols.",
    },
  ];

  const approaches = [
    {
      title: "Rhoko 20,000-Hectare Primary Rainforest",
      description:
        "Securing 20,000 hectares of primary tropical lowland rainforest in Rhoko Forest (Iko-Esai community) in partnership with the Critical Ecosystem Partnership Fund (CEPF) to safeguard endangered drills, chimpanzees, and pangolins.",
      icon: "lucide:shield-check",
    },
    {
      title: "Camera Traps & Primate Population Census",
      description:
        "Community Eco-Guards and researchers walk standardized biological transects, recording GPS coordinates, vocalizations, nest counts, and camera-trap captures of critically endangered Cross River gorillas and Nigeria-Cameroon chimpanzees.",
      icon: "lucide:camera",
    },
    {
      title: "Afi–Mbe–Cross River Wildlife Corridor Linkage",
      description:
        "Protecting migration stepping stones between Afi Mountain Wildlife Sanctuary, Mbe Mountains, and the Okwangwo Division of Cross River National Park, preventing genetic isolation among endangered primates.",
      icon: "lucide:map-pin",
    },
    {
      title: "Community Enforcement & Wire Snare Clearing",
      description:
        "Replacing militarized punitive tactics with community-elected Eco-Guard patrols that systematically sweep forest floors to dismantle commercial wire snares and surrender poaching equipment to traditional village rulers.",
      icon: "lucide:axe",
    },
  ];

  return (
    <div className="bg-white">
      <BannerInner
        title="Primate Corridors & Community Sanctuaries"
        subtitle="Protecting Africa’s rarest primates—Cross River gorillas, drill monkeys, and Nigeria-Cameroon chimpanzees—through grassroots sanctuaries."
        ctaLabel="Support primate protection"
        ctaTo="/donate"
        bgImage="/assets/images/wildlife/cross-river-gorilla.jpg"
      />

      {/* Narrative + Sanctuary Metrics */}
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
                Safeguarding West Africa’s evolutionary primate refugia
              </h2>
              <p className="mb-3" style={{ fontSize: "1.05rem", lineHeight: 1.72, color: "#333333" }}>
                Cross River State’s tropical rainforests represent a globally unique hotspot of primate endemism. Yet commercial timber cartels, expanding cocoa skids, and commercial bushmeat hunting have severely fragmented their evolutionary refugia.
              </p>
              <p className="mb-3" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                Flagship species like the drill monkey (<em>Mandrillus leucophaeus</em>), the Nigeria-Cameroon chimpanzee, and the Cross River gorilla face acute survival threats when forest corridors are severed.
              </p>
              <p className="mb-0" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                PADIC-Africa works alongside indigenous forest custodians, the Esai Conservation Organisation, Cross River National Park, and international grantmakers like CEPF to establish permanent community-patrolled wildlife refuges.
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
                  Wildlife Sanctuary Metrics
                </h3>
                <div className="d-flex flex-column gap-3">
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      20,000 ha
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Secured in Rhoko Forest
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Under community conservation covenant</small>
                  </div>
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      4+
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      IUCN Red List Species Monitored
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Gorillas, drills, chimpanzees &amp; pangolins</small>
                  </div>
                  <div>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      80%
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Deforestation Incursion Drop
                    </strong>
                    <small style={{ color: "#5c4a42" }}>In participating community sanctuary zones</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Primates 3-Column Squared Gallery */}
      <section className="py-4">
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4">
            {flagshipSpecies.map((sp, idx) => (
              <div key={idx} className="col-12 col-md-4 d-flex">
                <article
                  className="w-100 d-flex flex-column overflow-hidden"
                  style={{ backgroundColor: gbSage, borderRadius: "6px" }}
                >
                  <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                    <img src={sp.image} alt={sp.name} className="w-100 h-100 object-fit-cover" />
                  </div>
                  <div className="p-4">
                    <h4 className="fw-bold mb-1" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.2rem" }}>
                      {sp.name}
                    </h4>
                    <em className="d-block mb-2" style={{ color: gbGreen, fontSize: "0.85rem" }}>
                      {sp.latin}
                    </em>
                    <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.93rem", lineHeight: 1.58 }}>
                      {sp.note}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Strategic Pillars */}
      <section className="py-5">
        <div className="container" style={{ maxWidth: "1140px" }}>
          <h2
            className="fw-bold mb-4"
            style={{
              fontFamily: slabFont,
              color: gbEarth,
              fontSize: "clamp(1.7rem, 3vw, 2.25rem)",
            }}
          >
            Grassroots Stewardship of Africa’s Primates
          </h2>
          <div className="row g-4">
            {approaches.map((item, idx) => (
              <div key={idx} className="col-12 col-md-6 d-flex">
                <div
                  className="p-4 p-lg-5 w-100"
                  style={{
                    backgroundColor: gbSage,
                    borderRadius: "6px",
                    borderLeft: `4px solid ${gbGreen}`,
                  }}
                >
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle text-white mb-3"
                    style={{ width: "44px", height: "44px", backgroundColor: gbGreen }}
                  >
                    <iconify-icon icon={item.icon} className="fs-5"></iconify-icon>
                  </div>
                  <h3 className="fw-bold mb-3" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.25rem" }}>
                    {item.title}
                  </h3>
                  <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.97rem", lineHeight: 1.68 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialCallout
        title="Support Field Bio-Monitoring & Snare Patrols"
        beforeHighlight="Direct contributions fund camera traps, GPS transect logs, and monthly stipends for "
        highlightText="indigenous Eco-Guards safeguarding Cross River’s gorillas, drills, and chimpanzees"
        afterHighlight=" across unfragmented primary forest corridors."
        primaryLabel="Donate to Primate Sanctuaries"
        primaryTo="/donate"
        secondaryLabel="Read Rhoko Success Story"
        secondaryTo="/our-success-story"
      />
    </div>
  );
}
