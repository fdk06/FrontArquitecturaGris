import { useState, useCallback, useRef } from "react";
import { SCENARIOS, STEP_TIMING_MS } from "../data/scenarios";

export default function usePipeline() {
  const [scenarioId, setScenarioId] = useState("A");
  const [nodeStates, setNodeStates] = useState(initIdle());
  const [currentStep, setCurrentStep] = useState(0);
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [pipelineComplete, setPipelineComplete] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [sentPrompt, setSentPrompt] = useState(null);
  const [tutorResponse, setTutorResponse] = useState(null);
  const [inspectedNode, setInspectedNode] = useState(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const autoplayRef = useRef(true);

  const scenario = SCENARIOS[scenarioId];

  function initIdle() {
    return Array.from({ length: 8 }, () => "idle");
  }

  function clearTimer() {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
  }

  const advanceStep = useCallback((step) => {
    if (step > 8) {
      setPipelineRunning(false);
      setPipelineComplete(true);
      setTutorResponse(SCENARIOS[scenarioId].tutorResponse);
      return;
    }

    stepRef.current = step;
    setCurrentStep(step);

    setNodeStates((prev) => {
      const next = [...prev];
      next[step - 1] = "processing";
      return next;
    });

    timerRef.current = setTimeout(() => {
      setNodeStates((prev) => {
        const next = [...prev];
        next[step - 1] = "completed";
        return next;
      });

      if (autoplayRef.current) {
        timerRef.current = setTimeout(() => advanceStep(step + 1), 250);
      } else {
        setPipelineRunning(false);
      }
    }, STEP_TIMING_MS);
  }, [scenarioId]);

  const startPipeline = useCallback((customPrompt) => {
    clearTimer();
    const prompt = customPrompt || scenario.studentPrompt;
    setSentPrompt(prompt);
    setTutorResponse(null);
    setNodeStates(initIdle());
    setCurrentStep(0);
    setPipelineRunning(true);
    setPipelineComplete(false);
    stepRef.current = 0;
    autoplayRef.current = true;
    setAutoplay(true);

    timerRef.current = setTimeout(() => advanceStep(1), 500);
  }, [scenario, advanceStep]);

  const stepForward = useCallback(() => {
    if (pipelineComplete) return;
    autoplayRef.current = false;
    setAutoplay(false);

    const nextStep = stepRef.current + 1;
    if (nextStep > 8) { advanceStep(nextStep); return; }

    // complete current if processing
    setNodeStates((prev) => {
      const next = [...prev];
      if (stepRef.current >= 1 && stepRef.current <= 8 && next[stepRef.current - 1] === "processing") {
        next[stepRef.current - 1] = "completed";
      }
      return next;
    });

    clearTimer();
    setPipelineRunning(true);
    advanceStep(nextStep);
  }, [pipelineComplete, advanceStep]);

  const pause = useCallback(() => {
    autoplayRef.current = false;
    setAutoplay(false);
    clearTimer();
    setNodeStates((prev) => {
      const next = [...prev];
      if (stepRef.current >= 1 && stepRef.current <= 8) {
        next[stepRef.current - 1] = "completed";
      }
      return next;
    });
    setPipelineRunning(false);
  }, []);

  const resumeAutoplay = useCallback(() => {
    autoplayRef.current = true;
    setAutoplay(true);
    if (!pipelineComplete && stepRef.current < 8) {
      setPipelineRunning(true);
      advanceStep(stepRef.current + 1);
    }
  }, [pipelineComplete, advanceStep]);

  const reset = useCallback(() => {
    clearTimer();
    setNodeStates(initIdle());
    setCurrentStep(0);
    setPipelineRunning(false);
    setPipelineComplete(false);
    stepRef.current = 0;
    autoplayRef.current = true;
    setAutoplay(true);
    setSentPrompt(null);
    setTutorResponse(null);
  }, []);

  const changeScenario = useCallback((id) => {
    clearTimer();
    setScenarioId(id);
    setNodeStates(initIdle());
    setCurrentStep(0);
    setPipelineRunning(false);
    setPipelineComplete(false);
    stepRef.current = 0;
    autoplayRef.current = true;
    setAutoplay(true);
    setSentPrompt(null);
    setTutorResponse(null);
  }, []);

  return {
    scenario, scenarioId, changeScenario,
    nodeStates, currentStep,
    pipelineRunning, pipelineComplete, autoplay,
    sentPrompt, tutorResponse,
    inspectedNode, setInspectedNode,
    startPipeline, stepForward, pause, resumeAutoplay, reset,
  };
}
