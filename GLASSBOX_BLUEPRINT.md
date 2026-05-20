# GLASS-BOX ENGINE UI — Blueprint Completo para Recreación Exacta

> **INSTRUCCIÓN**: Este documento describe con exactitud total un proyecto frontend llamado **glassbox-ui**. Es un dashboard de visualización del pipeline de un Agente IA de Tutoría en Cálculo Diferencial. Genera **todos** los archivos listados abajo con el contenido exacto descrito. No omitas nada. No simplifiques nada. Reproduce cada archivo tal cual.

---

## 0. INSTRUCCIÓN PARA AUTOCREACIÓN RÁPIDA

Si estás utilizando una terminal con Node.js o Python y quieres generar toda la estructura de directorios y archivos de forma 100% automática a partir de este documento, sigue uno de estos métodos simples:

### Método A: Usando Node.js (Recomendado)
1. Guarda este archivo como `GLASSBOX_BLUEPRINT.md` en el directorio vacío donde deseas crear el proyecto.
2. Crea un archivo temporal llamado `recreate.js` en el mismo directorio y pega el siguiente código:

```javascript
const fs = require('fs');
const path = require('path');

try {
  const content = fs.readFileSync('GLASSBOX_BLUEPRINT.md', 'utf-8');
  const regex = /### \d+\.\d+\s+`([^`]+)`\s*\r?\n```[a-zA-Z-]*\r?\n([\s\S]*?)\r?\n```/g;
  let match;
  let count = 0;
  while ((match = regex.exec(content)) !== null) {
    const filePath = match[1].trim();
    const fileData = match[2];
    const dirName = path.dirname(filePath);
    if (dirName !== '.') {
      fs.mkdirSync(dirName, { recursive: true });
    }
    fs.writeFileSync(filePath, fileData, 'utf-8');
    console.log(`[OK] Creado: ${filePath}`);
    count++;
  }
  console.log(`\nReconstrucción completada con éxito. Se crearon ${count} archivos.`);
  console.log("Para iniciar la aplicación, ejecuta:");
  console.log("  npm install");
  console.log("  npm run dev");
} catch (err) {
  console.error("Error al recrear el proyecto:", err);
}
```

3. Ejecuta en tu terminal:
   ```bash
   node recreate.js
   ```
4. Borra el archivo temporal `recreate.js`.

---

### Método B: Usando Python
1. Guarda este archivo como `GLASSBOX_BLUEPRINT.md` en el directorio vacío donde deseas crear el proyecto.
2. Crea un archivo temporal llamado `recreate.py` en el mismo directorio y pega el siguiente código:

```python
import os
import re

try:
    with open("GLASSBOX_BLUEPRINT.md", "r", encoding="utf-8") as f:
        content = f.read()
    
    # Expresión regular para encontrar los encabezados de archivo y sus bloques de código correspondientes
    pattern = r"### \d+\.\d+\s+`([^`]+)`\s*\n```[a-zA-Z-]*\n([\s\S]*?)\n```"
    matches = re.findall(pattern, content)
    
    count = 0
    for file_path, file_data in matches:
        file_path = file_path.strip()
        dir_name = os.path.dirname(file_path)
        if dir_name and not os.path.exists(dir_name):
            os.makedirs(dir_name, exist_ok=True)
        with open(file_path, "w", encoding="utf-8") as f_out:
            f_out.write(file_data)
        print(f"[OK] Creado: {file_path}")
        count += 1
        
    print(f"\nReconstrucción completada con éxito. Se crearon {count} archivos.")
    print("Para iniciar la aplicación, ejecuta:")
    print("  npm install")
    print("  npm run dev")
except Exception as e:
    print(f"Error al recrear el proyecto: {e}")
```

3. Ejecuta en tu terminal:
   ```bash
   python recreate.py
   ```
4. Borra el archivo temporal `recreate.py`.

---

## 1. VISIÓN GENERAL DEL PROYECTO

**Nombre**: `glassbox-ui`  
**Propósito**: Front-end de visualización "Glass-Box" (caja de cristal) que muestra paso a paso el pipeline interno de un agente IA de tutoría de Cálculo Diferencial. NO es una app funcional con backend real; es una **simulación visual** con datos mock que demuestra la arquitectura "Agentic RAG" de 8 pasos.

**Concepto de UI**: Dashboard horizontal tipo "node-graph" estilo pipeline industrial/brutalista. El usuario escribe una pregunta de cálculo, presiona enviar, y ve cómo la consulta pasa por 8 módulos (nodos) de izquierda a derecha con animaciones cinematográficas, mostrando input/output JSON de cada paso, indicadores conductuales con barras de progreso, un mini-grafo de conocimiento, y finalmente la respuesta del tutor con efecto typewriter.

**Estética**: Brutalismo Suizo / Neo-industrial. Blanco y negro monocromático con acentos en rojo (#ff0000) y cian (#00e5ff). Bordes gruesos (4px), esquinas rectas (0px border-radius), tipografía bold, letras mayúsculas, cruces decorativas en esquinas de tarjetas, efecto CRT con viñeta, líneas de escaneo, ruido de textura SVG, y grid de fondo de 40x40px. Tiene modo claro y modo oscuro (invertido: fondo gris claro con texto negro).

---

## 2. STACK TECNOLÓGICO

| Tecnología | Versión | Propósito |
|---|---|---|
| **Vite** | ^8.0.12 | Bundler / Dev server |
| **React** | ^19.2.6 | UI library |
| **React DOM** | ^19.2.6 | DOM renderer |
| **Framer Motion** | ^12.38.0 | Animaciones (fadeUp, fadeDown, scalePop, AnimatePresence) |
| **Lucide React** | ^1.16.0 | Iconos SVG como componentes React |
| **ESLint** | ^10.3.0 | Linting |
| **@vitejs/plugin-react** | ^6.0.1 | Plugin React para Vite |

**Tipografías** (Google Fonts, cargadas en `index.html` y `index.css`):
- **Inter** (pesos: 300, 400, 500, 600, 700, 800) — Sans-serif principal
- **JetBrains Mono** (pesos: 400, 500, 600, 700) — Monoespaciada para datos/badges/JSON

**Idioma de la interfaz**: Español (Mexico) — los textos de UI están en español, los nombres de módulos en inglés técnico.

---

## 3. ESTRUCTURA DE ARCHIVOS

```
glassbox-ui/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
├── public/
│   ├── favicon.svg          (SVG del logo Vite con rayo morado)
│   └── icons.svg            (Sprite SVG con iconos de redes sociales — no se usa activamente)
└── src/
    ├── main.jsx              (Entry point: StrictMode + createRoot)
    ├── App.jsx               (Componente principal monolítico ~591 líneas)
    ├── index.css             (Hoja de estilos global ~406 líneas)
    ├── assets/
    │   ├── hero.png          (Imagen decorativa, no se usa en el código)
    │   ├── react.svg         (Logo React SVG, no se usa en el código)
    │   └── vite.svg          (Logo Vite SVG con paréntesis, no se usa en el código)
    ├── data/
    │   └── scenarios.js      (3 escenarios mock con datos del pipeline ~497 líneas)
    └── hooks/
        └── usePipeline.js    (Custom hook de estado de la simulación ~157 líneas)
```

---

## 4. ARCHIVOS DE CONFIGURACIÓN

### 4.1 `package.json`

```json
{
  "name": "glassbox-ui",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^12.38.0",
    "lucide-react": "^1.16.0",
    "react": "^19.2.6",
    "react-dom": "^19.2.6"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.1",
    "eslint": "^10.3.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.2",
    "globals": "^17.6.0",
    "vite": "^8.0.12"
  }
}
```

### 4.2 `vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: true,
  }
})
```

### 4.3 `eslint.config.js`

```js
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
```

### 4.4 `.gitignore`

```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

### 4.5 `index.html`

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Glass-Box UI — Dashboard de visualización del pipeline de un Agente IA de Tutoría en Cálculo Diferencial. Arquitectura Agentic RAG de 8 pasos con indicadores conductuales, grafo pedagógico y verificación CAS." />
    <title>Glass-Box Engine — AI Tutoring Pipeline</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 5. CÓDIGO FUENTE — ENTRY POINT

