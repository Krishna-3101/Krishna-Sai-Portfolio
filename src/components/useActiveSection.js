import { useEffect, useRef, useState } from "react";

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState("home");
  const sectionRefs = useRef({});

  const registerSectionRef = (id) => (el) => {
    if (el) {
      sectionRefs.current[id] = el;
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      let current = "home";

      sectionIds.forEach((id) => {
        const el = sectionRefs.current[id];
        if (el) {
          const offsetTop = el.offsetTop - 120; // account for navbar height
          if (scrollPosition >= offsetTop) {
            current = id;
          }
        }
      });

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds]);

  return { activeSection, registerSectionRef };
}


