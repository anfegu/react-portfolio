import React, { Suspense, useLayoutEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowUpRight, FiPlayCircle, FiX } from "react-icons/fi";
import { T, useText } from "../../../context/Translation";
import { Backg } from "./Background";
import "./projects.css";

function ProjectContent({ project }) {
  if (project.demo) {
    return (
      <div className="portfolio-demo">
        <Suspense fallback={<div role="status"><T>Loading project…</T></div>}>
          <project.demo />
        </Suspense>
      </div>
    );
  }
  if (project.srcScreen) {
    return <video className="project-video" src={project.srcScreen} autoPlay muted controls playsInline loop />;
  }
  if (project.component) {
    return <div className="project-legacy"><project.component {...project.componentProps} /></div>;
  }
  return <div className="project-animation"><Backg /></div>;
}

export default function ProjectBrowser({ category, onClose }) {
  const [active, setActive] = useState(null);
  const opener = useRef(null);
  const back = useRef(null);
  const closeLabel = useText("Close");
  const featured = category.projects.filter(p => p.preview || p.srcScreen);
  const others = category.projects.filter(p => !p.preview && !p.srcScreen);

  useLayoutEffect(() => {
    const target = active ? back.current : opener.current;
    target?.focus({ preventScroll: true });
  }, [active]);

  function open(event, project) {
    opener.current = event.currentTarget;
    setActive(project);
  }

  return (
    <div className="project-browser" onKeyDown={event => {
      if (active && event.key === "Escape") {
        event.stopPropagation();
        setActive(null);
      }
    }}>
      <header className="project-toolbar">
        {active && (
          <button type="button" ref={back} onClick={() => setActive(null)}>
            <FiArrowLeft /> <T>{category.title}</T>
          </button>
        )}
        <h2><T>{active ? active.title : category.title}</T></h2>
        <button type="button" aria-label={closeLabel} onClick={onClose}><FiX /></button>
      </header>
      <div className="project-index" hidden={Boolean(active)}>
        {featured.length > 0 && (
          <div className="project-grid">
            {featured.map(project => (
              <button className="project-tile" key={project.title} onClick={event => open(event, project)}>
                {project.preview
                  ? <img src={project.preview} alt="" />
                  : <video src={project.srcScreen + "#t=0.5"} muted playsInline preload="metadata" />}
                <span className="project-caption">
                  <strong><T>{project.title}</T></strong>
                  <span><T>{project.details}</T></span>
                  <b><FiPlayCircle /> <T>{project.preview ? "Open demo" : "Watch video"}</T></b>
                </span>
              </button>
            ))}
          </div>
        )}
        {featured.length > 0 && others.length > 0 && <h3><T>More projects</T></h3>}
        <div className="project-list">
          {others.map(project => (
            <button key={project.title} onClick={event => open(event, project)}>
              <T>{project.title}</T><FiArrowUpRight />
            </button>
          ))}
        </div>
      </div>
      {active && <div className="project-stage"><ProjectContent project={active} /></div>}
    </div>
  );
}