### 5.1 `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

---

## 6. CÓDIGO FUENTE — COMPONENTE PRINCIPAL

### 6.1 `src/App.jsx`

Este es el archivo más grande y complejo. Es un **componente monolítico** que contiene:
- El componente `App` principal (dashboard completo)
- Componente interno `MiniGraph` (mini-grafo SVG pedagógico)
- Componente interno `InspectModal` (modal de inspección detallada de un nodo)
- Función utilitaria `renderJSON` (colorea JSON con spans)
- Componente interno `Typewriter` (efecto de escritura carácter por carácter)
- Componente interno `ScrambleText` (efecto de texto scramble/glitch durante procesamiento)

#### Arquitectura del componente App:

**Estado y refs:**
- `usePipeline()` — hook custom que maneja toda la lógica de la simulación
- `showFlash` — booleano para el flash de pantalla al completar
- `isLightMode` — booleano para alternar tema claro/oscuro (default: `true`, empieza en modo claro)
- `textareaRef` — ref al textarea de input del estudiante
- `scrollRef` — ref al viewport scrollable del canvas
- `canvasInnerRef` — ref al contenedor interno escalable
- `scrollAnimRef` — ref para cancelar animaciones de scroll en curso
- `zoom` / `zoomRef` — nivel de zoom actual (default: `0.85`)

**Sistema de Cámara 2D:**
- `animateScrollXY(el, targetX, targetY, smooth)` — Anima scroll 2D con ease quartic
- `scrollToNode(nodeId, targetZoom, smooth)` — Centra la cámara en un nodo específico con zoom
- `centerCanvas(targetZoom, smooth)` — Encuadra todo el canvas (vista macro)
- Zoom con pinch/wheel del trackpad (`Ctrl+wheel`)
- Auto-tracking cinematográfico: la cámara sigue al nodo activo durante la simulación
- Al completar el pipeline: auto zoom-out a 0.23 (vista macro) después de 1.5s

**Layout del canvas:**
El canvas es un `div.canvas-inner` con `display: flex` horizontal. Cada nodo es un `div.node-column` con un grid de 3 filas:
- Fila 1 (400px): Panel flotante de INPUT (JSON) — aparece arriba del nodo al completarse
- Fila 2 (auto): La tarjeta del nodo (node-card)
- Fila 3 (400px): Panel flotante de OUTPUT (JSON) — aparece abajo del nodo al completarse

Entre cada nodo hay un `div.connector-wrap` con una línea horizontal de 160px de ancho y 6px de alto que se anima cuando el nodo está procesando.

**Flujo de la simulación:**
1. Usuario escribe pregunta → presiona "Enviar Query"
2. Cámara hace scroll al nodo 1
3. Pipeline avanza nodo por nodo: idle → processing → completed
4. Durante processing: borde glitch, icono spinner, texto scramble, franja amarilla/negra de "peligro"
5. Al completar cada nodo: paneles I/O flotan arriba/abajo, conectores dinámicos aparecen
6. Al terminar los 8 pasos: zoom-out macro + respuesta del tutor con typewriter + flash de pantalla

**Controles del topbar:**
- Selector de escenario (A/B/C)
- Botones: Play/Auto, Pause, Step, Reset
- Zoom: Focus (0.85) / Macro (0.23) toggle
- Tema: Light/Dark toggle
- Indicador de paso actual y porcentaje de zoom

```jsx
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
```

---

## 7. CÓDIGO FUENTE — CUSTOM HOOK

### 7.1 `src/hooks/usePipeline.js`

Este hook maneja TODO el estado de la simulación del pipeline:

**Estado que expone:**
- `scenario` — objeto del escenario actual (A, B o C)
- `scenarioId` — string "A", "B" o "C"
- `nodeStates` — array de 8 strings: "idle" | "processing" | "completed"
- `currentStep` — número 0-8
- `pipelineRunning` — booleano
- `pipelineComplete` — booleano
- `autoplay` — booleano (auto-avance o step manual)
- `sentPrompt` — string del prompt enviado o null
- `tutorResponse` — string de la respuesta final o null
- `inspectedNode` — número del nodo inspeccionado (modal) o null

**Acciones:**
- `startPipeline(customPrompt)` — inicia la simulación con un texto
- `stepForward()` — avanza un paso manualmente
- `pause()` — pausa el autoplay
- `resumeAutoplay()` — reanuda autoplay
- `reset()` — reinicia todo
- `changeScenario(id)` — cambia de escenario y reinicia

**Timing:** Cada paso tarda `STEP_TIMING_MS` (800ms) en pasar de "processing" a "completed". En autoplay, espera 250ms adicionales antes del siguiente paso.

```js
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
```

---

## 8. CÓDIGO FUENTE — DATOS MOCK

### 8.1 `src/data/scenarios.js`

Contiene 3 escenarios de simulación del pipeline y los metadatos de los 8 nodos.

**Estructura de cada escenario:**
```js
{
  id: "A",                    // Identificador
  label: "Escenario A — ...", // Nombre completo
  shortLabel: "A: ...",       // Etiqueta corta para el select
  studentPrompt: "...",       // Pregunta default del estudiante
  tutorResponse: `...`,       // Respuesta final del tutor (multilinea)
  steps: [                    // 8 pasos del pipeline
    {
      index: 1,               // 1-8
      module: "PREPROCESSOR", // Nombre del módulo
      description: "...",     // Descripción corta
      input: { ... },         // JSON de entrada
      output: { ... },        // JSON de salida
      latency: 12,            // Latencia simulada en ms
      tokens: 0,              // Tokens LLM usados (0 si no aplica)
      accentColor: "violet",  // Opcional: color de acento para el borde
      graphData: { ... },     // Opcional: datos para el mini-grafo (solo DUAL_KB)
    },
    // ... 8 steps total
  ]
}
```

**Los 3 escenarios:**

1. **Escenario A — Estudiante Frustrado**: Estudiante con alta ansiedad pregunta sobre derivada de sin(x). Indicador dominante: "ansiedad". Estrategia: "andamiaje". CAS: SUCCESS. No usa KB dual (solo memoria). Respuesta empática con pasos numerados.

2. **Escenario B — Validación CAS Fallida**: Estudiante propone derivada incorrecta de x·sin(x). Indicador: "preconcepciones". **CAS detecta discrepancia** (FAILED): el LLM dijo `sin(x) + x*sin(x)` pero SymPy da `sin(x) + x*cos(x)`. Se regenera la respuesta. Estrategia: "conflicto_conceptual". Este escenario muestra el nodo CAS con borde rojo y badge "✗ DISCREPANCY".

3. **Escenario C — Consulta Avanzada GraphRAG**: Estudiante con sesgo de confirmación insiste en derivar por separado. Indicador: "confirmacion". Usa GraphRAG intensivo con 7 nodos visitados. Estrategia: "representación_alternativa" (registros Duval: algebraico, geométrico, aplicado). CAS: SUCCESS.

**NODE_META — Metadatos de los 8 nodos del pipeline:**

```js
export const NODE_META = [
  { index: 1, key: "PREPROCESSOR", label: "Preprocessor", icon: "Filter" },
  { index: 2, key: "INDICATORS", label: "Indicators", icon: "Activity" },
  { index: 3, key: "DUAL_KB", label: "Dual KB", icon: "Network" },
  { index: 4, key: "LONG_TERM_MEMORY", label: "Long-Term Memory", icon: "Database" },
  { index: 5, key: "PEDAGOGICAL_ENGINE", label: "Pedagogical Engine", icon: "GraduationCap" },
  { index: 6, key: "CAS_VALIDATION", label: "CAS Validation", icon: "ShieldCheck" },
  { index: 7, key: "LLM_GENERATOR", label: "LLM Generator", icon: "Cpu" },
  { index: 8, key: "PERSISTENCE", label: "Persistence", icon: "HardDrive" },
];

export const STEP_TIMING_MS = 800;
```

