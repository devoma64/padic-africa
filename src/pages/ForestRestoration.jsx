import BannerInner from "../components/common/BannerInner";
import { Link } from "react-router-dom";

export default function ForestRestoration() {
  const approaches = [
    {
      subtitle: "Indigenous Germplasm Collection",
      title: "Wild Seed Harvesting & Germination",
      description:
        "Gathering and germinating wild-collected seeds of native Afrotropical hardwood species—notably Irvingia gabonensis (bush mango), African mahogany (Khaya grandifoliola), and ebony (Diospyros crassiflora)—to restore high-value canopy species.",
      icon: "lucide:sprout"
    },
    {
      subtitle: "Community Cooperative Nurseries",
      title: "Village-Managed Shaded Nurseries",
      description:
        "Establishing community seedling nurseries staffed by rural women associations and youth cooperatives. Participants receive stipends, technical training in nursery shade management, potting substrates, and germination bags.",
      icon: "lucide:users"
    },
    {
      subtitle: "Corridor Enrichment Planting",
      title: "Healing Fragmented Animal Corridors",
      description:
        "Transplanting mature seedlings into fire-scarred edges, abandoned logging skids, and agricultural buffer margins. Reconnecting severed forest fragments creates contiguous biological transit corridors for primates and hornbills.",
      icon: "lucide:trees"
    },
    {
      subtitle: "Community REDD+ Stewardship",
      title: "Customary Village Charters & By-Laws",
      description:
        "Supported by GEF-SGP and UNDP, communities enact customary conservation charters that legally protect newly replanted forest enclaves from slash-and-burn farming and commercial timber clearing.",
      icon: "lucide:landmark"
    }
  ];

  return (
    <>
      <BannerInner
        title="Forest Restoration"
        breadcrumb="Saving Wildlife / Forest Restoration"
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
              REFORESTATION &amp; CANOPY REGENERATION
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
              Community-managed indigenous nurseries and canopy restoration.
            </h1>

            <div className="row g-5 align-items-start pt-2">
              <div className="col-lg-7">
                <p className="fs-5 text-dark lh-base mb-4" style={{ fontWeight: 400, color: "#2B2B2B" }}>
                  Forest destruction does not merely fell trees; it shatters biological corridors that endangered primates, elephants, and hornbills rely upon for seasonal migration and feeding across Cross River State.
                </p>
                <p className="fs-6 text-muted lh-base mb-4">
                  Commercial monoculture plantations (such as oil palm and rubber) fail to support native biodiversity while stripping indigenous communities of customary harvesting rights. In contrast, PADIC-Africa champions 100% indigenous hardwood restoration.
                </p>
                <p className="fs-6 text-muted lh-base">
                  Supported by the Global Environment Facility Small Grants Programme (GEF-SGP) and UNDP, our community-managed tree nurseries in Edondon and the Afi buffer empower rural women and youth to collect wild germplasm, propagate native seedlings, and enrich degraded forest boundaries.
                </p>
              </div>

              <div className="col-lg-5">
                {/* Impact Metric Box - SMACON Style */}
                <div
                  className="p-4 p-xl-5 rounded-3 text-white"
                  style={{ backgroundColor: "#072011", boxShadow: "0 10px 30px rgba(7,32,17,0.15)" }}
                >
                  <h4 className="fw-bold mb-4 text-uppercase fs-7 tracking-wider" style={{ color: "#EB6100" }}>
                    Restoration Milestones
                  </h4>
                  <div className="d-flex flex-column gap-3">
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>25,000+</span>
                      <strong className="fs-7 text-white d-block">Native Trees Raised &amp; Planted</strong>
                      <small className="text-white text-opacity-75 fs-8">Mahogany, ebony, bush mango &amp; iroko</small>
                    </div>
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>5</span>
                      <strong className="fs-7 text-white d-block">Active Community Nurseries</strong>
                      <small className="text-white text-opacity-75 fs-8">Managed by local women and youth cooperatives</small>
                    </div>
                    <div>
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>GEF-SGP</span>
                      <strong className="fs-7 text-white d-block">UNDP Strategic Partnership</strong>
                      <small className="text-white text-opacity-75 fs-8">Community REDD+ and biodiversity grant</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Field Action Banner - 2 Hero Photographs (Nursery Tending & Distribution) */}
          <div className="mb-5 pb-4">
            <div className="row g-4">
              <div className="col-lg-6">
                <div
                  className="position-relative overflow-hidden rounded-2 shadow-sm h-100"
                  style={{ minHeight: "420px" }}
                >
                  <img
                    src="/assets/images/nursery/community-nursery-tending.jpg"
                    alt="Community Steward Tending Indigenous Tree Seedlings under Thatch Canopy"
                    className="w-100 h-100 object-fit-cover"
                    style={{ minHeight: "420px" }}
                  />
                  <div
                    className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                    style={{ background: "linear-gradient(transparent, rgba(0, 0, 0, 0.85))" }}
                  >
                    <span
                      className="badge fw-bold text-dark text-uppercase px-2 py-1 mb-1 fs-9"
                      style={{ backgroundColor: "#EB6100" }}
                    >
                      Field Operation
                    </span>
                    <h4 className="fw-bold text-white fs-5 mb-1 font-sans">
                      Community-Managed Shaded Nurseries
                    </h4>
                    <span className="fs-8 text-white text-opacity-80 d-block">
                      <iconify-icon icon="lucide:map-pin" className="me-1" style={{ color: "#EB6100" }}></iconify-icon>
                      Local stewards tending thousands of native hardwood seedlings under protective palm-thatch shade.
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div
                  className="position-relative overflow-hidden rounded-2 shadow-sm h-100"
                  style={{ minHeight: "420px" }}
                >
                  <img
                    src="/assets/images/nursery/seedlings-distribution-truck.jpg"
                    alt="Field Patrol Truck Transporting Indigenous Tree Seedlings for Corridor Replanting"
                    className="w-100 h-100 object-fit-cover"
                    style={{ minHeight: "420px" }}
                  />
                  <div
                    className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                    style={{ background: "linear-gradient(transparent, rgba(0, 0, 0, 0.85))" }}
                  >
                    <span
                      className="badge fw-bold text-dark text-uppercase px-2 py-1 mb-1 fs-9"
                      style={{ backgroundColor: "#EB6100" }}
                    >
                      Field Logistics
                    </span>
                    <h4 className="fw-bold text-white fs-5 mb-1 font-sans">
                      Seedling Distribution &amp; Corridor Replanting
                    </h4>
                    <span className="fs-8 text-white text-opacity-80 d-block">
                      <iconify-icon icon="lucide:truck" className="me-1" style={{ color: "#EB6100" }}></iconify-icon>
                      4x4 field patrol vehicle transporting potted seedlings directly to degraded forest buffer zones.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Indigenous Seedling Nursery Showcase - 5 Authentic Species Engineering Layout */}
          <div className="mb-5 pb-4">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <span
                  className="d-block fw-bold text-uppercase fs-8"
                  style={{ color: "#EB6100", letterSpacing: "0.06em" }}
                >
                  FIELD NURSERY GERMINATION BEDS
                </span>
                <h3 className="fw-bold text-dark font-sans mb-0 fs-4">
                  Indigenous Hardwood Species Cultivated for Canopy Reconnection
                </h3>
              </div>
              <span className="badge bg-light text-dark border px-3 py-2 fs-8 fw-semibold d-none d-md-inline-block">
                GEF-SGP &amp; UNDP Community Nurseries &bull; Edondon &amp; Afi
              </span>
            </div>

            {/* 5-Photo Engineering Layout: 1 Hero Master + 4 Species Grid */}
            <div className="row g-3">
              {/* Feature Hero Bed: Ebony (Diospyros crassiflora) */}
              <div className="col-lg-6">
                <div
                  className="position-relative overflow-hidden rounded-2 shadow-sm h-100"
                  style={{ minHeight: "420px", backgroundColor: "#061B0E" }}
                >
                  <img
                    src="/assets/images/nursery/nursery-ebony.jpg"
                    alt="Ebony Indigenous Hardwood Seedling Nursery Bed"
                    className="w-100 h-100 object-fit-cover"
                    style={{ minHeight: "420px", filter: "brightness(0.98) contrast(1.05)" }}
                  />
                  <div
                    className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                    style={{ background: "linear-gradient(transparent, rgba(6, 27, 14, 0.9))" }}
                  >
                    <span
                      className="badge fw-bold text-dark text-uppercase px-2 py-1 mb-1 fs-9"
                      style={{ backgroundColor: "#EB6100" }}
                    >
                      Priority Species
                    </span>
                    <h4 className="fw-bold text-white fs-5 mb-1 font-sans">
                      Ebony (Diospyros crassiflora)
                    </h4>
                    <p className="fs-8 text-white text-opacity-80 mb-0 lh-sm">
                      Slow-growing high-canopy indigenous hardwood propagated in shaded village germination beds for long-term ridge enrichment.
                    </p>
                  </div>
                </div>
              </div>

              {/* 4 Species Grid */}
              <div className="col-lg-6">
                <div className="row g-3 h-100">
                  {/* Bush Mango */}
                  <div className="col-6">
                    <div
                      className="position-relative overflow-hidden rounded-2 shadow-sm h-100"
                      style={{ minHeight: "200px", backgroundColor: "#061B0E" }}
                    >
                      <img
                        src="/assets/images/nursery/nursery-dry-season-bush-mango.jpg"
                        alt="Dry Season Bush Mango Seedlings"
                        className="w-100 h-100 object-fit-cover"
                        style={{ minHeight: "200px" }}
                      />
                      <div
                        className="position-absolute bottom-0 start-0 w-100 p-2 text-white"
                        style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
                      >
                        <strong className="fs-8 text-white d-block lh-1">Bush Mango</strong>
                        <small className="fs-9 text-white text-opacity-75">Irvingia gabonensis</small>
                      </div>
                    </div>
                  </div>

                  {/* Black Afara */}
                  <div className="col-6">
                    <div
                      className="position-relative overflow-hidden rounded-2 shadow-sm h-100"
                      style={{ minHeight: "200px", backgroundColor: "#061B0E" }}
                    >
                      <img
                        src="/assets/images/nursery/nursery-black-afara.jpg"
                        alt="Black Afara Indigenous Tree Seedling Bed"
                        className="w-100 h-100 object-fit-cover"
                        style={{ minHeight: "200px" }}
                      />
                      <div
                        className="position-absolute bottom-0 start-0 w-100 p-2 text-white"
                        style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
                      >
                        <strong className="fs-8 text-white d-block lh-1">Black Afara</strong>
                        <small className="fs-9 text-white text-opacity-75">Terminalia ivorensis</small>
                      </div>
                    </div>
                  </div>

                  {/* Cida */}
                  <div className="col-6">
                    <div
                      className="position-relative overflow-hidden rounded-2 shadow-sm h-100"
                      style={{ minHeight: "200px", backgroundColor: "#061B0E" }}
                    >
                      <img
                        src="/assets/images/nursery/nursery-cida.jpg"
                        alt="Cida Native Tree Seedling Nursery"
                        className="w-100 h-100 object-fit-cover"
                        style={{ minHeight: "200px" }}
                      />
                      <div
                        className="position-absolute bottom-0 start-0 w-100 p-2 text-white"
                        style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
                      >
                        <strong className="fs-8 text-white d-block lh-1">Cida Tree</strong>
                        <small className="fs-9 text-white text-opacity-75">Indigenous Canopy Cover</small>
                      </div>
                    </div>
                  </div>

                  {/* Gamaline */}
                  <div className="col-6">
                    <div
                      className="position-relative overflow-hidden rounded-2 shadow-sm h-100"
                      style={{ minHeight: "200px", backgroundColor: "#061B0E" }}
                    >
                      <img
                        src="/assets/images/nursery/nursery-gamaline.jpg"
                        alt="Gamaline Indigenous Tree Seedling Bed"
                        className="w-100 h-100 object-fit-cover"
                        style={{ minHeight: "200px" }}
                      />
                      <div
                        className="position-absolute bottom-0 start-0 w-100 p-2 text-white"
                        style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
                      >
                        <strong className="fs-8 text-white d-block lh-1">Gamaline Tree</strong>
                        <small className="fs-9 text-white text-opacity-75">Corridor Enrichment</small>
                      </div>
                    </div>
                  </div>
                </div>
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
                Rebuilding Native Forests Through Community Ownership
              </h2>
              <p className="text-muted fs-6" style={{ maxWidth: "760px", lineHeight: 1.7 }}>
                By rooting nursery management directly in village institutions and tying replanting to local livelihood incentives, our restoration efforts achieve over 85% seedling survival rates.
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
                  Fund Native Seedlings
                </span>
                <h3 className="display-6 fw-bold font-sans text-white mb-2">
                  Sponsor 10,000 More Indigenous Hardwood Trees
                </h3>
                <p className="fs-6 text-white text-opacity-90 mb-0 lh-base">
                  Every ₦5,000 / $10 gift finances wild seed gathering, nursery potting, and community transplanting to seal fragmented primate migratory corridors.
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
                  Donate to Forest Restoration
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}