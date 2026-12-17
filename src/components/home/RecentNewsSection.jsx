import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { blogData } from "../../data/blogData";

export default function RecentNewsSection() {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Pull latest authentic PADIC-Africa field dispatches directly from blogData
  const articles = blogData.slice(0, 6);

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
          maxWidth: "1140px",
        }}
      >
        {/* Header: "News" + Navigation Controls & View All Pill Button */}
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 mb-lg-5 gap-3">
          <div>
            <h2
              className="fw-bold mb-0"
              style={{
                color: "#000000",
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
                  color: "#FFFFFF",
                  backgroundColor: "#6CA121",
                  border: "none",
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
                  color: "#FFFFFF",
                  backgroundColor: "#6CA121",
                  border: "none",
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
                backgroundColor: "#6CA121",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "50px",
                padding: "10px 24px",
                fontSize: "0.92rem",
                letterSpacing: "0.01em",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#5b891c";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#6CA121";
                e.currentTarget.style.color = "#FFFFFF";
              }}
            >
              <span>View All News</span>
              <iconify-icon icon="lucide:arrow-right" className="ms-2 fs-7"></iconify-icon>
            </Link>
          </div>
        </div>

        {/* Horizontal Article Slider Track */}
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
                to={`/blog/${item.id}`}
                className="text-decoration-none group d-flex flex-column h-100"
                style={{ color: "inherit" }}
              >
                {/* 16:10 Squared Card Image */}
                <div
                  className="overflow-hidden mb-3 position-relative"
                  style={{
                    aspectRatio: "16 / 10",
                    borderRadius: "6px",
                    backgroundColor: "#eef3ec",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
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
                    color: "#000000",
                    fontSize: "1.12rem",
                    lineHeight: 1.35,
                    letterSpacing: "-0.01em",
                    fontFamily: "'Roboto', sans-serif",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#6CA121")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#000000")}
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
                  <span className="mx-2">&bull;</span>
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