**ARCHIVO COMPLETO `scenarios.js`:**

```js
/*  ───────────────────────────────────────────
    Mock Scenario Data — 3 preset pipelines
    Each scenario has a student prompt, 8 steps
    with realistic telemetry, and a final tutor
    response.
    ─────────────────────────────────────────── */

export const SCENARIOS = {
  A: {
    id: "A",
    label: "Escenario A — Estudiante Frustrado",
    shortLabel: "A: Frustración",
    studentPrompt:
      "No entiendo por qué la derivada de sin(x) es cos(x), ¡llevo horas intentándolo y no me sale nada bien!",
    tutorResponse: `Bien, vamos paso a paso:\n\n1. Es completamente normal sentirse frustrado con las derivadas trigonométricas. No estás solo en esto.\n\n2. La derivada de sin(x) = cos(x) viene de la definición con límites:\n   lim(h→0) [sin(x+h) - sin(x)] / h\n\n3. Usando la identidad de suma: sin(x+h) = sin(x)cos(h) + cos(x)sin(h)\n\n4. Al simplificar y tomar el límite, los términos se reducen a cos(x).\n\n¿Hasta aquí te queda claro el primer paso? Podemos ir más despacio si lo necesitas.`,
    steps: [
      {
        index: 1,
        module: "PREPROCESSOR",
        description: "Normalización de texto, detección de LaTeX",
        input: { raw_text: "No entiendo por qué la derivada de sin(x) es cos(x), ¡llevo horas intentándolo!" },
        output: { clean_text: "No entiendo por qué la derivada de sin(x) es cos(x), llevo horas intentándolo", detected_latex: false, detected_math: true, expression: "sin(x)" },
        latency: 12,
        tokens: 0,
      },
      {
        index: 2,
        module: "INDICATORS",
        description: "Vector conductual: frustración, bloqueo, confusión",
        input: { text: "No entiendo por qué la derivada de sin(x) es cos(x)...", history_turns: 0 },
        output: {
          behavioral_vector: { frustration: 0.85, confusion: 0.90, engagement: 0.40 },
          dominant_indicator: "ansiedad",
          rules_score: { ansiedad: 0.88, preconcepciones: 0.05, confirmacion: 0.02 },
          llm_score: { ansiedad: 0.80, preconcepciones: 0.10, confirmacion: 0.05 },
          fusion: "0.6 * rules + 0.4 * llm",
        },
        latency: 340,
        tokens: 180,
        accentColor: "violet",
      },
      {
        index: 3,
        module: "DUAL_KB",
        description: "GraphRAG + VectorRAG: recuperación paralela",
        input: { query: "derivada de sin(x)", router_decision: "solo_memoria" },
        output: {
          source_used: "solo_memoria",
          vector_fragments: 0,
          graph_nodes_visited: 0,
          reason: "Intención emocional + ansiedad ≥ θ → apoyo sin sobrecarga de corpus",
        },
        latency: 5,
        tokens: 0,
        graphData: {
          nodes: [
            { id: "N01", label: "Límite", x: 30, y: 20 },
            { id: "N04", label: "Derivada punto", x: 100, y: 35 },
            { id: "N05", label: "F. derivada", x: 170, y: 20 },
            { id: "N06", label: "Tangente", x: 65, y: 60 },
            { id: "M1", label: "≠ tangente", x: 135, y: 60 },
          ],
          edges: [
            ["N01", "N04"], ["N04", "N05"], ["N04", "N06"], ["N04", "M1"],
          ],
        },
      },
      {
        index: 4,
        module: "LONG_TERM_MEMORY",
        description: "Historial SQLite del estudiante",
        input: { student_id_hash: "a3f7c2...sha256", session_id: "uuid-session-01" },
        output: {
          profile_loaded: true,
          previous_sessions: 2,
          dominated_concepts: ["N01_limite"],
          persistent_errors: ["confunde_derivada_tangente"],
          initial_vector: { ansiedad: 0.3, preconcepciones: 0.1, confirmacion: 0.0 },
        },
        latency: 8,
        tokens: 0,
      },
      {
        index: 5,
        module: "PEDAGOGICAL_ENGINE",
        description: "Selección de estrategia pedagógica",
        input: { dominant: "ansiedad", vector: { a: 0.85, p: 0.05, c: 0.02 } },
        output: {
          strategy: "andamiaje",
          template: "anxiety.txt",
          reason: "Ansiedad ≥ θ(0.5) → pasos numerados, oraciones cortas, validación del esfuerzo",
          priority_rule: "ansiedad tiene prioridad absoluta en empates",
        },
        latency: 3,
        tokens: 0,
        accentColor: "violet",
      },
      {
        index: 6,
        module: "CAS_VALIDATION",
        description: "Verificación formal SymPy / CAS",
        input: { expression: "d/dx sin(x)", expected: "cos(x)" },
        output: {
          sympy_result: "cos(x)",
          verification: "SUCCESS",
          error_injected: false,
          match: true,
          cas_engine: "SymPy 1.13",
        },
        latency: 45,
        tokens: 0,
        accentColor: "emerald",
      },
      {
        index: 7,
        module: "LLM_GENERATOR",
        description: "Orquestación final → Gemini/DeepSeek",
        input: { prompt_tokens: 1240, model: "gemini-3.1-pro-preview", temperature: 0.3 },
        output: {
          response_tokens: 280,
          model_used: "gemini-3.1-pro-preview",
          total_latency_ms: 1820,
          strategy_applied: "andamiaje",
          template_used: "anxiety.txt",
        },
        latency: 1820,
        tokens: 280,
      },
      {
        index: 8,
        module: "PERSISTENCE",
        description: "Registro JSON + actualización de BD",
        input: { trace_id: "t-4a7f2c9e", session_id: "uuid-session-01" },
        output: {
          trace_saved: "logs/t-4a7f2c9e.json",
          profile_updated: true,
          session_jsonl: "logs/sessions/uuid-session-01.jsonl",
          final_vector: { ansiedad: 0.85, preconcepciones: 0.05, confirmacion: 0.02 },
          turn_index: 3,
        },
        latency: 15,
        tokens: 0,
        accentColor: "emerald",
      },
    ],
  },

  B: {
    id: "B",
    label: "Escenario B — Validación CAS Fallida",
    shortLabel: "B: Error CAS",
    studentPrompt:
      "¿Cuál es la derivada de x·sin(x)? Yo creo que es simplemente sin(x) + x·sin(x)",
    tutorResponse: `Veamos esto con cuidado. Tu respuesta tiene un error sutil pero importante:\n\n❌ Tu resultado: sin(x) + x·sin(x)\n✅ Resultado correcto: sin(x) + x·cos(x)\n\nLa regla del producto dice: (f·g)' = f'·g + f·g'\n\nDonde f(x) = x → f'(x) = 1\n      g(x) = sin(x) → g'(x) = cos(x)\n\nEntonces: (x·sin(x))' = 1·sin(x) + x·cos(x) = sin(x) + x·cos(x)\n\nEl error estuvo en derivar sin(x): su derivada es cos(x), no sin(x).`,
    steps: [
      {
        index: 1,
        module: "PREPROCESSOR",
        description: "Normalización de texto, detección de LaTeX",
        input: { raw_text: "¿Cuál es la derivada de x·sin(x)?" },
        output: { clean_text: "Cuál es la derivada de x*sin(x)", detected_latex: false, detected_math: true, expression: "x*sin(x)", normalized: "x*sin(x)" },
        latency: 18,
        tokens: 0,
      },
      {
        index: 2,
        module: "INDICATORS",
        description: "Vector conductual: frustración, bloqueo, confusión",
        input: { text: "Yo creo que es simplemente sin(x) + x·sin(x)", history_turns: 1 },
        output: {
          behavioral_vector: { frustration: 0.20, confusion: 0.55, engagement: 0.80 },
          dominant_indicator: "preconcepciones",
          rules_score: { ansiedad: 0.10, preconcepciones: 0.65, confirmacion: 0.15 },
          llm_score: { ansiedad: 0.15, preconcepciones: 0.70, confirmacion: 0.10 },
          fusion: "0.6 * rules + 0.4 * llm",
        },
        latency: 380,
        tokens: 195,
        accentColor: "violet",
      },
      {
        index: 3,
        module: "DUAL_KB",
        description: "GraphRAG + VectorRAG: recuperación paralela",
        input: { query: "derivada x*sin(x) regla del producto", router_decision: "ambos" },
        output: {
          source_used: "ambos",
          vector_fragments: 3,
          graph_nodes_visited: 4,
          fragments: ["N09_regla_producto.md", "N05_funcion_derivada.md", "M3_producto_ingenuo.md"],
          graph_path: ["N09", "N05", "M3"],
          misconceptions_found: ["M3: derivar cada factor por separado"],
        },
        latency: 125,
        tokens: 0,
        graphData: {
          nodes: [
            { id: "N09", label: "R. Producto", x: 30, y: 35 },
            { id: "N05", label: "F. derivada", x: 100, y: 15 },
            { id: "N10", label: "R. Cociente", x: 100, y: 55 },
            { id: "M3", label: "✗ f'·g'", x: 170, y: 35 },
          ],
          edges: [
            ["N09", "N05"], ["N09", "N10"], ["N09", "M3"], ["N10", "N09"],
          ],
        },
      },
      {
        index: 4,
        module: "LONG_TERM_MEMORY",
        description: "Historial SQLite del estudiante",
        input: { student_id_hash: "b8d2e1...sha256", session_id: "uuid-session-02" },
        output: {
          profile_loaded: true,
          previous_sessions: 1,
          dominated_concepts: [],
          persistent_errors: [],
          initial_vector: { ansiedad: 0.0, preconcepciones: 0.0, confirmacion: 0.0 },
        },
        latency: 6,
        tokens: 0,
      },
      {
        index: 5,
        module: "PEDAGOGICAL_ENGINE",
        description: "Selección de estrategia pedagógica",
        input: { dominant: "preconcepciones", vector: { a: 0.10, p: 0.65, c: 0.15 } },
        output: {
          strategy: "conflicto_conceptual",
          template: "misconception.txt",
          reason: "Preconcepciones ≥ θ(0.5) → regla incorrecta → contraejemplo → regla correcta",
        },
        latency: 2,
        tokens: 0,
        accentColor: "violet",
      },
      {
        index: 6,
        module: "CAS_VALIDATION",
        description: "Verificación formal SymPy / CAS — ERROR DETECTADO",
        input: { expression: "d/dx x*sin(x)", llm_first_attempt: "sin(x) + x*sin(x)" },
        output: {
          sympy_result: "sin(x) + x*cos(x)",
          llm_result: "sin(x) + x*sin(x)",
          verification: "FAILED — DISCREPANCY",
          error_injected: true,
          match: false,
          action: "REGENERATE with CAS correction context",
          attempts: 2,
          cas_engine: "SymPy 1.13",
        },
        latency: 92,
        tokens: 0,
        accentColor: "crimson",
      },
      {
        index: 7,
        module: "LLM_GENERATOR",
        description: "Regeneración con contexto de corrección CAS",
        input: { prompt_tokens: 1580, model: "gemini-3.1-pro-preview", temperature: 0.2, regeneration: true, cas_context: "Discrepancia: LLM dijo sin(x)+x*sin(x), CAS dice sin(x)+x*cos(x)" },
        output: {
          response_tokens: 320,
          model_used: "gemini-3.1-pro-preview",
          total_latency_ms: 2150,
          strategy_applied: "conflicto_conceptual",
          regenerated: true,
          attempt: 2,
        },
        latency: 2150,
        tokens: 320,
      },
      {
        index: 8,
        module: "PERSISTENCE",
        description: "Registro JSON + actualización de BD",
        input: { trace_id: "t-8b3e5f1d", session_id: "uuid-session-02" },
        output: {
          trace_saved: "logs/t-8b3e5f1d.json",
          profile_updated: true,
          session_jsonl: "logs/sessions/uuid-session-02.jsonl",
          final_vector: { ansiedad: 0.10, preconcepciones: 0.65, confirmacion: 0.15 },
          reflection_fired: true,
          cas_correction: true,
          turn_index: 1,
        },
        latency: 18,
        tokens: 0,
        accentColor: "crimson",
      },
    ],
  },

  C: {
    id: "C",
    label: "Escenario C — Consulta Avanzada GraphRAG",
    shortLabel: "C: GraphRAG",
    studentPrompt:
      "No, mi forma de derivar está bien. Yo simplemente derivo numerador y denominador por separado, no necesito la regla del cociente.",
    tutorResponse: `Entiendo tu punto de vista. Veamos el mismo concepto desde tres perspectivas diferentes:\n\n📐 Algebraicamente:\nSi f(x) = x²/sin(x), derivar "por separado" daría 2x/cos(x), pero el resultado correcto con la regla del cociente es:\n(2x·sin(x) - x²·cos(x)) / sin²(x)\n\n📊 Geométricamente:\nSi graficamos ambas funciones, verás que las pendientes (derivadas) son completamente diferentes en cada punto. La curva de tu resultado no coincide con la pendiente real de f(x).\n\n🔬 En aplicación:\nEn física, si la posición es x²/sin(t), la velocidad real requiere la regla del cociente. Tu forma daría una velocidad incorrecta.\n\n¿Cuál de estas tres perspectivas te resulta más clara?`,
    steps: [
      {
        index: 1,
        module: "PREPROCESSOR",
        description: "Normalización de texto, detección de LaTeX",
        input: { raw_text: "No, mi forma de derivar está bien. Yo simplemente derivo numerador y denominador por separado" },
        output: { clean_text: "No, mi forma de derivar está bien. Yo simplemente derivo numerador y denominador por separado", detected_latex: false, detected_math: false },
        latency: 8,
        tokens: 0,
      },
      {
        index: 2,
        module: "INDICATORS",
        description: "Vector conductual: frustración, bloqueo, confusión",
        input: { text: "No, mi forma de derivar está bien...", history_turns: 3, correction_in_history: true },
        output: {
          behavioral_vector: { frustration: 0.15, confusion: 0.30, engagement: 0.85 },
          dominant_indicator: "confirmacion",
          rules_score: { ansiedad: 0.05, preconcepciones: 0.20, confirmacion: 0.88 },
          llm_score: { ansiedad: 0.10, preconcepciones: 0.25, confirmacion: 0.82 },
          fusion: "0.6 * rules + 0.4 * llm",
          boost_applied: "Confirmación boosted: corrección previa en historial detectada",
        },
        latency: 410,
        tokens: 210,
        accentColor: "violet",
      },
      {
        index: 3,
        module: "DUAL_KB",
        description: "GraphRAG INTENSIVO + VectorRAG",
        input: { query: "regla del cociente derivar por separado", router_decision: "ambos" },
        output: {
          source_used: "ambos",
          vector_fragments: 4,
          graph_nodes_visited: 7,
          fragments: [
            "N10_regla_cociente.md",
            "N09_regla_producto.md", 
            "N07_derivadas_elementales.md",
            "N11_derivada_implicita.md",
          ],
          graph_path: ["N10", "N09", "N07", "N05", "M3", "N04", "N06"],
          misconceptions_found: ["M3: derivar cada factor por separado"],
          entity_relationships: 12,
          deep_traversal: true,
        },
        latency: 185,
        tokens: 0,
        graphData: {
          nodes: [
            { id: "N10", label: "R. Cociente", x: 20, y: 35 },
            { id: "N09", label: "R. Producto", x: 70, y: 15 },
            { id: "N07", label: "Elementales", x: 120, y: 50 },
            { id: "N05", label: "F. derivada", x: 120, y: 15 },
            { id: "M3", label: "✗ f'·g'", x: 170, y: 35 },
            { id: "N04", label: "Derivada pto", x: 50, y: 60 },
            { id: "N06", label: "Tangente", x: 170, y: 60 },
          ],
          edges: [
            ["N10", "N09"], ["N09", "N05"], ["N09", "M3"],
            ["N07", "N05"], ["N04", "N06"], ["N10", "N07"],
            ["N04", "N05"],
          ],
        },
      },
      {
        index: 4,
        module: "LONG_TERM_MEMORY",
        description: "Historial SQLite del estudiante",
        input: { student_id_hash: "c4a9f3...sha256", session_id: "uuid-session-03" },
        output: {
          profile_loaded: true,
          previous_sessions: 3,
          dominated_concepts: ["N01_limite", "N04_derivada_punto"],
          persistent_errors: ["insiste_en_derivar_por_separado", "rechaza_regla_cociente"],
          initial_vector: { ansiedad: 0.05, preconcepciones: 0.35, confirmacion: 0.60 },
          confusion_patterns: [{ pattern: "derivar_por_separado", frequency: 4 }],
        },
        latency: 10,
        tokens: 0,
      },
      {
        index: 5,
        module: "PEDAGOGICAL_ENGINE",
        description: "Selección de estrategia pedagógica",
        input: { dominant: "confirmacion", vector: { a: 0.05, p: 0.20, c: 0.88 } },
        output: {
          strategy: "representacion_alternativa",
          template: "bias.txt",
          reason: "Confirmación ≥ θ(0.5) → mismo concepto en 3 registros Duval (algebraico, geométrico, aplicado)",
          duval_registers: ["algebraico", "geométrico", "aplicado"],
          reranker_action: "Priorizar fragmentos con Duval distinto al turno anterior",
        },
        latency: 4,
        tokens: 0,
        accentColor: "violet",
      },
      {
        index: 6,
        module: "CAS_VALIDATION",
        description: "Verificación formal SymPy / CAS",
        input: { expression: "d/dx (x^2/sin(x))" },
        output: {
          sympy_result: "(2*x*sin(x) - x**2*cos(x))/sin(x)**2",
          verification: "SUCCESS",
          error_injected: false,
          match: true,
          note: "Confirma que derivar por separado (2x/cos(x)) es incorrecto",
          cas_engine: "SymPy 1.13",
        },
        latency: 62,
        tokens: 0,
        accentColor: "emerald",
      },
      {
        index: 7,
        module: "LLM_GENERATOR",
        description: "Orquestación final → Gemini/DeepSeek",
        input: { prompt_tokens: 1680, model: "gemini-3.1-pro-preview", temperature: 0.4 },
        output: {
          response_tokens: 350,
          model_used: "gemini-3.1-pro-preview",
          total_latency_ms: 2340,
          strategy_applied: "representacion_alternativa",
          duval_registers_used: ["algebraico", "geométrico", "aplicado"],
        },
        latency: 2340,
        tokens: 350,
      },
      {
        index: 8,
        module: "PERSISTENCE",
        description: "Registro JSON + actualización de BD",
        input: { trace_id: "t-1c9d4e7a", session_id: "uuid-session-03" },
        output: {
          trace_saved: "logs/t-1c9d4e7a.json",
          profile_updated: true,
          session_jsonl: "logs/sessions/uuid-session-03.jsonl",
          final_vector: { ansiedad: 0.05, preconcepciones: 0.20, confirmacion: 0.88 },
          turn_index: 4,
        },
        latency: 12,
        tokens: 0,
        accentColor: "emerald",
      },
    ],
  },
};

export const NODE_META = [
  { index: 1, key: "PREPROCESSOR", label: "Preprocessor", icon: "Filter" },
  { index: 2, key: "INDICATORS", label: "Indicators", icon: "Activity" },
  { index: 3, key: "DUAL_KB", label: "Dual KB", icon: "Network" },
  { index: 4, key: "LONG_TERM_MEMORY", label: "Long-Term Memory", icon: "Database" },
  { index: 5, key: "PEDAGOGICAL_ENGINE", label: "Pedagogical Engine", icon: "GraduationCap" },
  { index: 6, key: "CAS_VALIDATION", label: "CAS Validation", icon: "ShieldCheck" },
  { index: 7, key: "LLM_GENERATOR", label: "LLM Generator", icon: "Cpu" },
  { index: 8, key: "PERSISTENCE", label: "Persistence", icon: "HardDrive" },
];

export const STEP_TIMING_MS = 800;
```

