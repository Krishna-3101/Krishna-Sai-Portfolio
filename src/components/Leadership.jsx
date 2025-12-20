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
        <div className="leadership-showcase">
          <article className="leadership-badge leadership-badge--left">
            <div className="leadership-badge__ribbon"></div>
            <div className="leadership-badge__content">
              <h3 className="leadership-badge__title">
                IEEE Member &amp; Event Organizer
              </h3>
              <p className="leadership-badge__description">
                Organized technical events, workshops, and student conferences as part of IEEE. Coordinated logistics, managed participants, and engaged with academic and professional engineering communities.
              </p>
            </div>
          </article>
          <article className="leadership-badge leadership-badge--right">
            <div className="leadership-badge__ribbon"></div>
            <div className="leadership-badge__content">
              <h3 className="leadership-badge__title">
                Non Profit Organization– Volunteer &amp; Speaker
              </h3>
              <p className="leadership-badge__description">
                Volunteered in community programs and served as a youth speaker. Assisted in event coordination, public speaking, and organizing service activities.
              </p>
            </div>
          </article>
          <article className="leadership-badge leadership-badge--left">
            <div className="leadership-badge__ribbon"></div>
            <div className="leadership-badge__content">
              <h3 className="leadership-badge__title">
                Independent Project Management
              </h3>
              <p className="leadership-badge__description">
                Independently managed multiple end-to-end software projects, handling requirements, development, deployment, and client communication.
              </p>
            </div>
          </article>
          <article className="leadership-badge leadership-badge--right">
            <div className="leadership-badge__ribbon"></div>
            <div className="leadership-badge__content">
              <h3 className="leadership-badge__title">
                Team Lead – Major Software Projects
              </h3>
              <p className="leadership-badge__description">
                Led teams for several key projects. Responsible for task delegation, planning, quality control, and ensuring timely delivery.
              </p>
              <ul className="leadership-badge__bullets">
                <li>Multimodal Emotion Recognition System</li>
                <li>Fonaroff Photo Archive Website</li>
                <li>Jewellery Delivery Challan Management System</li>
                <li>MC3 Solar Analysis &amp; Mapping Platform</li>
              </ul>
            </div>
          </article>
          <article className="leadership-badge leadership-badge--left">
            <div className="leadership-badge__ribbon"></div>
            <div className="leadership-badge__content">
              <h3 className="leadership-badge__title">
                Symposium Website Developer
              </h3>
              <p className="leadership-badge__description">
                Designed and developed the official website for the department symposium, improving event registration and visibility.
              </p>
            </div>
          </article>
          <article className="leadership-badge leadership-badge--right">
            <div className="leadership-badge__ribbon"></div>
            <div className="leadership-badge__content">
              <h3 className="leadership-badge__title">
                Symposium Event Host
              </h3>
              <p className="leadership-badge__description">
                Hosted the Circuitronz event during the symposium, managing participants, event flow, and on-stage coordination.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Leadership;


