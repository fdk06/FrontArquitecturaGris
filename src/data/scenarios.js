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
    tutorResponse: `Bien, vamos paso a paso:

1. Es completamente normal sentirse frustrado con las derivadas trigonométricas. No estás solo en esto.

2. La derivada de sin(x) = cos(x) viene de la definición con límites:
   lim(h→0) [sin(x+h) - sin(x)] / h

3. Usando la identidad de suma: sin(x+h) = sin(x)cos(h) + cos(x)sin(h)

4. Al simplificar y tomar el límite, los términos se reducen a cos(x).

¿Hasta aquí te queda claro el primer paso? Podemos ir más despacio si lo necesitas.`,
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
    tutorResponse: `Veamos esto con cuidado. Tu respuesta tiene un error sutil pero importante:

❌ Tu resultado: sin(x) + x·sin(x)
✅ Resultado correcto: sin(x) + x·cos(x)

La regla del producto dice: (f·g)' = f'·g + f·g'

Donde f(x) = x → f'(x) = 1
      g(x) = sin(x) → g'(x) = cos(x)

Entonces: (x·sin(x))' = 1·sin(x) + x·cos(x) = sin(x) + x·cos(x)

El error estuvo en derivar sin(x): su derivada es cos(x), no sin(x).`,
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
    tutorResponse: `Entiendo tu punto de vista. Veamos el mismo concepto desde tres perspectivas diferentes:

📐 Algebraicamente:
Si f(x) = x²/sin(x), derivar "por separado" daría 2x/cos(x), pero el resultado correcto con la regla del cociente es:
(2x·sin(x) - x²·cos(x)) / sin²(x)

📊 Geométricamente:
Si graficamos ambas funciones, verás que las pendientes (derivadas) son completamente diferentes en cada punto. La curva de tu resultado no coincide con la pendiente real de f(x).

🔬 En aplicación:
En física, si la posición es x²/sin(t), la velocidad real requiere la regla del cociente. Tu forma daría una velocidad incorrecta.

¿Cuál de estas tres perspectivas te resulta más clara?`,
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