---

## 9. HOJA DE ESTILOS COMPLETA

### 9.1 `src/index.css`

**Sistema de diseño:**
- Variables CSS en `:root` (modo oscuro, default visual pero `isLightMode` empieza en `true`)
- Clase `.light-theme` (modo claro) que invierte todo: fondo blanco/gris, texto negro
- Sin border-radius (0px) — todo cuadrado/brutalist
- Bordes gruesos de 4px en tarjetas, 2px en header
- Grid de fondo 40x40px
- Efecto CRT: viñeta (box-shadow inset), scanline animado, noise SVG overlay
- Scrollbar custom: thumb blanco, hover rojo

**Colores principales (modo oscuro):**
- `--bg-void`: #000000
- `--white`: #ffffff (usado como color primario, no solo blanco)
- `--crimson`: #ff0000 (errores, acentos de peligro)
- `--success`: #00e5ff (nodos completados, color cian)
- Todos los "colores" (cyan, violet, emerald) están mapeados a blanco en el tema monocromático

**Colores modo claro (.light-theme):**
- `--bg-void`: #f2f2f2
- `--white`: #000000 (invertido)
- `--crimson`: #d00000
- `--success`: #0088cc

**Animaciones CSS definidas:**
- `scanline` — línea de escaneo CRT que baja 8s
- `glitchTravel` — paquete de datos viajando por connector, con skew
- `borderGlitch` — borde que tiembla + cambia color durante processing
- `stripeSlide` — franjas amarillas/negras de "peligro" en tarjetas processing
- `blinkCursor` — parpadeo del cursor typewriter
- `glitchDots` — puntos de carga "..."
- `spin` — rotación (usada inline para el icono Loader2)

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');

