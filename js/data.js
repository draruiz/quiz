/* =================================================================
   DATOS — Perfiles terapéuticos y banco de preguntas
   Definidos como constantes globales que app.js consume.
   ================================================================= */
"use strict";

/* ---------------------------------------------------------------
   1. DATOS DE PERFILES
   Cada perfil tiene: título, etiqueta corta (para gráfico/etiquetas),
   color (solo para visualización de datos), descripción, fortaleza,
   siguiente nivel y la frase con la que el paciente lo describiría.
   Estos códigos (SAFE, CLEAR, DEEP, CHANGE, CALM) son internos:
   NUNCA se muestran al participante.
   --------------------------------------------------------------- */
const PROFILES = {
  SAFE: {
    label: "Seguridad",
    title: "Contigo me siento seguro",
    color: "#7C9473",
    description: `Tu mayor fortaleza está en crear un espacio donde el paciente siente que puede hablar sin miedo. Probablemente tus pacientes perciben cercanía, humanidad y comprensión. Contigo, muchas personas pueden bajar la guardia y empezar a decir cosas que quizás no han podido decir en otros lugares.`,
    fortaleza: `Tu capacidad para generar confianza es una base muy poderosa para la continuidad del proceso. En casos de ruptura, vergüenza, dependencia emocional o vínculos confusos, esta experiencia puede hacer que el paciente quiera regresar porque se siente visto y no juzgado.`,
    siguienteNivel: `Tu crecimiento consiste en usar esa seguridad como punto de partida para dar más dirección, señalar patrones y ayudar al paciente a moverse hacia el cambio. No se trata de ser menos cálido, sino de usar esa calidez para avanzar.`,
    frase: `Contigo siento que puedo hablar de esto sin sentirme juzgado.`
  },
  CLEAR: {
    label: "Claridad",
    title: "Contigo todo empieza a tener sentido",
    color: "#6F8599",
    description: `Tu mayor fortaleza está en ayudar al paciente a ordenar lo que le pasa. Tienes facilidad para convertir el caos emocional en algo más claro. Probablemente tus pacientes salen de sesión entendiendo mejor su patrón, sus reacciones y el ciclo en el que están atrapados.`,
    fortaleza: `Esta competencia es muy valiosa en pacientes que llegan confundidos, rumiando, interpretando señales o mezclando hechos con fantasías. Tú les ayudas a ver el mapa.`,
    siguienteNivel: `Tu crecimiento consiste en cuidar que la claridad no reemplace la emoción. A veces el paciente no solo necesita entender: también necesita sentirse acompañado, regulado y emocionalmente sostenido.`,
    frase: `Contigo por fin entiendo qué me está pasando.`
  },
  DEEP: {
    label: "Profundidad",
    title: "Contigo descubro cosas de mí que nunca había visto",
    color: "#9C7A8B",
    description: `Tu mayor fortaleza está en mirar más allá de lo evidente. No te quedas solo con el síntoma, la conducta o la historia superficial. Tiendes a buscar qué herida, necesidad, patrón o experiencia previa está sosteniendo lo que el paciente vive hoy.`,
    fortaleza: `Esta capacidad puede generar sesiones profundamente significativas. Muchos pacientes recuerdan a los terapeutas que les ayudaron a ver algo de sí mismos que nunca habían podido nombrar.`,
    siguienteNivel: `Tu crecimiento consiste en convertir esa profundidad en avances visibles. Comprender es muy valioso, pero el paciente también necesita sentir que esa comprensión empieza a traducirse en decisiones, límites y cambios concretos.`,
    frase: `Contigo vi algo de mí que nunca había visto.`
  },
  CHANGE: {
    label: "Cambio",
    title: "Contigo empiezo a cambiar",
    color: "#C9A463",
    description: `Tu mayor fortaleza está en mover al paciente hacia la acción. No te quedas solamente en escuchar o analizar. Tienes facilidad para señalar patrones, invitar a decisiones y ayudar a la persona a hacer algo diferente.`,
    fortaleza: `Esta competencia es clave en pacientes que entienden todo pero siguen atrapados en el mismo ciclo. Tú puedes ayudarles a pasar del discurso al movimiento.`,
    siguienteNivel: `Tu crecimiento consiste en cuidar el ritmo emocional del paciente. El cambio necesita dirección, pero también necesita seguridad. A veces, antes de confrontar o activar, el paciente necesita sentirse más comprendido o regulado.`,
    frase: `Contigo no solo entiendo; también empiezo a hacer algo diferente.`
  },
  CALM: {
    label: "Calma",
    title: "Contigo vuelvo a sentir calma",
    color: "#A9C0BE",
    description: `Tu mayor fortaleza está en transmitir estabilidad. Probablemente tus pacientes sienten que contigo pueden bajar la intensidad, respirar, ordenar su sistema emocional y salir de sesión más tranquilos de lo que llegaron.`,
    fortaleza: `Esta experiencia es especialmente importante en pacientes con ansiedad, urgencia de escribir, rumiación, miedo al abandono o desregulación emocional. Tu presencia ayuda a que el paciente vuelva al centro.`,
    siguienteNivel: `Tu crecimiento consiste en hacer más visible tu calidez, tu dirección y tu capacidad de mover el proceso. Una presencia muy calmada puede ser muy sanadora, pero también necesita acompañarse de claridad y avance.`,
    frase: `Contigo siento que puedo calmarme y volver a mí.`
  }
};
const PROFILE_ORDER = ["SAFE","CLEAR","DEEP","CHANGE","CALM"];

