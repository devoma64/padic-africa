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
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid rgba(16, 38, 14, 0.08)",
        boxShadow: isScrolled ? "0 4px 20px rgba(16, 38, 14, 0.08)" : "none",
        transition: "box-shadow 0.25s ease",
      }}
    >
      <div className="container-fluid px-3 px-xl-5">
        <div className="d-flex align-items-center justify-content-between py-2 py-lg-3">

          {/* Logo on Left */}
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <img
              src="/assets/images/logos/padic-horizontal-logo.png"
              alt="PADIC-Africa"
              style={{
                height: "42px",
                width: "auto",
                maxWidth: "200px",
                objectFit: "contain",
              }}
            />
          </Link>

          {/* Desktop Navigation Links */}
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
                    className="d-inline-flex align-items-center gap-1 text-decoration-none fw-semibold"
                    style={{
                      fontSize: "0.98rem",
                      letterSpacing: "0.01em",
                      padding: "8px 2px",
                      color: isOpen ? "#f18244" : "#10260e",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#f18244")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = isOpen ? "#f18244" : "#10260e")}
                  >
                    <span>{menu.label}</span>
                    <iconify-icon
                      icon="lucide:chevron-down"
                      style={{
                        fontSize: "0.85rem",
                        color: "currentColor",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                        opacity: 0.85,
                      }}
                    ></iconify-icon>
                  </NavLink>

                  {/* Clean White Dropdown Menu */}
                  {isOpen && (
                    <div
                      className="position-absolute start-0 top-100 shadow-lg"
                      style={{
                        minWidth: "270px",
                        backgroundColor: "#FFFFFF",
                        borderRadius: "8px",
                        border: "1px solid rgba(16, 38, 14, 0.1)",
                        padding: "10px 0",
                        zIndex: 1100,
                        animation: "fadeIn 0.2s ease-in-out",
                      }}
                    >
                      {menu.items.map((subItem, idx) => (
                        <Link
                          key={idx}
                          to={subItem.to}
                          className="d-block text-decoration-none px-4 py-2 transition-all"
                          style={{
                            fontSize: "0.92rem",
                            lineHeight: 1.45,
                            color: "#10260e",
                            fontWeight: 500,
                            transition: "all 0.15s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "rgba(16, 38, 14, 0.05)";
                            e.currentTarget.style.color = "#f18244";
                            e.currentTarget.style.paddingLeft = "28px";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                            e.currentTarget.style.color = "#10260e";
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

          {/* Right Controls: Search + Outline Get Involved + Solid Orange Donate */}
          <div className="d-none d-xl-flex align-items-center gap-3">
            {/* Search Icon */}
            <Link
              to="/blog"
              className="d-flex align-items-center justify-content-center text-decoration-none me-2"
              title="Search"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                color: "#10260e",
                backgroundColor: "rgba(16, 38, 14, 0.06)",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(16, 38, 14, 0.14)")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(16, 38, 14, 0.06)")}
            >
              <iconify-icon icon="lucide:search" className="fs-6"></iconify-icon>
            </Link>

            {/* Outline Pill: Get Involved */}
            <Link
              to="/contact"
              className="btn fw-semibold d-inline-flex align-items-center justify-content-center text-decoration-none transition-all"
              style={{
                backgroundColor: "transparent",
                color: "#6CA121",
                border: "1.5px solid #6CA121",
                borderRadius: "50px",
                height: "40px",
                padding: "0 22px",
                fontSize: "0.92rem",
                letterSpacing: "0.01em",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#6CA121";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#6CA121";
              }}
            >
              Get Involved
            </Link>

            {/* Solid Brand Green Pill: Donate */}
            <Link
              to="/donate"
              className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-sm transition-all"
              style={{
                backgroundColor: "#6CA121",
                color: "#FFFFFF",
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
                e.currentTarget.style.backgroundColor = "#5b891c";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#6CA121";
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
                backgroundColor: "#6CA121",
                color: "#FFFFFF",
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
                backgroundColor: "rgba(16, 38, 14, 0.06)",
                border: "1px solid rgba(16, 38, 14, 0.15)",
                color: "#10260e",
              }}
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation"
            >
              <iconify-icon
                icon={isMobileMenuOpen ? "lucide:x" : "lucide:menu"}
                className="fs-4"
              ></iconify-icon>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Clean White Theme) */}
      {isMobileMenuOpen && (
        <div
          className="d-xl-none shadow-lg py-3 px-4"
          style={{
            maxHeight: "85vh",
            overflowY: "auto",
            backgroundColor: "#FFFFFF",
            borderTop: "1px solid rgba(16, 38, 14, 0.08)",
          }}
        >
          <div className="d-flex flex-column gap-2 mb-4">
            {navMenus.map((menu) => {
              const isExpanded = mobileExpanded === menu.id;
              return (
                <div key={menu.id} className="border-bottom pb-2">
                  <div
                    className="d-flex align-items-center justify-content-between py-2 cursor-pointer"
                    onClick={() => setMobileExpanded(isExpanded ? null : menu.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <span className="fw-semibold fs-6" style={{ color: "#10260e" }}>{menu.label}</span>
                    <iconify-icon
                      icon="lucide:chevron-down"
                      className="fs-6"
                      style={{
                        color: "#10260e",
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    ></iconify-icon>
                  </div>
                  {isExpanded && (
                    <div
                      className="ps-3 pt-2 pb-2 d-flex flex-column gap-2 rounded-2 mt-1"
                      style={{ backgroundColor: "rgba(16, 38, 14, 0.04)" }}
                    >
                      {menu.items.map((sub, sIdx) => (
                        <Link
                          key={sIdx}
                          to={sub.to}
                          className="text-decoration-none py-1 fs-7 d-block"
                          style={{ color: "#10260e" }}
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
              className="btn fw-semibold text-decoration-none text-center d-flex align-items-center justify-content-center"
              style={{
                color: "#6CA121",
                border: "1.5px solid #6CA121",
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
                backgroundColor: "#6CA121",
                color: "#FFFFFF",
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
