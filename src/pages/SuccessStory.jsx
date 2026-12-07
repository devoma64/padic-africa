import { useState } from "react";
import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";

export default function SuccessStory() {
  const [activeAccordion, setActiveAccordion] = useState(0);

  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const sections = [
    {
      title: "1. Baseline Context: Iko-Esai & The 20,000-Hectare Rhoko Primate Camp",
      icon: "lucide:trees",
      content: (
        <div>
          <p>
            Iko-Esai community is an agrarian, forest-dependent settlement situated in Akamkpa Local Government Area of Cross River State, Nigeria. The community encompasses approximately <strong>20,000 hectares of pristine primary tropical rainforest</strong>, serving as a critical biological corridor connecting the Oban Division of Cross River National Park with the Afi Mountain Wildlife Sanctuary.
          </p>
          <p>
            This forest is globally recognized for harboring endangered IUCN Red List species, notably the <strong>drill monkey (Mandrillus leucophaeus)</strong>, the <strong>Nigeria-Cameroon chimpanzee (Pan troglodytes ellioti)</strong>, Preuss’s red colobus, and transient troops of the critically endangered <strong>Cross River gorilla</strong>.
          </p>
          <p className="mb-0">
            Historically, external illegal timber merchants and commercial poachers exploited rural poverty to clear timber and set indiscriminate wire snares. PADIC-Africa partnered with the community through support from the <strong>Critical Ecosystem Partnership Fund (CEPF)</strong> to establish an enduring, community-owned conservation sanctuary centered around Rhoko Primate Camp.
          </p>
        </div>
      ),
    },
    {
      title: "2. Community Institutional Governance: Esai Conservation Organisation (ECO)",
      icon: "lucide:shield",
      content: (
        <div>
          <p>
            Real conservation cannot be achieved through top-down enforcement. PADIC-Africa facilitated the democratic formation and formal registration of the <strong>Esai Conservation Organisation (ECO)</strong> as the legitimate community management authority.
          </p>
          <ul className="mb-0">
            <li className="mb-2"><strong>Customary Forest By-Laws:</strong> Enacted community-wide laws banning farming, chainsaw logging, and commercial hunting within the 20,000-hectare Rhoko core reserve.</li>
            <li className="mb-2"><strong>Community Patrol Mandate:</strong> Appointed indigenous youth as official community Eco-Guards equipped with GPS units and patrol allowances.</li>
            <li><strong>Boundary Demarcation:</strong> Surveyed and physically demarcated the boundary between agricultural community farmland and protected biodiversity corridors.</li>
          </ul>
        </div>
      ),
    },
    {
      title: "3. Forest Business Development: Bush Mango & Tree-Friendly Beekeeping",
      icon: "lucide:sprout",
      content: (
        <div>
          <p>
            To eliminate the economic temptation of illegal timber sales, PADIC-Africa introduced high-value sustainable agroforestry enterprises:
          </p>
          <ul className="mb-0">
            <li className="mb-2"><strong>Bush Mango (Irvingia gabonensis) Orchards:</strong> Provided farmers with high-yield, early-maturing bush mango seedlings. One hectare of cultivated bush mango generates an average annual household income of <strong>₦1,500,000 (~$4,200 USD)</strong>.</li>
            <li className="mb-2"><strong>Modern Apiculture (Beekeeping):</strong> Installed modern top-bar beehives along the forest periphery. Honey harvesting provides eco-guards with seasonal revenue while bees deter crop-raiding wildlife naturally.</li>
            <li><strong>Microcredit Access:</strong> Through the DEVCON Multi-purpose Cooperative, smallholder farmers access micro-loans to purchase processing tools and seedlings.</li>
          </ul>
        </div>
      ),
    },
    {
      title: "4. Women’s Livelihood Transformation: Semi-Mechanized Cassava Garri Processing",
      icon: "lucide:cog",
      content: (
        <div>
          <p>
            In Iko-Esai, women shoulder the heaviest burdens of rural food processing. Previously, preparing cassava garri required up to <strong>three days of backbreaking manual labor per basin</strong> (manual peeling, grating, sack-pressing, and open-fire frying).
          </p>
          <p>
            PADIC-Africa financed and installed modern <strong>semi-mechanized cassava processing equipment</strong>, including automated mechanical graters, hydraulic de-watering presses, and ergonomic roasting bays:
          </p>
          <div className="row g-3 my-3">
            <div className="col-md-6">
              <div className="p-3" style={{ backgroundColor: "#ffffff", borderRadius: "6px", borderLeft: `3px solid ${gbGreen}` }}>
                <span className="d-block" style={{ color: "#5c4a42", fontSize: "0.84rem" }}>Processing Capacity</span>
                <strong className="fs-5" style={{ fontFamily: slabFont, color: gbEarth }}>5 Basins / Day</strong>
                <span className="d-block" style={{ color: "#5c4a42", fontSize: "0.82rem" }}>Up from 1 basin every 3 days</span>
              </div>
            </div>
            <div className="col-md-6">
              <div className="p-3" style={{ backgroundColor: "#ffffff", borderRadius: "6px", borderLeft: `3px solid ${gbGreen}` }}>
                <span className="d-block" style={{ color: "#5c4a42", fontSize: "0.84rem" }}>Gross Women Revenue</span>
                <strong className="fs-5" style={{ fontFamily: slabFont, color: gbGreen }}>₦1,500,000+ / Year</strong>
                <span className="d-block" style={{ color: "#5c4a42", fontSize: "0.82rem" }}>Direct community cooperative income</span>
              </div>
            </div>
          </div>
          <p className="mb-0">
            This technological leap liberated hundreds of hours for rural women, financed children’s higher education, and established women as powerful advocates for forest preservation.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white">
      <BannerInner
        title="The Rhoko Forest Success Story"
        subtitle="Securing 20,000 hectares of primary primate habitat in Iko-Esai through community sovereignty, CEPF partnership, and women’s agro-enterprise."
        bgImage="/assets/images/wildlife/drill-monkey.jpg"
      />

      {/* Editorial Split Intro with Squared Photo */}
      <section className="py-5" style={{ paddingTop: "4rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row align-items-center g-4 g-lg-5 mb-5">
            <div className="col-12 col-lg-6">
              <h2
                className="fw-bold mb-3"
                style={{
                  fontFamily: slabFont,
                  color: gbEarth,
                  fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                  lineHeight: 1.2,
                }}
              >
                How Iko-Esai built Nigeria’s premier community-managed primate sanctuary
              </h2>
              <p className="mb-0" style={{ color: "#333333", fontSize: "1.02rem", lineHeight: 1.72 }}>
                Through a landmark partnership between PADIC-Africa, the Critical Ecosystem Partnership Fund (CEPF), and the Iko-Esai community, deforestation incursions dropped by over 80% while household incomes surged through bush mango orchards, apiculture, and women-led cassava processing.
              </p>
            </div>
            <div className="col-12 col-lg-6">
              <figure className="mb-0">
                <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                  <img
                    src="/assets/images/wildlife/drill-monkey.jpg"
                    alt="Endangered Drill Monkey in Rhoko Forest Sanctuary"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <figcaption
                  className="mt-2 ps-3"
                  style={{ fontSize: "0.85rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                >
                  Rhoko Forest Primate Sanctuary, Iko-Esai &mdash; 20,000 hectares of primary lowland rainforest
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Interactive Chapter Accordions in Soft Sage Style */}
          <div className="d-flex flex-column gap-3">
            {sections.map((sec, idx) => {
              const isOpen = activeAccordion === idx;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: gbSage,
                    borderRadius: "6px",
                    borderLeft: `4px solid ${gbGreen}`,
                    overflow: "hidden",
                  }}
                >
                  <button
                    type="button"
                    className="w-100 p-4 border-0 bg-transparent text-start d-flex justify-content-between align-items-center gap-3 fw-bold"
                    style={{
                      fontFamily: slabFont,
                      color: gbEarth,
                      fontSize: "1.15rem",
                    }}
                    onClick={() => setActiveAccordion(isOpen ? -1 : idx)}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <span
                        className="rounded-circle d-inline-flex align-items-center justify-content-center text-white flex-shrink-0"
                        style={{ width: "38px", height: "38px", backgroundColor: gbGreen }}
                      >
                        <iconify-icon icon={sec.icon} className="fs-6"></iconify-icon>
                      </span>
                      <span>{sec.title}</span>
                    </div>
                    <iconify-icon
                      icon={isOpen ? "lucide:chevron-up" : "lucide:chevron-down"}
                      className="fs-5 flex-shrink-0"
                      style={{ color: gbGreen }}
                    ></iconify-icon>
                  </button>
                  {isOpen && (
                    <div
                      className="p-4 pt-3"
                      style={{
                        borderTop: "1px solid rgba(16, 38, 14, 0.08)",
                        color: "#333333",
                        fontSize: "0.99rem",
                        lineHeight: 1.72,
                      }}
                    >
                      {sec.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <EditorialCallout
        title="Scale the Rhoko Model to More Forest Communities"
        beforeHighlight="Together with village assemblies, we can replicate this "
        highlightText="proven blueprint of primate sanctuary defense and women’s rural prosperity"
        afterHighlight=" across additional Cross River corridors."
        primaryLabel="Support Community Conservation"
        primaryTo="/donate"
        secondaryLabel="Explore All Programs"
        secondaryTo="/projects"
      />
    </div>
  );
}