:root {
  --bg-void: #000000;
  --bg-deep: #050505;
  
  --cyan: #ffffff;
  --cyan-pure: #ffffff;
  --cyan-dim: rgba(255, 255, 255, 0.15);
  --cyan-glow: rgba(255, 255, 255, 0.4);
  --cyan-border: rgba(255, 255, 255, 1);

  --violet: #ffffff;
  --violet-glow: rgba(255, 255, 255, 0.4);

  --emerald: #ffffff;
  --emerald-glow: rgba(255, 255, 255, 0.4);

  --crimson: #ff0000;
  --crimson-glow: rgba(255, 0, 0, 0.6);

  --amber: #ff0000;
  --success: #00e5ff;
  --white: #ffffff;
  --text-primary: #ffffff;
  --text-secondary: #b3b3b3;
  --text-muted: #808080;
  --text-dim: #4d4d4d;

  --border: rgba(255, 255, 255, 0.3);
  --border-light: rgba(255, 255, 255, 0.1);
  --border-highlight: rgba(255, 255, 255, 1);
  
  --grid-color: rgba(255, 255, 255, 0.05);
  --scanline-color: rgba(255, 255, 255, 0.05);
  --vignette-color: rgba(0, 0, 0, 0.9);
  --noise-opacity: 0.06;

  --font-sans: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --font-mono: 'JetBrains Mono', 'Courier New', monospace;
  
  --radius: 0px;
  --radius-sm: 0px;

  --node-w: 440px;
  --node-w-wide: 720px;
  --gap: 160px; 
  --float-w: 480px;
}

.light-theme {
  --bg-void: #f2f2f2;
  --bg-deep: #e8e8e8;
  
  --cyan: #000000;
  --cyan-pure: #000000;
  --cyan-dim: rgba(0, 0, 0, 0.15);
  --cyan-glow: rgba(0, 0, 0, 0.4);
  --cyan-border: rgba(0, 0, 0, 1);

  --violet: #000000;
  --violet-glow: rgba(0, 0, 0, 0.4);

  --emerald: #000000;
  --emerald-glow: rgba(0, 0, 0, 0.4);

  --crimson: #d00000;
  --crimson-glow: rgba(208, 0, 0, 0.6);

  --amber: #d00000;
  --success: #0088cc;
  --white: #000000;
  --text-primary: #000000;
  --text-secondary: #555555;
  --text-muted: #888888;
  --text-dim: #aaaaaa;

  --border: rgba(0, 0, 0, 0.3);
  --border-light: rgba(0, 0, 0, 0.15);
  --border-highlight: rgba(0, 0, 0, 1);
  
  --grid-color: rgba(0, 0, 0, 0.08);
  --scanline-color: rgba(0, 0, 0, 0.05);
  --vignette-color: rgba(0, 0, 0, 0.15);
  --noise-opacity: 0.15;
}

