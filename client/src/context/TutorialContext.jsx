import React, { createContext, useContext, useState } from "react";

const TutorialContext = createContext();

export function TutorialProvider({ children }) {
  const [steps, setSteps] = useState([]);
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);

  const start = (tutorialSteps) => {
    console.log(tutorialSteps);
    setSteps(tutorialSteps);
    setCurrent(0);
    setVisible(true);
  };
  const next = () => setCurrent((c) => (c < steps.length - 1 ? c + 1 : c));
  const prev = () => setCurrent((c) => (c > 0 ? c - 1 : c));
  const close = () => setVisible(false);

  return (
    <TutorialContext.Provider
      value={{ steps, current, visible, start, next, prev, close }}
    >
      {children}
    </TutorialContext.Provider>
  );
}

export function useTutorial() {
  return useContext(TutorialContext);
}
