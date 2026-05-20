import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Workflow, Play, Pause, SkipForward, RotateCcw,
  MessageSquareText, Send, BotMessageSquare,
  Filter, Activity, Network, Database,
  GraduationCap, ShieldCheck, Cpu, HardDrive,
  Loader2, Clock, ArrowDown, ArrowUp,
  X, Zap, Hash, ZoomIn, ZoomOut, Sun, Moon
} from "lucide-react";
import usePipeline from "./hooks/usePipeline";
import { SCENARIOS, NODE_META } from "./data/scenarios";

const ICONS = { Filter, Activity, Network, Database, GraduationCap, ShieldCheck, Cpu, HardDrive };

const fadeUp = { initial:{opacity:0,y:40}, animate:{opacity:1,y:0}, exit:{opacity:0,y:20} };
const fadeDown = { initial:{opacity:0,y:-40}, animate:{opacity:1,y:0}, exit:{opacity:0,y:-20} };
const scalePop = { initial:{opacity:0,scale:0.9}, animate:{opacity:1,scale:1}, exit:{opacity:0,scale:0.9} };

const ORGANIC_OFFSETS = [160, 80, 160, 80, 160, 80, 160, 80];

export default function App() {
  const p = usePipeline();
  const [showFlash, setShowFlash] = useState(false);
  const [isLightMode, setIsLightMode] = useState(true);
  const textareaRef = useRef(null);
  
  const scrollRef = useRef(null);
  const canvasInnerRef = useRef(null);
  const scrollAnimRef = useRef(null);
  
  const [zoom, setZoom] = useState(0.85);
  const zoomRef = useRef(0.85);

  const animateScrollXY = (el, targetX, targetY, smooth) => {
    if (smooth) {
      if (scrollAnimRef.current) cancelAnimationFrame(scrollAnimRef.current);
      const startX = el.scrollLeft;
      const startY = el.scrollTop;
      const changeX = targetX - startX;
      const changeY = targetY - startY;
      const startTime = performance.now();
      
      const animate = (time) => {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / 800, 1); 
        const ease = 1 - Math.pow(1 - progress, 4); // Quartic ease out
        
        el.scrollLeft = startX + changeX * ease;
        el.scrollTop = startY + changeY * ease;
        
        if (progress < 1) {
          scrollAnimRef.current = requestAnimationFrame(animate);
        } else {
          scrollAnimRef.current = null;
        }
      };
      scrollAnimRef.current = requestAnimationFrame(animate);
    } else {
      if (scrollAnimRef.current) cancelAnimationFrame(scrollAnimRef.current);
      el.scrollLeft = targetX;
      el.scrollTop = targetY;
    }
  };

  // 2D High-Performance Camera Controller
  const scrollToNode = (nodeId, targetZoom, smooth = true) => {
    const el = scrollRef.current;
    if (!el || !canvasInnerRef.current) return;
    const node = document.getElementById(nodeId);
    if (!node) return;
    
    const containerW = el.clientWidth;
    const containerH = el.clientHeight;
    const innerEl = canvasInnerRef.current;
    
    // X-Axis Focus Math (Origin is Left / 0)
    const unscaledNodeCenterX = node.offsetLeft + (node.offsetWidth / 2);
    const scaledNodeCenterX = unscaledNodeCenterX * targetZoom;
    const targetScrollX = Math.max(0, scaledNodeCenterX - (containerW / 2));
    
    // Y-Axis Focus Math (Origin is Center)
    const originY = innerEl.offsetHeight / 2;
    const unscaledNodeCenterY = node.offsetTop + (node.offsetHeight / 2);
    const scaledNodeCenterY = originY + (unscaledNodeCenterY - originY) * targetZoom;
    const targetScrollY = Math.max(0, scaledNodeCenterY - (containerH / 2));
    
    innerEl.style.transition = smooth ? 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)' : 'none';
    innerEl.style.transform = `scale(${targetZoom})`;
    
    zoomRef.current = targetZoom;
    setZoom(targetZoom);
    
    animateScrollXY(el, targetScrollX, targetScrollY, smooth);
  };

  // Perfectly frame the ENTIRE canvas (Restoring Macro functionality)
  const centerCanvas = (targetZoom, smooth = true) => {
    const el = scrollRef.current;
    if (!el || !canvasInnerRef.current) return;
    
    const containerW = el.clientWidth;
    const containerH = el.clientHeight;
    const innerEl = canvasInnerRef.current;
    
    // X Center
    const unscaledCenterX = innerEl.offsetWidth / 2;
    const scaledCenterX = unscaledCenterX * targetZoom;
    const targetScrollX = Math.max(0, scaledCenterX - (containerW / 2));
    
    // Y Center
    const originY = innerEl.offsetHeight / 2;
    const scaledCenterY = originY; // At the origin, Y doesn't shift
    const targetScrollY = Math.max(0, scaledCenterY - (containerH / 2));
    
    innerEl.style.transition = smooth ? 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)' : 'none';
    innerEl.style.transform = `scale(${targetZoom})`;
    
    zoomRef.current = targetZoom;
    setZoom(targetZoom);
    
    animateScrollXY(el, targetScrollX, targetScrollY, smooth);
  };

  // Initial load tracking
  useEffect(() => {
    scrollToNode('node-input', zoomRef.current, false); // Snap instantly
    
    const timer = setTimeout(() => {
      if (p.currentStep === 0 && !p.sentPrompt) {
        scrollToNode('node-input', zoomRef.current, true); // Smoothly correct if layout shifted
      }
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Theme tracking
  useEffect(() => {
    if (isLightMode) document.body.classList.add('light-theme');
    else document.body.classList.remove('light-theme');
  }, [isLightMode]);

  // Auto zoom-out (Macro) when finished
  useEffect(() => {
    if (p.pipelineComplete) {
      const timer = setTimeout(() => {
        centerCanvas(0.23, true); // Restored the perfect Macro centering!
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [p.pipelineComplete]);

  // 2D Trackpad Pinch / Mouse Wheel Zoom (ZERO LAG & Origin Math)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    
    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault(); 
        if (scrollAnimRef.current) cancelAnimationFrame(scrollAnimRef.current); 
        
        const delta = e.deltaY * -0.005;
        const newZoom = Math.min(Math.max(0.2, zoomRef.current + delta), 1.5);
        
        const containerW = el.clientWidth;
        const containerH = el.clientHeight;
        const innerEl = canvasInnerRef.current;
        if (!innerEl) return;
        
        // X Math (Origin Left)
        const currentCenterUnscaledX = (el.scrollLeft + containerW / 2) / zoomRef.current;
        const targetScrollX = currentCenterUnscaledX * newZoom - containerW / 2;
        
        // Y Math (Origin Center)
        const originY = innerEl.offsetHeight / 2;
        const currentCenterUnscaledY = originY + ((el.scrollTop + containerH / 2 - originY) / zoomRef.current);
        const targetScrollY = originY + (currentCenterUnscaledY - originY) * newZoom - containerH / 2;
        
        innerEl.style.transition = 'none';
        innerEl.style.transform = `scale(${newZoom})`;
        
        zoomRef.current = newZoom;
        setZoom(newZoom);
        
        el.scrollLeft = Math.max(0, targetScrollX); 
        el.scrollTop = Math.max(0, targetScrollY);
      }
    };
    
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  // Cinematic 2D Auto-Tracking effect
  useEffect(() => {
    if (!scrollRef.current) return;
    if (zoomRef.current < 0.5) return; // Don't snap if user zoomed out

    const timer = setTimeout(() => {
      if (p.currentStep > 0 || p.sentPrompt) {
        const nodeId = (p.currentStep === 8 && p.pipelineComplete) ? 'node-output' : 
                      (p.currentStep === 0) ? 'node-input' : `node-${p.currentStep}`;
        scrollToNode(nodeId, zoomRef.current, true);
      }
    }, 50);
    
    return () => clearTimeout(timer);
  }, [p.currentStep, p.sentPrompt, p.pipelineComplete]);

  const toggleZoom = () => {
    if (zoom < 0.6) {
      const nodeId = (p.currentStep === 8 && p.pipelineComplete) ? 'node-output' : 
                     (p.currentStep === 0) ? 'node-input' : `node-${p.currentStep}`;
      scrollToNode(nodeId, 0.85, true);
    } else {
      centerCanvas(0.23, true);
    }
  };

  const handleSend = () => {
    const val = textareaRef.current?.value.trim();
    if (!val || p.pipelineRunning) return;
    scrollToNode('node-1', 0.85, true); 
    p.startPipeline(val);
  };

  const handleKey = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } };

  return (
    <>
      <AnimatePresence>
        {showFlash && (
          <motion.div 
            className="screen-flash"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>

      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-logo">
            <Workflow size={24} />
            GLASS-BOX<span className="dim">&nbsp;ENGINE</span>
            <div className="sys-status"><span className="dot"></span> ONLINE</div>
          </div>
          <div className="topbar-divider" />
          <div className="topbar-scenario-wrap">
            <select id="scenario-select" value={p.scenarioId}
              onChange={(e) => {
                p.changeScenario(e.target.value);
                scrollToNode('node-input', 0.85, true);
              }} 
              disabled={p.pipelineRunning}>
              {Object.entries(SCENARIOS).map(([k, s]) => (
                <option key={k} value={k}>{s.shortLabel}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="topbar-right">
          <span className="topbar-step-info">
            {p.currentStep > 0 ? `STEP ${p.currentStep} / 8` : p.pipelineComplete ? "✓ COMPLETE" : "IDLE"}
          </span>
          <div className="topbar-divider" style={{ margin: "0 8px" }} />
          <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginRight: 8 }}>
             {Math.round(zoom * 100)}%
          </span>
          
          <button className={`ctrl-btn ${zoom < 0.6 ? 'active' : ''}`} onClick={toggleZoom}>
            {zoom < 0.6 ? <ZoomIn size={18} /> : <ZoomOut size={18} />}
            {zoom < 0.6 ? "Focus" : "Macro"}
          </button>
          
          <button className="ctrl-btn" onClick={() => setIsLightMode(!isLightMode)}>
            {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {!p.pipelineRunning && !p.pipelineComplete && p.currentStep > 0 && (
            <button className="ctrl-btn" onClick={p.resumeAutoplay}><Play size={18} /> Auto</button>
          )}
          {p.pipelineRunning && p.autoplay && (
            <button className="ctrl-btn active" onClick={p.pause}><Pause size={18} /> Pause</button>
          )}
          <button className="ctrl-btn" onClick={p.stepForward} disabled={p.pipelineComplete || (p.pipelineRunning && p.autoplay)}>
            <SkipForward size={18} /> Step
          </button>
          <button className="ctrl-btn" onClick={() => { p.reset(); scrollToNode('node-input', 0.85, true); }}><RotateCcw size={18} /> Reset</button>
        </div>
      </header>

      <div className="canvas-viewport" ref={scrollRef}>
        <div className="canvas-inner" ref={canvasInnerRef} style={{ transform: `scale(0.85)` }}>
          
          <div className="node-column wide" id="node-input">
            <div className="panel-spacer" />
            <motion.div className={`node-card-wrapper node-card input-node ${p.sentPrompt ? "sent" : ""}`}
              {...fadeUp} transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}>
              <div className="node-icon-row">
                <div className="node-icon-box input"><MessageSquareText size={32} /></div>
                <div><div className="node-idx">INPUT</div><div className="node-title">Student Query</div></div>
              </div>
              {!p.sentPrompt ? (
                <>
                  <textarea ref={textareaRef} className="input-textarea" rows={4}
                    placeholder="Escribe tu pregunta de cálculo…"
                    disabled={p.pipelineRunning} onKeyDown={handleKey}
                    defaultValue={p.scenario.studentPrompt} id="chat-input" />
                  <button className="input-send-btn" onClick={handleSend} disabled={p.pipelineRunning} id="send-button">
                    <Send size={20} /> Enviar Query
                  </button>
                </>
              ) : (
                <motion.div {...fadeUp} transition={{ duration:0.5 }}>
                  <div className="input-sent-text"><Typewriter text={p.sentPrompt} speed={25} /></div>
                  <div className="node-badge sent" style={{ marginTop:24 }}>● Sent</div>
                </motion.div>
              )}
            </motion.div>
            <div className="panel-spacer" />
          </div>

          {NODE_META.map((meta, i) => {
            const state = p.nodeStates[i];
            const step = p.scenario.steps[i];
            const Icon = ICONS[meta.icon] || Cpu;
            const casFail = meta.key === "CAS_VALIDATION" && state === "completed" && step?.output?.verification?.includes("FAILED");
            let accent = "";
            if (state === "completed" && step?.accentColor) accent = `${step.accentColor}-accent`;
            if (casFail) accent = "crimson-accent";

            const prevDone = i === 0 ? !!p.sentPrompt : p.nodeStates[i-1] === "completed";
            const connActive = prevDone && (state === "processing" || state === "completed");
            const connAnim = prevDone && state === "processing";

            const topOffset = ORGANIC_OFFSETS[i % ORGANIC_OFFSETS.length];
            const bottomOffset = ORGANIC_OFFSETS[(i + 4) % ORGANIC_OFFSETS.length];

            return (
              <div key={meta.key} style={{ display:"flex", alignItems:"center", height: "100%" }}>
                <div className="connector-wrap">
                  <div className={`connector-line ${connActive?"active":""} ${connAnim?"animated":""}`}>
                    <div className="connector-arrow" />
                  </div>
                </div>

                <div className="node-column" id={`node-${meta.index}`}>
                  <div className="panel-top-wrapper" style={{ marginBottom: topOffset }}>
                    <AnimatePresence>
                      {state === "completed" && (
                        <motion.div className="float-panel input-panel" {...fadeDown} transition={{ duration:0.6, ease:[0.25,1,0.5,1] }}>
                          <div className="float-label in"><ArrowDown size={14} /> INPUT</div>
                          <div className="float-json">{renderJSON(step.input)}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {state === "completed" && (
                      <motion.div className="dynamic-connector down" style={{ height: topOffset }}
                        initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:topOffset }} transition={{ delay:0.3 }} />
                    )}
                  </div>

                  <motion.div className={`node-card-wrapper node-card ${state} ${accent}`}
                    initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }}
                    transition={{ duration:0.6, delay:i*0.06, ease:[0.25,1,0.5,1] }}
                    onClick={() => state === "completed" && p.setInspectedNode(meta.index)}
                    style={{ cursor: state === "completed" ? "pointer" : "default" }}>

                    <div className="node-icon-row">
                      <div className={`node-icon-box ${state}`}>
                        {state === "processing" ? <Loader2 size={32} style={{ animation:"spin 1s linear infinite" }} /> : <Icon size={32} />}
                      </div>
                      <div>
                        <div className="node-idx">{String(meta.index).padStart(2,"0")}</div>
                        <div className="node-title"><ScrambleText text={meta.label} active={state === "processing"} /></div>
                      </div>
                    </div>

                    <div className="node-desc">{step.description}</div>

                    <div className={`node-badge ${state} ${casFail?"error":""}`}>
                      {state === "idle" && "● STANDBY"}
                      {state === "processing" && <>◉ PROCESSING<span className="loading-dots"><span/><span/><span/></span></>}
                      {state === "completed" && !casFail && "✓ DONE"}
                      {state === "completed" && casFail && "✗ DISCREPANCY"}
                    </div>

                    <AnimatePresence>
                      {state === "completed" && (
                        <motion.div {...fadeUp} transition={{ duration:0.5, delay:0.2 }}>
                          <div className="node-latency">
                            <Clock size={14} /> {step.latency}ms
                            {step.tokens > 0 && <>&nbsp;·&nbsp;<Zap size={14} /> {step.tokens} tok</>}
                          </div>
                          {meta.key === "INDICATORS" && step.output?.behavioral_vector && (
                            <div className="progress-group">
                              {Object.entries(step.output.behavioral_vector).map(([k,v]) => (
                                <div className="progress-row" key={k}>
                                  <span className="progress-label">{k}</span>
                                  <div className="progress-bar-track">
                                    <motion.div className={`progress-bar-fill ${k==="frustration"?"crimson":k==="confusion"?"violet":"cyan"}`}
                                      initial={{ width:0 }} animate={{ width:`${v*100}%` }}
                                      transition={{ duration:1.2, ease:[0.25,1,0.5,1] }} />
                                  </div>
                                  <span className="progress-value">{v.toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          {meta.key === "DUAL_KB" && step.graphData && (
                            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }}>
                              <MiniGraph data={step.graphData} />
                            </motion.div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  <div className="panel-bottom-wrapper" style={{ marginTop: bottomOffset }}>
                    {state === "completed" && (
                      <motion.div className="dynamic-connector up" style={{ height: bottomOffset }}
                        initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:bottomOffset }} transition={{ delay:0.4 }} />
                    )}
                    <AnimatePresence>
                      {state === "completed" && (
                        <motion.div className="float-panel output-panel" {...fadeUp} transition={{ duration:0.6, delay:0.2, ease:[0.25,1,0.5,1] }}>
                          <div className="float-label out"><ArrowUp size={14} /> OUTPUT</div>
                          <div className="float-json">{renderJSON(step.output)}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })}

          <div style={{ display:"flex", alignItems:"center", height: "100%" }}>
            <div className="connector-wrap">
              <div className={`connector-line ${p.pipelineComplete ? "active" : ""}`}><div className="connector-arrow" /></div>
            </div>
            
            <div className="node-column wide" id="node-output">
              <div className="panel-spacer" />
              <motion.div className={`node-card-wrapper node-card output-node ${p.pipelineComplete ? "active" : ""}`}
                {...fadeUp} transition={{ duration:0.8, delay:0.3 }}>
                <div className="node-icon-row">
                  <div className={`node-icon-box ${p.pipelineComplete ? "output" : "idle"}`}><BotMessageSquare size={34} /></div>
                  <div><div className="node-idx">OUTPUT</div><div className="node-title">Tutor Response</div></div>
                </div>
                {p.pipelineComplete && p.tutorResponse ? (
                  <motion.div {...fadeUp} transition={{ duration:0.8, delay:0.2 }}>
                    <div className="output-response"><Typewriter text={p.tutorResponse} speed={15} delay={400} onComplete={() => setShowFlash(true)} /></div>
                    <div className="node-badge active-out" style={{ marginTop:24 }}>✓ DELIVERED</div>
                  </motion.div>
                ) : (
                  <><div className="node-desc">La respuesta del tutor aparecerá aquí al completar el pipeline.</div><div className="node-badge ready">● WAITING</div></>
                )}
              </motion.div>
              <div className="panel-spacer" />
            </div>
          </div>

        </div>
      </div>

      <AnimatePresence>
        {p.inspectedNode && (
          <InspectModal step={p.scenario.steps.find(s => s.index === p.inspectedNode)} meta={NODE_META.find(n => n.index === p.inspectedNode)} onClose={() => p.setInspectedNode(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

function MiniGraph({ data }) {
  return (
    <svg className="mini-graph" viewBox="0 0 200 100">
      {data.edges.map(([f,t],i) => {
        const a = data.nodes.find(n=>n.id===f), b = data.nodes.find(n=>n.id===t);
        if(!a||!b) return null;
        return (
          <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border-highlight)" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.6">
            <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2s" repeatCount="indefinite" />
          </line>
        );
      })}
      {data.nodes.map(n => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={n.id.startsWith("M")?4:3} fill={n.id.startsWith("M")?"var(--crimson)":"var(--white)"} />
          <text x={n.x} y={n.y+16} textAnchor="middle" fill="var(--white)" fontSize="9px" fontFamily="monospace" fontWeight="bold">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

function InspectModal({ step, meta, onClose }) {
  if (!step || !meta) return null;
  const fail = meta.key==="CAS_VALIDATION" && step.output?.verification?.includes("FAILED");
  return (
    <motion.div className="modal-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.3}} onClick={onClose}>
      <motion.div className="modal-content" {...scalePop} transition={{ duration:0.4, ease:[0.16,1,0.3,1] }} onClick={e=>e.stopPropagation()}>
        <div className="modal-body">
          <div className="modal-header">
            <h3><span style={{color:fail?"var(--crimson)":"var(--cyan)"}}>{String(meta.index).padStart(2,"0")}</span>&nbsp;{meta.label}</h3>
            <button className="modal-close" onClick={onClose}><X size={22}/></button>
          </div>
          <div className="modal-stats">
            <div className="stat-card"><div className="stat-value"><Clock size={20}/>{step.latency}ms</div><div className="stat-label">Latency</div></div>
            <div className="stat-card"><div className="stat-value"><Zap size={20}/>{step.tokens}</div><div className="stat-label">Tokens</div></div>
            <div className="stat-card"><div className="stat-value"><Hash size={20}/>{meta.index}/8</div><div className="stat-label">Step</div></div>
          </div>
          <h4 style={{fontSize:14,color:"var(--text-dim)",marginBottom:14,fontFamily:"var(--font-mono)",letterSpacing:"0.2em"}}>INPUT</h4>
          <div className="json-block" style={{marginBottom:28}}>{renderJSON(step.input)}</div>
          <h4 style={{fontSize:14,color:"var(--text-dim)",marginBottom:14,fontFamily:"var(--font-mono)",letterSpacing:"0.2em"}}>OUTPUT</h4>
          <div className="json-block">{renderJSON(step.output)}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function renderJSON(obj) {
  if (!obj) return "null";
  return JSON.stringify(obj, null, 2).split("\n").map((line, i) => {
    const c = line
      .replace(/"([^"]+)":/g, '<span class="json-key">"$1"</span>:')
      .replace(/: "([^"]*)"(,?)$/g, ': <span class="json-string">"$1"</span>$2')
      .replace(/: (\d+\.?\d*)(,?)$/g, ': <span class="json-number">$1</span>$2')
      .replace(/: (true|false)(,?)$/g, ': <span class="json-boolean">$1</span>$2');
    return <span key={i} dangerouslySetInnerHTML={{ __html: c + "\n" }} />;
  });
}

function Typewriter({ text, speed = 30, delay = 0, onComplete }) {
  const [displayed, setDisplayed] = useState("");
  
  useEffect(() => {
    setDisplayed("");
    let i = 0;
    let timeout;
    let active = true;
    
    const type = () => {
      if (!active) return;
      if (i < text.length) {
        setDisplayed(text.substring(0, i + 1));
        i++;
        timeout = setTimeout(type, speed + Math.random() * 20);
      } else if (onComplete) {
        onComplete();
      }
    };
    
    timeout = setTimeout(type, delay);
    return () => { active = false; clearTimeout(timeout); };
  }, [text, speed, delay]);
  
  return (
    <>
      {displayed}
      <span className="typewriter-cursor">█</span>
    </>
  );
}

function ScrambleText({ text, active }) {
  const [displayed, setDisplayed] = useState(text);
  
  useEffect(() => {
    if (!active) {
      setDisplayed(text);
      return;
    }
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    const interval = setInterval(() => {
      setDisplayed(text.split('').map(c => c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]).join(''));
    }, 50);
    return () => clearInterval(interval);
  }, [text, active]);
  
  return <>{displayed}</>;
}