*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

html, body, #root {
  width: 100%; height: 100vh; overflow: hidden;
  font-family: var(--font-sans);
  background: var(--bg-void);
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  position: relative;
}

/* Vignette for CRT effect */
body::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 9998;
  box-shadow: inset 0 0 150px var(--vignette-color);
}

/* Swiss / Grid / Crosshairs overlay */
#root::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; z-index: -2;
  background-image: 
    linear-gradient(var(--grid-color) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-color) 1px, transparent 1px);
  background-size: 40px 40px;
}
#root::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 9999;
  opacity: var(--noise-opacity); 
  background: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

::-webkit-scrollbar { height:8px; width:8px; }
::-webkit-scrollbar-track { background: var(--bg-void); border-left: 1px solid var(--border); border-top: 1px solid var(--border); }
::-webkit-scrollbar-thumb { background: var(--white); }
::-webkit-scrollbar-thumb:hover { background: var(--crimson); }

/* ===== TOP BAR ===== */
.topbar {
  position: fixed; top: 0; left: 0; right: 0; height: 60px; z-index: 200;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 40px;
  background: var(--bg-void);
  border-bottom: 2px solid var(--border-highlight);
  text-transform: uppercase;
}

.topbar-left, .topbar-right { display: flex; align-items: center; gap: 24px; }

.topbar-logo { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; display: flex; align-items: center; gap: 12px; color: var(--white); }
.topbar-logo svg { color: var(--white); }
.topbar-logo span.dim { color: var(--text-dim); font-weight: 400; }

.sys-status { font-size: 10px; font-family: var(--font-mono); color: var(--crimson); display: flex; align-items: center; gap: 6px; margin-left: 12px; letter-spacing: 0.1em; }
.sys-status .dot { width: 6px; height: 6px; background-color: var(--crimson); border-radius: 50%; animation: blinkCursor 1s step-end infinite; }

.topbar-divider { width: 2px; height: 20px; background: var(--border-highlight); }

.topbar-scenario select {
  appearance: none; background: var(--bg-void);
  border: 1px solid var(--border-highlight); color: var(--white);
  padding: 8px 30px 8px 14px; border-radius: 0;
  font-size: 12px; font-family: var(--font-mono); font-weight: 700;
  cursor: pointer; outline: none; transition: all 0s;
  text-transform: uppercase;
}
.topbar-scenario select:hover { background: var(--white); color: var(--bg-void); }
.topbar-scenario select:focus { border-color: var(--crimson); color: var(--crimson); }
.topbar-scenario-wrap { position: relative; }
.topbar-scenario-wrap::after { content: '▼'; position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: var(--white); font-size: 10px; pointer-events: none; }
.topbar-scenario-wrap:hover::after { color: var(--bg-void); }

.topbar-step-info { font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--white); letter-spacing: 0.1em; }

.ctrl-btn {
  background: transparent; border: 1px solid var(--border-highlight); color: var(--white);
  padding: 8px 16px; border-radius: 0;
  font-size: 12px; font-family: var(--font-mono); font-weight: 700;
  cursor: pointer; display: flex; align-items: center; gap: 8px;
  transition: all 0.1s; letter-spacing: 0.05em; text-transform: uppercase;
}
.ctrl-btn:hover { background: var(--white); color: var(--bg-void); }
.ctrl-btn.active { background: var(--crimson); border-color: var(--crimson); color: var(--white); }
.ctrl-btn:disabled { opacity: 0.3; cursor: not-allowed; background: transparent; color: var(--white); }

/* ===== CANVAS ===== */
.canvas-viewport {
  position: absolute; top: 60px; left: 0; right: 0; bottom: 0;
  overflow-x: auto; overflow-y: auto;
}

/* Sweeping Scanline */
.canvas-viewport::after {
  content: ""; position: fixed; top: -10%; left: 0; right: 0; height: 15%;
  background: linear-gradient(to bottom, transparent, var(--scanline-color), transparent);
  animation: scanline 8s linear infinite; pointer-events: none; z-index: 9997;
}
@keyframes scanline {
  0% { top: -15%; }
  100% { top: 110%; }
}

.canvas-inner {
  display: flex;
  position: relative;
  align-items: center;
  height: max-content; min-height: 100%; min-width: min-content;
  padding: 140px 60vw;
  transform-origin: left center;
  will-change: transform;
}

/* ===== GRID SYSTEM FOR NODES ===== */
.node-column {
  display: grid;
  grid-template-rows: 400px auto 400px;
  grid-template-columns: var(--node-w);
  gap: 0px; align-items: center; justify-items: center; flex-shrink: 0;
}
.node-column.wide { grid-template-columns: var(--node-w-wide); }

.node-card-wrapper { grid-row: 2; width: 100%; position: relative; z-index: 10; }

.panel-top-wrapper { grid-row: 1; align-self: end; width: var(--float-w); position: relative; display: flex; flex-direction: column; align-items: center; z-index: 5; }
.panel-top-wrapper:hover { z-index: 100; }
.panel-bottom-wrapper { grid-row: 3; align-self: start; width: var(--float-w); position: relative; display: flex; flex-direction: column; align-items: center; z-index: 5; }
.panel-bottom-wrapper:hover { z-index: 100; }

/* CSS Dynamic Connectors */
.dynamic-connector {
  position: absolute;
  width: 6px;
  background: var(--success);
}
.dynamic-connector.up { bottom: 100%; }
.dynamic-connector.down { top: 100%; }

/* ===== HORIZONTAL CONNECTOR (FIXED ALIGNMENT) ===== */
.connector-wrap { 
  display: flex; width: var(--gap); flex-shrink: 0; grid-row: 2; height: 100%; position: relative;
}

.connector-line { 
  width: 100%; height: 6px; position: absolute; top: 50%; transform: translateY(-50%);
  background: var(--border-highlight); transition: all 0s; 
}
.connector-line.active { background: var(--success); }

/* Data packet animation / Glitch */
.connector-line.animated::after {
  content: ''; position: absolute; top: -4px; width: 30px; height: 10px; background: var(--white);
  animation: glitchTravel 1s linear infinite;
}
@keyframes glitchTravel {
  0% { left: 0; opacity: 1; transform: skewX(-20deg); }
  50% { opacity: 1; transform: skewX(20deg); }
  100% { left: calc(100% - 30px); opacity: 0; transform: skewX(-20deg); }
}

/* ===== HIGH-END BRUTALIST NODE CARD ===== */
.node-card {
  width: 100%;
  background: var(--bg-void);
  border: 4px solid var(--border-highlight);
  border-radius: var(--radius); padding: 32px;
  position: relative; overflow: hidden;
  transition: transform 0.1s, border-color 0.1s;
}

/* Editorial crosshairs on corners */
.node-card::before, .node-card::after {
  content: ''; position: absolute; width: 16px; height: 16px;
  border: 6px solid transparent; pointer-events: none;
}
.node-card::before { top: 0; left: 0; border-top-color: var(--white); border-left-color: var(--white); }
.node-card::after { bottom: 0; right: 0; border-bottom-color: var(--white); border-right-color: var(--white); }

.node-card.idle { opacity: 0.6; border-color: var(--border); }
.node-card.idle:hover { opacity: 1; border-color: var(--white); }

