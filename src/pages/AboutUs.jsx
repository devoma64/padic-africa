import BannerInner from "../components/common/BannerInner";
import { executiveTeam, boardAndAdvisory, communityStewards } from "../data/teamData";
import { partnersData } from "../data/partnersData";
import { Link } from "react-router-dom";

export default function AboutUs() {
  const pillars = [
    {
      title: "Sustainable Forest Management & Eco-Guard Surveillance",
      icon: "lucide:trees",
      number: "01",
      description:
        "Community land-use and participatory forest management planning across Cross River State. We clarify boundary zones, establish community tree seedling nurseries, and deploy trained local Eco-Guards to halt illegal logging and chainsaw incursions across 80,000+ hectares."
    },
    {
      title: "Primate Corridor & Biodiversity Conservation",
      icon: "lucide:compass",
      number: "02",
      description:
        "Protecting vital biological corridors connecting Cross River National Park with community lands. In places like Rhoko Forest (Iko-Esai), we safeguard critically endangered drills, chimpanzees, and gorillas while developing low-impact community ecotourism."
    },
    {
      title: "Sustainable Agro-Livelihoods & Enterprise",
      icon: "lucide:coins",
      number: "03",
      description:
        "Improving agricultural value chains (bush mango, modern beekeeping, shade cocoa, and cassava processing) to provide rural households with stable incomes (over ₦1.5M/ha) without destroying primary forest canopy. Supported by the DEVCON Multi-purpose Cooperative loan facilities."
    },
    {
      title: "Institutional Organizing, Customary By-Laws & Legal Defense",
      icon: "lucide:landmark",
      number: "04",
      description:
        "Facilitating democratic community conservation authorities (such as the Esai Conservation Organisation) and providing legal defense for customary forest rights (such as the landmark Ekuri Forest defense against unauthorized logging concessions)."
    }
  ];

  return (
    <>
      <BannerInner 
        title="About PADIC-Africa" 
        breadcrumb="Who We Are" 
        bgImage="/assets/images/backgrounds/aboutus-banner.jpg" 
      />

      {/* Organisational Identity & History */}
      <section className="py-5 py-lg-11 bg-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11 col-xl-10">
              <div className="mb-4">
                <span className="badge text-bg-dark mb-2 text-uppercase tracking-wider">
                  Who We Are
                </span>
                <h2 className="display-5 fw-bold text-dark font-serif mb-4">
                  Community-Led Conservation Rooted in Cross River State
                </h2>
              </div>

              <div className="profile-text fs-5 text-dark lh-lg d-flex flex-column gap-4 mb-5">
                <p className="mb-0">
                  <strong>The Panacea for Developmental &amp; Infrastructural Challenges for Africa Initiative (PADIC-Africa)</strong>, originally established as <strong>Development Concerns (DEVCON)</strong> in 2001, is a non-governmental environmental organization dedicated to safeguarding the last intact tropical rainforests of Nigeria.
                </p>

                <p className="mb-0">
                  Cross River State holds over 50% of Nigeria’s remaining primary tropical rainforest. These forests are globally celebrated biodiversity hotspots, providing habitat to endemic and endangered species including the <strong>Cross River gorilla</strong>, the <strong>drill monkey</strong>, the <strong>Nigeria-Cameroon chimpanzee</strong>, and the <strong>white-bellied pangolin</strong>.
                </p>

                <div className="p-4 rounded-4 bg-light border-start border-4 border-success">
                  <h4 className="fw-bold font-serif mb-2 text-dark">Our Core Vision</h4>
                  <p className="mb-0 fs-5 text-muted">
                    <em>A physically and environmentally healthy society with sustained rural economic prosperity and thriving biodiversity corridors across West Africa.</em>
                  </p>
                </div>
              </div>

              {/* Four Focus Pillars */}
              <div className="mb-5">
                <h3 className="display-6 fw-bold text-dark font-serif mb-4">
                  Our Strategic Framework
                </h3>
                <div className="row g-4">
                  {pillars.map((item, idx) => (
                    <div key={idx} className="col-md-6">
                      <div className="card border-0 shadow-sm p-4 p-xl-5 rounded-4 h-100 bg-white border-top border-4 border-success">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <span
                            className="round-45 rounded-circle bg-light text-success d-flex align-items-center justify-content-center"
                            style={{ width: "48px", height: "48px" }}
                          >
                            <iconify-icon icon={item.icon} className="fs-5 text-success"></iconify-icon>
                          </span>
                          <span className="display-6 fw-bold text-success font-serif">{item.number}</span>
                        </div>
                        <h4 className="fw-bold mb-3 font-sans fs-5 text-dark">{item.title}</h4>
                        <p className="text-muted fs-6 mb-0 lh-base">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team (SMACON-Inspired Architecture) */}
      <section className="py-5 py-lg-11 bg-light border-top border-bottom">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge text-bg-dark mb-2 text-uppercase tracking-wider">
              Governance &amp; Leadership
            </span>
            <h2 className="display-5 fw-bold mb-3 font-serif text-dark">
              Executive Leadership
            </h2>
            <p className="fs-5 text-muted mb-0" style={{ maxWidth: "750px", margin: "0 auto" }}>
              Our executive team combines decades of field ecology, grassroots community mobilization, and institutional accountability.
            </p>
          </div>

          <div className="row g-4 mb-5">
            {executiveTeam.map((member) => (
              <div key={member.id} className="col-sm-6 col-lg-3">
                <div className="card border-0 shadow-sm overflow-hidden h-100 rounded-4 bg-white">
                  <div style={{ height: "280px" }} className="overflow-hidden position-relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-100 h-100 object-fit-cover"
                    />
                    <span className="position-absolute bottom-0 start-0 m-3 badge bg-dark bg-opacity-75 text-white fs-8">
                      {member.credentials}
                    </span>
                  </div>
                  <div className="card-body p-4 text-center">
                    <h5 className="fw-bold mb-1 font-serif text-dark fs-5">{member.name}</h5>
                    <p className="text-primary fs-7 fw-semibold mb-2">{member.role}</p>
                    <p className="text-muted fs-7 mb-0 lh-base">{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Board & Advisory Council */}
          <div className="mt-5 pt-4">
            <div className="text-center mb-4">
              <h3 className="display-6 fw-bold font-serif text-dark mb-2">
                Board of Trustees &amp; Advisory Council
              </h3>
              <p className="fs-6 text-muted">
                Guiding institutional strategy, environmental policy advocacy, and scientific monitoring rigor.
              </p>
            </div>

            <div className="row g-4">
              {boardAndAdvisory.map((adv, idx) => (
                <div key={idx} className="col-md-4">
                  <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
                    <span className="badge bg-light text-dark border mb-2 w-fit fs-8 fw-bold">
                      {adv.institution}
                    </span>
                    <h5 className="fw-bold mb-1 text-dark font-sans">{adv.name}</h5>
                    <p className="text-primary fs-7 fw-semibold mb-3">{adv.role}</p>
                    <p className="text-muted fs-7 mb-0 lh-base">{adv.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Technicians & Eco-Guards (SMACON Blueprint Signature) */}
      <section className="py-5 py-lg-11 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge text-bg-dark mb-2 text-uppercase tracking-wider">
              Frontline Stewards
            </span>
            <h2 className="display-5 fw-bold mb-3 font-serif text-dark">
              Community Technicians &amp; Eco-Guards
            </h2>
            <p className="fs-5 text-muted mb-0" style={{ maxWidth: "800px", margin: "0 auto" }}>
              Mirroring our participatory philosophy, we proudly recognize the indigenous village representatives, former hunters, and youth assemblies safeguarding high-canopy ridges across Cross River State.
            </p>
          </div>

          <div className="row g-4">
            {communityStewards.map((steward, idx) => (
              <div key={idx} className="col-md-6 col-lg-4">
                <div className="card border-0 rounded-4 p-4 h-100 bg-light border-top border-4 border-success">
                  <span className="badge bg-primary text-white fs-8 w-fit mb-2">
                    {steward.landscape}
                  </span>
                  <h4 className="fw-bold mb-2 text-dark font-sans fs-5">
                    {steward.community}
                  </h4>
                  <div className="mb-3">
                    <span className="text-muted fs-8 text-uppercase tracking-wider fw-bold d-block mb-1">
                      Field Representatives:
                    </span>
                    <div className="d-flex flex-wrap gap-1">
                      {steward.representatives.map((rep, rIdx) => (
                        <span key={rIdx} className="badge bg-white text-dark border fs-8">
                          {rep}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-muted fs-7 mb-0 lh-base">
                    <strong>Operational Focus:</strong> {steward.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Ribbon */}
      <section className="py-5 bg-light border-top">
        <div className="container">
          <div className="text-center mb-4">
            <span className="badge text-bg-dark mb-2 text-uppercase tracking-wider">
              Global Support Network
            </span>
            <h3 className="display-6 fw-bold font-serif mb-2">
              Our International Partners &amp; Grantmakers
            </h3>
            <p className="fs-6 text-muted">
              Working hand-in-hand with verified environmental foundations and multilateral programs.
            </p>
          </div>

          <div className="row g-3 justify-content-center">
            {partnersData.map((p, idx) => (
              <div key={idx} className="col-md-4 col-lg-2 text-center">
                <div className="p-3 bg-white rounded-3 border h-100 d-flex flex-column justify-content-center align-items-center">
                  <iconify-icon icon="lucide:award" className="fs-3 text-success mb-2"></iconify-icon>
                  <strong className="fs-7 text-dark">{p.name}</strong>
                  <small className="text-muted fs-8">{p.role}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/contact" className="btn btn-outline-dark rounded-pill px-4 py-2 fw-bold text-decoration-none me-2">
              Explore Partnership Opportunities
            </Link>
            <Link to="/donate" className="btn btn-primary rounded-pill px-4 py-2 fw-bold text-decoration-none">
              Support Our Mission
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
