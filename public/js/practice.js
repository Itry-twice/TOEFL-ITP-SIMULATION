// Banco de práctica: ejemplos y ejercicios organizados por sección y habilidad.
// Se muestra según el desempeño del estudiante en cada sección.

window.PRACTICE = {
  listening: {
    title: 'Listening Comprehension',
    skills: [
      {
        id: 'main-idea',
        name: 'Idea principal (gist)',
        tip: 'La idea principal suele aparecer al inicio o resumirse al final. Escucha las palabras que se repiten y no te distraigas con detalles secundarios.',
        items: [
          { type: 'example', q: 'M: "I can\'t believe how expensive textbooks are this semester."\nW: "Tell me about it. I spent almost three hundred dollars on books alone."\nQ: What are the speakers mainly discussing?', answer: 'El alto costo de los libros de texto.', exp: 'Ambos hablantes repiten la idea del costo de los libros; esa es la idea central, no el número exacto.' },
          { type: 'example', q: 'W: "So how was your trip to the mountains?"\nM: "Amazing. The views, the fresh air — I\'d go back in a heartbeat."\nQ: What is the man\'s overall attitude toward the trip?', answer: 'Le gustó mucho.', exp: '"Amazing" e "I\'d go back in a heartbeat" indican una opinión muy positiva.' },
          { type: 'exercise', q: 'M: "Have you seen my keys anywhere?"\nW: "They\'re on the table by the door, where you left them."\nQ: What is the main topic?', options: ['Unas llaves perdidas', 'Una puerta rota', 'Una mesa nueva', 'Un viaje'], answer: 0, exp: 'La conversación gira en torno a encontrar las llaves; lo demás es detalle.' },
          { type: 'exercise', q: 'W: "The lecture on volcanoes was so interesting."\nM: "I agree. I had no idea they could affect the climate."\nQ: What are they discussing?', options: ['Una conferencia sobre volcanes', 'El clima de la ciudad', 'Un viaje a una montaña', 'Una tarea de historia'], answer: 0, exp: 'Ambos hablan de la conferencia sobre volcanes y su efecto en el clima.' },
        ],
      },
      {
        id: 'details',
        name: 'Detalles específicos',
        tip: 'Presta atención a números, fechas, horas, lugares y nombres propios. Son los datos que suelen preguntar en "detalle".',
        items: [
          { type: 'example', q: 'W: "The bus leaves at a quarter past seven, so we should be there by seven."\nM: "Got it. I\'ll meet you outside the library."\nQ: What time does the bus leave?', answer: '7:15', exp: '"A quarter past seven" = 7:15. Las horas suelen parafrasearse.' },
          { type: 'example', q: 'M: "I need to return this book before Friday."\nW: "The library is open until nine tonight if you want to go now."\nQ: Until what time is the library open?', answer: '9:00 p.m.', exp: '"Until nine tonight" es el detalle de la hora de cierre.' },
          { type: 'exercise', q: 'W: "Our presentation is on Tuesday at ten in room 204."\nM: "I\'ll put it in my calendar so I don\'t forget."\nQ: Where is the presentation?', options: ['En el salón 204', 'En la biblioteca', 'En el auditorio', 'En la sala de juntas'], answer: 0, exp: '"Room 204" es el lugar; el resto es información adicional.' },
          { type: 'exercise', q: 'M: "How many pages do we have to read for tomorrow?"\nW: "Thirty pages, chapters four and five."\nQ: How much reading is assigned?', options: ['30 páginas', '4 capítulos', '5 capítulos', '20 páginas'], answer: 0, exp: '"Thirty pages" es el dato numérico pedido; los capítulos son un detalle extra.' },
        ],
      },
      {
        id: 'inference',
        name: 'Inferencias (significado implícito)',
        tip: 'Muchas respuestas no se dicen literalmente. Usa el tono de voz y el contexto para deducir lo que el hablante quiere decir.',
        items: [
          { type: 'example', q: 'W: "Do you think Professor Lee will extend the deadline?"\nM: "She\'s usually pretty strict about that kind of thing."\nQ: What does the man imply?', answer: 'Probablemente no lo extienda.', exp: 'Decir que "es estricta" implica que no es probable que extienda el plazo.' },
          { type: 'example', q: 'M: "How was the movie?"\nW: "Well, I didn\'t fall asleep."\nQ: What does the woman imply?', answer: 'La película no fue muy buena.', exp: '"No me dormí" es una forma indirecta de decir que apenas fue pasable.' },
          { type: 'exercise', q: 'W: "Are you coming to the party tonight?"\nM: "I have an early class tomorrow."\nQ: What does the man imply?', options: ['No irá a la fiesta', 'Irá a la fiesta', 'Llegará tarde', 'No tiene clase'], answer: 0, exp: 'Mencionar la clase temprano implica que no asistirá, sin decirlo directamente.' },
          { type: 'exercise', q: 'M: "Did you finish the report?"\nW: "Let\'s just say I\'ll be working through lunch."\nQ: What can be inferred?', options: ['Aún no ha terminado', 'Ya terminó', 'Almorzará con el jefe', 'No tiene que entregarlo'], answer: 0, exp: '"Trabajaré durante el almuerzo" implica que todavía no ha terminado el reporte.' },
        ],
      },
    ],
  },

  structure: {
    title: 'Structure & Written Expression',
    skills: [
      {
        id: 'subject-verb',
        name: 'Concordancia sujeto-verbo',
        tip: 'El verbo concuerda con el sujeto real, no con las palabras que están entre ambos. Expresiones como "each of", "the number of", "as well as" y "along with" siguen reglas especiales.',
        items: [
          { type: 'example', q: 'Each of the students ____ asked to bring a pencil.', options: ['is', 'are', 'were', 'have'], answer: 0, exp: '"Each of + sustantivo plural" lleva verbo SINGULAR (is).' },
          { type: 'example', q: 'The book, along with the notebooks, ____ on the desk.', options: ['was', 'were', 'are', 'have'], answer: 0, exp: '"Along with" no cambia el sujeto; el sujeto es "the book" (singular) → "was".' },
          { type: 'exercise', q: 'Neither the teacher nor the students ____ ready for the test.', options: ['was', 'were', 'is', 'has been'], answer: 1, exp: 'Con "neither...nor" el verbo concuerda con el sustantivo MÁS CERCANO ("students" → plural → "were").' },
          { type: 'exercise', q: 'The number of students in the class ____ increasing every year.', options: ['are', 'is', 'were', 'have'], answer: 1, exp: '"The number of + sustantivo" lleva verbo SINGULAR (is). Distinto de "a number of", que va en plural.' },
        ],
      },
      {
        id: 'verb-tense',
        name: 'Tiempos verbales y secuencia',
        tip: 'Observa los marcadores de tiempo ("by the time", "since", "already") y la secuencia de acontecimientos. Después de "had", "would", "did", "to" el verbo suele ir en forma base.',
        items: [
          { type: 'example', q: 'By the time the guests arrived, dinner ____ ready.', options: ['has been', 'is', 'had already been', 'was being'], answer: 2, exp: '"By the time + pasado" exige pasado perfecto: "had already been".' },
          { type: 'example', q: 'She ____ in this city since 2015.', options: ['lives', 'has lived', 'lived', 'is living'], answer: 1, exp: '"Since + fecha" pide presente perfecto: "has lived".' },
          { type: 'exercise', q: 'The teacher asked the students ____ their essays by Friday.', options: ['hand in', 'to hand in', 'handing in', 'handed in'], answer: 1, exp: '"Ask someone + to + verbo": "asked the students to hand in".' },
          { type: 'exercise', q: 'If I ____ more time, I would have finished the report.', options: ['have', 'had', 'had had', 'would have'], answer: 2, exp: 'Tercer condicional (pasado irreal): "if + had had ... would have finished".' },
        ],
      },
      {
        id: 'word-form',
        name: 'Forma de la palabra (sustantivo / adjetivo / adverbio)',
        tip: 'Identifica qué función gramatical necesitas: un sustantivo para el sujeto/objeto, un adjetivo para describir un sustantivo, un adverbio para modificar un verbo/adjetivo.',
        items: [
          { type: 'example', q: 'The ____ of the plan depends on its cost.', options: ['succeed', 'successful', 'success', 'successfully'], answer: 2, exp: 'Se necesita un SUSTANTIVO como sujeto: "the success of the plan".' },
          { type: 'example', q: 'She explained the problem very ____.', options: ['clear', 'clearly', 'clarity', 'clearer'], answer: 1, exp: 'Un ADVERBIO modifica al verbo "explained": "very clearly".' },
          { type: 'exercise', q: 'The results of the study were quite ____.', options: ['surprise', 'surprised', 'surprising', 'surprisingly'], answer: 2, exp: 'Se necesita un ADJETIVO que describa "results": "surprising".' },
          { type: 'exercise', q: 'He handled the situation with great ____.', options: ['careful', 'care', 'carefully', 'caring'], answer: 1, exp: 'Después de "with great" va un SUSTANTIVO: "care".' },
        ],
      },
    ],
  },

  reading: {
    title: 'Reading Comprehension',
    skills: [
      {
        id: 'main-idea',
        name: 'Idea principal',
        tip: 'La idea principal se suele encontrar en la primera o última oración del párrafo. Desconfía de opciones demasiado amplias o demasiado específicas.',
        items: [
          { type: 'example', q: '"Coral reefs cover less than one percent of the ocean floor, yet they support about a quarter of all marine species. They also protect coastlines and provide food for millions of people."\n¿Cuál es la idea principal?', answer: 'Los arrecifes son pequeños en extensión pero enormes en importancia.', exp: 'El contraste "menos del 1% pero 25% de especies" resume la idea central.' },
          { type: 'example', q: '¿Qué NO debe elegirse como idea principal si el texto habla de un solo tema con varios ejemplos?', answer: 'Una opción que menciona solo uno de los ejemplos.', exp: 'La idea principal abarca TODO el texto, no un detalle aislado.' },
          { type: 'exercise', q: '"Sleep is divided into several stages that repeat in cycles. During one stage, called REM sleep, the eyes move rapidly and most dreaming occurs."\n¿Idea principal?', options: ['El sueño tiene varias etapas que se repiten', 'Los sueños solo ocurren de noche', 'Los ojos se mueven al dormir', 'Dormir es perder el tiempo'], answer: 0, exp: 'La oración inicial presenta el tema general: las etapas del sueño.' },
          { type: 'exercise', q: '"Public libraries began as private collections for the wealthy. Over time, they opened to everyone and became supported by taxes."\n¿Idea principal?', options: ['Cómo las bibliotecas se volvieron públicas', 'Los libros son caros', 'Los ricos no leen', 'Los impuestos son altos'], answer: 0, exp: 'El texto narra la evolución de las bibliotecas privadas a públicas.' },
        ],
      },
      {
        id: 'vocabulary',
        name: 'Vocabulario en contexto',
        tip: 'Para palabras desconocidas, busca pistas en la misma oración o en las vecinas: sinónimos, contrastes o ejemplos. No uses solo el significado que ya conoces.',
        items: [
          { type: 'example', q: '"The journey was arduous: the path was steep and the weather was terrible."\n¿"arduous" significa?', answer: 'Difícil / agotador', exp: 'Los dos puntos introducen una explicación: camino empinado y mal clima = difícil.' },
          { type: 'example', q: '"Unlike his talkative brother, Mark is taciturn."\n¿"taciturn" significa?', answer: 'Callado', exp: '"Unlike" indica contraste con "talkative" (hablador) → lo opuesto: callado.' },
          { type: 'exercise', q: '"The committee decided to postpone the event because of the storm."\n¿"postpone" significa?', options: ['Cancelar', 'Aplazar', 'Adelantar', 'Celebrar'], answer: 1, exp: 'Por la tormenta ("because of the storm") lo lógico es "aplazar".' },
          { type: 'exercise', q: '"Her arguments were coherent and easy to follow."\n¿"coherent" significa?', options: ['Confusos', 'Lógicos y ordenados', 'Aburridos', 'Rápidos'], answer: 1, exp: '"Easy to follow" es la pista: coherente = lógico y ordenado.' },
        ],
      },
      {
        id: 'inference',
        name: 'Inferencias',
        tip: 'Una inferencia es una conclusión basada en el texto, no una repetición literal. Busca lo que el autor "sugiere" sin decirlo directamente.',
        items: [
          { type: 'example', q: '"Every expedition to the deep ocean brings back new and strange creatures."\n¿Qué se infiere?', answer: 'Todavía conocemos muy poco del océano profundo.', exp: 'Si cada expedición halla criaturas nuevas, el conocimiento sigue siendo incompleto.' },
          { type: 'example', q: '"Merchants on the Silk Road rarely traveled the entire route themselves."\n¿Qué se infiere?', answer: 'Las mercancías cambiaban de manos varias veces.', exp: 'Si nadie recorría todo el camino, los bienes pasaban por varios comerciantes.' },
          { type: 'exercise', q: '"Many libraries now offer computers and Internet access alongside traditional books."\n¿Qué se infiere?', options: ['Las bibliotecas se han adaptado a los tiempos', 'Ya nadie lee libros', 'Los libros desaparecieron', 'Las bibliotecas cerrarán'], answer: 0, exp: 'Ofrecer computadoras e Internet muestra adaptación a las necesidades actuales.' },
          { type: 'exercise', q: '"Bleached corals are weak and often die if the water does not cool soon enough."\n¿Qué se infiere?', options: ['El calor extremo daña los corales', 'El agua fría daña los corales', 'Los corales prefieren agua caliente', 'El blanqueamiento es bueno'], answer: 0, exp: 'Si el agua no se enfría, el coral muere → el calor lo está dañando.' },
        ],
      },
    ],
  },
};