/* Glitch processing animation */
.node-card.processing { 
  border-color: var(--white); 
  animation: borderGlitch 0.3s infinite; 
}
.node-card.processing::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 8px;
  background: repeating-linear-gradient(45deg, #ffcc00, #ffcc00 12px, #000 12px, #000 24px);
  animation: stripeSlide 1s linear infinite;
  z-index: 20;
  border-bottom: 4px solid var(--white);
  border-top: none; border-left: none; /* Override crosshairs */
}
@keyframes stripeSlide {
  0% { background-position: 0 0; }
  100% { background-position: 28.28px 0; } /* 20px * sqrt(2) approx */
}
@keyframes borderGlitch {
  0% { border-color: var(--white); transform: translate(1px, 1px); }
  33% { border-color: var(--crimson); transform: translate(-1px, 0); }
  66% { border-color: var(--white); transform: translate(0, -1px); }
  100% { border-color: var(--white); transform: translate(0, 0); }
}

.node-card.completed { opacity: 1; border-color: var(--success); }
.node-card.completed.crimson-accent { border-color: var(--crimson); }
.node-card.completed.crimson-accent::before { border-top-color: var(--crimson); border-left-color: var(--crimson); }
.node-card.completed.crimson-accent::after { border-bottom-color: var(--crimson); border-right-color: var(--crimson); }
.node-card:hover:not(.idle) { transform: translate(-4px, -4px); box-shadow: 8px 8px 0px rgba(255,255,255,0.2); }

.node-card.input-node { border-color: var(--white); opacity: 1; padding: 32px; border-top-width: 12px; }
.node-card.input-node.sent { border-color: var(--white); }
.node-card.output-node { opacity: 0.5; padding: 32px; border-bottom-width: 12px; }
.node-card.output-node.active { opacity: 1; border-color: var(--success); }

.node-icon-row { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
.node-icon-box { width: 64px; height: 64px; border: 4px solid var(--border-highlight); display: flex; align-items: center; justify-content: center; flex-shrink: 0; background: var(--bg-void); }
.node-icon-box svg { width: 32px; height: 32px; }
.node-icon-box.idle { color: var(--text-dim); }
.node-icon-box.processing { background: var(--white); color: var(--bg-void); border-color: var(--white); }
.node-icon-box.completed { color: var(--success); border-color: var(--success); }
.node-icon-box.input { color: var(--white); border-color: var(--white); }
.node-icon-box.output { color: var(--success); border-color: var(--success); }

.node-idx { font-family: var(--font-mono); font-size: 18px; font-weight: 800; color: var(--white); letter-spacing: 0.1em; }
.node-title { font-size: 26px; font-weight: 800; color: var(--white); letter-spacing: -0.02em; margin-top: 4px; text-transform: uppercase; transition: text-shadow 0.2s; word-wrap: break-word; }
.node-title:hover { text-shadow: 2px 0 var(--crimson), -2px 0 #00ffff; }
.node-desc { font-size: 18px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 24px; font-weight: 600; }

.node-badge { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 15px; font-weight: 800; padding: 10px 16px; text-transform: uppercase; letter-spacing: 0.1em; border: 3px solid var(--border-highlight); }
.node-badge.idle { background: transparent; color: var(--text-dim); border-color: var(--border-light); }
.node-badge.processing { background: var(--white); color: var(--bg-void); border-color: var(--white); }
.node-badge.completed { background: transparent; color: var(--success); border-color: var(--success); }
.node-badge.error { background: var(--crimson); color: var(--white); border-color: var(--crimson); }
.node-badge.sent { background: transparent; color: var(--white); border-color: var(--white); }
.node-badge.ready { background: transparent; color: var(--text-dim); }
.node-badge.active-out { background: var(--success); color: var(--bg-void); border-color: var(--success); }

/* Glitch effect on loading text */
.loading-dots { display: inline-block; position: relative; }
.loading-dots::after { content: '...'; animation: glitchDots 1s infinite steps(4); }
@keyframes glitchDots { 0% { content: ''; } 25% { content: '.'; } 50% { content: '..'; } 75% { content: '...'; } 100% { content: ''; } }

.node-latency { font-family: var(--font-mono); font-size: 14px; font-weight: 800; color: var(--text-muted); margin-top: 16px; display: flex; align-items: center; gap: 8px; border-top: 2px dashed var(--border-highlight); padding-top: 16px; }

/* ===== TEXTAREAS ===== */
.input-textarea { width: 100%; resize: none; border: none; outline: none; background: transparent; border: 2px solid var(--border-highlight); color: var(--white); font-family: var(--font-sans); font-size: 16px; font-weight: 400; padding: 16px; line-height: 1.5; min-height: 120px; max-height: 200px; transition: border-color 0.1s; }
.input-textarea:focus { border-color: var(--white); background: rgba(255,255,255,0.02); }
.input-textarea::placeholder { color: var(--text-dim); font-weight: 400; }
.input-textarea:disabled { opacity: 0.5; }

.input-send-btn { margin-top: 16px; width: 100%; background: var(--white); border: 2px solid var(--white); color: var(--bg-void); padding: 14px; font-size: 14px; font-weight: 800; font-family: var(--font-sans); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.1s; letter-spacing: 0.1em; text-transform: uppercase; }
.input-send-btn:hover { background: var(--bg-void); color: var(--white); }
.input-send-btn:active { transform: scale(0.98); }
.input-send-btn:disabled { opacity: 0.3; cursor: not-allowed; }
.input-sent-text { font-size: 16px; font-weight: 400; color: var(--white); line-height: 1.6; word-break: break-word; max-height: 200px; overflow-y: auto; border-left: 4px solid var(--white); padding-left: 16px; }

.output-response { font-size: 16px; font-weight: 400; color: var(--text-primary); line-height: 1.6; white-space: pre-wrap; max-height: 400px; overflow-y: auto; border-left: 4px solid var(--white); padding-left: 16px; }

/* ===== BRUTALIST FLOAT PANELS ===== */
.float-panel { width: 100%; background: var(--bg-void); border: 4px solid var(--border-highlight); padding: 24px; max-height: 320px; overflow-y: auto; position: relative; outline: 3px dashed var(--border-light); outline-offset: -8px; transition: transform 0.2s ease-out, box-shadow 0.2s ease-out; }
.float-panel:hover { transform: scale(1.15); box-shadow: 0 20px 50px rgba(0,0,0,0.8); }
.float-panel.input-panel { border-top: 8px solid var(--white); }
.float-panel.output-panel { border-bottom: 8px solid var(--white); }

.float-label { font-family: var(--font-mono); font-size: 16px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; color: var(--white); border-bottom: 3px solid var(--border-highlight); padding-bottom: 8px; }
.float-json { font-family: var(--font-mono); font-size: 16px; line-height: 1.6; color: var(--text-secondary); white-space: pre-wrap; word-break: break-all; }
.json-key { color: var(--white); font-weight: 800; } .json-string { color: var(--text-secondary); font-weight: 600; } .json-number { color: var(--crimson); font-weight: 800; } .json-boolean { color: var(--crimson); font-weight: 800; }

/* ===== PROGRESS BARS ===== */
.progress-group { margin-top: 16px; border-top: 2px dashed var(--border-highlight); padding-top: 16px; }
.progress-row { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.progress-label { font-family: var(--font-mono); font-size: 12px; font-weight: 800; color: var(--text-muted); width: 80px; flex-shrink: 0; text-transform: uppercase; }
.progress-bar-track { flex: 1; height: 8px; background: transparent; border: 2px solid var(--border-highlight); overflow: hidden; }
.progress-bar-fill { height: 100%; transition: width 0.3s; background: var(--white); }
.progress-bar-fill.crimson { background: var(--crimson); }
.progress-value { font-family: var(--font-mono); font-size: 12px; font-weight: 800; color: var(--white); min-width: 32px; text-align: right; }

/* ===== MODAL ===== */
.modal-overlay { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.8); display: flex; align-items: center; justify-content: center; z-index: 300; }
.modal-content { background: var(--bg-void); border: 2px solid var(--white); width: 92%; max-width: 760px; max-height: 85vh; position: relative; display: flex; flex-direction: column; }
.modal-body { padding: 32px; overflow-y: auto; flex: 1; }
/* Modal corners */
.modal-content::before, .modal-content::after {
  content: ''; position: absolute; width: 20px; height: 20px;
  border: 4px solid transparent; pointer-events: none;
}
.modal-content::before { top: 0; left: 0; border-top-color: var(--white); border-left-color: var(--white); }
.modal-content::after { bottom: 0; right: 0; border-bottom-color: var(--white); border-right-color: var(--white); }

.modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid var(--border-highlight); }
.modal-header h3 { font-size: 20px; font-weight: 800; display: flex; align-items: center; gap: 12px; color: var(--white); text-transform: uppercase; }
.modal-close { background: transparent; border: 2px solid var(--border-highlight); color: var(--white); width: 40px; height: 40px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.1s; }
.modal-close:hover { background: var(--white); color: var(--bg-void); }
.modal-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin-bottom: 24px; }
.stat-card { background: transparent; border: 1px solid var(--border-highlight); padding: 16px; text-align: center; }
.stat-value { font-family: var(--font-mono); font-size: 20px; font-weight: 700; color: var(--white); display: flex; align-items: center; justify-content: center; gap: 8px; }
.stat-label { font-size: 11px; font-weight: 700; color: var(--text-dim); margin-top: 6px; text-transform: uppercase; letter-spacing: 0.1em; }
.json-block { background: rgba(255,255,255,0.02); border: 1px solid var(--border-highlight); padding: 16px; font-family: var(--font-mono); font-size: 13px; line-height: 1.6; color: var(--text-secondary); overflow-x: auto; white-space: pre-wrap; }

