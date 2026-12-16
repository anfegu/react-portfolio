import { T, useText } from "../../../context/Translation";
import React from "react";
import Sparkles from "../../common/Sparkle";
import { FiArrowUpRight } from "react-icons/fi";
import "./about.css";
//components
import ExperienceRating from "./Rating";
import Slide from "./Slide";
//assets
import meImage from "../../../assets/images/me.jpeg";
//services
import { aboutMeData, skillsData } from "../../../services";

const highlights = /(Grupo Bancolombia|IDLINK \/ Celerik|ID Link \/ Returned\.com|Turing|Revelo|Micro1|(?:40|30)\s*%)/;

const closingHighlights = {
  engineering: /(decisiones más difíciles de ingeniería|hardest engineering decisions)/,
  architecture: /(riesgos de seguridad|security risks)/,
  integration: /(criterio humano|responsabilidad técnica|conocimiento profundo de los sistemas|human judgment|technical accountability|deep understanding of systems)/,
};

function Biography({ item }) {
  const text = useText(item.en, item.es);
  const emphasis = closingHighlights[item.id];
  return (
    <p className={emphasis ? `bio-copy bio-closing bio-${item.id}` : "bio-copy"}>
      {text.split(emphasis || highlights).map((part, i) => {
        if (part.endsWith("%")) return <Sparkles key={i}><span className="bio-result">{part}</span></Sparkles>;
        return i % 2 ? <strong key={i}>{part}</strong> : part;
      })}
    </p>
  );
}

function HackathonAward({ award }) {
  return (
    <aside className="hackathon-award">
      <header>
        <div className="award-medal" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            {[0, 1, 2, 3].map(index => (
              <circle key={index} cx="50" cy="50" r="43" pathLength="100"
                strokeDasharray="21 79" transform={`rotate(${index * 90 + 7} 50 50)`} />
            ))}
          </svg>
          <span>3</span>
        </div>
        <div>
          <small translate="no">Chainlink · Convergence 2026</small>
          <h2 translate="no">Simon Stakes</h2>
          <strong><T es="Tercer puesto">3rd place</T> · World Mini App</strong>
        </div>
      </header>
      <p><T es={award.es}>{award.en}</T></p>
      <a href={award.url} target="_blank" rel="noopener noreferrer">
        <T es={award.link.es}>{award.link.en}</T> <FiArrowUpRight aria-hidden="true" />
      </a>
    </aside>
  );
}

const award = aboutMeData.find(item => item.id === "simon-stakes");
const biography = aboutMeData.filter(item => item !== award);

export const About = () => {
  return (
    <section id="about" className="about-mf sect-pt4 route">
      <div className="container">
        <div className="row">
          <div className="col-sm-12">
            <div className="box-shadow-full">
              <div className="row">
                <div className="col-md-6 about-story">
                  <div className="about-mf pt-md-0">
                    <div className="title-box-1">
                      <h1 className="title-left"><T>About Me</T></h1>
                    </div>
                    <img
                      src={meImage}
                      alt="Anfegu"
                      className="intro-img img-about img-fluid"
                    />
                    {biography.map(item => (
                      <Biography key={item.id} item={item} />
                    ))}
                  </div>
                </div>
                <div className="col-md-6 about-skills">
                  <Slide />
                  <HackathonAward award={award} />
                  <div className="skill-mf">
                    {skillsData.map(skill => <ExperienceRating key={skill.id} skill={skill} />)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

