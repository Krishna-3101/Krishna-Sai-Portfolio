import React from "react";
import { useInViewAnimation } from "./useInViewAnimation";

const Leadership = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();

  return (
    <section
      id="leadership"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section leadership ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section__inner">
        <h2 className="section__title">Leadership &amp; Activities</h2>
        <ul className="list list--icon">
          <li className="list__item">
            <span className="list__icon">⚡</span>
            <div>
              <h3 className="list__title">
                IEEE Member &amp; Event Organizer
              </h3>
              <p className="list__description">
                Organized technical events, workshops, and conferences; engaged
                with professional communities and student chapters.
              </p>
            </div>
          </li>
          <li className="list__item">
            <span className="list__icon">🤝</span>
            <div>
              <h3 className="list__title">
                Vasavi Club Chennai – Volunteer &amp; Speaker
              </h3>
              <p className="list__description">
                Helped organize meetings and service activities and gained
                public speaking and coordination experience.
              </p>
            </div>
          </li>
          <li className="list__item">
            <span className="list__icon">🏃‍♂️</span>
            <div>
              <h3 className="list__title">Athletics &amp; Coaching</h3>
              <p className="list__description">
                Earned bronze medals in a national-level athletics competition
                and a marathon, and provided coaching and mentoring for younger
                students, building leadership and instructional skills.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Leadership;


