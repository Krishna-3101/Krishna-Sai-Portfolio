import React from "react";
import { useInViewAnimation } from "./useInViewAnimation";

const Achievements = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();

  return (
    <section
      id="achievements"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section section--alt achievements ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="section__inner">
        <h2 className="section__title">Achievements</h2>
        <ul className="list list--bullets">
          <li>
            National-level and marathon bronze medals in athletics.
          </li>
          <li>
            Published research on cognitive monitoring and Parkinson&apos;s
            disease detection (IAF, IEEE).
          </li>
          <li>
            Delivered production-grade software for real clients, including a
            jewelry retail delivery challan system and a used-car marketplace
            platform.
          </li>
          <li>
            Active contributor in academic and community organizations (IEEE,
            Vasavi Club, GWU centers).
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Achievements;


