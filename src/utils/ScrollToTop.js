import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation(); // ✅ Ensures useLocation is inside Router

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // No UI, just a side effect
};

export default ScrollToTop;
