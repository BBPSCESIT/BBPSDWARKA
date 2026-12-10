import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToHash = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) return;

    let attempts = 0;

    const scrollToElement = () => {
      let element = null;

      // ✅ Try querySelector (works for normal IDs like #about)
      try {
        element = document.querySelector(hash);
      } catch (e) {
        // ❌ If invalid selector (like #29), fallback
        element = document.getElementById(hash.replace("#", ""));
      }

      // ✅ Final fallback (for numeric IDs)
      if (!element) {
        element = document.getElementById(hash.replace("#", ""));
      }

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }

      // Retry until element exists
      if (attempts < 20) {
        attempts++;
        setTimeout(scrollToElement, 100);
      }
    };

    scrollToElement();
  }, [hash, pathname]);

  return null;
};

export default ScrollToHash;