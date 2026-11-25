import BannerInner from "../components/common/BannerInner";
import { Link } from "react-router-dom";

export default function BeeFarming() {
  const approaches = [
    {
      subtitle: "Modern Apiculture Technology",
      title: "Top-Bar Beehives & Equipment Distribution",
      description:
        "Supplying modern Kenya Top-Bar beehives, protective apiary suits, smokers, and extraction centrifuges to forest-edge families and Eco-Guards, completely replacing destructive wild honey hunting with fire.",
      icon: "lucide:sparkles"
    },
    {
      subtitle: "Human-Wildlife Conflict Reduction",
      title: "Beehive Fences as Biological Deterrents",
      description:
        "Strategically hanging beehive fences along the perimeter between community farms and protected forest blocks. Natural bee flight paths discourage crop-raiding by wildlife, eliminating wire snares.",
      icon: "lucide:shield"
    },
    {
      subtitle: "Regenerative Forest Economy",
      title: "High-Value Organic Honey & Beeswax",
      description:
        "Pure tropical rainforest honey is bottled and marketed under sustainable community labels. A single harvest cycle yields over ₦500,000 per participating household, substituting timber extraction with renewable revenue.",
      icon: "lucide:coins"
    },
    {
      subtitle: "Microcredit & Cooperative Support",
      title: "DEVCON Multi-Purpose Cooperative Credit",
      description:
        "Beekeepers gain access to low-interest microcredit loans, bulk market linkages, and honey aggregation centers established through the DEVCON Multi-Purpose Cooperative Society.",
      icon: "lucide:landmark"
    }
  ];

  return (
    <>
      <BannerInner
        title="Bee Farming"
        breadcrumb="Saving Wildlife / Bee Farming"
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
              COMMUNITY LIVELIHOODS &amp; APICULTURE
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
              Regenerative beekeeping for community income and wildlife coexistence.
            </h1>

            <div className="row g-5 align-items-start pt-2">
              <div className="col-lg-7">
                <p className="fs-5 text-dark lh-base mb-4" style={{ fontWeight: 400, color: "#2B2B2B" }}>
                  Conservation cannot succeed without viable, dignity-affirming economic alternatives for forest-edge populations. When rural families face income desperation, the pressure to cut trees or set indiscriminate snares escalates.
                </p>
                <p className="fs-6 text-muted lh-base mb-4">
                  Traditionally, honey hunting involved using torches to smoke wild bee hives out of old-growth tree cavities, frequently igniting devastating dry-season forest wildfires. Moreover, farmers struggling with animals raiding their cassava fields laid dangerous wire snares that trapped endangered primates.
                </p>
                <p className="fs-6 text-muted lh-base">
                  PADIC-Africa’s top-bar apiculture program transforms bees into ecological allies. Positioned along forest boundaries, modern hives deter crop-raiding wildlife while providing forest families with a high-value, recurring honey and beeswax harvest without touching a match to the forest.
                </p>
              </div>

              <div className="col-lg-5">
                {/* Impact Metric Box - SMACON Style */}
                <div
                  className="p-4 p-xl-5 rounded-3 text-white"
                  style={{ backgroundColor: "#072011", boxShadow: "0 10px 30px rgba(7,32,17,0.15)" }}
                >
                  <h4 className="fw-bold mb-4 text-uppercase fs-7 tracking-wider" style={{ color: "#EB6100" }}>
                    Apiculture Milestones
                  </h4>
                  <div className="d-flex flex-column gap-3">
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>150+</span>
                      <strong className="fs-7 text-white d-block">Modern Top-Bar Hives Deployed</strong>
                      <small className="text-white text-opacity-75 fs-8">Along vulnerable forest buffer boundaries</small>
                    </div>
                    <div className="border-bottom border-light border-opacity-10 pb-3">
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>100%</span>
                      <strong className="fs-7 text-white d-block">Fire-Free Honey Harvesting</strong>
                      <small className="text-white text-opacity-75 fs-8">Protects colony longevity and canopy cover</small>
                    </div>
                    <div>
                      <span className="display-6 fw-bold font-sans d-block" style={{ color: "#EB6100" }}>₦500k+</span>
                      <strong className="fs-7 text-white d-block">Seasonal Household Income</strong>
                      <small className="text-white text-opacity-75 fs-8">Generated through certified honey sales</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Photographs - Two Field Images Side-by-Side */}
          <div className="mb-5 pb-4">
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="position-relative overflow-hidden rounded-2 shadow-sm h-100" style={{ minHeight: "420px" }}>
                  <img
                    src="/assets/images/portfolio/bee-hive-topbar.jpg"
                    alt="Active Top-Bar Modern Beehive in Buffer Forest"
                    className="w-100 h-100 object-fit-cover"
                    style={{ minHeight: "420px", maxHeight: "450px" }}
                  />
                  <div
                    className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                    style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
                  >
                    <span className="fs-8 fw-medium">
                      <iconify-icon icon="lucide:map-pin" className="me-1" style={{ color: "#EB6100" }}></iconify-icon>
                      Afi Forest Buffer Line &mdash; Active Kenya Top-Bar Beehive
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="position-relative overflow-hidden rounded-2 shadow-sm h-100" style={{ minHeight: "420px" }}>
                  <img
                    src="/assets/images/portfolio/beekeepers-protective-suits.jpg"
                    alt="Community Beekeepers in Protective Suits Harvesting Honey"
                    className="w-100 h-100 object-fit-cover"
                    style={{ minHeight: "420px", maxHeight: "450px" }}
                  />
                  <div
                    className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                    style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }}
                  >
                    <span className="fs-8 fw-medium">
                      <iconify-icon icon="lucide:shield-check" className="me-1" style={{ color: "#EB6100" }}></iconify-icon>
                      Community Beekeepers in Full Protective Apiary Suits
                    </span>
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
                Coupling Ecological Deterrence with Rural Prosperity
              </h2>
              <p className="text-muted fs-6" style={{ maxWidth: "760px", lineHeight: 1.7 }}>
                By establishing village-level honey extraction cooperatives and providing gear on microcredit, we turn would-be timber fellers into proud frontline apiculturists and conservation sentinels.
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
                  Equip an Apiary
                </span>
                <h3 className="display-6 fw-bold font-sans text-white mb-2">
                  Fund 10 Top-Bar Beehives for Forest Guardians
                </h3>
                <p className="fs-6 text-white text-opacity-90 mb-0 lh-base">
                  Every ₦40,000 / $80 furnishes a complete top-bar hive kit, smoker, and protective suit, securing 200 meters of forest buffer border against agricultural encroachment.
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
                  Donate to Bee Farming
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}