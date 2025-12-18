import React from "react";
import { useInViewAnimation } from "./useInViewAnimation";

const Research = ({ registerRef }) => {
  const [ref, isVisible] = useInViewAnimation();

  return (
    <section
      id="research"
      ref={(el) => {
        registerRef(el);
        ref.current = el;
      }}
      className={`section research ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section__inner">
        <h2 className="section__title">Research</h2>
        <div className="grid grid--research">
          <article className="card">
            <h3 className="card__title">
              Cognitive Monitoring System for Astronauts
            </h3>
            <p className="card__subtitle">
              Student Researcher, Sri Sairam Engineering College
            </p>
            <ul className="card__list">
              <li>
                Developed a real-time ML system for monitoring cognitive states
                in high-stress environments such as space missions.
              </li>
              <li>
                Used classical ML models and feature engineering to detect and
                flag anomalies in mental fitness.
              </li>
              <li>
                Results published in the IAF Journal.
              </li>
            </ul>
          </article>

          <article className="card">
            <h3 className="card__title">
              Parkinson&apos;s Disease Detection Using ML
            </h3>
            <ul className="card__list">
              <li>
                Evaluated SVM, KNN, and MLP classifiers on biomedical datasets
                for early Parkinson&apos;s detection.
              </li>
              <li>
                Built an end-to-end pipeline for preprocessing, feature
                selection, model tuning, and evaluation on limited data.
              </li>
              <li>
                Work published with IEEE, highlighting comparative performance
                of different models.
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Research;


