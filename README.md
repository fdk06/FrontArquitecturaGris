# Glass-Box Engine — AI Tutoring Pipeline UI

Este es el frontend de visualización **"Glass-Box" (caja de cristal)** que expone e inspecciona paso a paso el flujo interno de un Agente de Inteligencia Artificial enfocado en la tutoría de Cálculo Diferencial.

Este dashboard horizontal representa una simulación detallada y visualmente atractiva de una arquitectura **Agentic RAG de 8 pasos**, permitiendo auditar la telemetría, vectores conductuales, consultas a bases de datos en grafos, y la verificación matemática formal de las respuestas del agente en tiempo real.

---

## 🎨 Concepto y Estética de Diseño

La interfaz del dashboard está inspirada en el **Brutalismo Suizo / Neo-Industrial** y cuenta con:
- **Acentos de Alto Contraste**: Monocromático de base, utilizando blanco y negro puro junto con acentos cian (`#00e5ff`) para estados completados y carmín (`#ff0000`) para alertas de discrepancias.
- **Detalles Editoriales**: Bordes gruesos de 4px, esquinas sin redondear (`0px` border-radius), fuentes extra-bold y cruces decorativas de alineación en las esquinas de cada tarjeta de nodo.
- **Efectos CRT**: Línea de escaneo móvil, viñeta perimetral de sombreado y una textura de ruido sutil aplicada en background.
- **Cámara Dinámica 2D**: El viewport cuenta con un sistema de cámara inteligente que persigue automáticamente el foco del nodo activo durante el pipeline, permitiendo zoom manual e interactivo mediante pellizco o scroll.
- **Temas Invertidos**: Alternancia instantánea entre modo oscuro monocromático y modo claro con alto contraste tipográfico.

---

## ⚙️ Arquitectura del Pipeline (8 Pasos)

El motor simula el paso de una pregunta de cálculo del estudiante a través de los siguientes módulos:

1. **Preprocessor**: Normalización de texto y extracción básica de tokens matemáticos o sintaxis LaTeX.
2. **Indicators**: Cálculo de vectores conductuales (estados emocionales como confusión, frustración o nivel de interacción del alumno).
3. **Dual KB**: Recuperación paralela mediante base de conocimientos híbrida (GraphRAG para relaciones pedagógicas y VectorRAG para similitud semántica).
4. **Long-Term Memory**: Carga y actualización del perfil del estudiante desde una base de datos histórica.
5. **Pedagogical Engine**: Decisión de la estrategia pedagógica óptima basada en el estado cognitivo y conductual.
6. **CAS Validation**: Auditoría matemática del borrador de la respuesta utilizando un motor CAS (Computer Algebra System como SymPy) para evitar alucinaciones.
7. **LLM Generator**: Orquestación final del prompt y generación del texto final por el modelo fundacional.
8. **Persistence**: Almacenamiento del log detallado del turno en la base de datos local del sistema.

---

## 🚀 Inicio Rápido / Instalación

Sigue estos pasos para instalar y ejecutar el proyecto localmente:

### Requisitos previos
Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior recomendada).

### Pasos de instalación
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/fdk06/FrontArquitecturaGris.git
   cd FrontArquitecturaGris
   ```
2. Instalar las dependencias de npm:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
4. Abre [http://localhost:5173](http://localhost:5173) en tu navegador para ver la interfaz en funcionamiento.

---

## 🛠️ Scripts del Proyecto

Dentro del proyecto puedes ejecutar los siguientes comandos:
- `npm run dev`: Inicia el servidor de desarrollo de Vite con soporte para Hot Module Replacement (HMR).
- `npm run build`: Compila la aplicación en un paquete de producción optimizado listo para desplegar en la carpeta `/dist`.
- `npm run preview`: Previsualiza localmente la compilación de producción.
- `npm run lint`: Ejecuta ESLint sobre el código base para detectar y corregir problemas de formato o buenas prácticas.

---

## 📜 Recreación y Respaldos

El repositorio cuenta con un archivo maestro de diseño y código:
- **[GLASSBOX_BLUEPRINT.md](GLASSBOX_BLUEPRINT.md)**: Este archivo contiene las descripciones de todos los componentes, la UX, la lógica de la cámara 2D, así como el código fuente completo de cada uno de los archivos clave. 
- Contiene además **scripts autoejecutables en Node.js y Python** al inicio, diseñados para recrear la estructura total del proyecto en directorios limpios de manera automatizada.
