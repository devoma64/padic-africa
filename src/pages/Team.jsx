import BannerInner from "../components/common/BannerInner";
import { executiveTeam, boardAndAdvisory, communityStewards } from "../data/teamData";
import { Link } from "react-router-dom";

export default function Team() {
  return (
    <>
      <BannerInner
        title="Our Team & Field Stewards"
        breadcrumb="Leadership & Community Technicians"
        bgImage="/assets/images/backgrounds/aboutus-banner.jpg"
      />

      {/* Intro */}
      <section className="py-5 py-lg-11 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge text-bg-dark mb-2 text-uppercase tracking-wider">
              People Behind the Mission
            </span>
            <h2 className="display-5 fw-bold mb-3 font-serif text-dark">
              Leadership, Scientists &amp; Indigenous Forest Guardians
            </h2>
            <p className="fs-5 text-muted mb-0" style={{ maxWidth: "800px", margin: "0 auto" }}>
              PADIC-Africa operates as a unified conservation family: seasoned environmental managers, legal defenders, scientific advisors, and indigenous village rangers patrolling the high-canopy ridges of Cross River State.
            </p>
          </div>

          {/* Tier 1: Executive Leadership */}
          <div className="mb-5 pb-4">
            <div className="d-flex align-items-center gap-3 mb-4 border-bottom pb-2">
              <span className="round-36 rounded-circle bg-success text-white d-flex align-items-center justify-content-center fw-bold fs-7" style={{ width: "36px", height: "36px" }}>
                01
              </span>
              <h3 className="fw-bold font-serif fs-4 mb-0 text-dark">Executive Leadership Team</h3>
            </div>

            <div className="row g-4">
              {executiveTeam.map((member) => (
                <div key={member.id} className="col-sm-6 col-lg-3">
                  <div className="card border-0 shadow-sm overflow-hidden h-100 rounded-4 bg-light">
                    <div style={{ height: "300px" }} className="overflow-hidden position-relative">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-100 h-100 object-fit-cover"
                      />
                      <span className="position-absolute bottom-0 start-0 m-3 badge bg-dark bg-opacity-75 text-white fs-8">
                        {member.credentials}
                      </span>
                    </div>
                    <div className="card-body p-4 text-center d-flex flex-column justify-content-between">
                      <div>
                        <h5 className="fw-bold mb-1 font-serif text-dark fs-5">{member.name}</h5>
                        <p className="text-primary fs-7 fw-semibold mb-3">{member.role}</p>
                        <p className="text-muted fs-7 mb-0 lh-base">{member.bio}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tier 2: Board of Trustees & Advisory Council */}
          <div className="mb-5 pb-4">
            <div className="d-flex align-items-center gap-3 mb-4 border-bottom pb-2">
              <span className="round-36 rounded-circle bg-dark text-white d-flex align-items-center justify-content-center fw-bold fs-7" style={{ width: "36px", height: "36px" }}>
                02
              </span>
              <h3 className="fw-bold font-serif fs-4 mb-0 text-dark">Board of Trustees &amp; Scientific Advisory</h3>
            </div>

            <div className="row g-4">
              {boardAndAdvisory.map((adv, idx) => (
                <div key={idx} className="col-md-4">
                  <div className="card border-0 shadow-sm rounded-4 p-4 p-xl-5 h-100 bg-white border-top border-4 border-success">
                    <span className="badge bg-light text-dark border mb-3 w-fit fs-8 fw-bold">
                      {adv.institution}
                    </span>
                    <h5 className="fw-bold mb-1 font-serif text-dark fs-5">{adv.name}</h5>
                    <p className="text-primary fs-7 fw-semibold mb-3">{adv.role}</p>
                    <p className="text-muted fs-7 mb-0 lh-base">{adv.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tier 3: Community Stewards & Eco-Guards (SMACON Blueprint Signature) */}
          <div>
            <div className="d-flex align-items-center gap-3 mb-4 border-bottom pb-2">
              <span className="round-36 rounded-circle bg-warning text-dark d-flex align-items-center justify-content-center fw-bold fs-7" style={{ width: "36px", height: "36px" }}>
                03
              </span>
              <h3 className="fw-bold font-serif fs-4 mb-0 text-dark">Community Technicians &amp; Eco-Guard Units</h3>
            </div>

            <p className="text-muted fs-6 mb-4">
              In true alignment with our participatory ethos, we honor the community-elected youth, former hunters, and village technicians who maintain daily vigilance on the front lines.
            </p>

            <div className="row g-4">
              {communityStewards.map((steward, idx) => (
                <div key={idx} className="col-md-6 col-lg-4">
                  <div className="card border-0 rounded-4 p-4 h-100 bg-light border-top border-4 border-success">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-primary text-white fs-8">
                        {steward.landscape}
                      </span>
                      <iconify-icon icon="lucide:shield-check" className="text-success fs-5"></iconify-icon>
                    </div>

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

          {/* Action CTA */}
          <div className="text-center mt-5 pt-4">
            <Link to="/contact" className="btn btn-outline-dark rounded-pill px-4 py-3 fw-bold me-2 text-decoration-none">
              Inquire About Joining Field Operations
            </Link>
            <Link to="/donate" className="btn btn-primary rounded-pill px-4 py-3 fw-bold text-decoration-none" style={{ backgroundColor: "#155D27" }}>
              Equip an Eco-Guard Patrol Unit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
