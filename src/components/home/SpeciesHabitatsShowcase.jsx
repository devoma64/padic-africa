import { useState, useRef } from "react";
import { Link } from "react-router-dom";

export default function SpeciesHabitatsShowcase() {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // PADIC-Africa authentic Cross River rainforest endangered wildlife & habitat species
  const speciesList = [
    {
      id: "cross-river-gorilla",
      title: "Cross River Gorilla",
      badge: "Endangered Species",
      badgeType: "paw", // paw icon
      partner: "Afi Mountain & Rhoko Sanctuary",
      image: "/assets/images/wildlife/cross-river-gorilla.jpg",
      link: "/primate-sanctuaries",
      donateLink: "/donate",
      description: "Fewer than 300 individuals survive in the wild.",
    },
    {
      id: "drill-monkey",
      title: "Drill Monkey",
      badge: "Conservation Program",
      badgeType: "partner",
      partner: "Afi Wildlife Sanctuary Corridor",
      image: "/assets/images/wildlife/drill-monkey.jpg",
      link: "/primate-sanctuaries",
      donateLink: "/donate",
      description: "One of Africa’s most endangered primates.",
    },
    {
      id: "nigeria-cameroon-chimp",
      title: "Nigeria-Cameroon Chimpanzee",
      badge: "Endangered Species",
      badgeType: "paw",
      partner: "Ekuri & Okpon Rainforest Buffer",
      image: "/assets/images/wildlife/nigeria-cameroon-chimpanzee.jpg",
      link: "/primate-sanctuaries",
      donateLink: "/donate",
      description: "The most threatened chimpanzee subspecies globally.",
    },
    {
      id: "forest-elephant",
      title: "African Forest Elephants",
      badge: "Critically Endangered",
      badgeType: "paw",
      partner: "Cross River National Park Buffer",
      image: "/assets/images/wildlife/african-forest-elephant.jpg",
      link: "/landscapes",
      donateLink: "/donate",
      description: "Keystone architects of primary tropical forests.",
    },
    {
      id: "white-bellied-pangolin",
      title: "White-Bellied Pangolin",
      badge: "Strictly Protected",
      badgeType: "paw",
      partner: "Iko-Esai Community Patrols",
      image: "/assets/images/wildlife/white-bellied-pangolin.jpg",
      link: "/forest-management",
      donateLink: "/donate",
      description: "Defended from commercial wildlife trafficking.",
    },
    {
      id: "buffer-apiculture",
      title: "Buffer Zone Honeybees",
      badge: "Livelihood Shield",
      badgeType: "partner",
      partner: "Edondon Women Apiculture Cooperatives",
      image: "/assets/images/portfolio/bee-hive-topbar.jpg",
      link: "/bee-farming",
      donateLink: "/donate",
      description: "Preventing human-wildlife conflict & logging incursions.",
    },
  ];

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);

    // Approximate active dot index
    const cardWidth = 320;
    const newIdx = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(speciesList.length - 1, Math.max(0, newIdx)));
  };

  const scrollByDirection = (direction) => {
    if (!scrollContainerRef.current) return;
    const amount = direction === "left" ? -340 : 340;
    scrollContainerRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  const scrollToDot = (idx) => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollTo({ left: idx * 340, behavior: "smooth" });
    setActiveIndex(idx);
  };

  return (
    <section
      className="py-5 py-lg-10 position-relative overflow-hidden"
      style={{
        backgroundColor: "transparent",
      }}
    >
      <div className="container py-3">
        
        {/* Header - Centered Massive Title & Subtitle */}
        <div className="text-center mb-4 mb-lg-5">
          <h2
            className="text-dark fw-bold mb-2 text-capitalize"
            style={{
              fontSize: "clamp(2.4rem, 5.5vw, 4.4rem)",
              lineHeight: 1.05,
              fontFamily: "'Roboto', sans-serif",
              letterSpacing: "-0.02em",
              color: "#162521",
            }}
          >
            Species We Protect
          </h2>
          <p
            className="mx-auto mb-4 text-muted"
            style={{
              fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)",
              maxWidth: "680px",
            }}
          >
            Meet the vulnerable wildlife and ancient canopies we are safeguarding across Nigeria.
          </p>

          {/* Pill Button: Explore All Wildlife */}
          <Link
            to="/primate-sanctuaries"
            className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none transition-all shadow-sm"
            style={{
              backgroundColor: "#f49c55",
              color: "#162521",
              border: "none",
              borderRadius: "50px",
              padding: "10px 28px",
              fontSize: "0.95rem",
              fontWeight: 700,
              letterSpacing: "0.01em",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#f18244";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#f49c55";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <span>Explore All Wildlife</span>
            <span
              className="ms-2 d-inline-flex align-items-center justify-content-center rounded-circle"
              style={{
                width: "22px",
                height: "22px",
                backgroundColor: "#162521",
                color: "#f49c55",
              }}
            >
              <iconify-icon icon="lucide:arrow-right" style={{ fontSize: "13px" }}></iconify-icon>
            </span>
          </Link>
        </div>

        {/* Carousel / Slider Container with Left & Right Nav Arrows */}
        <div className="position-relative">
          
          {/* Scrollable Card Row */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="d-flex gap-3 gap-md-4 overflow-x-auto pb-4 pt-2 no-scrollbar"
            style={{
              scrollSnapType: "x mandatory",
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {speciesList.map((item, index) => (
              <div
                key={item.id}
                className="flex-shrink-0 position-relative rounded-4 overflow-hidden group shadow-lg"
                style={{
                  width: "clamp(280px, 28vw, 340px)",
                  height: "440px",
                  scrollSnapAlign: "start",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  backgroundColor: "#0C1614",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                {/* Full-bleed Species Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-100 h-100 object-fit-cover position-absolute top-0 start-0"
                  style={{
                    transition: "transform 0.5s ease",
                    filter: "brightness(0.92)",
                  }}
                />

                {/* Bottom Dark Gradient for Crystal-Clear Typography */}
                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(22, 37, 33, 0.25) 0%, rgba(22, 37, 33, 0.1) 40%, rgba(12, 22, 20, 0.88) 75%, rgba(12, 22, 20, 0.98) 100%)",
                  }}
                ></div>

                {/* Bottom Content: Title + Subtext + WCN Donate Pill Button */}
                <div className="position-absolute bottom-0 start-0 w-100 p-3 p-md-4 z-2 text-start">
                  <h3
                    className="text-white fw-bold mb-1"
                    style={{
                      fontSize: "1.45rem",
                      lineHeight: 1.2,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="text-white-50 mb-3"
                    style={{
                      fontSize: "0.86rem",
                      lineHeight: 1.35,
                      color: "rgba(255, 255, 255, 0.8)",
                    }}
                  >
                    {item.partner}
                  </p>

                  <div className="d-flex align-items-center justify-content-between pt-1">
                    <Link
                      to={item.donateLink}
                      className="btn btn-sm fw-bold rounded-pill px-3 py-1 shadow-sm transition-all"
                      style={{
                        backgroundColor: "#f49c55",
                        color: "#162521",
                        fontSize: "0.85rem",
                        border: "none",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f18244")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f49c55")}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Donate
                    </Link>

                    <Link
                      to={item.link}
                      className="text-white text-decoration-none d-inline-flex align-items-center gap-1 fs-7 fw-medium"
                      style={{ opacity: 0.85 }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = 0.85)}
                    >
                      <span>Learn more</span>
                      <iconify-icon icon="lucide:arrow-right" className="fs-8"></iconify-icon>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Floating Arrow (Exact WCN Orange Round Pill Navigation) */}
          {canScrollRight && (
            <button
              onClick={() => scrollByDirection("right")}
              className="position-absolute end-0 top-50 translate-middle-y btn p-0 rounded-circle shadow-lg d-none d-md-flex align-items-center justify-content-center text-dark"
              style={{
                width: "44px",
                height: "44px",
                backgroundColor: "#f49c55",
                color: "#162521",
                border: "none",
                zIndex: 10,
                marginRight: "-12px",
                transition: "all 0.2s ease",
              }}
              title="Next species"
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f18244")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f49c55")}
            >
              <iconify-icon icon="lucide:arrow-right" className="fs-5"></iconify-icon>
            </button>
          )}

          {/* Left Floating Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scrollByDirection("left")}
              className="position-absolute start-0 top-50 translate-middle-y btn p-0 rounded-circle shadow-lg d-none d-md-flex align-items-center justify-content-center text-dark"
              style={{
                width: "44px",
                height: "44px",
                backgroundColor: "#f49c55",
                color: "#162521",
                border: "none",
                zIndex: 10,
                marginLeft: "-12px",
                transition: "all 0.2s ease",
              }}
              title="Previous species"
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f18244")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f49c55")}
            >
              <iconify-icon icon="lucide:arrow-left" className="fs-5"></iconify-icon>
            </button>
          )}
        </div>

        {/* Bottom Pagination Dots Matching WCN Carousel */}
        <div className="d-flex justify-content-center align-items-center gap-2 pt-3">
          {speciesList.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => scrollToDot(dotIdx)}
              className="p-0 border-0 rounded-circle transition-all"
              style={{
                width: activeIndex === dotIdx ? "20px" : "8px",
                height: "8px",
                borderRadius: "4px",
                backgroundColor: activeIndex === dotIdx ? "#f49c55" : "rgba(0, 0, 0, 0.2)",
                transition: "all 0.25s ease",
                cursor: "pointer",
              }}
              aria-label={`Go to slide ${dotIdx + 1}`}
            ></button>
          ))}
        </div>

      </div>
    </section>
  );
}
