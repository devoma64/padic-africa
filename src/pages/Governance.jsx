import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";

export default function Governance() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const approaches = [
    {
      title: "Ratified Zero-Deforestation By-Laws",
      description:
        "Conservation mandates are never imposed from the top down. We organize village-wide town halls where traditional rulers, elders, women leaders, and youth collectively ratify customary conservation by-laws governing land-use, buffer zones, and timber bans.",
      icon: "lucide:landmark",
    },
    {
      title: "Community Boundary Demarcation & Zoning",
      description:
        "Combining indigenous historical territorial knowledge with modern GIS satellite mapping to establish legally binding spatial boundaries between agricultural farming zones and protected community primary rainforest reserves.",
      icon: "lucide:map",
    },
    {
      title: "Court Representation & Indigenous Rights Protection",
      description:
        "When illegal logging syndicates attempt unauthorized incursions into community lands, PADIC-Africa provides institutional and legal defense—as proven in the historic defense securing 33,600 ha of New Ekuri community rainforest.",
      icon: "lucide:scale",
    },
    {
      title: "Autonomous Community Management Bodies",
      description:
        "Facilitating the democratic establishment and official registration of local conservation management bodies (such as the Esai Conservation Organisation in Rhoko), guaranteeing long-term community sovereignty.",
      icon: "lucide:shield-check",
    },
  ];

  return (
    <div className="bg-white">
      <BannerInner
        title="Customary Forest Governance & Land Rights"
        subtitle="Upholding traditional tenure, participatory boundary zoning, and zero-deforestation village by-laws across Cross River State."
        ctaLabel="Support legal defense"
        ctaTo="/donate"
        bgImage="/assets/images/team/padic-eco-guards-elephant-monument.jpg"
      />

      {/* Intro + Legal Milestones */}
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
                Indigenous sovereignty as the strongest defense for primary rainforests
              </h2>
              <p className="mb-3" style={{ fontSize: "1.05rem", lineHeight: 1.72, color: "#333333" }}>
                For over two decades, PADIC-Africa has championed the fundamental premise that indigenous and forest-edge communities are the most legitimate, vigilant guardians of the rainforest when their customary tenure rights are formally respected and defended.
              </p>
              <p className="mb-3" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                Without customary legal backing, rural communities are frequently pressured by industrial logging cartels and predatory commercial interests seeking concessions over ancestral land.
              </p>
              <p className="mb-0" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                PADIC-Africa provides participatory cartography, democratic governance frameworks, and legal representation to ensure village councils hold undisputed power to protect their forests.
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
                  Governance &amp; Legal Milestones
                </h3>
                <div className="d-flex flex-column gap-3">
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      33,600 ha
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Secured in New Ekuri
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Through landmark legal defense before the State Assembly</small>
                  </div>
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      16
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Ratified Village By-Laws
                    </strong>
                    <small style={{ color: "#5c4a42" }}>Enforcing community-led zero-deforestation mandates</small>
                  </div>
                  <div>
                    <span className="display-6 fw-bold d-block" style={{ fontFamily: slabFont, color: gbGreen }}>
                      100%
                    </span>
                    <strong className="d-block" style={{ color: "#10260e" }}>
                      Audited NGO Compliance
                    </strong>
                    <small style={{ color: "#5c4a42" }}>CAC/IT/NO 18919 &amp; SCUML / EFCC accredited</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Squared Field Photography */}
      <section className="py-4">
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4">
            <div className="col-12 col-md-6">
              <figure className="mb-0">
                <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                  <img
                    src="/assets/images/team/padic-eco-guards-elephant-monument.jpg"
                    alt="PADIC-Africa Community Representatives and Eco-Guards"
                    className="w-100 h-100 object-fit-cover"
                    style={{ objectPosition: "center 25%" }}
                  />
                </div>
                <figcaption
                  className="mt-2 ps-3"
                  style={{ fontSize: "0.86rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                >
                  Cross River National Park &amp; PADIC-Africa community governance delegates
                </figcaption>
              </figure>
            </div>
            <div className="col-12 col-md-6">
              <figure className="mb-0">
                <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                  <img
                    src="/assets/images/wildlife/african-forest-elephant.jpg"
                    alt="Protected Ekuri primary rainforest habitat"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <figcaption
                  className="mt-2 ps-3"
                  style={{ fontSize: "0.86rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                >
                  Ekuri Community Forest Bloc &mdash; 33,600 hectares defended under customary land rights
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Governance Pillars */}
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
            Institutional Sovereignty from the Ground Up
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
        title="Support Customary Legal Defense Funds"
        beforeHighlight="Help us defend forest communities facing unauthorized commercial land exploitation and "
        highlightText="strengthen democratic village assemblies across the Cross River Rainforest Belt"
        afterHighlight=" through participatory mapping and legal advocacy."
        primaryLabel="Support Legal Defense"
        primaryTo="/donate"
        secondaryLabel="Contact Our Secretariat"
        secondaryTo="/contact"
      />
    </div>
  );
}
