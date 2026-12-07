import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";

export default function ForestRestoration() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const nurserySpecies = [
    {
      name: "Ebony (Diospyros crassiflora)",
      image: "/assets/images/nursery/nursery-ebony.jpg",
      caption: "Slow-growing high-canopy indigenous hardwood propagated in shaded village beds.",
    },
    {
      name: "Bush Mango (Irvingia gabonensis)",
      image: "/assets/images/nursery/nursery-dry-season-bush-mango.jpg",
      caption: "High-value indigenous fruit and canopy tree cultivated for agroforestry livelihoods.",
    },
    {
      name: "Black Afara (Terminalia ivorensis)",
      image: "/assets/images/nursery/nursery-black-afara.jpg",
      caption: "Fast-establishing native timber species sealing degraded corridor boundaries.",
    },
    {
      name: "Cida & Gamaline Native Beds",
      image: "/assets/images/nursery/nursery-cida.jpg",
      caption: "Indigenous multi-species cover restoring soil vitality and avian nesting habitats.",
    },
  ];

  const approaches = [
    {
      title: "Wild Seed Harvesting & Germination",
      description:
        "Gathering and germinating wild-collected seeds of native Afrotropical hardwood species—notably Irvingia gabonensis (bush mango), African mahogany (Khaya grandifoliola), and ebony (Diospyros crassiflora)—to restore high-value canopy species.",
      icon: "lucide:sprout",
    },
    {
      title: "Village-Managed Shaded Nurseries",
      description:
        "Establishing community seedling nurseries staffed by rural women associations and youth cooperatives. Participants receive stipends, technical training in nursery shade management, potting substrates, and germination bags.",
      icon: "lucide:users",
    },
    {
      title: "Healing Fragmented Animal Corridors",
      description:
        "Transplanting mature seedlings into fire-scarred edges, abandoned logging skids, and agricultural buffer margins. Reconnecting severed forest fragments creates contiguous biological transit corridors for primates and hornbills.",
      icon: "lucide:trees",
    },
    {
      title: "Customary Village Charters & By-Laws",
      description:
        "Supported by GEF-SGP and UNDP, communities enact customary conservation charters that legally protect newly replanted forest enclaves from slash-and-burn farming and commercial timber clearing.",
      icon: "lucide:landmark",
    },
  ];

  return (
    <div className="bg-white">
      <BannerInner
        title="Forest Restoration & Indigenous Tree Nurseries"
        subtitle="Cultivating 25,000+ native hardwood seedlings through community-managed shaded nurseries to reconnect fragmented rainforest corridors."
        ctaLabel="Sponsor native seedlings"
        ctaTo="/donate"
        bgImage="/assets/images/portfolio/forest-restoration-canopy.jpg"
      />

      {/* Narrative + Milestones */}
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
                100% indigenous hardwood canopy regeneration
              </h2>
              <p className="mb-3" style={{ fontSize: "1.05rem", lineHeight: 1.72, color: "#333333" }}>
                Forest destruction does not merely fell trees; it shatters biological corridors that endangered primates, elephants, and hornbills rely upon for seasonal migration and feeding across Cross River State.
              </p>
              <p className="mb-3" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                Commercial monoculture plantations (such as oil palm and rubber) fail to support native biodiversity while stripping indigenous communities of customary harvesting rights. In contrast, PADIC-Africa champions 100% indigenous hardwood restoration.
              </p>
              <p className="mb-0" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                Supported by the Global Environment Facility Small Grants Programme (GEF-SGP) and UNDP, our community-managed tree nurseries in Edondon and the Afi buffer empower rural women and youth to collect wild germplasm, propagate native seedlings, and enrich degraded forest boundaries.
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
                  Restoration Milestones
                </h3>
                <div className="d-flex flex-column gap-3">
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      25,000+
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Native Trees Raised &amp; Planted
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Mahogany, ebony, bush mango &amp; black afara</small>
                  </div>
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      5
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Active Community Nurseries
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Managed by local women and youth cooperatives</small>
                  </div>
                  <div>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      85%+
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Seedling Survival Rate
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Rooted in GEF-SGP &amp; UNDP village ownership</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Squared Field Operation Photos */}
      <section className="py-4">
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4">
            <div className="col-12 col-md-6">
              <article
                className="h-100 d-flex flex-column overflow-hidden"
                style={{ backgroundColor: gbSage, borderRadius: "6px" }}
              >
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                  <img
                    src="/assets/images/nursery/community-nursery-tending.jpg"
                    alt="Community Steward Tending Indigenous Tree Seedlings"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="fw-bold mb-2" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.25rem" }}>
                    Community-Managed Shaded Nurseries
                  </h4>
                  <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    Local stewards tending thousands of native hardwood seedlings under protective palm-thatch shade across Edondon and Afi buffer villages.
                  </p>
                </div>
              </article>
            </div>

            <div className="col-12 col-md-6">
              <article
                className="h-100 d-flex flex-column overflow-hidden"
                style={{ backgroundColor: gbSage, borderRadius: "6px" }}
              >
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                  <img
                    src="/assets/images/nursery/seedlings-distribution-truck.jpg"
                    alt="Field Truck Transporting Indigenous Seedlings"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="fw-bold mb-2" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.25rem" }}>
                    Seedling Distribution &amp; Corridor Replanting
                  </h4>
                  <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    4x4 field patrol vehicles transporting potted native saplings directly to degraded rainforest margins for seasonal enrichment planting.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Squared Nursery Species Grid */}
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
            Indigenous Hardwood Species Cultivated in Our Nurseries
          </h2>
          <div className="row g-4">
            {nurserySpecies.map((sp, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-lg-3">
                <figure className="mb-0 h-100 d-flex flex-column">
                  <div className="overflow-hidden shadow-sm mb-2" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                    <img src={sp.image} alt={sp.name} className="w-100 h-100 object-fit-cover" />
                  </div>
                  <figcaption className="ps-2" style={{ borderLeft: `2px solid ${gbGreen}` }}>
                    <strong className="d-block mb-1" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "0.95rem" }}>
                      {sp.name}
                    </strong>
                    <span className="d-block" style={{ color: "#4a4a4a", fontSize: "0.84rem", lineHeight: 1.5 }}>
                      {sp.caption}
                    </span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Restoration Pillars */}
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
            Rebuilding Native Forests Through Community Ownership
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
        title="Sponsor 10,000 More Indigenous Hardwood Trees"
        beforeHighlight="Every ₦5,000 contribution finances wild seed gathering, village nursery potting, and community transplanting to "
        highlightText="reconnect fragmented primate corridors across Cross River"
        afterHighlight=" with 100% native tropical hardwoods."
        primaryLabel="Donate to Forest Restoration"
        primaryTo="/donate"
        secondaryLabel="Explore Landscapes"
        secondaryTo="/landscapes"
      />
    </div>
  );
}
