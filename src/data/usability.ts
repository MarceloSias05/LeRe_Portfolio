export interface Metric {
  label: string;
  value: string;
  note?: string;
}

export interface MetricGridBlock {
  type: "metricGrid";
  title: string;
  note?: string;
  metrics: Metric[];
}

export interface TextBlock {
  type: "text";
  title: string;
  paragraphs: string[];
}

export interface TableBlock {
  type: "table";
  title: string;
  note?: string;
  columns: string[];
  rows: string[][];
}

export interface PriorityItem {
  id: number;
  problema: string;
  descripcion: string;
  modulo: string;
  prioridad: "alta" | "media" | "baja";
}

export interface PriorityListBlock {
  type: "priorityList";
  title: string;
  items: PriorityItem[];
}

export interface ListBlock {
  type: "list";
  title: string;
  items: string[];
}

export interface Heuristic {
  num: number;
  nombre: string;
  promedio: number;
  scores: Record<string, number>;
}

export interface HeuristicsBlock {
  type: "heuristics";
  title: string;
  note?: string;
  heuristicas: Heuristic[];
  hallazgos: string[];
}

export interface Testimonial {
  usuario: string;
  evaluador: string;
  resumen: string;
}

export interface TestimonialsBlock {
  type: "testimonials";
  title: string;
  items: Testimonial[];
}

export type UsabilityBlock =
  | MetricGridBlock
  | TextBlock
  | TableBlock
  | PriorityListBlock
  | ListBlock
  | HeuristicsBlock
  | TestimonialsBlock;

export interface UsabilityReport {
  id: string;
  number: string;
  category: string;
  title: string;
  version: string;
  fecha: string;
  summary: string;
  blocks: UsabilityBlock[];
}

