import { Link } from "react-router-dom";

export default function SpeciesHabitatsShowcase() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const speciesList = [
    {
      id: "cross-river-gorilla",
      title: "Cross River Gorilla",
      partner: "Afi Mountain & Rhoko Sanctuary",
      image: "/assets/images/wildlife/cross-river-gorilla.jpg",
      link: "/primate-sanctuaries",
      donateLink: "/donate",
      description:
        "Fewer than 300 individuals survive in the wild across the rugged Cross River highlands.",
    },
    {
      id: "drill-monkey",
      title: "Drill Monkey",
      partner: "Afi Wildlife Sanctuary Corridor",
      image: "/assets/images/wildlife/drill-monkey.jpg",
      link: "/primate-sanctuaries",
      donateLink: "/donate",
      description:
        "One of Africa’s most endangered primates, safeguarded inside community-managed rainforests.",
    },
    {
      id: "nigeria-cameroon-chimp",
      title: "Nigeria-Cameroon Chimpanzee",
      partner: "Ekuri & Okpon Rainforest Buffer",
      image: "/assets/images/wildlife/nigeria-cameroon-chimpanzee.jpg",
      link: "/primate-sanctuaries",
      donateLink: "/donate",
      description:
        "The most threatened chimpanzee subspecies globally, protected by indigenous Eco-Guard patrols.",
    },
    {
      id: "forest-elephant",
      title: "African Forest Elephants",
      partner: "Cross River National Park Buffer",
      image: "/assets/images/wildlife/african-forest-elephant.jpg",
      link: "/landscapes",
      donateLink: "/donate",
      description:
        "Keystone architects of primary tropical forests whose seed dispersal sustains the canopy.",
    },
    {
      id: "white-bellied-pangolin",
      title: "White-Bellied Pangolin",
      partner: "Iko-Esai Community Patrols",
      image: "/assets/images/wildlife/white-bellied-pangolin.jpg",
      link: "/forest-management",
      donateLink: "/donate",
      description:
        "Strictly protected through community snare-clearing sweeps against illegal wildlife trafficking.",
    },
    {
      id: "buffer-apiculture",
      title: "Honeybees",
      partner: "Bee Farming",
      image: "/assets/images/portfolio/bee-hive-topbar.jpg",
      link: "/bee-farming",
      donateLink: "/donate",
      description:
        "Modern top-bar apiaries generating fire-free income while peacefully deterring crop raids.",
    },
  ];

  return (
    <section
      className="bg-white w-100"
      style={{
        paddingTop: "clamp(3rem, 5vw, 4.5rem)",
        paddingBottom: "clamp(4rem, 6vw, 5.5rem)",
      }}
    >
      <div className="container" style={{ maxWidth: "1140px" }}>
        {/* Section Header - Green Boots Editorial Style */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "740px" }}>
          <h2
            className="fw-bold mb-3"
            style={{
              fontFamily: slabFont,
              color: gbEarth,
              fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)",
              lineHeight: 1.1,
            }}
          >
            Species We Protect
          </h2>
          <p
            className="mb-4"
            style={{
              color: "#4a4a4a",
              fontSize: "clamp(1rem, 1.4vw, 1.18rem)",
              lineHeight: 1.6,
            }}
          >
            Meet the vulnerable wildlife and ancient canopies we are safeguarding across Cross River State, Nigeria.
          </p>

          <Link
            to="/primate-sanctuaries"
            className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
            style={{
              backgroundColor: gbGreen,
              border: "none",
              borderRadius: "6rem",
              padding: "0.8rem 1.8rem",
              fontFamily: slabFont,
              fontSize: "0.95rem",
              transition: "background-color 0.25s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
          >
            <span>Explore All Wildlife</span>
            <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
          </Link>
        </div>

        {/* Clean 3-Column Squared Card Grid (Zero Clipped Edges) */}
        <div className="row g-4 align-items-stretch">
          {speciesList.map((item) => (
            <div key={item.id} className="col-12 col-md-6 col-lg-4 d-flex">
              <article
                className="w-100 d-flex flex-column overflow-hidden"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  boxShadow: "0 10px 26px rgba(16, 38, 14, 0.05)",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 16px 34px rgba(16, 38, 14, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 26px rgba(16, 38, 14, 0.05)";
                }}
              >
                {/* Unobstructed 4:3 Squared Wildlife Photo */}
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-100 h-100 object-fit-cover"
                    style={{
                      transition: "transform 0.45s ease",
                      objectPosition: item.id === "nigeria-cameroon-chimp" ? "center 35%" : "center center",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>

                {/* Clean Sage Editorial Body */}
                <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between text-start">
                  <div>
                    <h3
                      className="fw-bold mb-1"
                      style={{
                        fontFamily: slabFont,
                        color: gbEarth,
                        fontSize: "1.28rem",
                        lineHeight: 1.25,
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="fw-semibold mb-2"
                      style={{
                        color: gbGreen,
                        fontSize: "0.86rem",
                      }}
                    >
                      {item.partner}
                    </p>
                    <p
                      className="mb-4"
                      style={{
                        color: "#3a3a3a",
                        fontSize: "0.93rem",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Clean Actions Row */}
                  <div
                    className="d-flex align-items-center justify-content-between pt-3"
                    style={{ borderTop: "1px solid rgba(16, 38, 14, 0.08)" }}
                  >
                    <Link
                      to={item.donateLink}
                      className="btn fw-semibold text-white text-decoration-none"
                      style={{
                        backgroundColor: gbGreen,
                        border: "none",
                        borderRadius: "6rem",
                        padding: "0.45rem 1.2rem",
                        fontFamily: slabFont,
                        fontSize: "0.86rem",
                        transition: "background-color 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                    >
                      Donate
                    </Link>

                    <Link
                      to={item.link}
                      className="text-decoration-none d-inline-flex align-items-center gap-1 fw-semibold"
                      style={{
                        color: gbEarth,
                        fontFamily: slabFont,
                        fontSize: "0.88rem",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = gbGreen)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = gbEarth)}
                    >
                      <span>Learn more</span>
                      <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
