import { Link } from "react-router-dom";
import { supportTiersData } from "../../data/supportTiersData";

export default function PricingSection() {
  return (
    <section className="support-tiers-section py-5 py-lg-11 bg-light" id="support-conservation">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge text-bg-dark mb-2 text-uppercase tracking-wider">
            Direct Conservation Giving
          </span>
          <h2 className="display-5 fw-bold mb-2 font-serif text-dark">
            Ways to Support Our Conservation Work
          </h2>
          <p className="fs-5 text-muted mb-0" style={{ maxWidth: "750px", margin: "0 auto" }}>
            100% of contributions directly equip indigenous Eco-Guards, establish native tree nurseries, and finance women agro-processing cooperatives across Cross River State.
          </p>
        </div>

        <div className="row g-4 align-items-stretch justify-content-center">
          {supportTiersData.map((tier) => (
            <div key={tier.id} className="col-lg-4">
              <div
                className={`card h-100 p-4 p-xl-5 rounded-4 border-0 shadow-sm d-flex flex-column justify-content-between bg-white ${
                  tier.highlighted ? "border-top border-4 border-success shadow" : ""
                }`}
                style={{
                  borderTop: tier.highlighted ? "4px solid #155D27 !important" : "1px solid #E5E7EB"
                }}
              >
                <div>
                  {tier.highlighted && (
                    <span className="badge bg-success text-white mb-3 px-3 py-2 fs-8 fw-bold text-uppercase tracking-wider">
                      Highest Community Impact
                    </span>
                  )}
                  <h4 className="fw-bold mb-2 font-serif text-dark fs-5">{tier.name}</h4>
                  <p className="text-muted fs-7 mb-4">{tier.impact}</p>

                  <div className="d-flex align-items-baseline gap-2 mb-4">
                    <span className="display-6 fw-bold text-dark">{tier.amount}</span>
                    <span className="text-muted fs-7">({tier.equivalent})</span>
                  </div>

                  <div className="mb-4">
                    <span className="text-muted fs-8 text-uppercase tracking-wider fw-bold d-block mb-3">
                      What This Contribution Powers:
                    </span>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                      {tier.deliverables.map((item, fIdx) => (
                        <li key={fIdx} className="d-flex align-items-start gap-2 fs-7 text-dark">
                          <iconify-icon
                            icon="lucide:check-circle"
                            className="text-success fs-6 flex-shrink-0 mt-1"
                          ></iconify-icon>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-top">
                  <Link
                    to="/donate"
                    className={`btn w-100 py-3 rounded-pill fw-bold text-center text-decoration-none shadow-sm ${
                      tier.highlighted
                        ? "btn-primary text-white"
                        : "btn-outline-dark"
                    }`}
                    style={tier.highlighted ? { backgroundColor: "#155D27", borderColor: "#155D27" } : {}}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