export const usabilityReport: UsabilityReport = {
  id: "pruebas-de-usabilidad",
  number: "07",
  category: "PRUEBAS DE USABILIDAD",
  title: "Pruebas de Usabilidad",
  version: "1.0",
  fecha: "2026-05-11",
  summary:
    "Se realizaron pruebas de usabilidad con 5 usuarios reales representativos del usuario objetivo, aplicando un cuestionario previo, la ejecución del demo con tareas guiadas y un cuestionario posterior. Se registraron tiempos, errores y observaciones por tarea, complementados con una evaluación heurística (Nielsen) por cada miembro del equipo.",
  blocks: [
    {
      type: "metricGrid",
      title: "Indicadores generales",
      metrics: [
        { label: "Usuarios reales evaluados", value: "5" },
        {
          label: "Tareas ejecutadas",
          value: "5 de 10",
          note: "Tareas 7-10 (Hitos y Tech Stack) no se evaluaron en esta ronda",
        },
        { label: "Tasa de éxito promedio", value: "88%" },
        { label: "Satisfacción general (encuesta)", value: "23/25", note: "≈ 92%" },
      ],
    },
    {
      type: "text",
      title: "Metodología",
      paragraphs: [
        "Requisitos de la prueba: mínimo 5 usuarios reales, representativos del usuario objetivo.",
        "Aplicación: cuestionario previo, ejecución del demo con tareas guiadas y cuestionario posterior.",
        "Registro por tarea: tiempos, errores y observaciones cualitativas.",
        "Instrumentos: cuestionario previo (9 preguntas) y cuestionario posterior (14 preguntas), más una hoja de tareas basada en historias de usuario.",
      ],
    },
    {
      type: "table",
      title: "Tasa de éxito por tarea",
      columns: ["ID", "Tarea", "Completaron", "Total", "Tasa de éxito"],
      rows: [
        ["1", "Generación inicial del proyecto", "5/5", "5", "100%"],
        ["3", "Revisar y aprobar plan de implementación", "5/5", "5", "100%"],
        ["2", "Editar diagrama", "4/5", "5", "80%"],
        ["5", "Filtrar requerimientos", "4/5", "5", "80%"],
        ["6", "Editar un requerimiento", "4/5", "5", "80%"],
        ["7", "Navegar módulo de Hitos", "N/A", "N/A", "N/A"],
        ["8", "Regenerar sección", "N/A", "N/A", "N/A"],
        ["9", "Revisar Tech Stack", "N/A", "N/A", "N/A"],
        ["10", "Editar componente Tech Stack", "N/A", "N/A", "N/A"],
      ],
    },
    {
      type: "table",
      title: "Tiempos promedio por tarea",
      note: "El tiempo estimado de cada tarea no se suma entre tareas porque corresponden a un mismo flujo.",
      columns: ["ID", "Sofía R", "Jorge A", "Sofía S", "Mauricio", "Karen", "Promedio"],
      rows: [
        ["1", "1:14", "4:00", "1:30", "1:00", "3:31", "2:15"],
        ["3", "0:38", "2:30", "2:00", "1:00", "1:50", "1:36"],
        ["2", "1:35", "1:30", "1:00", "4:00", "0:25", "2:06"],
        ["5", "0:17", "1:00", "0:40", "4:00", "N/A", "1:29"],
        ["6", "1:00", "0:30", "3:00", "3:00", "0:30", "1:36"],
      ],
    },
    {
      type: "priorityList",
      title: "Problemas detectados (priorizados)",
      items: [
        {
          id: 1,
          problema: "Bloqueo al interactuar durante la carga",
          descripcion:
            "La aplicación se congela si el usuario hace clic en módulos que aún están cargando, requiriendo refresh.",
          modulo: "General / Carga de módulos",
          prioridad: "alta",
        },
        {
          id: 2,
          problema: "Módulos no cargan correctamente",
          descripcion:
            "Algunos módulos (requerimientos, diagramas) no cargan en el primer intento y deben regenerarse.",
          modulo: "Requerimientos / Diagramas",
          prioridad: "alta",
        },
        {
          id: 3,
          problema: "Inconsistencia de idioma",
          descripcion:
            "El sistema genera contenido en inglés aunque el idioma seleccionado es español.",
          modulo: "Todos los módulos menos evaluación",
          prioridad: "alta",
        },
        {
          id: 4,
          problema: "Error en cálculo de requerimientos",
          descripcion:
            "La suma total de requerimientos muestra valores incorrectos en los filtros.",
          modulo: "Requerimientos",
          prioridad: "alta",
        },
        {
          id: 5,
          problema: "Dificultad en navegación (pan y zoom)",
          descripcion: "Los usuarios tienen problemas para moverse dentro del diagrama.",
          modulo: "Diagramas",
          prioridad: "media",
        },
      ],
    },
    {
      type: "list",
      title: "Recomendaciones de mejora",
      items: [
        "Manejo de la carga asincrónica: usar indicadores visuales de progreso (pensando, generando texto, barra de carga) para que el usuario sepa el avance de cada módulo.",
        "Re-generación de módulos: permitir regenerar un módulo que falló sin forzar la regeneración del resto.",
        "Idioma: establecer un idioma predeterminado que gobierne la generación, con una capa de traducción de respaldo en caso de fallo del modelo.",
        "Conteo de tarjetas de requerimientos: agregar pruebas unitarias que validen la suma correcta.",
        "Barra de herramientas de diagramas: rediseñarla para que sea más atractiva y fácil de usar.",
        "Onboarding / modo de ayuda: incluir ejemplos y plantillas para guiar a usuarios no técnicos sobre qué escribir en cada campo.",
      ],
    },
    {
      type: "text",
      title: "Resultados de las encuestas — Perfil de usuario",
      paragraphs: [
        "El 50% de los usuarios tiene como máximo grado de estudios la licenciatura, el 25% maestría y el 25% preparatoria.",
        "Todos utilizan tecnología frecuentemente en actividades laborales o académicas y se consideran hábiles con ella; todos cuentan con un proyecto personal o profesional.",
        "La mitad usa herramientas de diagramas o visualización frecuentemente y la otra mitad solo en ciertas ocasiones.",
        "Sobre la IA: el 75% considera que siempre facilita el desarrollo de tareas y el 25% que solo a veces; igualmente, el 75% la usa frecuentemente y el 25% solo a veces.",
      ],
    },
    {
      type: "metricGrid",
      title: "Características generales de la herramienta",
      note: "Escala sumada del 1 al 5 entre los usuarios.",
      metrics: [
        { label: "Rapidez general", value: "20/25" },
        { label: "Navegación entre vistas", value: "23/25" },
        { label: "Integración en el día a día", value: "21/25" },
        { label: "Satisfacción general", value: "23/25" },
      ],
    },
    {
      type: "table",
      title: "Evaluación de módulos individuales",
      note: "Los puntajes /20 indican que un usuario no utilizó ese módulo. Escala sumada del 1 al 5. Nota de la fuente: la tabla original lista 5 módulos en el encabezado pero registra 6 columnas de valores; la última columna se conserva como columna adicional sin etiqueta.",
      columns: [
        "Criterio",
        "Plan de Implementación",
        "Stack tecnológico",
        "Hitos",
        "Requerimientos",
        "Diagramas",
        "Columna adicional",
      ],
      rows: [
        ["Facilidad de uso", "20/20", "24/25", "12/20", "23/25", "25/25", "20/25"],
        ["Utilidad", "20/20", "24/25", "11/20", "23/25", "25/25", "22/25"],
        ["Diseño", "20/20", "21/25", "17/20", "23/25", "21/25", "23/25"],
      ],
    },
    {
      type: "text",
      title: "Patrones de comportamiento",
      paragraphs: [
        "Bloqueo durante la carga: dos de cuatro usuarios intentaron navegar entre módulos mientras el LLM seguía generando contenido; en ambos casos la aplicación se trabó o mostró resultados incompletos. Fue el único problema que se repitió independientemente del nivel técnico del usuario.",
        "Confusión con el idioma: dos usuarios experimentaron inconsistencia en el contenido generado. El idioma genera desconfianza en las respuestas, especialmente para perfiles no técnicos.",
        "Nivel de experiencia técnica: Jorge (perfil técnico) completó casi todo el flujo sin ayuda, mientras que Karen (perfil no técnico) calificó todo con 5/5 pero no logró completar las tareas de diagramas ni requerimientos por no saber qué información agregar. Hallazgo clave: las calificaciones altas no siempre reflejan una experiencia exitosa, y la herramienta aún asume conocimiento técnico que no todos los usuarios objetivo tienen.",
        "Patrones positivos: el módulo de preguntas (primer contacto con el orquestador) fue mencionado por dos usuarios como lo que más les gustó, porque ayuda a clarificar la idea antes de generar y reduce la incertidumbre de trabajar con IA. El módulo de requerimientos resultó el más intuitivo: tres de cuatro usuarios lo calificaron con 4 o 5 en facilidad de uso, y la edición directa del texto generado da al usuario sensación de control sobre el output.",
      ],
    },
    {
      type: "heuristics",
      title: "Evaluación heurística (Nielsen)",
      note: "Cada miembro del equipo evaluó el sistema como experto en usabilidad, en escala de 1 a 5. Se muestran los promedios por heurística y los puntajes individuales.",
      heuristicas: [
        { num: 1, nombre: "Visibilidad del sistema", promedio: 4.2, scores: { Humberto: 4, Eduardo: 4, Jorge: 5, Marcelo: 3, Enmanuel: 5 } },
        { num: 2, nombre: "Correspondencia entre el sistema y el mundo real", promedio: 3.2, scores: { Humberto: 3, Eduardo: 2, Jorge: 4, Marcelo: 4, Enmanuel: 3 } },
        { num: 3, nombre: "Control y libertad para el usuario", promedio: 2.8, scores: { Humberto: 3, Eduardo: 2, Jorge: 5, Marcelo: 2, Enmanuel: 2 } },
        { num: 4, nombre: "Consistencia y estándares", promedio: 3.0, scores: { Humberto: 2, Eduardo: 3, Jorge: 4, Marcelo: 3, Enmanuel: 3 } },
        { num: 5, nombre: "Prevención de errores", promedio: 4.0, scores: { Humberto: 3, Eduardo: 2, Jorge: 5, Marcelo: 5, Enmanuel: 5 } },
        { num: 6, nombre: "Reconocer más que recordar", promedio: 3.2, scores: { Humberto: 2, Eduardo: 2, Jorge: 5, Marcelo: 2, Enmanuel: 5 } },
        { num: 7, nombre: "Flexibilidad y eficiencia de uso", promedio: 3.2, scores: { Humberto: 3, Eduardo: 3, Jorge: 4, Marcelo: 3, Enmanuel: 3 } },
        { num: 8, nombre: "Diseño estético y minimalista", promedio: 4.2, scores: { Humberto: 4, Eduardo: 4, Jorge: 5, Marcelo: 3, Enmanuel: 5 } },
        { num: 9, nombre: "Ayudar a reconocer, diagnosticar y recuperarse de errores", promedio: 3.4, scores: { Humberto: 4, Eduardo: 2, Jorge: 5, Marcelo: 2, Enmanuel: 4 } },
        { num: 10, nombre: "Ayuda y documentación", promedio: 2.2, scores: { Humberto: 2, Eduardo: 1, Jorge: 3, Marcelo: 3, Enmanuel: 2 } },
      ],
      hallazgos: [
        "Fortalezas: Visibilidad del sistema (4.2) y Diseño estético y minimalista (4.2).",
        "Áreas críticas: Ayuda y documentación (2.2) — no existe manual ni guía para nuevos usuarios; y Control y libertad para el usuario (2.8) — no es posible pausar o cancelar la generación, ni deshacer cambios fácilmente.",
      ],
    },
    {
      type: "testimonials",
      title: "Reportes individuales de prueba",
      items: [
        {
          usuario: "Sofía Rentería",
          evaluador: "Humberto",
          resumen:
            "Flujo completado. El módulo de requerimientos resultó muy intuitivo. En diagramas hubo confusión por dos botones de guardar y una barra de herramientas difícil de navegar; el plan se generó en inglés con el idioma en español.",
        },
        {
          usuario: "Jorge Alejandro de la Garza García",
          evaluador: "Jorge",
          resumen:
            "Perfil técnico que completó todo el flujo sin ayuda. Dificultad con pan y zoom en diagramas; el total de requerimientos mostraba un número equivocado.",
        },
        {
          usuario: "Sofía Sandia",
          evaluador: "Enmanuel",
          resumen:
            "Flujo completado. El diagrama no se generó al inicio; los requerimientos aparecieron en inglés con el resto en español.",
        },
        {
          usuario: "Mauricio Sias",
          evaluador: "Marcelo",
          resumen:
            "Requerimientos fue su parte favorita por su facilidad de uso. Los módulos de requerimientos y diagramas no cargaron al primer intento y se tuvieron que regenerar; prefería el contenido en español.",
        },
        {
          usuario: "Karen Resendez",
          evaluador: "Eduardo",
          resumen:
            "Perfil no técnico. No supo qué tan extensa debía ser la descripción inicial ni cómo responder las preguntas de aclaración; no completó las tareas de diagramas ni requerimientos por no saber qué información agregar.",
        },
      ],
    },
    {
      type: "text",
      title: "Conclusión",
      paragraphs: [
        "Las pruebas validaron que la herramienta es pertinente para perfiles técnicos, que completaron el flujo y obtuvieron valor real, pero evidenciaron que aún asume un nivel de conocimiento técnico que no todos los usuarios objetivo tienen.",
        "Las prioridades de corrección son: estabilizar la carga asíncrona de módulos, forzar consistencia de idioma desde el inicio, corregir el conteo de requerimientos, mejorar la navegación de diagramas y agregar onboarding/ayuda contextual para perfiles no técnicos.",
      ],
    },
  ],
};
