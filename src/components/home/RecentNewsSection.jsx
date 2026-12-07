import { useState, useRef } from "react";
import { Link } from "react-router-dom";

export default function RecentNewsSection() {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Authentic PADIC-Africa Field Dispatches with Real Local Images
  const articles = [
    {
      id: "fao-sida-cocoa-field-schools",
      title: "FAO and Sida Support Forest-Friendly Cocoa Farmer Field Schools in Cross River",
      category: "Sustainable Agriculture",
      readTime: "5 mins read",
      image: "/assets/images/nursery/nursery-ebony.jpg", // Authentic nursery & agroforestry photo
      link: "/blog/fao-sida-cocoa-farmer-field-schools",
      date: "May 14, 2025",
    },
    {
      id: "eco-guards-intercept-chainsaws",
      title: "Community Eco-Guards Intercept Illegal Chainsaws in Afi Forest Corridor",
      category: "Frontline Defense",
      readTime: "4 mins read",
      image: "/assets/images/portfolio/forest-management-patrol.jpg", // Eco-guard patrol photo
      link: "/blog/eco-guards-intercept-chainsaws-afi-corridor",
      date: "April 28, 2025",
    },
    {
      id: "bush-mango-agroforestry-iko-esai",
      title: "How Bush Mango Agroforestry is Transforming Rural Household Incomes in Iko-Esai",
      category: "Community Enterprise",
      readTime: "6 mins read",
      image: "/assets/images/nursery/community-nursery-tending.jpg", // Nursery & seedlings photo
      link: "/blog/bush-mango-agroforestry-iko-esai",
      date: "October 19, 2024",
    },
    {
      id: "saving-cross-river-gorilla-habitat",
      title: "Securing Cross-Border Roosting Corridors for the Critically Endangered Gorilla",
      category: "Endangered Species",
      readTime: "4 mins read",
      image: "/assets/images/wildlife/cross-river-gorilla.jpg", // Gorilla photo
      link: "/primate-sanctuaries",
      date: "August 12, 2024",
    },
    {
      id: "top-bar-beehives-deter-crop-raids",
      title: "Modern Top-Bar Beehives Create Forest Buffer Shields and Honey Micro-Enterprises",
      category: "Livelihood Shield",
      readTime: "3 mins read",
      image: "/assets/images/portfolio/bee-hive-topbar.jpg", // Bee hive photo
      link: "/bee-farming",
      date: "June 24, 2024",
    },
    {
      id: "rhoko-forest-sanctuary-success",
      title: "Two Decades of Canopy Stewardship: The Rhoko Forest Sanctuary Model",
      category: "Conservation Impact",
      readTime: "5 mins read",
      image: "/assets/images/portfolio/forest-restoration-canopy.jpg", // Canopy photo
      link: "/our-success-story",
      date: "March 15, 2024",
    },
  ];

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
  };

  const scrollByDirection = (direction) => {
    if (!scrollContainerRef.current) return;
    const amount = direction === "left" ? -380 : 380;
    scrollContainerRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section
      className="py-5 py-lg-10 position-relative"
      style={{
        backgroundColor: "transparent",
      }}
    >
      <div
        className="container py-3"
        style={{
          maxWidth: "1140px", // Constrained to matching WCN grid width
        }}
      >

        {/* Header - WCN Clean Minimalist Display: "News" + View All Pill Button */}
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 mb-lg-5 gap-3">
          <div>
            <h2
              className="fw-bold mb-0"
              style={{
                color: "#10260e",
                fontSize: "clamp(2.4rem, 5vw, 4.2rem)",
                lineHeight: 1.05,
                fontFamily: "'Roboto', sans-serif",
                letterSpacing: "-0.025em",
              }}
            >
              News
            </h2>
          </div>

          <div className="d-flex align-items-center gap-3">
            {/* Navigation Arrows */}
            <div className="d-none d-md-flex align-items-center gap-2">
              <button
                onClick={() => scrollByDirection("left")}
                disabled={!canScrollLeft}
                className="btn p-0 rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "40px",
                  height: "40px",
                  color: "#10260e",
                  backgroundColor: "rgba(16, 38, 14, 0.06)",
                  border: "1px solid rgba(16, 38, 14, 0.2)",
                  opacity: canScrollLeft ? 1 : 0.4,
                  cursor: canScrollLeft ? "pointer" : "default",
                  transition: "all 0.2s ease",
                }}
                aria-label="Previous articles"
              >
                <iconify-icon icon="lucide:chevron-left" className="fs-5"></iconify-icon>
              </button>

              <button
                onClick={() => scrollByDirection("right")}
                disabled={!canScrollRight}
                className="btn p-0 rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "40px",
                  height: "40px",
                  color: "#10260e",
                  backgroundColor: "rgba(16, 38, 14, 0.06)",
                  border: "1px solid rgba(16, 38, 14, 0.2)",
                  opacity: canScrollRight ? 1 : 0.4,
                  cursor: canScrollRight ? "pointer" : "default",
                  transition: "all 0.2s ease",
                }}
                aria-label="Next articles"
              >
                <iconify-icon icon="lucide:chevron-right" className="fs-5"></iconify-icon>
              </button>
            </div>

            {/* View All News Pill Button */}
            <Link
              to="/blog"
              className="btn fw-semibold d-inline-flex align-items-center justify-content-center text-decoration-none transition-all"
              style={{
                backgroundColor: "transparent",
                color: "#10260e",
                border: "1.5px solid #10260e",
                borderRadius: "50px",
                padding: "10px 24px",
                fontSize: "0.92rem",
                letterSpacing: "0.01em",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#10260e";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#10260e";
              }}
            >
              <span>View All News</span>
              <iconify-icon icon="lucide:arrow-right" className="ms-2 fs-7"></iconify-icon>
            </Link>
          </div>
        </div>

        {/* Horizontal Article Slider Track - WCN list-item-card Architecture */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="d-flex gap-4 overflow-x-auto pb-4 no-scrollbar"
          style={{
            scrollSnapType: "x mandatory",
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {articles.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0"
              style={{
                width: "clamp(280px, 31vw, 350px)",
                scrollSnapAlign: "start",
              }}
            >
              <Link
                to={item.link}
                className="text-decoration-none group d-flex flex-column h-100"
                style={{ color: "inherit" }}
              >
                {/* 16:9 / 5:3 Aspect Ratio Card Image */}
                <div
                  className="rounded-3 overflow-hidden mb-3 position-relative"
                  style={{
                    aspectRatio: "16 / 10",
                    backgroundColor: "#e9ecef",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-100 h-100 object-fit-cover transition-all"
                    style={{
                      transition: "transform 0.4s ease, filter 0.4s ease",
                      filter: "brightness(0.98)",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
                  />
                </div>

                {/* Article Headline */}
                <h3
                  className="fw-bold mb-2 transition-all"
                  style={{
                    color: "#10260e",
                    fontSize: "1.15rem",
                    lineHeight: 1.35,
                    letterSpacing: "-0.01em",
                    fontFamily: "'Roboto', sans-serif",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#f18244")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#10260e")}
                >
                  {item.title}
                </h3>

                {/* Meta Row: Category • Read Time */}
                <div
                  className="mt-auto pt-2 d-flex align-items-center fs-8"
                  style={{
                    color: "rgba(16, 38, 14, 0.65)",
                  }}
                >
                  <span className="fw-medium">{item.category}</span>
                  <span className="mx-2">•</span>
                  <span>{item.readTime}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
