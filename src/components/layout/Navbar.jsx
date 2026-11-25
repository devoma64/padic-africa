import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    setMobileExpanded(null);
  }, [location.pathname, location.hash]);

  // WCN-Style Curated Navigation Taxonomy for PADIC-Africa
  const navMenus = [
    {
      id: "protect-rainforests",
      label: "Protect Rainforests",
      to: "/forest-management",
      items: [
        { label: "Overview & Frontlines", to: "/forest-management" },
        { label: "Community Forest Management", to: "/forest-management" },
        { label: "Canopy Restoration & Seedlings", to: "/forest-restoration" },
        { label: "Primate Corridors & Sanctuaries", to: "/primate-sanctuaries" },
        { label: "Buffer-Zone Apiculture & Honey", to: "/bee-farming" },
        { label: "Indigenous Eco-Guard Network", to: "/projects/rainforest-rescue-eco-guard" },
      ],
    },
    {
      id: "approach",
      label: "Approach",
      to: "/approach",
      items: [
        { label: "Our Conservation Model", to: "/approach" },
        { label: "Customary Forest Governance", to: "/governance" },
        { label: "Livelihood & Women Cooperatives", to: "/projects" },
        { label: "Frontline Team & Leadership", to: "/team" },
      ],
    },
    {
      id: "impact",
      label: "Impact",
      to: "/blog",
      items: [
        { label: "Rhoko Forest Success Story", to: "/our-success-story" },
        { label: "Key Protected Landscapes", to: "/landscapes" },
        { label: "Audit, Compliance & By-Laws", to: "/governance" },
      ],
    },
    {
      id: "news",
      label: "News",
      to: "/blog",
      items: [
        { label: "Field Dispatches & News", to: "/blog" },
        { label: "Press & Media Releases", to: "/blog" },
      ],
    },
    {
      id: "about",
      label: "About PADIC",
      to: "/about",
      items: [
        { label: "Our Story & 20-Year Mission", to: "/about" },
        { label: "Leadership & Advisory Board", to: "/team" },
        { label: "Global Partners & Funders", to: "/partners" },
        { label: "Contact & Field Stations", to: "/contact" },
      ],
    },
  ];

  return (
    <header
      className="fixed-top w-100 transition-all"
      style={{
        zIndex: 1050,
        backgroundColor: isScrolled ? "rgba(22, 37, 33, 0.96)" : "transparent",
        backgroundImage: isScrolled
          ? "none"
          : "linear-gradient(180deg, rgba(12, 22, 20, 0.85) 0%, rgba(12, 22, 20, 0.45) 60%, rgba(12, 22, 20, 0) 100%)",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled ? "1px solid rgba(255, 255, 255, 0.08)" : "none",
        boxShadow: isScrolled ? "0 4px 24px rgba(0, 0, 0, 0.25)" : "none",
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div className="container-fluid px-3 px-xl-5">
        <div className="d-flex align-items-center justify-content-between py-2 py-lg-3">
          
          {/* Logo on Left - WCN Crisp Presentation with optional white pill backplate */}
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <div
              className="bg-white px-2 py-1 rounded-2 shadow-sm d-flex align-items-center justify-content-center"
              style={{ minHeight: "44px" }}
            >
              <img
                src="/assets/images/logos/padic-horizontal-logo.png"
                alt="PADIC-Africa"
                style={{
                  height: "36px",
                  width: "auto",
                  maxWidth: "190px",
                  objectFit: "contain",
                }}
              />
            </div>
          </Link>

          {/* Desktop Navigation Links - Exact WCN Styling */}
          <nav className="d-none d-xl-flex align-items-center gap-4 gap-xxl-5">
            {navMenus.map((menu) => {
              const isOpen = activeDropdown === menu.id;
              return (
                <div
                  key={menu.id}
                  className="position-relative"
                  onMouseEnter={() => setActiveDropdown(menu.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <NavLink
                    to={menu.to}
                    className="d-inline-flex align-items-center gap-1 text-decoration-none text-white fw-semibold"
                    style={{
                      fontSize: "0.98rem",
                      letterSpacing: "0.01em",
                      padding: "8px 2px",
                      color: "#FFFFFF",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#f49c55")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                  >
                    <span>{menu.label}</span>
                    <iconify-icon
                      icon="lucide:chevron-down"
                      style={{
                        fontSize: "0.85rem",
                        color: "#FFFFFF",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                        opacity: 0.9,
                      }}
                    ></iconify-icon>
                  </NavLink>

                  {/* Clean Dropdown with Dark Green Theme */}
                  {isOpen && (
                    <div
                      className="position-absolute start-0 top-100 shadow-lg"
                      style={{
                        minWidth: "270px",
                        backgroundColor: "#162521",
                        borderRadius: "8px",
                        border: "1px solid rgba(255, 255, 255, 0.12)",
                        padding: "10px 0",
                        zIndex: 1100,
                        animation: "fadeIn 0.2s ease-in-out",
                      }}
                    >
                      {menu.items.map((subItem, idx) => (
                        <Link
                          key={idx}
                          to={subItem.to}
                          className="d-block text-decoration-none text-white-50 px-4 py-2 transition-all"
                          style={{
                            fontSize: "0.92rem",
                            lineHeight: 1.45,
                            transition: "all 0.15s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "rgba(244, 156, 85, 0.15)";
                            e.currentTarget.style.color = "#f49c55";
                            e.currentTarget.style.paddingLeft = "28px";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                            e.currentTarget.style.color = "rgba(255, 255, 255, 0.75)";
                            e.currentTarget.style.paddingLeft = "24px";
                          }}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Controls - Exact WCN Architecture: Search + Outline Get Involved + Solid Orange Donate */}
          <div className="d-none d-xl-flex align-items-center gap-3">
            {/* Search Icon */}
            <Link
              to="/blog"
              className="d-flex align-items-center justify-content-center text-white text-decoration-none me-2"
              title="Search"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.08)")}
            >
              <iconify-icon icon="lucide:search" className="fs-6"></iconify-icon>
            </Link>

            {/* WCN Outline Pill: Get Involved */}
            <Link
              to="/contact"
              className="btn fw-semibold text-white d-inline-flex align-items-center justify-content-center text-decoration-none transition-all"
              style={{
                backgroundColor: "transparent",
                border: "1.5px solid rgba(255, 255, 255, 0.8)",
                borderRadius: "50px",
                height: "40px",
                padding: "0 22px",
                fontSize: "0.92rem",
                letterSpacing: "0.01em",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
                e.currentTarget.style.borderColor = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.8)";
              }}
            >
              Get Involved
            </Link>

            {/* WCN Solid Orange Pill: Donate */}
            <Link
              to="/donate"
              className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-sm transition-all"
              style={{
                backgroundColor: "#f49c55",
                color: "#162521",
                border: "none",
                borderRadius: "50px",
                height: "40px",
                padding: "0 26px",
                fontSize: "0.95rem",
                fontWeight: 700,
                letterSpacing: "0.01em",
                transition: "transform 0.18s ease, background-color 0.18s ease",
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
              Donate
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="d-flex d-xl-none align-items-center gap-2">
            <Link
              to="/donate"
              className="btn btn-sm fw-bold text-decoration-none shadow-sm"
              style={{
                backgroundColor: "#f49c55",
                color: "#162521",
                borderRadius: "50px",
                padding: "6px 16px",
                fontSize: "0.85rem",
                fontWeight: 700,
              }}
            >
              Donate
            </Link>
            <button
              className="btn p-2 rounded-2 d-flex align-items-center justify-content-center"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.15)",
                border: "1px solid rgba(255, 255, 255, 0.25)",
              }}
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation"
            >
              <iconify-icon
                icon={isMobileMenuOpen ? "lucide:x" : "lucide:menu"}
                className="fs-4 text-white"
              ></iconify-icon>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with Dark Green WCN Aesthetic */}
      {isMobileMenuOpen && (
        <div
          className="d-xl-none shadow-lg py-3 px-4"
          style={{
            maxHeight: "85vh",
            overflowY: "auto",
            backgroundColor: "#162521",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div className="d-flex flex-column gap-2 mb-4">
            {navMenus.map((menu) => {
              const isExpanded = mobileExpanded === menu.id;
              return (
                <div key={menu.id} className="border-bottom border-secondary border-opacity-25 pb-2">
                  <div
                    className="d-flex align-items-center justify-content-between py-2 cursor-pointer"
                    onClick={() => setMobileExpanded(isExpanded ? null : menu.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <span className="fw-semibold fs-6 text-white">{menu.label}</span>
                    <iconify-icon
                      icon="lucide:chevron-down"
                      className="fs-6 text-white-50"
                      style={{
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    ></iconify-icon>
                  </div>
                  {isExpanded && (
                    <div
                      className="ps-3 pt-2 pb-2 d-flex flex-column gap-2 rounded-2 mt-1"
                      style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                    >
                      {menu.items.map((sub, sIdx) => (
                        <Link
                          key={sIdx}
                          to={sub.to}
                          className="text-decoration-none text-white-50 py-1 fs-7 d-block"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="d-flex flex-column gap-2 pt-2">
            <Link
              to="/contact"
              className="btn fw-semibold text-white text-decoration-none text-center d-flex align-items-center justify-content-center"
              style={{
                border: "1.5px solid rgba(255, 255, 255, 0.6)",
                borderRadius: "50px",
                height: "44px",
              }}
            >
              Get Involved
            </Link>
            <Link
              to="/donate"
              className="btn fw-bold text-decoration-none text-center d-flex align-items-center justify-content-center"
              style={{
                backgroundColor: "#f49c55",
                color: "#162521",
                borderRadius: "50px",
                height: "44px",
                fontWeight: 700,
              }}
            >
              Donate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
