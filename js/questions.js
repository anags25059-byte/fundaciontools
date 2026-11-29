/* Cuestionario del curso "Introducción al campo laboral" (22 actividades)
   Tipos: multiple | tf | order | match | fill | conv | conv-fill
   - multiple/conv: options[] + correct (índice)
   - tf: correct (true/false)
   - order: items[{id,text}], start[] (orden inicial), correct[] (orden de ids)
   - match: left[{id,text}], right[{id,text}], correct{leftId: rightId}
   - fill/conv-fill: template con {1} {2}, bank[], correct[] (una por espacio) */
window.FT_AE = {
  AE1: 'Comprender las características y oportunidades del campo laboral',
  AE2: 'Identificar habilidades técnicas, interpersonales y transferibles',
  AE3: 'Elaborar y adaptar un currículum profesional',
  AE4: 'Aplicar estrategias de preparación y comunicación en entrevistas',
  AE5: 'Aplicar normas de comunicación, convivencia y comportamiento profesional',
  AE6: 'Demostrar ética, puntualidad, responsabilidad y confidencialidad',
  AE7: 'Colaborar, trabajar en equipo y resolver conflictos',
  AE8: 'Tomar decisiones responsables y adaptarse a situaciones laborales cotidianas'
};

window.FT_QUESTIONS = [
  { id: 1, ae: 'AE1', type: 'multiple',
    prompt: '¿Qué se entiende por campo laboral?',
    options: ['Conjunto de puestos, actividades, organizaciones y oportunidades donde las personas pueden desarrollar una actividad profesional.', 'Proceso exclusivo de buscar empleo por internet.', 'Conjunto de profesiones que requieren título universitario.', 'Espacio físico donde se realiza el trabajo.'],
    correct: 0,
    feedback: 'El campo laboral comprende las oportunidades, actividades, organizaciones y relaciones profesionales en las que puedes desarrollarte.' },

  { id: 2, ae: 'AE2', type: 'multiple',
    prompt: 'Una organización busca a una persona que pueda colaborar con diferentes departamentos, escuchar opiniones y resolver desacuerdos. ¿Qué habilidad está evaluando principalmente?',
    options: ['Manejo de hojas de cálculo.', 'Comunicación y escucha activa.', 'Programación.', 'Diseño gráfico.'],
    correct: 1,
    feedback: 'Las habilidades interpersonales permiten comunicarse, colaborar y mantener relaciones profesionales saludables.' },

  { id: 3, ae: 'AE3', type: 'multiple',
    prompt: 'Estás elaborando tu primer currículum y tienes poca experiencia laboral. ¿Qué información deberías incluir?',
    options: ['Únicamente datos personales y fotografía.', 'Experiencia laboral inventada para destacar.', 'Formación académica, habilidades, proyectos, prácticas y experiencias relevantes.', 'Todos los cursos realizados, sin importar su relación con la vacante.'],
    correct: 2,
    feedback: 'Los proyectos académicos, las prácticas y las habilidades pueden demostrar tus capacidades, incluso cuando todavía no tienes experiencia laboral formal.' },

  { id: 4, ae: 'AE5', type: 'multiple',
    prompt: 'Necesitas enviar a tu supervisor un informe detallado que no requiere respuesta inmediata. ¿Qué canal elegirías?',
    options: ['Correo institucional.', 'Mensaje personal en redes sociales.', 'Llamada telefónica repetida.', 'Conversación informal.'],
    correct: 0,
    feedback: 'El correo institucional permite compartir documentos y conservar un registro de la comunicación.' },

  { id: 5, ae: 'AE4', type: 'multiple',
    prompt: 'En una entrevista te preguntan si dominas un programa que apenas estás aprendiendo. ¿Qué deberías responder?',
    options: ['Que eres experto para aumentar tus posibilidades de contratación.', 'Evitar la pregunta.', 'Explicar tu nivel actual, mencionar lo que sabes hacer y mostrar disposición para aprender.', 'Afirmar que lo dominas porque utilizaste un programa parecido.'],
    correct: 2,
    feedback: 'La opción A puede parecer conveniente para conseguir el empleo, pero crea expectativas falsas y puede afectar tu credibilidad. Es mejor demostrar honestidad y capacidad de aprendizaje.' },

  { id: 6, ae: 'AE3', type: 'fill',
    prompt: 'Completa la oración seleccionando las palabras que correspondan.',
    template: 'Un currículum debe contener información {1} y destacar habilidades {2} con los requisitos de la vacante.',
    bank: ['verificable', 'abstracta', 'pertinentes', 'exagerada', 'decorativas'],
    correct: ['verificable', 'pertinentes'],
    feedback: 'Un currículum debe presentar información verdadera y destacar aquello que tenga relación con el puesto al que deseas postularte.' },

  { id: 7, ae: 'AE6', type: 'multiple',
    prompt: 'Después de enviar un informe, descubres que contiene un dato incorrecto que puede afectar una decisión del equipo. ¿Qué haces?',
    options: ['Esperar a que alguien lo detecte.', 'Modificarlo sin informar a nadie.', 'Comunicar el error, explicar su posible impacto y proponer una corrección.', 'Eliminar el informe.'],
    correct: 2,
    feedback: 'La responsabilidad profesional implica reconocer los errores, comunicar oportunamente y colaborar para corregirlos.' },

  { id: 8, ae: 'AE3', type: 'tf',
    prompt: 'Es recomendable destacar diferentes habilidades y experiencias según los requisitos de cada vacante, siempre que la información presentada sea verdadera.',
    correct: true,
    feedback: 'Adaptar el currículum permite mostrar la pertinencia de tu perfil sin inventar conocimientos ni experiencias.' },

  { id: 9, ae: 'AE5', type: 'tf',
    prompt: 'La vestimenta profesional debe ser exactamente igual en todas las organizaciones, sin importar el puesto, las actividades o las políticas internas.',
    correct: false,
    feedback: 'Los códigos de vestimenta pueden variar según la organización, el puesto y las actividades. Es importante conocer y respetar las indicaciones de cada entorno.' },

  { id: 10, ae: 'AE6', type: 'tf',
    prompt: 'Durante una entrevista te solicitan información confidencial de tu anterior lugar de trabajo. ¿Es correcto compartirla para demostrar tu experiencia?',
    correct: false,
    feedback: 'Puedes explicar tus responsabilidades y aprendizajes sin divulgar información reservada de otras organizaciones.' },

  { id: 11, ae: 'AE6', type: 'tf',
    prompt: 'Cuando una persona sabe que no podrá cumplir una fecha de entrega, debe comunicarlo oportunamente, explicar la situación y proponer una alternativa viable.',
    correct: true,
    feedback: 'Avisar anticipadamente permite reorganizar las actividades y reducir las consecuencias de un retraso.' },

  { id: 12, ae: 'AE6', type: 'tf',
    prompt: 'Si una persona llegará solamente cinco o diez minutos tarde, no necesita avisar porque el retraso es demasiado pequeño para afectar al equipo.',
    correct: false,
    feedback: 'Puede parecer que un retraso breve no importa, pero la puntualidad y la comunicación son responsabilidades profesionales. Siempre deben considerarse los procedimientos de la organización.' },

  { id: 13, ae: 'AE3', type: 'order',
    prompt: 'Ordena los pasos para elaborar un currículum orientado a una vacante.',
    items: [
      { id: 'A', text: 'Revisar ortografía, presentación y datos de contacto.' },
      { id: 'B', text: 'Identificar los requisitos de la vacante.' },
      { id: 'C', text: 'Seleccionar experiencias, habilidades y proyectos pertinentes.' },
      { id: 'D', text: 'Redactar el contenido de manera clara y organizada.' },
      { id: 'E', text: 'Reunir información académica y profesional verificable.' }
    ],
    start: ['D', 'A', 'B', 'C', 'E'],
    correct: ['B', 'E', 'C', 'D', 'A'],
    feedback: 'Primero identifica qué busca la organización. Después reúne y selecciona la información, redacta el documento y finalmente revisa su presentación.' },

  { id: 14, ae: 'AE4', type: 'order',
    prompt: 'Ordena las acciones para preparar y participar adecuadamente en una entrevista de trabajo.',
    items: [
      { id: 'A', text: 'Confirmar modalidad, fecha, hora y lugar.' },
      { id: 'B', text: 'Investigar la organización y el puesto.' },
      { id: 'C', text: 'Presentarse puntualmente y responder con claridad.' },
      { id: 'D', text: 'Preparar ejemplos de experiencias, habilidades y preguntas.' },
      { id: 'E', text: 'Agradecer el espacio y dar seguimiento cuando corresponda.' }
    ],
    start: ['C', 'E', 'D', 'A', 'B'],
    correct: ['A', 'B', 'D', 'C', 'E'],
    feedback: 'La preparación comienza antes de la entrevista. Investigar, organizar tus respuestas y confirmar los detalles facilita una participación profesional.' },

  { id: 15, ae: 'AE2', type: 'match',
    prompt: 'Relaciona cada concepto con su definición.',
    left: [
      { id: '1', text: 'Habilidad técnica' },
      { id: '2', text: 'Habilidad interpersonal' },
      { id: '3', text: 'Habilidad transferible' },
      { id: '4', text: 'Conocimiento específico' }
    ],
    right: [
      { id: 'A', text: 'Capacidad de organizar actividades que puede aplicarse en diferentes puestos.' },
      { id: 'B', text: 'Capacidad de escuchar y colaborar con otras personas.' },
      { id: 'C', text: 'Capacidad de utilizar herramientas, programas o procedimientos para realizar una tarea.' },
      { id: 'D', text: 'Información teórica o práctica adquirida sobre un tema.' }
    ],
    correct: { '1': 'C', '2': 'B', '3': 'A', '4': 'D' },
    feedback: 'Las habilidades técnicas, interpersonales y transferibles se complementan. Los conocimientos específicos también fortalecen tu perfil profesional.' },

  { id: 16, ae: 'AE5', type: 'match',
    prompt: 'Relaciona cada situación con el canal de comunicación más conveniente.',
    left: [
      { id: '1', text: 'Comunicar una instrucción urgente que requiere confirmación inmediata.' },
      { id: '2', text: 'Compartir un informe que debe quedar documentado.' },
      { id: '3', text: 'Resolver un desacuerdo complejo que requiere escuchar diferentes perspectivas.' },
      { id: '4', text: 'Coordinar rápidamente una tarea con el equipo.' }
    ],
    right: [
      { id: 'A', text: 'Correo institucional.' },
      { id: 'B', text: 'Reunión de trabajo.' },
      { id: 'C', text: 'Llamada directa.' },
      { id: 'D', text: 'Chat del equipo.' }
    ],
    correct: { '1': 'C', '2': 'A', '3': 'B', '4': 'D' },
    feedback: 'El canal debe elegirse según la urgencia, el propósito y la necesidad de conservar un registro. También deben respetarse las políticas internas.' },

  { id: 17, ae: 'AE4', type: 'conv',
    context: 'Estás en una entrevista de trabajo para tu primera oportunidad profesional.',
    prompt: 'Cuéntame un poco sobre ti y sobre lo que podrías aportar a nuestro equipo.',
    options: ['«Necesito el empleo y estoy dispuesta a hacer cualquier cosa».', '«Actualmente estudio una carrera universitaria, he desarrollado habilidades en proyectos académicos y me interesa aplicar mis conocimientos mientras continúo aprendiendo».', '«Prefiero hablar de mis cualidades cuando me contraten».', '«No tengo experiencia, así que no sé qué podría aportar».'],
    correct: 1,
    feedback: 'Relaciona tu formación, habilidades e intereses con la oportunidad. No necesitas contar toda tu historia personal, sino presentar información pertinente.' },

  { id: 18, ae: 'AE4', type: 'conv',
    context: 'La entrevista continúa y ahora te piden un ejemplo de tu experiencia en proyectos.',
    prompt: 'Háblame de una ocasión en la que cometiste un error durante un proyecto. ¿Qué hiciste?',
    options: ['«Nunca cometo errores».', '«El error fue de mis compañeros».', '«En un proyecto cometí un error al organizar una actividad. Lo reconocí, informé al equipo y propuse una corrección. Después implementé una revisión para evitar que se repitiera».', '«Prefiero no hablar de experiencias negativas».'],
    correct: 2,
    feedback: 'Reconocer un error y explicar cómo lo solucionaste demuestra responsabilidad, autoconocimiento y capacidad de aprendizaje.' },

  { id: 19, ae: 'AE7', type: 'conv',
    context: 'Participas en una reunión de trabajo donde presentas una propuesta y un compañero no está de acuerdo.',
    prompt: 'Creo que tu propuesta no funcionará. Deberíamos hacer las cosas como yo digo.',
    options: ['«No tienes razón y deberías aceptar mi propuesta».', '«Está bien, hagamos lo que dices para evitar problemas».', '«Entiendo tu punto. ¿Podrías explicarme qué aspectos te preocupan? Podemos comparar las alternativas y elegir la que mejor funcione para el equipo».', '«No voy a discutir contigo».'],
    correct: 2,
    feedback: 'La comunicación asertiva permite expresar desacuerdos, escuchar otras perspectivas y buscar soluciones sin imponer opiniones.' },

  { id: 20, ae: 'AE8', type: 'conv-fill',
    context: 'Tu supervisor te asigna una nueva actividad, pero las indicaciones no son del todo claras.',
    prompt: 'Te encargo esta actividad. Necesitamos que esté terminada antes de la reunión.',
    lead: 'Completa tu respuesta:',
    template: 'Entendí las indicaciones generales, pero quisiera confirmar la {1} y la {2} de entrega antes de comenzar.',
    bank: ['prioridad', 'fecha', 'culpa', 'preferencia', 'justificación'],
    correct: ['prioridad', 'fecha'],
    feedback: 'Confirmar prioridades y fechas permite organizar el trabajo, aclarar expectativas y prevenir errores. Preguntar cuando algo no está claro es una práctica profesional.' },

  { id: 21, ae: 'AE6', type: 'conv',
    context: 'Entregaste un informe y tu supervisor lo revisó.',
    prompt: 'El informe quedó incompleto y necesitamos corregirlo antes de enviarlo. ¿Qué propones?',
    options: ['«Pero nadie me explicó que tenía que incluir esos datos».', '«No tengo tiempo para hacer cambios».', '«Gracias por indicármelo. Revisaré la información faltante y actualizaré el informe para que podamos revisarlo antes del envío».', '«Envíalo así, probablemente nadie lo note».'],
    correct: 2,
    feedback: 'Recibir retroalimentación profesionalmente implica escuchar, reconocer lo que debe corregirse y proponer acciones concretas.' },

  { id: 22, ae: 'AE7', type: 'conv',
    context: 'Formas parte de un equipo que debe entregar un proyecto en pocos días.',
    prompt: 'Tenemos cinco días para terminar el proyecto, pero todavía no hemos distribuido las actividades. ¿Cómo nos organizamos?',
    options: ['«Que cada quien haga lo que pueda y al final juntamos todo».', '«Asignemos todas las tareas a quienes tienen más experiencia».', '«Primero definamos las actividades y fechas. Después distribuimos responsabilidades según nuestras capacidades y disponibilidad, y acordamos cuándo revisar los avances».', '«Esperemos hasta el último día para decidir qué falta».'],
    correct: 2,
    feedback: 'Un equipo necesita objetivos claros, distribución de responsabilidades, fechas acordadas y seguimiento para cumplir sus metas.' }
];
