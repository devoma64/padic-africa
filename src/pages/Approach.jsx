import { Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";

export default function Approach() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const modelBlocks = [
    {
      title: "Community-Led Forest Patrols & Park Partnership",
      description:
        "Rather than imposing outside enforcement, PADIC-Africa recruits, equips, and trains indigenous Eco-Guards across 16 buffer communities who work hand-in-hand with Cross River National Park rangers to stop wildfires, clear wire snares, and interdict illegal chainsaws.",
      image: "/assets/images/team/padic-eco-guards-elephant-monument.jpg",
      caption: "PADIC-Africa leadership and community Eco-Guards at Cross River National Park",
      ctaLabel: "Explore Forest Management",
      ctaLink: "/forest-management",
    },
    {
      title: "Customary By-Laws & Indigenous Land Tenure",
      description:
        "Conservation endures when village assemblies own the mandate. We facilitate participatory GIS boundary mapping, help communities ratify zero-deforestation by-laws, and defend communal forest sovereignty against predatory commercial logging concessions.",
      image: "/assets/images/portfolio/forest-management-patrol.jpg",
      caption: "Community forest custodians monitoring demarcated primary rainforest zones",
      ctaLabel: "Explore Customary Governance",
      ctaLink: "/governance",
    },
    {
      title: "100% Indigenous Canopy Restoration",
      description:
        "Across 5 village-managed shaded nurseries, women and youth cooperatives collect wild germplasm and raise 25,000+ native ebony, bush mango, black afara, and mahogany seedlings to seal severed primate corridors.",
      image: "/assets/images/nursery/community-nursery-tending.jpg",
      caption: "Village stewards cultivating native hardwood seedlings under palm-thatch shade",
      ctaLabel: "Explore Forest Restoration",
      ctaLink: "/forest-restoration",
    },
    {
      title: "Forest-Friendly Rural Enterprises & Bee Farming",
      description:
        "Lasting forest protection requires dignified local prosperity. Through top-bar beekeeping, high-yield bush mango orchards, shade cocoa field schools, and semi-mechanized cassava mills, families earn sustainable incomes without cutting primary trees.",
      image: "/assets/images/portfolio/bee-hive-topbar.jpg",
      caption: "Modern Kenya top-bar beehives defending buffer edges and generating seasonal honey income",
      ctaLabel: "Explore Bee Farming",
      ctaLink: "/bee-farming",
    },
  ];

  return (
    <div className="bg-white">
      <BannerInner
        title="Our Conservation Approach"
        subtitle="Uniting indigenous forest sovereignty, frontline Eco-Guard patrols, native canopy restoration, and forest-friendly livelihoods across Cross River State."
        ctaLabel="Support our 100% direct model"
        ctaTo="/donate"
        bgImage="/assets/images/landscapes/afi-mountain-forest.jpg"
      />

      {/* Top 2-Column Sage Summary Cards */}
      <section className="py-5" style={{ paddingTop: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-md-6 d-flex">
              <div className="p-4 p-lg-5 w-100" style={{ backgroundColor: gbSage, borderRadius: "6px" }}>
                <h3 className="fw-bold mb-3" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.45rem" }}>
                  100% Direct Conservation Accountability
                </h3>
                <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "1rem", lineHeight: 1.68 }}>
                  Every designated conservation contribution goes directly toward equipping community Eco-Guards, running indigenous tree nurseries, installing modern beehives, and supporting rural women’s agro-processing cooperatives—audited annually under CAC and SCUML compliance.
                </p>
              </div>
            </div>
            <div className="col-12 col-md-6 d-flex">
              <div className="p-4 p-lg-5 w-100" style={{ backgroundColor: gbSage, borderRadius: "6px" }}>
                <h3 className="fw-bold mb-3" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.45rem" }}>
                  Two Decades of Grassroots Trust
                </h3>
                <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "1rem", lineHeight: 1.68 }}>
                  Founded in 2001 as Development Concerns (DEVCON), PADIC-Africa partners directly with traditional councils, village youth, Cross River National Park, and global grantmakers to turn vulnerable forest borders into resilient wildlife sanctuaries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating 50/50 Editorial Pillars */}
      {modelBlocks.map((block, idx) => {
        const isPhotoLeft = idx % 2 === 1;
        return (
          <section key={idx} style={{ padding: "3rem 0" }}>
            <div className="container" style={{ maxWidth: "1140px" }}>
              <div className="row align-items-center g-4 g-lg-5">
                <div
                  className={`col-12 col-lg-6 ${
                    isPhotoLeft ? "order-2 order-lg-2 ps-lg-4" : "order-2 order-lg-1 pe-lg-4"
                  }`}
                >
                  <h2
                    className="fw-bold mb-3"
                    style={{
                      fontFamily: slabFont,
                      color: gbEarth,
                      fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
                      lineHeight: 1.2,
                    }}
                  >
                    {block.title}
                  </h2>
                  <p className="mb-4" style={{ color: "#333333", fontSize: "1.02rem", lineHeight: 1.72 }}>
                    {block.description}
                  </p>
                  <Link
                    to={block.ctaLink}
                    className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                    style={{
                      backgroundColor: gbGreen,
                      border: "none",
                      borderRadius: "6rem",
                      padding: "0.85rem 1.75rem",
                      fontFamily: slabFont,
                      fontSize: "0.95rem",
                      transition: "background-color 0.25s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                  >
                    <span>{block.ctaLabel}</span>
                    <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                  </Link>
                </div>

                <div
                  className={`col-12 col-lg-6 ${
                    isPhotoLeft ? "order-1 order-lg-1" : "order-1 order-lg-2"
                  }`}
                >
                  <figure className="mb-0">
                    <div className="overflow-hidden shadow-sm" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                      <img
                        src={block.image}
                        alt={block.title}
                        className="w-100 h-100 object-fit-cover"
                        style={{ objectPosition: idx === 0 ? "center 25%" : "center center" }}
                      />
                    </div>
                    <figcaption
                      className="mt-2 ps-3"
                      style={{ fontSize: "0.85rem", color: gbEarth, borderLeft: `1px solid ${gbGreen}` }}
                    >
                      {block.caption}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <EditorialCallout
        title="Join Us in Defending Nigeria’s Last Rainforests"
        beforeHighlight="Whether funding Eco-Guard patrol units, sponsoring indigenous nurseries, or collaborating on landscape research, "
        highlightText="100% of your designated support reaches the frontline communities"
        afterHighlight=" protecting Cross River’s wildlife and primary canopy."
        primaryLabel="Donate Now"
        primaryTo="/donate"
        secondaryLabel="Contact Our Team"
        secondaryTo="/contact"
      />
    </div>
  );
}
