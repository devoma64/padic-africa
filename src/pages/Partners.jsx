import BannerInner from "../components/common/BannerInner";
import { partnersData } from "../data/partnersData";
import { Link } from "react-router-dom";

export default function Partners() {
  return (
    <>
      <BannerInner
        title="Global Partners & Funders"
        breadcrumb="Institutional Alliances"
        bgImage="/assets/images/backgrounds/aboutus-banner.jpg"
      />

      <section className="py-5 py-lg-11 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge text-bg-dark mb-2 text-uppercase tracking-wider">
              Collaborative Network
            </span>
            <h2 className="display-5 fw-bold mb-3 font-serif text-dark">
              Our International Partners &amp; Grantmakers
            </h2>
            <p className="fs-5 text-muted mb-0" style={{ maxWidth: "800px", margin: "0 auto" }}>
              PADIC-Africa works in trusted, audited cooperation with leading global conservation funds, multilateral United Nations agencies, and European foundations to protect Nigeria's rainforests.
            </p>
          </div>

          <div className="row g-4 mb-5 pb-4">
            {partnersData.map((partner, idx) => (
              <div key={idx} className="col-md-6 col-lg-4">
                <div className="card border-0 shadow-sm rounded-4 p-4 p-xl-5 h-100 bg-light border-top border-4 border-success d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="badge bg-primary text-white fs-8">
                        {partner.role}
                      </span>
                      <span className="badge bg-white text-dark border fs-8">
                        {partner.country}
                      </span>
                    </div>

                    <h4 className="fw-bold font-serif text-dark fs-5 mb-2">
                      {partner.name}
                    </h4>

                    <p className="text-muted fs-6 mb-3 lh-base">
                      <strong>Program Focus:</strong> {partner.focus}
                    </p>
                  </div>

                  <div className="pt-3 border-top d-flex justify-content-between align-items-center text-muted fs-8">
                    <span className="text-success fw-semibold">
                      <iconify-icon icon="lucide:check-circle" className="me-1"></iconify-icon>
                      Active Partnership
                    </span>
                    <iconify-icon icon="lucide:arrow-up-right" className="fs-6 text-dark"></iconify-icon>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Become an Institutional Partner Banner */}
          <div
            className="p-4 p-lg-5 rounded-4 text-white text-center"
            style={{ background: "linear-gradient(135deg, #0A2413 0%, #155D27 100%)" }}
          >
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <span className="badge bg-white text-dark fw-bold mb-3 text-uppercase tracking-wider fs-8">
                  Grant Collaboration
                </span>
                <h3 className="display-6 fw-bold font-serif text-white mb-3">
                  Partner with Cross River’s Frontline Defenders
                </h3>
                <p className="fs-6 text-white text-opacity-90 mb-4 lh-base">
                  Are you an environmental grantmaker, philanthropic foundation, or academic institution looking to fund verifiable, community-owned conservation with rigorous field tracking and audited compliance?
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link to="/contact" className="btn btn-light btn-lg px-4 py-3 rounded-pill fw-bold text-dark text-decoration-none shadow">
                    Initiate Partnership Inquiry
                  </Link>
                  <Link to="/donate" className="btn btn-outline-light btn-lg px-4 py-3 rounded-pill fw-bold text-decoration-none">
                    Support Our Programs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