/* ===== TYPEWRITER CURSOR ===== */
.typewriter-cursor {
  display: inline-block;
  width: 10px;
  height: 1.2em;
  background-color: var(--white);
  vertical-align: text-bottom;
  margin-left: 6px;
  animation: blinkCursor 1s step-end infinite;
}
@keyframes blinkCursor {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* ===== SCREEN FLASH ===== */
.screen-flash {
  position: fixed; inset: 0; background: #000000; z-index: 9999; pointer-events: none;
}
```

---

## 10. ASSETS PÚBLICOS

### 10.1 `public/favicon.svg`

Es el SVG del ícono de Vite (rayo morado estilizado con efectos de blur y gradientes internos). Es un SVG complejo con máscaras, filtros gaussianos y elipses superpuestas. Colores principales: `#863bff`, `#7e14ff`, `#ede6ff`, `#47bfff`. No lo reproduzcas manualmente; usa el favicon default de Vite o copia el SVG del template de Vite.

### 10.2 `public/icons.svg`

Sprite SVG con símbolos para iconos de redes sociales: `bluesky-icon`, `discord-icon`, `documentation-icon`, `github-icon`, `social-icon`, `x-icon`. **No se usa activamente en el código** — es un residuo del template de Vite. Puedes omitirlo o incluirlo como archivo estático.

### 10.3 `src/assets/`

Contiene `hero.png`, `react.svg` y `vite.svg` — **ninguno se importa ni se usa en el código actual**. Son residuos del template de Vite. Puedes omitirlos.

---

## 11. INSTRUCCIONES DE SETUP

```bash
# 1. Crear proyecto con Vite + React
npx -y create-vite@latest glassbox-ui --template react

# 2. Entrar al directorio
cd glassbox-ui

# 3. Instalar dependencias adicionales
npm install framer-motion lucide-react

# 4. Reemplazar los archivos con el contenido de este documento:
#    - src/main.jsx
#    - src/App.jsx
#    - src/index.css
#    - src/data/scenarios.js (crear directorio data/)
#    - src/hooks/usePipeline.js (crear directorio hooks/)
#    - index.html
#    - vite.config.js

# 5. Ejecutar
npm run dev
```

---

## 12. COMPORTAMIENTO Y UX DETALLADO

### 12.1 Flujo principal:
1. La app inicia en modo claro (`isLightMode = true`) con zoom 0.85, enfocada en el nodo INPUT
2. El textarea muestra el `studentPrompt` del escenario A por defecto
3. El usuario puede cambiar de escenario con el selector del topbar
4. Al presionar "Enviar Query" o Enter:
   - El texto enviado se muestra con efecto Typewriter
   - La cámara hace scroll smooth al nodo 1
   - El pipeline avanza automáticamente (autoplay)
5. Cada nodo pasa por: idle → processing (800ms con glitch) → completed
6. Al completar un nodo:
   - Los paneles flotantes de I/O aparecen (arriba: INPUT, abajo: OUTPUT)
   - Conectores dinámicos (barras verticales cian) conectan paneles con el nodo
   - El nodo 2 (INDICATORS) muestra barras de progreso animadas
   - El nodo 3 (DUAL_KB) muestra un mini-grafo SVG con nodos y aristas
7. Al completar los 8 pasos:
   - La cámara hace zoom-out a 0.23 (vista macro del pipeline completo)
   - La respuesta del tutor aparece con typewriter en el nodo OUTPUT
   - Flash de pantalla negro al terminar el typewriter

### 12.2 Controles interactivos:
- **Pause**: Pausa el autoplay, completa el nodo actual inmediatamente
- **Step**: Avanza un nodo manualmente (desactiva autoplay)
- **Auto**: Reanuda autoplay desde el paso actual
- **Reset**: Reinicia todo, vuelve al nodo INPUT
- **Macro/Focus**: Toggle entre zoom 0.23 (todo visible) y 0.85 (nodo actual centrado)
- **Light/Dark**: Alterna tema claro/oscuro
- **Click en nodo completado**: Abre modal de inspección con stats + JSON completo
- **Ctrl+Wheel / Pinch**: Zoom libre entre 0.2 y 1.5
- **Hover en float-panel**: Scale 1.15 con sombra dramática
- **Hover en node-card**: Translación -4px,-4px con sombra offset brutalista
- **Hover en node-title**: Efecto glitch de text-shadow rojo/cian

### 12.3 Efectos visuales:
- **ScrambleText**: Durante "processing", el título del nodo se reemplaza por caracteres aleatorios que cambian cada 50ms
- **Typewriter**: Caracteres aparecen uno por uno con velocidad variable (speed + random * 20ms)
- **GlitchTravel**: Paquete de datos (rectángulo blanco) viaja por los conectores con skew alternante
- **BorderGlitch**: Durante processing, el borde de la tarjeta tiembla 1-2px en cada dirección y alterna entre blanco y rojo
- **StripeSlide**: Franja superior amarilla/negra estilo "peligro" que se desliza durante processing
- **Scanline**: Línea semitransparente que barre la pantalla de arriba a abajo cada 8s (efecto CRT)
- **Screen Flash**: Flash negro que se desvanece al completar la respuesta del tutor

---

## 13. NOTAS CRÍTICAS PARA REPRODUCCIÓN EXACTA

1. **NO uses border-radius en nada**. Todo es `0px`. Es parte fundamental de la estética brutalista.
2. **Los "colores" (cyan, violet, emerald) están mapeados a blanco** en el tema oscuro y a negro en el tema claro. Es deliberadamente monocromático. Solo `--crimson` y `--success` tienen color real.
3. **El font-weight 800 se usa extensivamente** — títulos, badges, labels, índices, todo es extra-bold.
4. **text-transform: uppercase** está en casi todo: topbar, badges, títulos, labels.
5. **Las cruces decorativas** (crosshairs) en esquinas de tarjetas se logran con `::before` y `::after` usando `border` parcial (solo 2 lados).
6. **Los paneles flotantes de I/O** tienen un `outline: 3px dashed` interno para efecto editorial.
7. **El ORGANIC_OFFSETS array** `[160, 80, 160, 80, 160, 80, 160, 80]` alterna las alturas de los paneles I/O para crear un layout no-uniforme y orgánico.
8. **La tarjeta de processing** sobreescribe el `::before` de crosshairs con la franja de peligro amarilla/negra.
9. **El noise SVG** es un filtro `feTurbulence` inline en data URI, no un archivo externo.
10. **El select del escenario** tiene un pseudo-elemento `::after` con `▼` para la flecha custom.
