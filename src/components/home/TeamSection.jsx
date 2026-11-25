import { executiveTeam } from "../../data/teamData";
import { Link } from "react-router-dom";

export default function TeamSection() {
  return (
    <section className="meet-our-team py-5 py-lg-11 bg-white">
      <div className="container">
        <div className="d-flex flex-column gap-5">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-3">
            <div>
              <span className="badge text-bg-dark mb-2 text-uppercase tracking-wider">
                Leadership &amp; Field Coordination
              </span>
              <h2 className="display-5 fw-bold mb-2 font-serif text-dark">
                Executive Leadership Team
              </h2>
              <p className="fs-5 text-muted mb-0" style={{ maxWidth: "750px" }}>
                Dedicated conservation leaders, community organizers, and field coordinators driving community-based rainforest protection in Nigeria.
              </p>
            </div>
            <Link to="/about" className="btn btn-outline-dark rounded-pill px-4 py-2 fw-bold text-decoration-none">
              Full Governance &amp; Board
            </Link>
          </div>

          <div className="row g-4">
            {executiveTeam.map((member) => (
              <div key={member.id} className="col-sm-6 col-lg-3">
                <div className="card border-0 shadow-sm overflow-hidden h-100 rounded-4 bg-light">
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
      </div>
    </section>
  );
}
