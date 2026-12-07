import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";

export default function BeeFarming() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const approaches = [
    {
      title: "Top-Bar Beehives & Equipment Distribution",
      description:
        "Supplying modern Kenya Top-Bar beehives, protective apiary suits, smokers, and extraction centrifuges to forest-edge families and Eco-Guards, completely replacing destructive wild honey hunting with fire.",
      icon: "lucide:sparkles",
    },
    {
      title: "Beehive Fences as Biological Deterrents",
      description:
        "Strategically hanging beehive fences along the perimeter between community farms and protected forest blocks. Natural bee flight paths discourage crop-raiding by wildlife, eliminating wire snares.",
      icon: "lucide:shield",
    },
    {
      title: "High-Value Organic Honey & Beeswax",
      description:
        "Pure tropical rainforest honey is bottled and marketed under sustainable community labels. A single harvest cycle yields over ₦500,000 per participating household, substituting timber extraction with renewable revenue.",
      icon: "lucide:coins",
    },
    {
      title: "DEVCON Multi-Purpose Cooperative Credit",
      description:
        "Beekeepers gain access to low-interest microcredit loans, bulk market linkages, and honey aggregation centers established through the DEVCON Multi-Purpose Cooperative Society.",
      icon: "lucide:landmark",
    },
  ];

  return (
    <div className="bg-white">
      <BannerInner
        title="Bee Farming & Regenerative Apiculture"
        subtitle="Deploying modern top-bar beehives along forest buffer edges to generate fire-free rural incomes and peaceful wildlife coexistence."
        ctaLabel="Fund community beehives"
        ctaTo="/donate"
        bgImage="/assets/images/portfolio/bee-hive-topbar.jpg"
      />

      {/* Intro + Milestones */}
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
                Transforming honeybees into ecological allies for forest families
              </h2>
              <p className="mb-3" style={{ fontSize: "1.05rem", lineHeight: 1.72, color: "#333333" }}>
                Conservation cannot succeed without viable, dignity-affirming economic alternatives for forest-edge populations. When rural families face income desperation, the pressure to cut trees or set indiscriminate snares escalates.
              </p>
              <p className="mb-3" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                Traditionally, honey hunting involved using torches to smoke wild bee hives out of old-growth tree cavities, frequently igniting devastating dry-season forest wildfires. Moreover, farmers struggling with animals raiding their cassava fields laid dangerous wire snares that trapped endangered primates.
              </p>
              <p className="mb-0" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                PADIC-Africa’s top-bar apiculture program positions modern hives along forest boundaries—deterring crop-raiding wildlife while providing families with recurring pure rainforest honey and beeswax harvests without touching a match to the forest.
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
                  Apiculture Milestones
                </h3>
                <div className="d-flex flex-column gap-3">
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      150+
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Modern Top-Bar Hives Deployed
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Along vulnerable forest buffer boundaries</small>
                  </div>
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      100%
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Fire-Free Honey Harvesting
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Protects colony longevity and canopy cover</small>
                  </div>
                  <div>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      ₦500k+
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Seasonal Household Income
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Generated through pure rainforest honey sales</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Squared Field Images */}
      <section className="py-4">
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4">
            <div className="col-12 col-md-6">
              <figure className="mb-0">
                <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                  <img
                    src="/assets/images/portfolio/bee-hive-topbar.jpg"
                    alt="Active Kenya Top-Bar Beehive in Buffer Forest"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <figcaption
                  className="mt-2 ps-3"
                  style={{ fontSize: "0.86rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                >
                  Afi Forest Buffer Line &mdash; Active Kenya Top-Bar Beehive
                </figcaption>
              </figure>
            </div>
            <div className="col-12 col-md-6">
              <figure className="mb-0">
                <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                  <img
                    src="/assets/images/portfolio/beekeepers-protective-suits.jpg"
                    alt="Community Beekeepers in Protective Suits"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <figcaption
                  className="mt-2 ps-3"
                  style={{ fontSize: "0.86rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                >
                  Community Beekeepers inspecting buffer-zone hives in full protective apiary suits
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Four Apiculture Pillars */}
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
            Coupling Ecological Deterrence with Rural Prosperity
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
        title="Fund 10 Top-Bar Beehives for Forest Guardians"
        beforeHighlight="Every ₦40,000 furnishes a complete top-bar hive kit, smoker, and protective suit, "
        highlightText="securing 200 meters of forest buffer border against encroachment"
        afterHighlight=" while creating dependable seasonal honey income for local families."
        primaryLabel="Donate to Bee Farming"
        primaryTo="/donate"
        secondaryLabel="Explore Livelihood Programs"
        secondaryTo="/projects"
      />
    </div>
  );
}
