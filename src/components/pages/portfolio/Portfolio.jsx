import { T } from "../../../context/Translation";
import "../../demos/demos.css";

import React, { useState } from "react";
import Modal from "react-modal";
//components
import ProjectBrowser from "./ProjectBrowser";
//services
import { categories } from "../../../services";

export const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const closeModal = () => setSelectedCategory(null);

  return (
    <section id="work" className="portfolio-mf sect-pt4 route">
      <div className="container">
        <div className="row">
          <div className="col-sm-12">
            <div className="title-box text-center">
              <h1 className="title-a"><T>Portfolio</T></h1>
              <p className="subtitle-a">
                <T>Here are some practical examples of my work. No frills, just a
                peek into some projects, functional simulators, work history,
                and certifications that have shaped my tech skills.</T>
              </p>
              <div className="line-mf"></div>
            </div>
          </div>
        </div>
        <div className="row" style={{ justifyContent: "center" }}>
          {categories.map((category) => (
            <div className="col-md-4" key={category.id}>
              <div className="work-box">
                <button
                  style={{ border: "none" }}
                  onClick={() => setSelectedCategory(category)}
                >
                  <div className="work-img">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: category[`svg${category.id}`],
                      }}
                    />
                  </div>
                  <div className="work-content">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="w-title"><T>{category.title}</T></h2>
                        <div className="w-more">
                          <span className="w-ctegory"><T>{category.type}</T></span>
                          <p className="w-technologies">
                            {category.technologies}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Modal
        isOpen={Boolean(selectedCategory)}
        className="project-dialog"
        overlayClassName="project-overlay"
        bodyOpenClassName="projects-open"
        contentLabel={selectedCategory?.title}
        onRequestClose={closeModal}
      >
        {selectedCategory && (
          <ProjectBrowser category={selectedCategory} onClose={closeModal} />
        )}
      </Modal>
    </section>
  );
};
