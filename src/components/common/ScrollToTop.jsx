import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const [visible, setVisible] = useState(false);

  // Smooth scroll to anchor if hash is present, otherwise scroll to top
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const id = hash.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  // Floating button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <button
      id="scrollToTopBtn"
      className="btn btn-primary position-fixed bottom-0 end-0 m-4 rounded-circle p-2 d-flex align-items-center justify-content-center shadow-lg"
      style={{
        display: visible ? "flex" : "none",
        width: "50px",
        height: "50px",
        zIndex: 9999,
        border: "none",
        backgroundColor: "#155D27",
        cursor: "pointer"
      }}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <iconify-icon icon="lucide:arrow-up" className="fs-6 text-white"></iconify-icon>
    </button>
  );
}
