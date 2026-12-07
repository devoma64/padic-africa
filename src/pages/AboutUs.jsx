import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { executiveTeam, boardAndAdvisory, communityStewards } from "../data/teamData";
import { partnersData } from "../data/partnersData";
import { Link } from "react-router-dom";

export default function AboutUs() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const pillars = [
    {
      title: "Sustainable Forest Management & Eco-Guard Surveillance",
      icon: "lucide:trees",
      number: "01",
      description:
        "Community land-use and participatory forest management planning across Cross River State. We clarify boundary zones, establish community tree seedling nurseries, and deploy trained local Eco-Guards to halt illegal logging and chainsaw incursions across 80,000+ hectares.",
    },
    {
      title: "Primate Corridor & Biodiversity Conservation",
      icon: "lucide:compass",
      number: "02",
      description:
        "Protecting vital biological corridors connecting Cross River National Park with community lands. In places like Rhoko Forest (Iko-Esai), we safeguard critically endangered drills, chimpanzees, and gorillas while developing low-impact community ecotourism.",
    },
    {
      title: "Sustainable Agro-Livelihoods & Enterprise",
      icon: "lucide:coins",
      number: "03",
      description:
        "Improving agricultural value chains (bush mango, modern beekeeping, shade cocoa, and cassava processing) to provide rural households with stable incomes (over ₦1.5M/ha) without destroying primary forest canopy. Supported by the DEVCON Multi-purpose Cooperative loan facilities.",
    },
    {
      title: "Institutional Organizing, Customary By-Laws & Legal Defense",
      icon: "lucide:landmark",
      number: "04",
      description:
        "Facilitating democratic community conservation authorities (such as the Esai Conservation Organisation) and providing legal defense for customary forest rights (such as the landmark Ekuri Forest defense against unauthorized logging concessions).",
    },
  ];

  return (
    <div className="bg-white">
      <BannerInner
        title="About PADIC-Africa"
        subtitle="Two decades of community-rooted rainforest defense, primate sanctuary protection, and rural livelihood stewardship across Cross River State."
        bgImage="/assets/images/team/padic-eco-guards-elephant-monument.jpg"
      />

      {/* Organisational Identity & History */}
      <section className="py-5" style={{ paddingTop: "4rem", paddingBottom: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row align-items-center g-4 g-lg-5 mb-5">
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
                Community-Led Conservation Rooted in Cross River State
              </h2>
              <p className="mb-3" style={{ fontSize: "1.05rem", lineHeight: 1.72, color: "#333333" }}>
                <strong>The Panacea for Developmental &amp; Infrastructural Challenges for Africa Initiative (PADIC-Africa)</strong>, originally established as <strong>Development Concerns (DEVCON)</strong> in 2001, is a non-governmental environmental organization dedicated to safeguarding the last intact tropical rainforests of Nigeria.
              </p>
              <p className="mb-4" style={{ fontSize: "1rem", lineHeight: 1.72, color: "#4a4a4a" }}>
                Cross River State holds over 50% of Nigeria’s remaining primary tropical rainforest—a globally celebrated biodiversity hotspot harboring the <strong>Cross River gorilla</strong>, the <strong>drill monkey</strong>, the <strong>Nigeria-Cameroon chimpanzee</strong>, and the <strong>white-bellied pangolin</strong>.
              </p>

              <div
                className="p-4"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  borderLeft: `4px solid ${gbGreen}`,
                }}
              >
                <h4 className="fw-bold mb-2" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.2rem" }}>
                  Our Core Vision
                </h4>
                <p className="mb-0" style={{ fontFamily: slabFont, color: "#2c2c2c", fontSize: "1.02rem", lineHeight: 1.6 }}>
                  A physically and environmentally healthy society with{" "}
                  <em style={{ fontStyle: "normal", fontWeight: 600 }}>
                    sustained rural economic prosperity and thriving biodiversity corridors
                  </em>{" "}
                  across West Africa.
                </p>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <figure className="mb-0">
                <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                  <img
                    src="/assets/images/team/padic-eco-guards-elephant-monument.jpg"
                    alt="PADIC-Africa leadership and community Eco-Guards at Cross River National Park"
                    className="w-100 h-100 object-fit-cover"
                    style={{ objectPosition: "center 25%" }}
                  />
                </div>
                <figcaption
                  className="mt-2 ps-3"
                  style={{ fontSize: "0.85rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                >
                  PADIC-Africa leadership &amp; Eco-Guard patrol units in partnership with Cross River National Park
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Four Strategic Pillars */}
          <div className="pt-3">
            <h3
              className="fw-bold mb-4"
              style={{ fontFamily: slabFont, color: gbEarth, fontSize: "clamp(1.65rem, 3vw, 2.2rem)" }}
            >
              Our Strategic Framework
            </h3>
            <div className="row g-4">
              {pillars.map((item, idx) => (
                <div key={idx} className="col-12 col-md-6 d-flex">
                  <div
                    className="p-4 p-lg-5 w-100"
                    style={{
                      backgroundColor: gbSage,
                      borderRadius: "6px",
                      borderLeft: `4px solid ${gbGreen}`,
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span
                        className="rounded-circle d-inline-flex align-items-center justify-content-center text-white"
                        style={{ width: "44px", height: "44px", backgroundColor: gbGreen }}
                      >
                        <iconify-icon icon={item.icon} className="fs-5"></iconify-icon>
                      </span>
                      <span className="fw-bold fs-4" style={{ fontFamily: slabFont, color: gbGreen }}>
                        {item.number}
                      </span>
                    </div>
                    <h4 className="fw-bold mb-3" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.22rem" }}>
                      {item.title}
                    </h4>
                    <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.96rem", lineHeight: 1.66 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Executive Leadership Preview */}
      <section className="py-5" style={{ backgroundColor: "#fafcf9" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
            <div>
              <h2
                className="fw-bold mb-2"
                style={{ fontFamily: slabFont, color: gbEarth, fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}
              >
                Executive Leadership &amp; Governance
              </h2>
              <p className="mb-0" style={{ color: "#4a4a4a", maxWidth: "680px" }}>
                Combining decades of field ecology, grassroots community mobilization, and audited NGO accountability.
              </p>
            </div>
            <Link
              to="/team"
              className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
              style={{
                backgroundColor: gbGreen,
                borderRadius: "6rem",
                padding: "0.75rem 1.6rem",
                fontFamily: slabFont,
                fontSize: "0.92rem",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
            >
              <span>Meet full team</span>
              <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
            </Link>
          </div>

          <div className="row g-4 mb-5">
            {executiveTeam.map((member) => (
              <div key={member.id} className="col-12 col-sm-6 col-lg-3 d-flex">
                <article
                  className="w-100 d-flex flex-column overflow-hidden"
                  style={{ backgroundColor: gbSage, borderRadius: "6px" }}
                >
                  <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-100 h-100 object-fit-cover"
                      style={{ objectPosition: "center top" }}
                    />
                  </div>
                  <div className="p-4 flex-grow-1 d-flex flex-column">
                    <h5 className="fw-bold mb-1" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.1rem" }}>
                      {member.name}
                    </h5>
                    <p className="fw-semibold mb-2" style={{ color: gbGreen, fontSize: "0.86rem" }}>
                      {member.role}
                    </p>
                    <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.88rem", lineHeight: 1.55 }}>
                      {member.bio}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>

          {/* Board & Advisory */}
          <h3 className="fw-bold mb-4" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.6rem" }}>
            Board of Trustees &amp; Scientific Advisory
          </h3>
          <div className="row g-4">
            {boardAndAdvisory.map((adv, idx) => (
              <div key={idx} className="col-12 col-md-4 d-flex">
                <div
                  className="p-4 w-100 bg-white shadow-sm"
                  style={{ borderRadius: "6px", borderLeft: `4px solid ${gbGreen}` }}
                >
                  <small className="d-block fw-semibold mb-1" style={{ color: gbGreen }}>
                    {adv.institution}
                  </small>
                  <h5 className="fw-bold mb-1" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.12rem" }}>
                    {adv.name}
                  </h5>
                  <p className="fw-semibold mb-2" style={{ color: "#5c4a42", fontSize: "0.86rem" }}>
                    {adv.role}
                  </p>
                  <p className="mb-0" style={{ color: "#4a4a4a", fontSize: "0.9rem", lineHeight: 1.58 }}>
                    {adv.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Technicians & Partners Summary */}
      <section className="py-5">
        <div className="container" style={{ maxWidth: "1140px" }}>
          <h2
            className="fw-bold mb-4"
            style={{ fontFamily: slabFont, color: gbEarth, fontSize: "clamp(1.65rem, 3vw, 2.2rem)" }}
          >
            Community Technicians &amp; Eco-Guard Units
          </h2>
          <div className="row g-4 mb-5">
            {communityStewards.map((steward, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-4 d-flex">
                <div
                  className="p-4 w-100"
                  style={{ backgroundColor: gbSage, borderRadius: "6px", borderLeft: `4px solid ${gbGreen}` }}
                >
                  <h4 className="fw-bold mb-1" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.15rem" }}>
                    {steward.community}
                  </h4>
                  <small className="d-block fw-semibold mb-3" style={{ color: gbGreen }}>
                    {steward.landscape}
                  </small>
                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {steward.representatives.map((rep, rIdx) => (
                      <span
                        key={rIdx}
                        className="px-2 py-1 fw-medium bg-white"
                        style={{ borderRadius: "4px", fontSize: "0.8rem", color: "#10260e" }}
                      >
                        {rep}
                      </span>
                    ))}
                  </div>
                  <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.9rem", lineHeight: 1.55 }}>
                    <strong>Focus:</strong> {steward.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="fw-bold mb-4" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.6rem" }}>
            International Partners &amp; Grantmakers
          </h3>
          <div className="row g-3">
            {partnersData.map((p, idx) => (
              <div key={idx} className="col-6 col-md-4 col-lg-2 d-flex">
                <div
                  className="p-3 w-100 text-center d-flex flex-column justify-content-center align-items-center"
                  style={{ backgroundColor: gbSage, borderRadius: "6px" }}
                >
                  <iconify-icon icon="lucide:award" className="fs-4 mb-2" style={{ color: gbGreen }}></iconify-icon>
                  <strong style={{ color: gbEarth, fontSize: "0.88rem", fontFamily: slabFont }}>{p.name}</strong>
                  <small style={{ color: "#5c4a42", fontSize: "0.78rem" }}>{p.role}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialCallout
        title="Stand With Cross River’s Rainforest Custodians"
        beforeHighlight="Every partnership and contribution strengthens "
        highlightText="indigenous forest governance, primate protection, and rural livelihoods"
        afterHighlight=" across Nigeria’s last primary canopies."
        primaryLabel="Support Our Mission"
        primaryTo="/donate"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </div>
  );
}
