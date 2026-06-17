export const questions = [
    // BLOQUE 1 - Resolución de problemas
    {
        id: 1,
        question: 'Te asignan un proyecto grupal importante. ¿Qué haces primero?',
        options: [
            {
                text: 'Organizo las tareas y distribuyo responsabilidades.',
                scores: {
                    leadership: 1
                }
            },
            {
                text: 'Analizo la información disponible antes de actuar.',
                scores: {
                    analytical: 1,
                    investigative: 1
                }
            },
            {
                text: 'Pienso en una forma original de abordar el proyecto.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Me aseguro de que todos participen y se sientan incluidos.',
                scores: {
                    social: 1
                }
            }
        ]
    },
    {
        id: 2,
        question: 'Encuentras un error importante en algo que estás haciendo. ¿Qué haces primero?',
        options: [
            {
                text: 'Revisar cuidadosamente cada paso para encontrar la causa.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Buscar información adicional para comprender el problema.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Probar diferentes soluciones hasta encontrar una que funcione.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Pedir opinión a otras personas.',
                scores: {
                    social: 1
                }
            }
        ]
    },
    {
        id: 3,
        question: 'Debes mejorar un proceso que actualmente es lento y confuso.',
        options: [
            {
                text: 'Identifico patrones y puntos débiles.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Busco nuevas herramientas que puedan facilitar el trabajo.',
                scores: {
                    technological: 1
                }
            },
            {
                text: 'Pienso en una alternativa diferente a la actual.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Hablo con quienes utilizan el proceso diariamente.',
                scores: {
                    social: 1
                }
            }
        ]
    },
    {
        id: 4,
        question: 'Recibes una tarea que nunca has realizado antes.',
        options: [
            {
                text: 'Investigo cómo funciona antes de empezar.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Comienzo a experimentar para aprender haciendo.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Diseño mi propio método para resolverla.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Busco organizar un plan de trabajo desde el inicio.',
                scores: {
                    leadership: 1
                }
            }
        ]
    },
    {
        id: 5,
        question: 'Cuando una situación se vuelve complicada, normalmente:',
        options: [
            {
                text: 'La divido en partes más pequeñas.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Busco información que me ayude a entenderla mejor.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Intento encontrar soluciones novedosas.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Me enfoco en actuar y avanzar.',
                scores: {
                    practical: 1
                }
            }
        ]
    },

    // BLOQUE 2 - Trabajo en equipo
    {
        id: 6,
        question: 'En una actividad grupal, ¿qué suele ocurrir naturalmente contigo?',
        options: [
            {
                text: 'Termino coordinando a los demás.',
                scores: {
                    leadership: 1
                }
            },
            {
                text: 'Propongo ideas nuevas.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Ayudo a resolver desacuerdos.',
                scores: {
                    social: 1
                }
            },
            {
                text: 'Me encargo de analizar detalles importantes.',
                scores: {
                    analytical: 1
                }
            }
        ]
    },
    {
        id: 7,
        question: 'Si un compañero tiene dificultades para cumplir una tarea:',
        options: [
            {
                text: 'Lo ayudo personalmente.',
                scores: {
                    social: 1
                }
            },
            {
                text: 'Reorganizo el trabajo para que el equipo siga avanzando.',
                scores: {
                    leadership: 1
                }
            },
            {
                text: 'Busco una solución práctica inmediata.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Intento entender la raíz del problema.',
                scores: {
                    investigative: 1
                }
            }
        ]
    },
    {
        id: 8,
        question: '¿Qué valorarías más en un equipo?',
        options: [
            {
                text: 'Organización.',
                scores: {
                    leadership: 1
                }
            },
            {
                text: 'Creatividad.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Colaboración.',
                scores: {
                    social: 1
                }
            },
            {
                text: 'Eficiencia.',
                scores: {
                    technological: 1
                }
            }
        ]
    },
    {
        id: 9,
        question: 'Cuando varias personas tienen opiniones distintas:',
        options: [
            {
                text: 'Intento llegar a un acuerdo.',
                scores: {
                    social: 1
                }
            },
            {
                text: 'Analizo qué propuesta tiene más sentido.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Propongo una alternativa nueva.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Tomo la iniciativa para decidir.',
                scores: {
                    leadership: 1
                }
            }
        ]
    },
    {
        id: 10,
        question: 'En una reunión importante normalmente:',
        options: [
            {
                text: 'Escucho y tomo notas.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Hago preguntas para entender mejor.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Presento propuestas.',
                scores: {
                    leadership: 1
                }
            },
            {
                text: 'Observo cómo se sienten los demás.',
                scores: {
                    social: 1
                }
            }
        ]
    },

    // BLOQUE 3 - Aprendizaje
    {
        id: 11,
        question: 'Cuando quieres aprender algo nuevo, normalmente:',
        options: [
            {
                text: 'Investigo primero cómo funciona y por qué funciona.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Practico directamente hasta entenderlo.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Busco patrones y relaciones entre conceptos.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Intento encontrar formas originales de aplicarlo.',
                scores: {
                    creative: 1
                }
            }
        ]
    },
    {
        id: 12,
        question: 'Si te entregan un manual extenso sobre un tema desconocido:',
        options: [
            {
                text: 'Lo leo cuidadosamente para comprenderlo.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Busco las herramientas o recursos que me permitan empezar más rápido.',
                scores: {
                    technological: 1
                }
            },
            {
                text: 'Empiezo a usarlo y aprendo mientras avanzo.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Pienso cómo podría mejorarse o adaptarse.',
                scores: {
                    creative: 1
                }
            }
        ]
    },
    {
        id: 13,
        question: 'Cuando alguien te explica una idea compleja:',
        options: [
            {
                text: 'Me interesa entender los detalles.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Busco ejemplos prácticos.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Intento conectar la idea con otros conceptos.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Pienso cómo podría aplicarse para mejorar o simplificar procesos.',
                scores: {
                    technological: 1
                }
            }
        ]
    },
    {
        id: 14,
        question: '¿Qué te ayuda más a recordar algo?',
        options: [
            {
                text: 'Comprender cómo funciona.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Practicarlo varias veces.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Utilizar recursos o herramientas que me ayuden a estructurarla.',
                scores: {
                    technological: 1
                }
            },
            {
                text: 'Asociarlo con imágenes o ideas originales.',
                scores: {
                    creative: 1
                }
            }
        ]
    },
    {
        id: 15,
        question: 'Si pudieras asistir a una actividad de aprendizaje:',
        options: [
            {
                text: 'Una donde se exploren preguntas complejas.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Una donde se construya o experimente.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Una donde se analicen casos reales.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Una donde se creen propuestas o proyectos originales.',
                scores: {
                    creative: 1
                }
            }
        ]
    },

    // BLOQUE 4 - Toma de decisiones
    {
        id: 16,
        question: 'Debes tomar una decisión importante con poco tiempo.',
        options: [
            {
                text: 'Analizo rápidamente la información disponible.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Confío en mi experiencia práctica.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Consulto diferentes perspectivas.',
                scores: {
                    social: 1
                }
            },
            {
                text: 'Tomo la iniciativa y decido.',
                scores: {
                    leadership: 1
                }
            }
        ]
    },
    {
        id: 17,
        question: 'Cuando varias opciones parecen buenas:',
        options: [
            {
                text: 'Comparo ventajas y desventajas.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Busco más información antes de elegir.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Elijo la que parece más novedosa.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Elijo la que permita avanzar más rápido.',
                scores: {
                    practical: 1
                }
            }
        ]
    },
    {
        id: 18,
        question: 'Si surge una oportunidad inesperada:',
        options: [
            {
                text: 'Evalúo cuidadosamente los riesgos.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Investigo más antes de decidir.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Me entusiasma explorar algo diferente.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Actúo para aprovecharla.',
                scores: {
                    leadership: 1
                }
            }
        ]
    },
    {
        id: 19,
        question: 'Cuando debes priorizar tareas:',
        options: [
            {
                text: 'Organizo a las personas involucradas.',
                scores: {
                    leadership: 1
                }
            },
            {
                text: 'Analizo cuáles generan mayor impacto.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Busco herramientas para optimizar el proceso.',
                scores: {
                    technological: 1
                }
            },
            {
                text: 'Me concentro en completar una por una.',
                scores: {
                    practical: 1
                }
            }
        ]
    },
    {
        id: 20,
        question: 'Ante un desafío importante:',
        options: [
            {
                text: 'Intento comprenderlo a fondo.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Busco una estrategia lógica.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Reúno personas para afrontarlo juntos.',
                scores: {
                    social: 1
                }
            },
            {
                text: 'Tomo el control de la situación.',
                scores: {
                    leadership: 1
                }
            }
        ]
    },

    // BLOQUE 5 - Intereses y motivaciones
    {
        id: 21,
        question: '¿Qué te resultaría más satisfactorio?',
        options: [
            {
                text: 'Resolver problemas complejos.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Ayudar a otras personas.',
                scores: {
                    social: 1
                }
            },
            {
                text: 'Crear algo nuevo.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Lograr que un proyecto avance con éxito.',
                scores: {
                    leadership: 1
                }
            }
        ]
    },
    {
        id: 22,
        question: 'Si tuvieras que dedicar varias horas a una actividad:',
        options: [
            {
                text: 'Entender cómo funciona algo en profundidad.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Construir o mejorar algo tangible.',
                scores: {
                    practical: 1
                }
            },
            {
                text: 'Diseñar nuevas ideas o enfoques.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Encontrar maneras de hacer las cosas más eficientes.',
                scores: {
                    technological: 1
                }
            }
        ]
    },
    {
        id: 23,
        question: '¿Qué suele llamarte más la atención?',
        options: [
            {
                text: 'Cómo funcionan las cosas.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Cómo podrían mejorarse.',
                scores: {
                    technological: 1
                }
            },
            {
                text: 'Cómo podrían verse o expresarse de forma distinta.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Cómo impactan a las personas.',
                scores: {
                    social: 1
                }
            }
        ]
    },
    {
        id: 24,
        question: '¿Qué reconocimiento valorarías más?',
        options: [
            {
                text: 'Haber encontrado una solución inteligente.',
                scores: {
                    analytical: 1
                }
            },
            {
                text: 'Haber liderado un proyecto exitoso.',
                scores: {
                    leadership: 1
                }
            },
            {
                text: 'Haber ayudado significativamente a otros.',
                scores: {
                    social: 1
                }
            },
            {
                text: 'Haber creado algo original.',
                scores: {
                    creative: 1
                }
            }
        ]
    },
    {
        id: 25,
        question: 'Si comienzas un proyecto desde cero, ¿qué te entusiasma más?',
        options: [
            {
                text: 'Descubrir información y aprender durante el proceso.',
                scores: {
                    investigative: 1
                }
            },
            {
                text: 'Diseñar una idea diferente.',
                scores: {
                    creative: 1
                }
            },
            {
                text: 'Organizar recursos y personas para hacerlo realidad.',
                scores: {
                    leadership: 1
                }
            },
            {
                text: 'Construir y ver resultados concretos.',
                scores: {
                    practical: 1
                }
            }
        ]
    }
];