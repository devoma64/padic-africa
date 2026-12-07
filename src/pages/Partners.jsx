import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { partnersData } from "../data/partnersData";

export default function Partners() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  return (
    <div className="bg-white">
      <BannerInner
        title="Global Partners & Conservation Funders"
        subtitle="Working in audited, transparent collaboration with leading international conservation funds, United Nations agencies, and European foundations."
        bgImage="/assets/images/landscapes/afi-mountain-forest.jpg"
      />

      <section className="py-5" style={{ paddingTop: "4rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="mb-5" style={{ maxWidth: "780px" }}>
            <h2
              className="fw-bold mb-3"
              style={{ fontFamily: slabFont, color: gbEarth, fontSize: "clamp(1.75rem, 3vw, 2.35rem)" }}
            >
              Our International Partners &amp; Grantmakers
            </h2>
            <p className="mb-0" style={{ color: "#4a4a4a", fontSize: "1.02rem", lineHeight: 1.7 }}>
              PADIC-Africa works hand-in-hand with multilateral conservation institutions, Cross River National Park, and international NGOs to deliver measurable rainforest protection and rural enterprise outcomes.
            </p>
          </div>

          <div className="row g-4">
            {partnersData.map((partner, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-4 d-flex">
                <div
                  className="p-4 p-lg-5 w-100 d-flex flex-column justify-content-between"
                  style={{
                    backgroundColor: gbSage,
                    borderRadius: "6px",
                    borderLeft: `4px solid ${gbGreen}`,
                  }}
                >
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fw-semibold" style={{ color: gbGreen, fontSize: "0.84rem" }}>
                        {partner.role}
                      </span>
                      <span className="px-2 py-1 bg-white fw-medium" style={{ borderRadius: "4px", fontSize: "0.78rem", color: gbEarth }}>
                        {partner.country}
                      </span>
                    </div>
                    <h4 className="fw-bold mb-3" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.22rem" }}>
                      {partner.name}
                    </h4>
                    <p className="mb-4" style={{ color: "#3a3a3a", fontSize: "0.95rem", lineHeight: 1.62 }}>
                      <strong>Program Focus:</strong> {partner.focus}
                    </p>
                  </div>

                  <div
                    className="pt-3 d-flex align-items-center gap-2 fw-semibold"
                    style={{
                      borderTop: "1px solid rgba(16, 38, 14, 0.08)",
                      color: gbGreen,
                      fontSize: "0.85rem",
                    }}
                  >
                    <iconify-icon icon="lucide:check-circle" className="fs-6"></iconify-icon>
                    <span>Active Partnership</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialCallout
        title="Partner with Cross River’s Frontline Defenders"
        beforeHighlight="Are you a conservation foundation, research institution, or corporate partner seeking "
        highlightText="verifiable, community-owned rainforest impact with audited compliance"
        afterHighlight="? Let’s collaborate on protecting West Africa’s primary canopy."
        primaryLabel="Initiate Partnership Inquiry"
        primaryTo="/contact"
        secondaryLabel="Support Our Programs"
        secondaryTo="/donate"
      />
    </div>
  );
}
