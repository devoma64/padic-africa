import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { executiveTeam, boardAndAdvisory, communityStewards } from "../data/teamData";

export default function Team() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  return (
    <div className="bg-white">
      <BannerInner
        title="Our Team & Indigenous Forest Guardians"
        subtitle="Seasoned environmental leaders, scientific advisors, and community-elected Eco-Guards protecting Cross River’s primary rainforests."
        bgImage="/assets/images/team/padic-eco-guards-elephant-monument.jpg"
      />

      <section className="py-5" style={{ paddingTop: "4rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          {/* Tier 1: Executive Leadership */}
          <div className="mb-5 pb-3">
            <h2
              className="fw-bold mb-4"
              style={{ fontFamily: slabFont, color: gbEarth, fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}
            >
              Executive Leadership Team
            </h2>
            <div className="row g-4">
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
                      <h5 className="fw-bold mb-1" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.12rem" }}>
                        {member.name}
                      </h5>
                      <p className="fw-semibold mb-1" style={{ color: gbGreen, fontSize: "0.88rem" }}>
                        {member.role}
                      </p>
                      <small className="d-block mb-3" style={{ color: "#5c4a42", fontSize: "0.8rem" }}>
                        {member.credentials}
                      </small>
                      <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.9rem", lineHeight: 1.58 }}>
                        {member.bio}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Tier 2: Board of Trustees & Scientific Advisory */}
          <div className="mb-5 pb-3">
            <h2
              className="fw-bold mb-4"
              style={{ fontFamily: slabFont, color: gbEarth, fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}
            >
              Board of Trustees &amp; Scientific Advisory
            </h2>
            <div className="row g-4">
              {boardAndAdvisory.map((adv, idx) => (
                <div key={idx} className="col-12 col-md-4 d-flex">
                  <div
                    className="p-4 p-lg-5 w-100"
                    style={{ backgroundColor: gbSage, borderRadius: "6px", borderLeft: `4px solid ${gbGreen}` }}
                  >
                    <small className="d-block fw-semibold mb-2" style={{ color: gbGreen }}>
                      {adv.institution}
                    </small>
                    <h4 className="fw-bold mb-1" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.2rem" }}>
                      {adv.name}
                    </h4>
                    <p className="fw-semibold mb-3" style={{ color: "#5c4a42", fontSize: "0.88rem" }}>
                      {adv.role}
                    </p>
                    <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.94rem", lineHeight: 1.62 }}>
                      {adv.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tier 3: Community Technicians & Eco-Guard Units */}
          <div>
            <h2
              className="fw-bold mb-2"
              style={{ fontFamily: slabFont, color: gbEarth, fontSize: "clamp(1.7rem, 3vw, 2.3rem)" }}
            >
              Community Technicians &amp; Eco-Guard Units
            </h2>
            <p className="mb-4" style={{ color: "#4a4a4a", maxWidth: "760px", fontSize: "1rem", lineHeight: 1.68 }}>
              We honor the indigenous youth, former hunters, and village representatives who patrol the high-canopy ridges daily alongside Cross River National Park.
            </p>

            <div className="row g-4">
              {communityStewards.map((steward, idx) => (
                <div key={idx} className="col-12 col-md-6 col-lg-4 d-flex">
                  <div
                    className="p-4 w-100"
                    style={{ backgroundColor: gbSage, borderRadius: "6px", borderLeft: `4px solid ${gbGreen}` }}
                  >
                    <h4 className="fw-bold mb-1" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.18rem" }}>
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
                    <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.92rem", lineHeight: 1.58 }}>
                      <strong>Operational Focus:</strong> {steward.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EditorialCallout
        title="Equip Our Frontline Forest Guardians"
        beforeHighlight="Join our conservation community by supporting field kits, GPS units, and stipends for "
        highlightText="community-elected Eco-Guards protecting Cross River’s wildlife"
        afterHighlight=" every single day."
        primaryLabel="Equip an Eco-Guard Unit"
        primaryTo="/donate"
        secondaryLabel="Inquire About Field Operations"
        secondaryTo="/contact"
      />
    </div>
  );
}
