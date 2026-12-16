import { T, useText } from "../../../context/Translation";
import React, { useEffect, useRef, useState } from "react";
import { FiShield, FiX, FiArrowRight, FiArrowLeft, FiPause, FiPlay } from "react-icons/fi";
import Sparkles from "../../common/Sparkle";
import Typed from "react-typed";
import "../../../styles/stars.scss";

const reviewSteps = [
  {
    title: ["Project", "Proyecto"],
    question: ["What did you want the app to do?", "¿Qué querías que hiciera la aplicación?"],
    en: "Show me a feature you built with AI. I’ll trace it from the screen to the database and compare what the code actually does with what you had in mind.",
    es: "Me muestras una función que construiste con IA. La sigo desde la pantalla hasta la base de datos y comparo lo que hace el código con lo que tenías en mente.",
  },
  {
    title: ["Security", "Seguridad"],
    question: ["Where did the AI make assumptions?", "¿Qué dio por hecho la IA?"],
    en: "The generated code may assume another service already checked a user’s permissions. I verify that handoff, show you where it breaks and fix the code or infrastructure responsible.",
    es: "El código puede dar por hecho que otro servicio ya comprobó los permisos del usuario. Verifico quién hace esa comprobación, te muestro dónde falla y corrijo el código o la configuración que lo permite.",
  },
  {
    title: ["Release", "Producción"],
    question: ["What can we safely integrate?", "¿Qué podemos integrar con confianza?"],
    en: "I test the fixes alongside your existing services. We review what changed, what still needs attention and how to roll back. You decide what goes live with the evidence in front of you.",
    es: "Pruebo las correcciones con los servicios que ya usas. Revisamos juntos qué cambió, qué riesgos quedan y cómo volver atrás. Con esos resultados decidimos qué sale a producción.",
  },
];

function SecurityReview() {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = reviewSteps[index];
  const close = useText("Close", "Cerrar");
  const previous = useText("Previous", "Anterior");
  const next = useText("Next", "Siguiente");
  const pause = useText("Pause", "Pausar");
  const play = useText("Play", "Reproducir");

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % reviewSteps.length), 12000);
    return () => clearInterval(timer);
  }, [playing]);

  function select(i) {
    setPlaying(false);
    setIndex((i + reviewSteps.length) % reviewSteps.length);
  }

  function openReview() {
    setIndex(0);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    dialog.current.showModal();
  }

  return (
    <div className="security-review">
      <button className="review-link" aria-haspopup="dialog" onClick={openReview}>
        <Sparkles><FiShield aria-hidden="true" /></Sparkles>
        <T es="¿Tu código con IA está listo?">Is your AI code ready to ship?</T>
        <FiArrowRight aria-hidden="true" />
      </button>
      <dialog ref={dialog} aria-labelledby="review-title" onClose={() => setPlaying(false)}>
        <button className="review-close" aria-label={close} onClick={() => dialog.current.close()}><FiX /></button>
        <h2 id="review-title"><T es="Del código generado con IA a tu aplicación">Integrating AI-generated code into your app</T></h2>
        <div className="review-path">
          {reviewSteps.map(({ title }, i) => (
            <button key={title[0]} aria-pressed={index === i} onClick={() => select(i)}>
              <T es={title[1]}>{title[0]}</T>
            </button>
          ))}
        </div>
        <div aria-live={playing ? "off" : "polite"}>
          <div key={index} className="review-example">
            <h3><T es={step.question[1]}>{step.question[0]}</T></h3>
            <p><T es={step.es}>{step.en}</T></p>
          </div>
        </div>
        <div className="review-controls">
          <button aria-label={previous} onClick={() => select(index - 1)}><FiArrowLeft /></button>
          <span>{index + 1} / {reviewSteps.length}</span>
          <button aria-label={next} onClick={() => select(index + 1)}><FiArrowRight /></button>
          <button aria-label={playing ? pause : play} onClick={() => setPlaying(!playing)}>
            {playing ? <FiPause /> : <FiPlay />}
          </button>
        </div>
      </dialog>
    </div>
  );
}

export const Intro = () => {
  const hello = useText("Hello, I'm Andres Felipe Gutierrez Fernandez");
  const contact = useText("Contact To Work");
  const roles = [
    useText("Senior Full-Stack Engineer", "Ingeniero full stack sénior"),
    useText("Rust & Distributed Systems", "Rust y sistemas distribuidos"),
    useText("Fintech & Payment Systems", "Fintech y sistemas de pago"),
    useText("Blockchain & Cloud Engineering", "Blockchain e ingeniería en la nube"),
  ];
  return (
    <section id="home" className="intro route bg-image background">
      <div className="intro-content display-table">
        <div className="table-cell">
          <div className="container">
            <h1 className="intro-title mb-5" role="presentation">
              <span className="t-headline" data-text={hello}>
                {hello}
              </span>
            </h1>
            <br />
            <span className="sign" translate="no">
              An<span className="fast-flicker">f</span>eg<span className="flicker">u</span>
            </span>
            <p className="intro-subtitle">
              <span className="text-slider-items"></span>
              <strong className="text-slider">
                <Typed
                  key={roles.join("|")}
                  strings={roles}
                  typeSpeed={80}
                  backDelay={1100}
                  backSpeed={30}
                  loop
                />
              </strong>
            </p>
            <SecurityReview />
            <p className="pt-3">
              <a
                className="btn js-scroll px-4 intro-btn"
                href="#contact"
                role="button"
              >
                {contact}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