/* ---------------------------------------------------------------
   2. BANCO DE PREGUNTAS (40 escenas clínicas, 5 opciones cada una)
   --------------------------------------------------------------- */
const QUESTIONS = [
  { id:1, scene:`María llega diciendo: "Hoy él volvió a ver mis historias y llevo todo el día pensando qué significa."`, options:[
    {text:`Primero intento que se sienta comprendida, porque para ella eso realmente se siente importante.`, profile:"SAFE"},
    {text:`La ayudo a separar lo que pasó de todo lo que está imaginando sobre eso.`, profile:"CLEAR"},
    {text:`Empiezo a explorar por qué necesita tanto encontrar un significado en cada movimiento de él.`, profile:"DEEP"},
    {text:`La ayudo a pensar qué puede hacer hoy para no seguir dependiendo de esa señal.`, profile:"CHANGE"},
    {text:`Primero bajo un poco la ansiedad para que pueda pensar con más claridad.`, profile:"CALM"}
  ]},
  { id:2, scene:`María lleva media sesión hablando de su expareja y casi nada de ella.`, options:[
    {text:`Le hago notar con cuidado que hemos hablado mucho de él y muy poco de lo que le pasa a ella.`, profile:"CLEAR"},
    {text:`La dejo sentirse escuchada antes de intentar mover la conversación.`, profile:"SAFE"},
    {text:`Me pregunto qué parte de su historia sigue tan atada a esa relación.`, profile:"DEEP"},
    {text:`La invito a empezar a recuperar espacio en su vida para ella, no para él.`, profile:"CHANGE"},
    {text:`Observo si está demasiado activada emocionalmente antes de cambiar el foco.`, profile:"CALM"}
  ]},
  { id:3, scene:`La paciente pregunta: "¿Tú crees que él todavía me quiere?"`, options:[
    {text:`Exploro qué siente ella cuando necesita saber eso.`, profile:"SAFE"},
    {text:`La ayudo a distinguir entre lo que sabe, lo que supone y lo que desea.`, profile:"CLEAR"},
    {text:`Le pregunto qué representa para ella que él todavía la quiera.`, profile:"DEEP"},
    {text:`La llevo a pensar qué decisión necesita tomar aunque no tenga esa respuesta.`, profile:"CHANGE"},
    {text:`Primero contengo la angustia que le produce no tener certeza.`, profile:"CALM"}
  ]},
  { id:4, scene:`Una paciente dice: "Sé que no me conviene, pero no puedo dejar de pensar en él."`, options:[
    {text:`Valido lo difícil que es soltar a alguien con quien hubo apego.`, profile:"SAFE"},
    {text:`La ayudo a ordenar la diferencia entre saber algo y poder sostenerlo emocionalmente.`, profile:"CLEAR"},
    {text:`Exploro qué necesidad emocional sigue intentando resolver a través de él.`, profile:"DEEP"},
    {text:`Busco con ella una acción concreta para empezar a romper el ciclo.`, profile:"CHANGE"},
    {text:`Primero intento bajar la intensidad emocional para que no se sienta atrapada.`, profile:"CALM"}
  ]},
  { id:5, scene:`La paciente dice: "No pude evitar escribirle otra vez."`, options:[
    {text:`Exploro qué estaba sintiendo justo antes de escribirle.`, profile:"SAFE"},
    {text:`Reconstruimos paso a paso qué pasó antes, durante y después de escribirle.`, profile:"CLEAR"},
    {text:`Busco qué necesidad intentó calmar al contactarlo.`, profile:"DEEP"},
    {text:`Trabajamos una alternativa concreta para la próxima vez que aparezca la urgencia.`, profile:"CHANGE"},
    {text:`La ayudo a regular la culpa o la ansiedad antes de analizarlo.`, profile:"CALM"}
  ]},
  { id:6, scene:`Una paciente revisa varias veces al día si su ex vio sus historias.`, options:[
    {text:`La ayudo a entender que esa conducta tiene sentido dentro de su angustia.`, profile:"SAFE"},
    {text:`Le muestro cómo esa revisión alimenta el ciclo de ansiedad.`, profile:"CLEAR"},
    {text:`Exploro qué busca sentir cada vez que revisa.`, profile:"DEEP"},
    {text:`Propongo un plan gradual para disminuir la verificación.`, profile:"CHANGE"},
    {text:`Trabajo primero en bajar la urgencia física de revisar.`, profile:"CALM"}
  ]},
  { id:7, scene:`Una paciente dice: "No quiero bloquearlo porque siento que ahí sí se acaba todo."`, options:[
    {text:`Valido que para ella bloquearlo se siente como una pérdida real.`, profile:"SAFE"},
    {text:`La ayudo a diferenciar cerrar un acceso de borrar lo vivido.`, profile:"CLEAR"},
    {text:`Exploro qué fantasía se mantiene viva al no bloquearlo.`, profile:"DEEP"},
    {text:`La invito a pensar qué límite pequeño sí podría sostener esta semana.`, profile:"CHANGE"},
    {text:`Primero trabajo el miedo y la activación que le produce imaginar ese límite.`, profile:"CALM"}
  ]},
  { id:8, scene:`Una paciente idealiza a su ex y dice que nadie será como él.`, options:[
    {text:`La escucho sin atacar esa idealización de entrada.`, profile:"SAFE"},
    {text:`La ayudo a mirar la relación completa, no solo los momentos buenos.`, profile:"CLEAR"},
    {text:`Exploro qué parte de ella necesita sostener esa imagen ideal.`, profile:"DEEP"},
    {text:`La invito a reconectar con su vida actual en vez de seguir comparando.`, profile:"CHANGE"},
    {text:`Bajo la intensidad del duelo antes de cuestionar esa imagen.`, profile:"CALM"}
  ]},
  { id:9, scene:`Una paciente con apego ansioso dice: "Si no me responde rápido, siento que ya no le importo."`, options:[
    {text:`Valido lo angustiante que se siente esa espera.`, profile:"SAFE"},
    {text:`La ayudo a separar la demora en responder del significado que ella le da.`, profile:"CLEAR"},
    {text:`Exploro de dónde viene esa asociación entre demora y abandono.`, profile:"DEEP"},
    {text:`Trabajamos una respuesta diferente para cuando aparezca esa ansiedad.`, profile:"CHANGE"},
    {text:`Le enseño a bajar la activación antes de escribir impulsivamente.`, profile:"CALM"}
  ]},
  { id:10, scene:`Una paciente revisa el celular cada pocos minutos esperando respuesta.`, options:[
    {text:`Primero intento que no se sienta juzgada por hacerlo.`, profile:"SAFE"},
    {text:`Le muestro cómo funciona el ciclo ansiedad-revisión-alivio temporal.`, profile:"CLEAR"},
    {text:`Exploro qué vacío emocional intenta calmar con esa respuesta.`, profile:"DEEP"},
    {text:`Diseñamos un plan para espaciar las revisiones.`, profile:"CHANGE"},
    {text:`Trabajo con ella cómo tolerar la incomodidad corporal de esperar.`, profile:"CALM"}
  ]},
  { id:11, scene:`Una paciente dice: "Prefiero estar mal con él que estar sola."`, options:[
    {text:`Valido el miedo profundo que puede haber detrás de quedarse sola.`, profile:"SAFE"},
    {text:`La ayudo a ordenar el costo emocional de quedarse versus irse.`, profile:"CLEAR"},
    {text:`Exploro qué historia hizo que la soledad se sintiera tan amenazante.`, profile:"DEEP"},
    {text:`La ayudo a construir pequeños actos de independencia emocional.`, profile:"CHANGE"},
    {text:`Trabajo primero en que pueda sentirse segura estando consigo misma.`, profile:"CALM"}
  ]},
  { id:12, scene:`Una paciente cambia todos sus planes para adaptarse a su pareja.`, options:[
    {text:`La ayudo a sentirse comprendida antes de hablar de límites.`, profile:"SAFE"},
    {text:`Le muestro cómo va desapareciendo de su propia vida.`, profile:"CLEAR"},
    {text:`Exploro qué miedo aparece cuando piensa en priorizarse.`, profile:"DEEP"},
    {text:`La invito a elegir un plan propio que no va a cancelar esta semana.`, profile:"CHANGE"},
    {text:`Trabajo la ansiedad que aparece cuando no complace al otro.`, profile:"CALM"}
  ]},
  { id:13, scene:`Una paciente dice: "Si yo fuera más tranquila, tal vez él no se alejaría."`, options:[
    {text:`Valido lo doloroso que es sentir que debe cambiar para ser amada.`, profile:"SAFE"},
    {text:`La ayudo a revisar qué parte es responsabilidad de ella y qué parte no.`, profile:"CLEAR"},
    {text:`Exploro por qué tiende a culparse cuando el otro se distancia.`, profile:"DEEP"},
    {text:`La invito a practicar expresar una necesidad sin disculparse por tenerla.`, profile:"CHANGE"},
    {text:`Primero bajo la culpa para que pueda mirar la situación con más calma.`, profile:"CALM"}
  ]},
  { id:14, scene:`Una paciente siente culpa cada vez que pone límites.`, options:[
    {text:`Le hago sentir que su culpa no la hace mala persona.`, profile:"SAFE"},
    {text:`La ayudo a diferenciar culpa de responsabilidad real.`, profile:"CLEAR"},
    {text:`Exploro dónde aprendió que poner límites lastima a los demás.`, profile:"DEEP"},
    {text:`Trabajamos un límite pequeño y realista para practicar.`, profile:"CHANGE"},
    {text:`La ayudo a tolerar la incomodidad que aparece después de poner un límite.`, profile:"CALM"}
  ]},
  { id:15, scene:`Una paciente dice: "Yo sé que merezco más, pero cuando él aparece se me olvida todo."`, options:[
    {text:`Valido lo difícil que es sostenerse cuando el apego se activa.`, profile:"SAFE"},
    {text:`La ayudo a identificar qué pasa antes, durante y después de que él aparece.`, profile:"CLEAR"},
    {text:`Exploro qué parte de ella sigue esperando ser elegida por él.`, profile:"DEEP"},
    {text:`Creamos un plan para esos momentos específicos de recaída.`, profile:"CHANGE"},
    {text:`Trabajo herramientas para bajar la activación cuando él reaparece.`, profile:"CALM"}
  ]},
  { id:16, scene:`Una paciente dice que sin esa relación no sabe quién es.`, options:[
    {text:`La acompaño desde la comprensión del vacío que siente.`, profile:"SAFE"},
    {text:`La ayudo a ordenar qué partes de su identidad quedaron absorbidas por la relación.`, profile:"CLEAR"},
    {text:`Exploro cuándo empezó a definirse a través de los vínculos.`, profile:"DEEP"},
    {text:`La invito a recuperar actividades, decisiones y espacios propios.`, profile:"CHANGE"},
    {text:`Trabajo en que pueda sentirse estable sin depender de la presencia del otro.`, profile:"CALM"}
  ]},
  { id:17, scene:`Una paciente sale con alguien que desaparece varios días y vuelve como si nada.`, options:[
    {text:`Valido la confusión que produce esa intermitencia.`, profile:"SAFE"},
    {text:`La ayudo a ver el patrón de aparición y desaparición.`, profile:"CLEAR"},
    {text:`Exploro por qué esa dinámica le resulta tan difícil de soltar.`, profile:"DEEP"},
    {text:`La ayudo a definir qué va a hacer la próxima vez que desaparezca.`, profile:"CHANGE"},
    {text:`Primero trabajo la ansiedad que se activa durante esos silencios.`, profile:"CALM"}
  ]},
  { id:18, scene:`Una paciente dice: "Cuando todo va bien, él se aleja."`, options:[
    {text:`La ayudo a sentirse acompañada en la frustración que eso le genera.`, profile:"SAFE"},
    {text:`Organizamos juntas el ciclo que se repite en la relación.`, profile:"CLEAR"},
    {text:`Exploro qué le pasa a ella cuando el vínculo se vuelve incierto.`, profile:"DEEP"},
    {text:`La invito a dejar de perseguir claridad donde la otra persona evita darla.`, profile:"CHANGE"},
    {text:`Primero la ayudo a recuperar estabilidad frente a la incertidumbre.`, profile:"CALM"}
  ]},
  { id:19, scene:`Una paciente tiene miedo de hablar de la relación porque él se puede alejar.`, options:[
    {text:`Valido que para ella hablar se sienta riesgoso.`, profile:"SAFE"},
    {text:`La ayudo a ordenar qué necesita decir y qué teme que pase.`, profile:"CLEAR"},
    {text:`Exploro de dónde viene el miedo a expresar necesidades.`, profile:"DEEP"},
    {text:`Practicamos cómo expresar una necesidad de forma clara y firme.`, profile:"CHANGE"},
    {text:`Trabajo la regulación antes de tener conversaciones difíciles.`, profile:"CALM"}
  ]},
  { id:20, scene:`Una paciente interpreta cada mensaje como señal de amor o rechazo.`, options:[
    {text:`La ayudo a no sentirse ridícula por estar tan pendiente.`, profile:"SAFE"},
    {text:`Le muestro cómo está convirtiendo cada mensaje en una prueba emocional.`, profile:"CLEAR"},
    {text:`Exploro qué necesidad de seguridad está buscando en esos mensajes.`, profile:"DEEP"},
    {text:`Trabajamos cómo responder sin reaccionar a cada señal.`, profile:"CHANGE"},
    {text:`La ayudo a calmar el cuerpo antes de revisar o responder.`, profile:"CALM"}
  ]},
  { id:21, scene:`Una paciente lleva cuatro años siendo la amante y dice: "Esta vez sí me va a elegir."`, options:[
    {text:`Valido la esperanza que sigue sosteniendo, sin ridiculizarla.`, profile:"SAFE"},
    {text:`La ayudo a mirar el patrón de promesas y acciones reales.`, profile:"CLEAR"},
    {text:`Exploro qué significa para ella ser finalmente elegida.`, profile:"DEEP"},
    {text:`La invito a pensar cuánto más está dispuesta a esperar y qué necesita hacer por ella.`, profile:"CHANGE"},
    {text:`Trabajo la ansiedad y el miedo que aparecen cuando imagina soltar esa esperanza.`, profile:"CALM"}
  ]},
  { id:22, scene:`Una paciente dice: "No tengo derecho a pedir más porque yo sabía que él tenía otra vida."`, options:[
    {text:`La ayudo a sentirse menos avergonzada por lo que está viviendo.`, profile:"SAFE"},
    {text:`Le ayudo a diferenciar responsabilidad, necesidad y resignación.`, profile:"CLEAR"},
    {text:`Exploro por qué se coloca en un lugar donde sus necesidades parecen no importar.`, profile:"DEEP"},
    {text:`La invito a reconocer qué necesita y qué decisión puede tomar con eso.`, profile:"CHANGE"},
    {text:`Primero contengo la vergüenza y la angustia.`, profile:"CALM"}
  ]},
  { id:23, scene:`Una paciente vive pendiente de cuándo él puede verla, según su disponibilidad familiar.`, options:[
    {text:`Valido lo doloroso que es vivir esperando espacios prestados.`, profile:"SAFE"},
    {text:`La ayudo a ver cómo su vida se organiza alrededor de la disponibilidad de él.`, profile:"CLEAR"},
    {text:`Exploro qué la mantiene disponible para una relación incompleta.`, profile:"DEEP"},
    {text:`La invito a recuperar control sobre su agenda y sus decisiones.`, profile:"CHANGE"},
    {text:`Trabajo la ansiedad que aparece cuando no está disponible para él.`, profile:"CALM"}
  ]},
  { id:24, scene:`Una paciente dice que cada pequeña muestra de cariño le devuelve toda la esperanza.`, options:[
    {text:`La ayudo a comprender por qué esa muestra se siente tan poderosa.`, profile:"SAFE"},
    {text:`Le muestro cómo pequeños gestos reactivan un ciclo grande de espera.`, profile:"CLEAR"},
    {text:`Exploro qué carencia emocional queda temporalmente calmada con esos gestos.`, profile:"DEEP"},
    {text:`La ayudo a crear criterios más claros para no vivir solo de señales pequeñas.`, profile:"CHANGE"},
    {text:`Primero trabajo la intensidad emocional que se dispara con esas señales.`, profile:"CALM"}
  ]},
  { id:25, scene:`Una paciente dice: "Sé que nunca va a ser una relación completa, pero no puedo perderlo."`, options:[
    {text:`Valido que incluso una relación incompleta puede doler mucho al soltarla.`, profile:"SAFE"},
    {text:`La ayudo a ordenar qué recibe, qué no recibe y qué le cuesta aceptar.`, profile:"CLEAR"},
    {text:`Exploro qué parte de ella cree que eso es lo máximo que puede tener.`, profile:"DEEP"},
    {text:`La invito a definir qué sería empezar a elegirse a ella.`, profile:"CHANGE"},
    {text:`Trabajo primero el miedo a la pérdida para que pueda pensar con más estabilidad.`, profile:"CALM"}
  ]},
  { id:26, scene:`Una paciente entiende perfectamente sus patrones, pero sigue haciendo lo mismo.`, options:[
    {text:`Me aseguro de que no se sienta juzgada por no poder cambiar todavía.`, profile:"SAFE"},
    {text:`Revisamos qué parte del proceso está quedando solo en comprensión.`, profile:"CLEAR"},
    {text:`Exploro qué conflicto interno hace que entender no sea suficiente.`, profile:"DEEP"},
    {text:`La invito a comprometerse con una acción específica antes de la próxima sesión.`, profile:"CHANGE"},
    {text:`Evalúo si la ansiedad está interfiriendo con su capacidad de actuar.`, profile:"CALM"}
  ]},
  { id:27, scene:`Una paciente no hizo ninguna de las tareas acordadas.`, options:[
    {text:`Exploro con empatía qué pasó, sin hacerla sentir regañada.`, profile:"SAFE"},
    {text:`Revisamos si la tarea era clara, realista y adecuada.`, profile:"CLEAR"},
    {text:`Exploro qué apareció internamente cuando intentó hacerla.`, profile:"DEEP"},
    {text:`Ajustamos la tarea y definimos un paso más pequeño y concreto.`, profile:"CHANGE"},
    {text:`Trabajo la culpa o la activación que le genera no haber cumplido.`, profile:"CALM"}
  ]},
  { id:28, scene:`Una paciente vuelve siempre al mismo tema y evita mirar otras áreas.`, options:[
    {text:`Respeto su ritmo y sigo fortaleciendo la seguridad.`, profile:"SAFE"},
    {text:`Le muestro con cuidado que estamos regresando al mismo punto.`, profile:"CLEAR"},
    {text:`Exploro qué función cumple quedarse en ese tema.`, profile:"DEEP"},
    {text:`La invito a abrir una conversación nueva que la acerque al cambio.`, profile:"CHANGE"},
    {text:`Observo si salir de ese tema le genera demasiada ansiedad.`, profile:"CALM"}
  ]},
  { id:29, scene:`Una paciente dice: "Dime exactamente qué tengo que hacer."`, options:[
    {text:`Valido que se sienta tan perdida que quiera una respuesta externa.`, profile:"SAFE"},
    {text:`La ayudo a ordenar las opciones y sus posibles consecuencias.`, profile:"CLEAR"},
    {text:`Exploro por qué le cuesta confiar en su propio criterio.`, profile:"DEEP"},
    {text:`La ayudo a tomar una decisión activa sin depender completamente de mí.`, profile:"CHANGE"},
    {text:`Primero bajo la ansiedad que la lleva a buscar una respuesta inmediata.`, profile:"CALM"}
  ]},
  { id:30, scene:`Una paciente abandona las estrategias cuando aparece ansiedad.`, options:[
    {text:`La ayudo a entender que no es falta de voluntad, sino dificultad para sostener el malestar.`, profile:"SAFE"},
    {text:`Revisamos en qué momento exacto deja de aplicar la estrategia.`, profile:"CLEAR"},
    {text:`Exploro qué miedo profundo se activa cuando intenta cambiar.`, profile:"DEEP"},
    {text:`Creamos una estrategia más pequeña que pueda sostener aun con ansiedad.`, profile:"CHANGE"},
    {text:`Fortalezco primero herramientas para calmar el cuerpo.`, profile:"CALM"}
  ]},
  { id:31, scene:`Una paciente dice: "La terapia me ayuda, pero siento que sigo igual."`, options:[
    {text:`Valido su frustración y agradezco que lo diga con honestidad.`, profile:"SAFE"},
    {text:`Revisamos juntas avances, objetivos y qué falta trabajar.`, profile:"CLEAR"},
    {text:`Exploro qué esperaba que cambiara y qué significado tiene sentir que no avanza.`, profile:"DEEP"},
    {text:`La invito a identificar qué necesita hacer distinto fuera de sesión.`, profile:"CHANGE"},
    {text:`Contengo la frustración para que no abandone el proceso desde la desesperanza.`, profile:"CALM"}
  ]},
  { id:32, scene:`Una paciente llega llorando y dice que no puede más.`, options:[
    {text:`Primero le hago sentir que no tiene que sostener todo sola.`, profile:"SAFE"},
    {text:`Cuando baja un poco la intensidad, ordeno con ella qué pasó y qué necesita.`, profile:"CLEAR"},
    {text:`Exploro qué dolor más profundo se activó en ese momento.`, profile:"DEEP"},
    {text:`Más adelante, buscamos un primer paso para cuidar de sí misma.`, profile:"CHANGE"},
    {text:`Primero la ayudo a respirar, bajar la activación y sentirse segura en el momento.`, profile:"CALM"}
  ]},
  { id:33, scene:`Una paciente se queda callada y dice: "No sé qué decir hoy."`, options:[
    {text:`Le hago saber que no tiene que llenar el espacio ni hacerlo perfecto.`, profile:"SAFE"},
    {text:`Le propongo revisar juntas qué ha pasado desde la última sesión.`, profile:"CLEAR"},
    {text:`Exploro qué puede estar diciendo ese silencio.`, profile:"DEEP"},
    {text:`La invito suavemente a elegir un tema pequeño por donde empezar.`, profile:"CHANGE"},
    {text:`Sostengo el silencio con calma para que no se sienta presionada.`, profile:"CALM"}
  ]},
  { id:34, scene:`Una paciente se molesta cuando le señalas un patrón.`, options:[
    {text:`Primero cuido que no se sienta atacada ni juzgada.`, profile:"SAFE"},
    {text:`Aclaro qué quise decir y vuelvo a ordenar la idea.`, profile:"CLEAR"},
    {text:`Exploro qué parte de lo que dije tocó algo sensible.`, profile:"DEEP"},
    {text:`Mantengo el punto con respeto si creo que es importante para su proceso.`, profile:"CHANGE"},
    {text:`Bajo la tensión de la sesión antes de seguir profundizando.`, profile:"CALM"}
  ]},
  { id:35, scene:`Una paciente dice: "Siento que usted no entiende lo que yo estoy viviendo."`, options:[
    {text:`Me detengo y le pido que me ayude a entender mejor su experiencia.`, profile:"SAFE"},
    {text:`Reviso con ella en qué momento sintió que perdimos el rumbo.`, profile:"CLEAR"},
    {text:`Exploro qué necesita que yo entienda que todavía no he visto.`, profile:"DEEP"},
    {text:`Uso ese momento para ajustar la forma en que estamos trabajando.`, profile:"CHANGE"},
    {text:`Mantengo una presencia tranquila para que pueda decirlo sin miedo.`, profile:"CALM"}
  ]},
  { id:36, scene:`Una paciente quiere abandonar terapia porque siente que hablar de esto le duele mucho.`, options:[
    {text:`Valido que remover ciertas cosas puede sentirse muy doloroso.`, profile:"SAFE"},
    {text:`Le ayudo a entender por qué el proceso puede sentirse difícil en ciertos momentos.`, profile:"CLEAR"},
    {text:`Exploro qué dolor se está abriendo y por qué aparece ahora.`, profile:"DEEP"},
    {text:`La invito a no abandonar impulsivamente y a pensar juntas un ajuste posible.`, profile:"CHANGE"},
    {text:`Primero trabajo en que se sienta más estable antes de decidir.`, profile:"CALM"}
  ]},
  { id:37, scene:`Una paciente dice: "No quiero hablar de mí, solo quiero entender por qué él hizo esto."`, options:[
    {text:`Valido que quiera encontrar una explicación para aliviar el dolor.`, profile:"SAFE"},
    {text:`Le muestro cómo buscar respuestas sobre él puede alejarla de sí misma.`, profile:"CLEAR"},
    {text:`Exploro qué le resulta tan difícil mirar de sí misma en esta historia.`, profile:"DEEP"},
    {text:`La invito a traer la atención a lo que ella necesita hacer ahora.`, profile:"CHANGE"},
    {text:`Primero contengo la ansiedad que la lleva a buscar respuestas afuera.`, profile:"CALM"}
  ]},
  { id:38, scene:`Una paciente dice: "Si él me escribiera, yo volvería a caer."`, options:[
    {text:`Valido que una recaída pueda sentirse muy posible cuando todavía hay apego.`, profile:"SAFE"},
    {text:`Analizamos qué señales suelen aparecer antes de recaer.`, profile:"CLEAR"},
    {text:`Exploro qué parte de ella sigue esperando esa oportunidad.`, profile:"DEEP"},
    {text:`Diseñamos un plan claro para responder si él aparece.`, profile:"CHANGE"},
    {text:`Trabajamos cómo calmar la activación si recibe ese mensaje.`, profile:"CALM"}
  ]},
  { id:39, scene:`Una paciente dice: "Me da vergüenza seguir hablando de lo mismo."`, options:[
    {text:`Le hago saber que no tiene que avergonzarse de su proceso.`, profile:"SAFE"},
    {text:`Le ayudo a mirar qué hemos entendido y qué sigue pendiente.`, profile:"CLEAR"},
    {text:`Exploro por qué se juzga tanto por no avanzar más rápido.`, profile:"DEEP"},
    {text:`La invito a transformar esa vergüenza en un paso concreto.`, profile:"CHANGE"},
    {text:`Primero bajo la carga emocional de la vergüenza.`, profile:"CALM"}
  ]},
  { id:40, scene:`Al terminar una sesión con una paciente atrapada en una relación dañina, ¿qué te hace sentir que la sesión fue útil?`, options:[
    {text:`Que se haya sentido acompañada y menos sola.`, profile:"SAFE"},
    {text:`Que haya entendido mejor el ciclo en el que está.`, profile:"CLEAR"},
    {text:`Que haya descubierto algo importante sobre sí misma.`, profile:"DEEP"},
    {text:`Que haya salido con una acción concreta para cuidarse.`, profile:"CHANGE"},
    {text:`Que haya terminado más tranquila y estable.`, profile:"CALM"}
  ]}
];
