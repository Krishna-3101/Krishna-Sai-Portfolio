import { useEffect, useRef, useState } from "react";

export function useInViewAnimation(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: options.threshold ?? 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [options.threshold]);

  return [ref, isVisible];
}


