import { Link } from "react-router-dom";

export default function ApproachSection() {
  const sections = [
    {
      id: "forest-defense",
      category: "Climate & Forest Protection",
      titleLine1: "Forest",
      titleLine2: "management",
      description:
        "Community-led wildfire prevention and Eco-Guard patrols. Save forest from wildfires, illegal logging, mitigate climate change, and protect local livelihoods and biodiversity.",
      image: "/assets/images/portfolio/forest-management-patrol.jpg",
      isPlaceholder: false,
      placeholderLabel: "Forest Management Patrol Photo",
      link: "/forest-management",
      buttonText: "Read More"
    },
    {
      id: "forest-restoration",
      category: "Reforestation & Canopy Regeneration",
      titleLine1: "Forest",
      titleLine2: "restoration",
      description:
        "Community-managed shaded nurseries cultivating 25,000+ native hardwood seedlings and distributing them for corridor enrichment across Afi Mountain and Okpon reserves.",
      image: "/assets/images/nursery/community-nursery-tending.jpg",
      isRestorationMosaic: true,
      mosaicImages: [
        { src: "/assets/images/nursery/community-nursery-tending.jpg", label: "Community Nursery Tending" },
        { src: "/assets/images/nursery/seedlings-distribution-truck.jpg", label: "Seedling Distribution" },
        { src: "/assets/images/nursery/nursery-ebony.jpg", label: "Ebony Bed" },
        { src: "/assets/images/nursery/nursery-dry-season-bush-mango.jpg", label: "Bush Mango" },
        { src: "/assets/images/nursery/nursery-black-afara.jpg", label: "Black Afara" }
      ],
      isPlaceholder: false,
      placeholderLabel: "Forest Restoration & Native Tree Nursery Photo",
      link: "/forest-restoration",
      buttonText: "Read More"
    },
    {
      id: "bee-farming",
      category: "Community Livelihoods & Apiculture",
      titleLine1: "Bee",
      titleLine2: "farming",
      description:
        "Deploying modern top-bar beehives along forest buffer borders. Beekeeping provides dependable seasonal income for Eco-Guards while naturally deterring crop-raiding wildlife.",
      image: "/assets/images/portfolio/bee-hive-topbar.jpg",
      secondaryImage: "/assets/images/portfolio/beekeepers-protective-suits.jpg",
      isDualImage: true,
      isPlaceholder: false,
      placeholderLabel: "Bee Farming & Honey Apiary Photo",
      link: "/bee-farming",
      buttonText: "Read More",
      reverse: true
    }
  ];

  return (
    <section
      className="our-approach-section bg-white overflow-hidden position-relative"
      style={{
        paddingTop: "clamp(3.5rem, 5.5vw, 5.5rem)",
        paddingBottom: "clamp(6rem, 9vw, 9.5rem)"
      }}
    >
      {/* 
        Container Calculation:
        Standard responsive margins:
        Left margin on desktop: clamp(2rem, 9.5vw, 10rem)
        Right margin is 0 because images bleed fully across to the right edge (100vw).
      */}
      <div
        className="w-100 position-relative"
        style={{
          paddingLeft: "clamp(1.5rem, 9.5vw, 10rem)",
          paddingRight: 0
        }}
      >
        {/* Section Header - Exactly offset & positioned as in SMACON */}
        <div
          style={{
            marginBottom: "clamp(3.5rem, 5.5vw, 5rem)",
            // In SMACON, 'OUR APPROACH' and the subtext are indented further to the right
            paddingLeft: "clamp(0rem, 11vw, 12rem)"
          }}
        >
          <span
            className="d-block fw-bold mb-2 text-uppercase"
            style={{
              color: "#EB6100",
              fontSize: "0.95rem",
              letterSpacing: "0.06em"
            }}
          >
            OUR APPROACH
          </span>
          <h2
            className="fw-bold text-dark font-sans mb-0"
            style={{
              fontSize: "clamp(1.75rem, 2.5vw, 2.25rem)",
              lineHeight: 1.25,
              maxWidth: "580px",
              letterSpacing: "-0.015em",
              color: "#1A202C"
            }}
          >
            Addressing critical planetary issues through community-led conservation.
          </h2>
        </div>

        {/* Sequential Approach Blocks */}
        <div
          className="d-flex flex-column"
          style={{ gap: "clamp(5rem, 8vw, 8.5rem)" }}
        >
          {sections.map((sec) => (
            <div
              key={sec.id}
              id={sec.id}
              className="position-relative w-100"
              style={{ scrollMarginTop: "120px" }}
            >
              {/* Desktop / Large Screen Layout: Exact SMACON Geometry (585px - 620px tall) */}
              <div
                className="d-none d-lg-block position-relative w-100"
                style={{
                  minHeight: "560px",
                  height: "clamp(560px, 42vw, 630px)"
                }}
              >
                {/* 
                  1. The Image Container:
                  - Normal: Top Shelf starts at ~9.5% from left, main body starts at ~25.5%, extends to 100% (right bleed)
                  - Reverse: Starts at left 0 (left bleed), main body ends at ~74.5%, top shelf extends to ~90.5%
                */}
                <div
                  className="position-absolute top-0 h-100 overflow-hidden"
                  style={{
                    left: 0,
                    right: 0,
                    clipPath: sec.reverse
                      ? "polygon(0 0, 90.5% 0, 90.5% 42px, 74.5% 42px, 74.5% 100%, 0 100%)"
                      : "polygon(9.5% 0, 100% 0, 100% 100%, 25.5% 100%, 25.5% 42px, 9.5% 42px)",
                    backgroundColor: "#072011",
                    zIndex: 1
                  }}
                >
                  {sec.isRestorationMosaic ? (
                    <div className="d-flex w-100 h-100 g-0">
                      <div className="w-50 h-100 position-relative overflow-hidden">
                        <img
                          src={sec.mosaicImages[0].src}
                          alt={sec.mosaicImages[0].label}
                          className="w-100 h-100 object-fit-cover"
                        />
                      </div>
                      <div className="w-50 h-100 d-flex flex-column g-0">
                        <div className="d-flex h-50 g-0">
                          <div className="w-50 h-100 position-relative overflow-hidden border-start border-bottom border-white border-opacity-25">
                            <img
                              src={sec.mosaicImages[1].src}
                              alt={sec.mosaicImages[1].label}
                              className="w-100 h-100 object-fit-cover"
                            />
                          </div>
                          <div className="w-50 h-100 position-relative overflow-hidden border-start border-bottom border-white border-opacity-25">
                            <img
                              src={sec.mosaicImages[2].src}
                              alt={sec.mosaicImages[2].label}
                              className="w-100 h-100 object-fit-cover"
                            />
                          </div>
                        </div>
                        <div className="d-flex h-50 g-0">
                          <div className="w-50 h-100 position-relative overflow-hidden border-start border-white border-opacity-25">
                            <img
                              src={sec.mosaicImages[3].src}
                              alt={sec.mosaicImages[3].label}
                              className="w-100 h-100 object-fit-cover"
                            />
                          </div>
                          <div className="w-50 h-100 position-relative overflow-hidden border-start border-white border-opacity-25">
                            <img
                              src={sec.mosaicImages[4].src}
                              alt={sec.mosaicImages[4].label}
                              className="w-100 h-100 object-fit-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : sec.isDualImage ? (
                    <div className="d-flex w-100 h-100 g-0">
                      <div className="w-50 h-100 position-relative border-end border-white border-opacity-25">
                        <img
                          src={sec.image}
                          alt="Top-Bar Beehive"
                          className="w-100 h-100 object-fit-cover"
                          style={{ filter: "brightness(0.96) contrast(1.05)" }}
                        />
                      </div>
                      <div className="w-50 h-100 position-relative">
                        <img
                          src={sec.secondaryImage}
                          alt="Beekeepers in Protective Suits"
                          className="w-100 h-100 object-fit-cover"
                          style={{ filter: "brightness(0.96) contrast(1.05)" }}
                        />
                      </div>
                    </div>
                  ) : (
                    <img
                      src={sec.image}
                      alt={`${sec.titleLine1} ${sec.titleLine2}`}
                      className="w-100 h-100 object-fit-cover"
                      style={{
                        filter: sec.isPlaceholder
                          ? "brightness(0.7) contrast(1.1)"
                          : "brightness(0.97) contrast(1.04)"
                      }}
                    />
                  )}
                </div>

                {/* 
                  2. The White Text Content:
                  - Normal: Inset on the left (left: 0)
                  - Reverse: Inset on the right (right: "clamp(1.5rem, 9.5vw, 10rem)")
                */}
                <div
                  className="position-absolute d-flex flex-column justify-content-start"
                  style={{
                    top: "42px",
                    left: sec.reverse ? "auto" : 0,
                    right: sec.reverse ? "clamp(1.5rem, 9.5vw, 10rem)" : "auto",
                    width: "25.5%",
                    minWidth: "290px",
                    maxWidth: "350px",
                    paddingRight: sec.reverse ? 0 : "2rem",
                    paddingLeft: sec.reverse ? "2rem" : 0,
                    paddingTop: "0.75rem",
                    paddingBottom: "1.5rem",
                    backgroundColor: "#FFFFFF",
                    zIndex: 2
                  }}
                >
                  <span
                    className="d-block fw-semibold mb-2"
                    style={{
                      fontSize: "0.88rem",
                      color: "#4A5568",
                      letterSpacing: "0.01em"
                    }}
                  >
                    {sec.category}
                  </span>

                  <h3
                    className="font-sans mb-3 text-capitalize"
                    style={{
                      color: "#EB6100",
                      fontSize: "clamp(2.35rem, 3.4vw, 3.2rem)",
                      fontWeight: 800,
                      lineHeight: 1.05,
                      letterSpacing: "-0.025em"
                    }}
                  >
                    {sec.titleLine1}
                    <br />
                    {sec.titleLine2}
                  </h3>

                  <p
                    className="mb-4"
                    style={{
                      fontSize: "0.93rem",
                      lineHeight: 1.6,
                      color: "#2D3748",
                      maxWidth: "280px"
                    }}
                  >
                    {sec.description}
                  </p>

                  <div>
                    <Link
                      to={sec.link}
                      className="btn fw-semibold text-white text-capitalize d-inline-flex align-items-center justify-content-center text-decoration-none shadow-none"
                      style={{
                        backgroundColor: "#6CA121",
                        borderColor: "#6CA121",
                        borderRadius: "2px",
                        padding: "9px 24px",
                        fontSize: "0.9rem",
                        letterSpacing: "0.02em",
                        transition: "background-color 0.2s ease"
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                    >
                      {sec.buttonText}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Mobile / Tablet View (< 992px) */}
              <div className="d-lg-none pe-3 pe-sm-4">
                <div className="position-relative mb-4" style={{ height: "clamp(280px, 50vw, 380px)" }}>
                  {sec.isRestorationMosaic ? (
                    <div className="d-flex w-100 h-100 gap-1 rounded-1 overflow-hidden">
                      <div className="w-50 h-100 position-relative">
                        <img
                          src={sec.mosaicImages[0].src}
                          alt={sec.mosaicImages[0].label}
                          className="w-100 h-100 object-fit-cover"
                        />
                      </div>
                      <div className="w-50 h-100 d-flex flex-column gap-1">
                        <div className="h-50 d-flex gap-1">
                          <img
                            src={sec.mosaicImages[1].src}
                            alt={sec.mosaicImages[1].label}
                            className="w-50 h-100 object-fit-cover"
                          />
                          <img
                            src={sec.mosaicImages[2].src}
                            alt={sec.mosaicImages[2].label}
                            className="w-50 h-100 object-fit-cover"
                          />
                        </div>
                        <div className="h-50 d-flex gap-1">
                          <img
                            src={sec.mosaicImages[3].src}
                            alt={sec.mosaicImages[3].label}
                            className="w-50 h-100 object-fit-cover"
                          />
                          <img
                            src={sec.mosaicImages[4].src}
                            alt={sec.mosaicImages[4].label}
                            className="w-50 h-100 object-fit-cover"
                          />
                        </div>
                      </div>
                    </div>
                  ) : sec.isDualImage ? (
                    <div className="d-flex w-100 h-100 gap-1 rounded-1 overflow-hidden">
                      <img
                        src={sec.image}
                        alt="Top-Bar Beehive"
                        className="w-50 h-100 object-fit-cover"
                      />
                      <img
                        src={sec.secondaryImage}
                        alt="Beekeepers in Protective Suits"
                        className="w-50 h-100 object-fit-cover"
                      />
                    </div>
                  ) : (
                    <img
                      src={sec.image}
                      alt={`${sec.titleLine1} ${sec.titleLine2}`}
                      className="w-100 h-100 object-fit-cover rounded-1"
                    />
                  )}
                </div>

                <div>
                  <span className="d-block text-muted fw-semibold mb-1" style={{ fontSize: "0.85rem" }}>
                    {sec.category}
                  </span>
                  <h3
                    className="font-sans mb-2"
                    style={{
                      color: "#EB6100",
                      fontSize: "2rem",
                      fontWeight: 800,
                      lineHeight: 1.1
                    }}
                  >
                    {sec.titleLine1} {sec.titleLine2}
                  </h3>
                  <p className="text-muted fs-6 mb-3 lh-base">
                    {sec.description}
                  </p>
                  <Link
                    to={sec.link}
                    className="btn fw-semibold text-white text-capitalize"
                    style={{
                      backgroundColor: "#6CA121",
                      borderColor: "#6CA121",
                      borderRadius: "2px",
                      padding: "8px 22px",
                      fontSize: "0.88rem"
                    }}
                  >
                    {sec.buttonText}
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

