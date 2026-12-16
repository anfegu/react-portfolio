import React, { useState } from "react";
import Typed from "react-typed";
import Sparkles from "../../common/Sparkle";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";
import { T, useText } from "../../../context/Translation";
import { getLevelWeight, getExperienceWeight, getCareerRating } from "../../../services";

const levels = [
  ["Novice", "Inicial"],
  ["Beginner", "Básico"],
  ["Intermediate", "Intermedio"],
  ["Advanced", "Avanzado"],
  ["Expert", "Experto"],
];

export default function ExperienceRating({ skill }) {
  const { content, years, level, related, type } = skill;
  const translated = useText(skill.es ? content : "", skill.es);
  const name = translated || content;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = hovered || focused;
  const reducedMotion = usePrefersReducedMotion();
  const weights = [getExperienceWeight(years), getCareerRating()];
  if (level != null) weights.push(getLevelWeight[level]);
  const score = years == null ? 0 : weights.reduce((sum, weight) => sum + weight, 0) / weights.length;
  const [en, es] = levels[Math.ceil(score / 20) - 1] || ["", ""];
  const title = useText(en, es);
  const experience = useText("Experience", "Experiencia");
  const unit = useText(years === 1 ? "year" : "years", years === 1 ? "año" : "años");
  const label = years == null ? name : `${title ? title + " · " : ""}${experience} ~${years} ${unit}`;

  return (
    <button
      type="button"
      className="skill-line"
      aria-label={[name, related || type, years != null && label].filter(Boolean).join(", ")}
      onPointerEnter={event => setHovered(event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onClick={event => event.currentTarget.focus({ preventScroll: true })}
    >
      <span className="skill-heading">
        <strong translate="no">{name}</strong>
        {related ? <span translate="no">{related}</span> : type && <span><T>{type}</T></span>}
      </span>
      <span className="rating-level" aria-hidden="true">
        <span className="overlay-bar" style={{ width: active ? score + "%" : 0 }} />
        {active && (reducedMotion ? label : (
          <Sparkles>
            <Typed key={label} strings={[label]} typeSpeed={10} contentType="null" />
          </Sparkles>
        ))}
      </span>
    </button>
  );
}
