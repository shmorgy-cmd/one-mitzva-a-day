/**
 * mitzvot-es.js — the everyday mitzvot (mitzvot.js) in Spanish, keyed by the same ids,
 * plus the profile notes (MITZVA_EXTRAS, personalize.js) and the theme names.
 * Loaded only in Spanish (i18n.js); mitzvot.js and personalize.js swap the text in.
 * Spellings follow the rest of the Spanish app (Shabat, Shemá, tefilín, berajá).
 * Like the English, the content should be reviewed by a rabbi.
 */
var MITZVOT_ES = {};
function MZ(id, title, subtitle, intro, steps, inspiration) {
  MITZVOT_ES[id] = { title, subtitle, intro, steps, inspiration };
}

MZ("modeh-ani", "Modé Aní",
  "Las primeras palabras del día, dichas apenas abres los ojos",
  "Antes de poner los pies en el piso, antes de lavarte o incluso de despertarte del todo — Modé Aní está pensado para ser lo primero que sale de tu boca. No contiene el nombre de Dios, y justamente por eso se puede decir de inmediato, incluso con las manos sin lavar, antes que cualquier otra cosa.",
  ["Las palabras están abajo, en hebreo con su traducción — pasa el cursor o toca el hebreo para verlo en letras latinas.",
   "Se dice acostado en la cama, apenas te despiertas, antes de levantarte.",
   "No hace falta ninguna postura ni preparación especial — está pensado para ser inmediato y espontáneo.",
   "Las mujeres dicen «Modá aní»."],
  "Fíjate en lo que no dice: nada sobre el día que viene, nada de planes ni preocupaciones. Solo gratitud por haberte despertado. Pase lo que pase hoy, el día empieza desde un «gracias» — pruébalo mañana a la mañana, antes de agarrar el celular.");

MZ("netilat-yadayim", "Netilat yadáyim (lavado de manos de la mañana)",
  "Lavar el sueño antes de tocar el día",
  "Poco después de despertarse, las manos se lavan ritualmente con un vaso — no por higiene (aunque no hace daño), sino como una transición formal: salir del estado inconsciente e indefinido del sueño y entrar en un día con intención.",
  ["Con un vaso, se vuelca agua sobre la mano derecha, luego sobre la izquierda, alternando — la costumbre más común es tres veces en cada mano, aunque algunas comunidades lo hacen dos.",
   "La berajá «al netilat yadáyim» se dice después de secarse las manos (algunos la dicen justo después de lavarlas, antes de secarlas — las costumbres varían).",
   "Este mismo lavado de manos (sin la berajá, si no es el de la mañana) se hace también antes de comer pan, por la misma razón: una pequeña pausa deliberada antes de algo significativo."],
  "En el pensamiento judío, el sueño se describe como una pequeña retirada del alma — al despertar, en cierto sentido, eres hecho de nuevo. Lavarse las manos apenas te levantas es un pequeño ritual físico para un acontecimiento interior real: la versión de ti de hoy todavía no hizo nada. Es un comienzo limpio, literalmente en tus manos.");

MZ("shoes", "Al vestirse: primero el zapato derecho, primero se ata el izquierdo",
  "Un orden pequeño y preciso que casi nadie piensa en preguntar",
  "La ley judía indica un orden para ponerse los zapatos — una costumbre pequeña y fácil de aprender que sorprende a mucha gente la primera vez que la escucha.",
  ["Ponte primero el zapato derecho, pero todavía no lo ates.",
   "Ponte el zapato izquierdo y átalo.",
   "Después vuelve y ata el zapato derecho.",
   "(Con la ropa en general, la costumbre es vestir primero el lado derecho del cuerpo — que el zapato derecho vaya antes que el izquierdo sigue el mismo principio.)"],
  "La razón que se da tradicionalmente: el lado derecho representa el jésed (la bondad) y recibe una especie de prioridad en toda la práctica judía, pero el zapato izquierdo se ata primero — una pequeña lección incorporada: «ir primero» y «terminar primero» no siempre son lo mismo.");

MZ("food-blessings", "Las berajot antes de comer",
  "Una berajá corta diferente según lo que tengas en el plato",
  "Antes de comer casi cualquier cosa se dice primero una berajá corta — no una genérica, sino una propia de cada tipo de alimento, lo que significa aprender a reconocer a qué grupo pertenece cada cosa.",
  ["Hamotzí — el pan (la berajá principal; también cubre el resto de una comida con pan).",
   "Mezonot — productos de cereal que no son pan en sentido halájico (pastas, tortas, cereales, la mayoría de las galletitas).",
   "Haguefen — el vino o el jugo de uva.",
   "Haetz — la fruta que crece en los árboles (manzanas, dátiles, aceitunas, etc.).",
   "Haadamá — lo que crece de la tierra (verduras, legumbres, maní, bananas).",
   "Shehakol — la berajá para todo lo demás: carne, pescado, huevos, la mayoría de las bebidas, golosinas, hongos.",
   "Después de comer también se dice una berajá final — Birkat Hamazón después del pan (ver más abajo), o una de dos berajot cortas para todo lo demás."],
  "Clasificar la comida en la categoría correcta antes de cada comida suena complicado al principio, pero hace algo sutil: te hace mirar de verdad lo que vas a comer en vez de comer en piloto automático. Un momento de atención antes de consumir es casi todo lo que una berajá quiere construir en ti.");

MZ("asher-yatzar", "Asher Yatzar",
  "Una berajá que se dice después de ir al baño, agradeciendo a Dios por un cuerpo que funciona",
  "Quizás sea la mitzvá menos glamorosa de esta lista, y también una de las más silenciosamente profundas: un agradecimiento formal, cada vez, por el milagro cotidiano de un cuerpo cuyas «cañerías» funcionan bien.",
  ["Se dice después de ir al baño, con las manos lavadas; si es lo primero de la mañana, por lo general antes de las demás berajot.",
   "La berajá describe el cuerpo como formado con sabiduría, lleno de conductos y aberturas, y señala que si uno solo de ellos se cerrara o se abriera cuando no debe, la persona no podría sobrevivir.",
   "Termina bendiciendo a Dios como el que sana a toda criatura y hace maravillas."],
  "Nadie piensa en agradecer por su sistema digestivo hasta que algo anda mal. Esta berajá insiste en agradecer antes de ese momento — por las cosas comunes, poco glamorosas, que funcionan sin que lo notemos. Es un buen modelo para notar todo lo demás que va bien en tu vida, en silencio.");

MZ("birkat-hamazon", "Birkat Hamazón (Bendición de después de las comidas)",
  "Un agradecimiento más completo después de una comida con pan",
  "Si la berajá antes de comer es una línea corta, la berajá después de una comida con pan es una pieza entera y estructurada — cuatro berajot sobre la comida, la Tierra de Israel, Jerusalén y la bondad de Dios en general.",
  ["Es obligatoria (según la mayoría de las opiniones, por la Torá misma) después de comer pan en una cantidad del tamaño de una aceituna o más.",
   "Se puede decir solo o, si comieron juntos tres o más personas, con un breve llamado y respuesta al principio (zimún).",
   "Muchos tienen la costumbre de decirla leyendo de un texto impreso (un bencher) en vez de memoria, al menos al principio — es completamente normal, no hay ninguna vergüenza en leerla."],
  "La mayoría de las culturas agradecen antes de comer y dan el asunto por terminado. El judaísmo insiste en un segundo agradecimiento, más largo, después — justamente porque es fácil sentir gratitud cuando tienes hambre y miras la comida, y fácil olvidarla cuando ya estás lleno y pensando en lo que sigue. La gratitud difícil es la que cuenta.");

MZ("mezuzah", "La mezuzá",
  "Un rollito en el marco de la puerta, con una gran idea sobre el hogar",
  "Una mezuzá es un estuche pequeño con un pergamino escrito a mano con el Shemá y el párrafo que le sigue, fijado en los marcos de las puertas de un hogar judío — en casi todas las puertas, salvo los baños.",
  ["El pergamino de adentro debe estar escrito por un escriba preparado (sofer) — el estuche puede ser simple o decorado; esa parte no es la que importa halájicamente.",
   "Se fija del lado derecho de la puerta (al entrar), en el tercio superior, inclinada con la parte de arriba hacia adentro.",
   "Muchos tienen la costumbre de tocar la mezuzá y besarse los dedos al pasar por la puerta, como un pequeño momento físico de reconocimiento."],
  "La mezuzá está justo en el umbral — ni dentro de la casa ni fuera, sino en el límite entre las dos. Es un recordatorio pequeño y literal de que cruzar la puerta de tu propia casa ya es una transición que vale la pena notar, cada vez, no solo la primera vez que te mudas.");

MZ("tzitzit", "Tzitzit",
  "Flecos anudados con intención, que se usan para recordar",
  "Los tzitzit son los flecos anudados en las cuatro esquinas de una prenda especial (un talit katán, que se usa debajo de la ropa, o un talit, que se usa en el rezo) — tradicionalmente los usan los hombres; las prácticas sobre las mujeres varían según la comunidad y el movimiento.",
  ["El mandamiento viene de Números 15:37-41, que dice explícitamente su propósito: mirar los flecos debe recordar a quien los usa todos los mandamientos de Dios.",
   "El fleco de cada esquina sigue un patrón preciso de vueltas y nudos, lleno de significado numérico y simbólico que los comentaristas explican de distintas maneras.",
   "El talit katán muchas veces se usa todo el día debajo de la camisa; el talit grande, por lo general, solo en el rezo de la mañana."],
  "La razón que da la propia Torá para los tzitzit es sorprendentemente práctica: te vas a olvidar, así que usa algo que te llame la atención. No es una afirmación mística, es una idea de diseño — las buenas intenciones se desvanecen rápido sin un disparador físico. ¿Cuál es tu versión de los tzitzit, el pequeño objeto que vuelve a llevar tu mente a lo que de verdad te importa?");

MZ("tzedakah-daily", "Tzedaká — dar un poco, seguido",
  "Una moneda en la alcancía, un hábito que se construye de a un pequeño acto",
  "Tzedaká muchas veces se traduce como «caridad», pero la raíz de la palabra significa «justicia» — dar no se presenta tanto como generosidad sino simplemente como hacer lo correcto con el mundo. Muchos tienen la costumbre de dar algo pequeño cada día, no solo en una crisis o en una festividad.",
  ["Una alcancía de tzedaká (pushke) en casa es una forma común y sencilla de crear el hábito diario — hasta las monedas sueltas suman, y lo importante es la repetición tanto como el monto.",
   "Maimónides ordenó célebremente las formas de dar; cerca de lo más alto está dar de forma anónima y ayudar a que quien recibe pueda valerse por sí mismo — vale la pena leer sobre esto si quieres pensar más en cómo das, no solo en cuánto.",
   "Dar antes de rezar es una costumbre muy extendida: un acto de bondad es una buena manera de entrar en una conversación con Dios."],
  "Un poco, seguido, vale más que mucho, de vez en cuando — no solo en lo económico, sino como manera de formar quién eres. La tzedaká como hábito diario no tiene que ver con el monto; se trata de no dejar pasar un solo día sin haber hecho algo por otra persona.");

MZ("sacred-texts", "El trato con los textos sagrados",
  "Un poco de respeto físico por algo que crees que importa",
  "La práctica judía incluye costumbres sobre cómo se tratan físicamente los libros y objetos sagrados — pequeños hábitos que evitan que el respeto por lo santo se quede solo en la teoría.",
  ["Por lo general no se ponen otros objetos directamente encima de los textos sagrados (un Jumash, un sidur, un Tanaj), y no se dejan abiertos sin nadie ni boca abajo.",
   "Si un texto sagrado se cae por accidente, muchos tienen la costumbre de besarlo al levantarlo.",
   "Los textos sagrados gastados que ya no se pueden usar no se tiran a la basura — se entierran o se ponen en una guenizá (un depósito para escritos sagrados dañados), muchas veces a través de una sinagoga."],
  "Son gestos pequeños, casi anticuados, y justamente de eso se trata: el respeto que se queda solo en la cabeza suele quedarse en la teoría. Un cuerpo que practica la reverencia — incluso de maneras mínimas, fáciles de pasar por alto — suele sentirla más, no menos.");

MZ("shema", "El Shemá",
  "Seis palabras en el corazón de la fe judía, dichas a la mañana y a la noche",
  "«Shemá Israel, Adonai Elohenu, Adonai Ejad» — «Escucha, Israel: el Señor es nuestro Dios, el Señor es Uno». La Torá pide decir estas palabras «al acostarte y al levantarte», por eso forman parte de los rezos de la mañana y de la noche, y muchos las dicen otra vez antes de dormir.",
  ["La primera línea se dice despacio, muchas veces cubriéndose los ojos con la mano derecha, para concentrarse por completo en su significado.",
   "Le sigue una línea en voz baja, «Baruj shem kevod maljutó leolam vaed» («Bendito sea el nombre de Su glorioso reino para siempre»), y luego tres párrafos de la Torá.",
   "El Shemá de la mañana tiene un horario límite — más o menos el primer cuarto del día — así que conviene revisar el horario exacto donde vives.",
   "¿Estás empezando? Decir solo la primera línea, con atención, a la mañana y a la noche, ya es un comienzo verdadero y significativo."],
  "El Shemá no empieza con «cree» — empieza con «escucha». Antes de cualquier afirmación sobre Dios, pide atención. Prueba hoy decir la primera línea una vez con los ojos cerrados, lo bastante despacio como para escucharla de verdad.");

MZ("lashon-hara", "Cuidar el habla",
  "No hablar mal de los demás — aunque sea verdad",
  "Lashón hará («habla mala») es decir algo negativo de otra persona, aunque sea completamente cierto. La ley judía toma las palabras descuidadas tan en serio como las acciones descuidadas: las palabras no se pueden retirar, y siguen marcando cómo otros ven a alguien mucho después de terminada la conversación.",
  ["Antes de contar algo sobre alguien que no está, pregúntate: ¿es verdad, es necesario, y le dolería si lo escuchara?",
   "Escuchar chismes y creerlos también es parte de la prohibición — cambiar de tema es una salida tranquila y práctica.",
   "Hay excepciones reales — por ejemplo, advertir a alguien para protegerlo de un daño. Son matizadas, y vale la pena aprenderlas con un maestro.",
   "Muchos estudian un poco cada día del «Jafetz Jaim» (un libro clásico sobre las leyes del habla) o de alguna de sus versiones modernas en porciones diarias."],
  "Los sabios compararon el lashón hará con una flecha: una vez que sale del arco, no se puede hacer volver. Prueba un solo día de notar — sin juzgarte, solo notar — cuántas veces la conversación se desliza hacia los defectos de otros. Darse cuenta es la mayor parte del trabajo.");

MZ("honoring-parents", "Honrar a los padres",
  "Uno de los Diez Mandamientos — y una práctica de toda la vida",
  "«Honra a tu padre y a tu madre» es el quinto de los Diez Mandamientos. El Talmud lo explica en términos concretos y cotidianos: ayudarlos con la comida, la ropa y para moverse, y tratarlos con respeto en cómo les hablas y cómo actúas — no solo sentir gratitud en el corazón.",
  ["La honra (kavod) es cuidado práctico: ayudar, visitar, llamar, asegurarse de que no les falte nada.",
   "El respeto (irá) es reverencia: no contradecirlos con desprecio, no sentarse en su lugar habitual, no llamarlos por su nombre de pila.",
   "La tradición reconoce que las relaciones familiares pueden ser dolorosas o complicadas. Cómo honrar a un padre o una madre difícil o dañino es una pregunta real para llevar a un rabino — no algo que tengas que resolver solo.",
   "Esto se aplica a todos, también a quienes se convierten: la tradición judía es clara en que los conversos deben seguir honrando y cuidando a sus padres."],
  "De los Diez Mandamientos, este es uno de los dos únicos que vienen con una recompensa prometida — «para que se alarguen tus días». Quizás porque honrar a quienes vinieron antes que nosotros es lo que hace que algo perdure. Si puedes, llama hoy a tu padre, a tu madre o a alguien que haya sido como ellos — no por nada en especial, solo para hablar.");

MZ("hachnasat-orchim", "Recibir invitados",
  "Hajnasat orjim — una puerta abierta, siguiendo el ejemplo de la tienda de Abraham",
  "Abraham, nos cuenta la Torá, salió corriendo de su tienda en pleno calor del día para recibir a tres desconocidos — y les sirvió un banquete. El Talmud saca una lección sorprendente: recibir invitados es aún más grande que recibir a la Presencia Divina. La hospitalidad es uno de los valores judíos más queridos.",
  ["Invita a quienes podrían estar solos — recién llegados, estudiantes, alguien lejos de su familia — sobre todo a una comida de Shabat o de una festividad.",
   "Haz que los invitados se sientan cómodos: recíbelos con calidez, ofréceles comida y bebida enseguida, e inclúyelos en la conversación.",
   "La tradición agrega acompañar al invitado unos pasos cuando se va (levaiá), una pequeña señal de que lamentas que se vaya.",
   "Si eres tú quien es nuevo, aceptar una invitación también es un regalo — le permite a otro hacer esta mitzvá."],
  "La tienda de Abraham, dice el Midrash, tenía puertas en los cuatro lados, para que ningún viajero tuviera que buscar la entrada. No necesitas una casa grande para ser así — solo la costumbre de notar quién podría necesitar un lugar en tu mesa esta semana.");

MZ("bikur-cholim", "Visitar a los enfermos",
  "Bikur jolim — estar presente para alguien que no se siente bien",
  "La Torá describe a Dios visitando a Abraham mientras se recuperaba — y los sabios enseñaron que debemos seguir los caminos de Dios haciendo lo mismo. Visitar a un enfermo es una mitzvá que puede hacer cualquiera, y el Talmud dice que cada visita le quita una pequeña parte de su sufrimiento.",
  ["Pregunta primero qué es bienvenido — una visita corta, una llamada, un mensaje o una comida pueden ayudar más que una visita larga.",
   "Haz visitas breves y centradas en la persona: escucha más de lo que hablas, y ayuda con lo práctico.",
   "Reza por su recuperación. Muchas sinagogas dicen un rezo «Mi Sheberaj» por los enfermos, con el nombre hebreo de la persona y el de su madre.",
   "Cuídate tú también — cuando estás enfermo, una llamada es mejor que contagiar."],
  "Estar enfermo es solitario de una manera difícil de explicar hasta que te pasa. No tienes que decir nada sabio — la mitzvá está sobre todo en estar presente. ¿Hay alguien a quien venías pensando en llamar?");

MZ("hashavat-aveidah", "Devolver lo perdido",
  "Hashavat avedá — no puedes mirar para otro lado",
  "Si encuentras algo que alguien perdió, dice la Torá, «no podrás desentenderte» — tienes que hacer un esfuerzo real por devolverlo. Suena simple, pero es toda una manera de ver las cosas de los demás como algo de lo que eres en parte responsable.",
  ["Si un objeto tiene una seña que lo identifica o claramente se perdió (no se dejó a propósito), cuídalo y trata de encontrar a su dueño.",
   "Avisa lo que encontraste sin dar todos los detalles, para que el verdadero dueño pueda describirlo.",
   "Algunas cosas se pueden quedar — por ejemplo, unas monedas sueltas sin ninguna seña, que seguro el dueño ya dio por perdidas. Vale la pena aprender los detalles.",
   "El mismo espíritu se aplica más ampliamente: avisarle a alguien que se le cayó un guante, o a un vecino que dejó las luces del auto prendidas."],
  "«No podrás desentenderte» es una frase notable. La Torá sabe que lo más fácil es hacer como que no viste nada. Esta mitzvá pide lo contrario: notar, y que te importe algo que no es tuyo.");

MZ("meat-and-milk", "Separar la carne y la leche",
  "Una de las partes más reconocibles de comer kasher",
  "Tres veces dice la Torá: «No cocinarás el cabrito en la leche de su madre». De aquí la ley judía enseña que la carne y los lácteos no se cocinan ni se comen juntos — una práctica que da forma a las cocinas kasher, a las recetas y hasta al tiempo entre comidas.",
  ["La carne (incluido el pollo) y los lácteos no se comen juntos; los alimentos «parve» — como el pescado, los huevos, las frutas, las verduras y los cereales — van con cualquiera de los dos.",
   "Las cocinas kasher tienen vajilla, ollas y cubiertos separados para la carne y para los lácteos.",
   "Después de comer carne, se espera antes de comer lácteos. Cuánto depende de la costumbre familiar — comúnmente una, tres o seis horas.",
   "¿Estás empezando? Muchos comienzan simplemente por no mezclar carne y queso en una misma comida, y aprenden el resto paso a paso con un rabino o un maestro."],
  "La kashrut convierte el acto más común — comer — en algo a lo que prestas atención varias veces por día. Antes de tu próxima comida, nota la pequeña pausa de preguntarte: «¿carne, leche o ninguna de las dos?». Esa pausa es el punto.");

MZ("shehecheyanu", "Shehejeyanu",
  "Una berajá para las primeras veces y las nuevas estaciones",
  "Shehejeyanu agradece a Dios «que nos dio vida, nos sostuvo y nos hizo llegar a este momento». Se dice en momentos de novedad y alegría — la primera noche de una festividad, el primer sabor de una fruta de la temporada, o al estrenar una prenda importante.",
  ["Texto: «Baruj Atá Adonai, Elohenu Mélej haolam, shehejeyanu vekiyemanu vehiguianu lazmán hazé».",
   "Momentos habituales: la primera noche de la mayoría de las festividades, al encender la primera vela de Janucá, y al comer una fruta de estación por primera vez en el año.",
   "También se dice al comprar algo nuevo e importante, como ropa nueva o una casa nueva — las costumbres varían sobre qué cuenta.",
   "Si no estás seguro de si decirla, pregunta — y recuerda que el sentimiento detrás siempre es bienvenido."],
  "Pasamos la mayor parte de la vida corriendo hacia lo siguiente. Shehejeyanu hace lo contrario: se detiene en el umbral y dice «llegué hasta aquí, y eso es un regalo». ¿Qué hay de nuevo en tu vida esta temporada que valga la pena para detenerse?");

MZ("bal-tashchit", "No desperdiciar",
  "Bal tashjit — tratar el mundo como algo que se nos confió",
  "Incluso en tiempo de guerra, la Torá prohíbe talar los árboles frutales alrededor de una ciudad sitiada. Los sabios vieron allí un principio más amplio: destruir o desperdiciar sin necesidad cualquier cosa útil — comida, ropa, recursos — está mal. Bal tashjit, «no destruyas», es una antigua ética judía del cuidado del medio ambiente.",
  ["Evita tirar comida o cosas que todavía se pueden usar; compártelas, dónalas o dales otro uso cuando puedas.",
   "Usa recursos como el agua y la energía con criterio — no por culpa, sino por respeto.",
   "El principio se refiere al desperdicio innecesario; usar las cosas con un propósito real, incluido disfrutarlas, está bien.",
   "Un comienzo sencillo: planificar las comidas para desperdiciar menos, y regalar la ropa que ya no usas."],
  "Un Midrash imagina a Dios mostrándole el Jardín a Adán y diciéndole: «Todo lo que creé, lo creé para ti — cuida de no arruinar Mi mundo, porque no habrá nadie que lo repare después de ti». Las pequeñas decisiones suman. ¿Qué podrías desperdiciar menos esta semana?");

MZ("tefillat-haderech", "El rezo del viajero",
  "Tefilat Hadérej — un rezo corto por un viaje seguro",
  "Antes de salir de viaje, la tradición judía ofrece un rezo corto pidiendo un viaje seguro y una llegada en paz. Se dice una vez que estás en camino y fuera de tu ciudad — ya sea en auto, en avión o en un viaje largo en tren.",
  ["Dilo cuando ya saliste de la zona edificada de tu ciudad, al comienzo de un viaje más largo (comúnmente unos cuantos kilómetros o más).",
   "Se dice una vez por día de viaje; en un viaje de varios días, se dice cada día al ponerse en camino.",
   "Empieza «Yehí ratzón…» — «Sea Tu voluntad… que nos lleves en paz» — y está impreso en la mayoría de los sidurim y en tarjetitas.",
   "Muchos guardan una copia en el auto o en el bolso de viaje, o una tarjetita en la billetera."],
  "La tradición no solo reza por llegar bien — reza por el camino mismo, «en paz». Todo viaje tiene una parte intermedia. Este rezo pide que esa parte también esté cuidada.");

MZ("tefillin", "Tefilín",
  "Atar palabras de la Torá en el brazo y la cabeza cada mañana de día de semana",
  "Los tefilín son dos cajitas de cuero negro con pasajes de la Torá escritos a mano, entre ellos el Shemá. La Torá dice: «Átalas como señal en tu mano, y serán un recordatorio entre tus ojos» — por eso una se enrolla en el brazo, frente al corazón, y la otra se pone en la cabeza.",
  ["Tradicionalmente los usan los hombres desde el bar mitzvá en el rezo de la mañana de los días de semana — no en Shabat ni en las festividades principales. Las prácticas sobre las mujeres varían según la comunidad y el movimiento.",
   "Primero se pone el tefilín del brazo — en el brazo más débil (el izquierdo para los diestros) — con una berajá, y luego el de la cabeza.",
   "Al sacárselos se hace al revés: primero la cabeza, después el brazo. La forma exacta de enrollarlos varía entre comunidades.",
   "Muchas sinagogas y casas de Jabad te enseñarán con gusto y te prestarán un par. Si estás en proceso de conversión, pregúntale a tu rabino cuándo y si empezar."],
  "Los tefilín unen la mente y el corazón, literalmente — una cajita cerca de cada uno. La idea es que lo que pensamos y lo que sentimos no se separen. Durante unos minutos cada mañana, el cuerpo mismo se vuelve un recordatorio de lo que importa.");

MZ("shabbat-candles", "Encender las velas de Shabat",
  "Dos llamas que convierten el viernes a la tarde en Shabat",
  "Poco antes de la puesta del sol del viernes se encienden velas para recibir el Shabat — tradicionalmente al menos dos, por los dos mandatos de la Torá: «recordar» y «guardar» el día. Muchas veces es el momento en que una casa pasa del apuro de la semana al descanso.",
  ["Enciende antes de la puesta del sol — comúnmente 18 minutos antes (40 en Jerusalén). Revisa el horario de tu ciudad.",
   "Tradicionalmente enciende la mujer de la casa; quien vive solo enciende para sí mismo, y otros también pueden encender.",
   "Muchas encienden primero, se cubren los ojos y luego dicen la berajá «…lehadlik ner shel Shabat»; algunas dicen primero la berajá. Sigue la costumbre de tu comunidad.",
   "Es un momento hermoso para un rezo personal y silencioso por la familia y los seres queridos. Pregúntale a tu rabino si decir la berajá antes de la conversión."],
  "Los sabios dijeron que las velas de Shabat traen shalom bait — paz en el hogar — porque nadie quiere cenar el viernes a oscuras. La luz es una forma de bienvenida. Aunque nada más cambie este viernes, prueba encender dos velas y mirarlas durante un minuto.");

MZ("havdalah", "Havdalá",
  "Despedir el Shabat con vino, especias y fuego",
  "La Havdalá («separación») es la ceremonia corta que cierra el Shabat el sábado a la noche, cuando ya salieron tres estrellas. Usa todos los sentidos — vino para saborear, especias dulces para oler, una vela trenzada para ver — para marcar la línea entre el tiempo santo y la semana que empieza.",
  ["Espera a que termine el Shabat (revisa el horario de la Havdalá en tu ciudad).",
   "Se dicen berajot sobre el vino (o jugo de uva), especias aromáticas y la llama de una vela trenzada con varias mechas.",
   "Muchos acercan los dedos a la vela para ver la luz reflejada en las uñas, y luego dicen la berajá final que separa lo santo de lo cotidiano.",
   "Una costumbre común es apagar la vela en un poco del vino que quedó, y desearle a todos «Shavúa tov» — una buena semana."],
  "La tradición dice que en Shabat recibimos un «alma extra», y que las especias de la Havdalá nos consuelan cuando se va. Es una idea delicada: los finales también merecen atención. El próximo sábado a la noche, prueba marcar el momento en vez de dejar que la semana vuelva de golpe.");

MZ("blessings-for-news", "Berajot para las buenas y las malas noticias",
  "Berajot cortas para los momentos que cambian un día",
  "El judaísmo tiene una berajá preparada para los grandes momentos de la vida — no solo para la comida. Escuchar una buena noticia, o una dolorosa, tiene su propia berajá corta, para que incluso los momentos más intensos puedan recibirse con palabras.",
  ["Una buena noticia que te beneficia a ti y a otros (como el nacimiento de un hijo): «Hatov vehametiv» — «Que es bueno y hace el bien».",
   "Una buena noticia que es sobre todo tuya: Shehejeyanu (ver esa mitzvá).",
   "Al enterarse de una muerte o de una noticia muy dura: «Baruj Dayán Haemet» — «Bendito sea el Juez verdadero» — una aceptación, no una celebración.",
   "Muchos dicen solo las palabras finales, en español o en hebreo. No hay una manera equivocada de empezar."],
  "La Mishná dice que bendecimos por lo malo así como bendecimos por lo bueno. No es fingir que el dolor está bien — es negarse a enfrentarlo solo. Palabras como «Baruj Dayán Haemet» le dan a la gente algo a qué aferrarse cuando no hay nada más que decir.");

MZ("onaat-devarim", "Palabras amables",
  "No lastimar ni avergonzar a nadie con lo que dices",
  "La Torá prohíbe «engañarse unos a otros» — y los sabios lo entendieron como algo referido a las palabras. Herir los sentimientos de alguien, humillarlo o recordarle un pasado que ya dejó atrás se considera una falta grave. Avergonzar a alguien en público, dice el Talmud, es como derramar sangre.",
  ["No le recuerdes a la gente errores pasados que se esforzó por dejar atrás — ni le recuerdes a un converso la vida que llevaba antes.",
   "Nunca avergüences a alguien delante de otros; si necesitas corregir a alguien, hazlo en privado y con suavidad.",
   "Evita las bromas que hieren, los apodos que a la gente no le gustan y las preguntas hechas para que alguien se sienta pequeño.",
   "La misma regla incluye incluso preguntarle a un comerciante el precio de algo que no tienes intención de comprar, solo para hacerle perder el tiempo."],
  "El Talmud nota que cuando alguien se avergüenza, su cara se pone pálida — como si se le fuera la sangre. Por eso compara avergonzar con hacer daño. La bondad al hablar es algo que puedes practicar decenas de veces por día.");

MZ("ahavat-hager", "Amar al converso",
  "«Amarás al extranjero, porque extranjeros fueron en Egipto»",
  "La Torá repite su llamado a amar y proteger al guer — el extranjero y, en la lectura rabínica, quien se une al pueblo judío — más veces que casi cualquier otro mandamiento. Los conversos son miembros plenos del pueblo judío, y recibirlos es una mitzvá para todos.",
  ["Recibe con calidez a los conversos y a quienes están explorando la conversión — invítalos a Shabat, preséntalos, inclúyelos.",
   "Nunca trates a un converso como menos judío, ni saques su origen una y otra vez de un modo que lo haga sentir distinto.",
   "Responde las preguntas con paciencia; todo judío fue alguna vez principiante en algo.",
   "Si eres tú quien se está convirtiendo: esta mitzvá habla de ti. La tradición llama a los conversos «hijos de Abraham y Sará»."],
  "Cuando un converso llamado Ovadiá preguntó si podía decir «Dios de nuestros padres» en el rezo, Maimónides respondió: sí — Abraham es tu padre. La pertenencia no se mide por la ascendencia. ¿Quién en tu comunidad podría estar esperando que alguien lo haga sentir en casa?");

MZ("honest-business", "Negocios honestos",
  "Pesas justas, precios justos y pagar a tiempo",
  "La Torá ordena pesas y medidas honestas, y prohíbe retener el salario de un trabajador hasta el día siguiente. El Talmud dice que una de las primeras preguntas que se le hacen a una persona después de esta vida es simplemente: «¿Fuiste honesto en tus negocios?». La santidad, en el judaísmo, incluye cómo ganas y cómo gastas.",
  ["Di la verdad sobre lo que vendes y lo que cuesta; no generes impresiones falsas.",
   "Paga a tiempo a los trabajadores y a quienes trabajan por su cuenta — la Torá dice específicamente que no los hagas esperar.",
   "Cumple las promesas y los acuerdos, incluso los pequeños e informales.",
   "Devolver el vuelto de más, o avisar de un error en una cuenta a tu favor, es la misma mitzvá en su forma cotidiana."],
  "Es fácil tratar los negocios como un mundo aparte de la vida espiritual. La Torá insiste en lo contrario: el mismo capítulo que dice «sean santos» habla de balanzas honestas y de pagar los salarios. ¿Dónde, en tu semana de trabajo, podría la honestidad volverse una práctica diaria y silenciosa?");

MZ("torah-study", "Estudiar Torá cada día",
  "Aunque sean unos pocos minutos, a una hora fija, cuenta",
  "Estudiar Torá es una de las mitzvot centrales — la Mishná la enumera junto a la bondad y a honrar a los padres, y dice que «equivale a todas ellas» porque lleva a todas. El objetivo no es volverse un erudito de la noche a la mañana, sino hacer del estudio una parte regular de cada día.",
  ["Elige una hora fija, aunque sean cinco o diez minutos — los sabios enseñaron «haz de tu estudio de Torá un hábito fijo».",
   "Empieza por algo accesible: la porción semanal de la Torá (en este sitio), una página de Pirkei Avot, o un libro o app corta de estudio diario.",
   "Estudiar con un compañero (javruta) o en una clase lo hace más vivo y te ayuda a seguir.",
   "Las preguntas son una buena señal. En el estudio judío, preguntar bien es parte de entender."],
  "Cuentan que Hilel, una vez, era demasiado pobre para pagar la entrada a la casa de estudio, así que se subió al techo para escuchar por la claraboya — en plena nieve. No necesitas nada tan dramático. Solo unos minutos hoy, a una hora que puedas mantener.");

MZ("asking-forgiveness", "Pedir perdón",
  "Arreglar las cosas con las personas, no solo con Dios",
  "La tradición judía enseña que Yom Kipur expía las faltas entre la persona y Dios — pero las faltas contra otras personas solo se perdonan cuando haces las paces con ellas. Pedir perdón, y darlo, es una mitzvá de todos los días, no solo de una vez al año.",
  ["Reconoce lo que hiciste de forma concreta y sincera, y repara el daño que puedas (por ejemplo, devolviendo dinero o corrigiendo una historia falsa).",
   "Si alguien no te perdona al principio, la tradición dice que vuelvas a intentarlo con respeto — hasta tres veces.",
   "Cuando alguien te pide perdón, trata de ser fácil de apaciguar y de no aferrarte al rencor.",
   "En situaciones de abuso o daño grave, no hay obligación de perdonar ni de reconciliarse — un rabino o un consejero puede ayudarte a pensarlo."],
  "Decir «perdón» bien es una de las cosas más difíciles y valientes que puede hacer una persona. El Rambam dijo que quien perdona con facilidad muestra el carácter del pueblo judío. ¿Hay alguna conversación que vienes postergando?");

MZ("kindness-to-animals", "Bondad con los animales",
  "Tzaar baalé jaim — no causar a los animales un dolor innecesario",
  "La Torá nos dice que ayudemos a un burro sobrecargado aunque sea de alguien que no nos cae bien, y que dejemos descansar a los animales en Shabat. De versículos como estos, los sabios dedujeron un principio general: causar a los animales un sufrimiento innecesario está prohibido, y cuidarlos es una mitzvá.",
  ["Si tienes mascotas o animales, dales de comer antes de comer tú — el Talmud lo aprende del orden de un versículo del Shemá.",
   "No causes dolor innecesario — en cómo se tiene, se maneja, se hace trabajar o se juega con los animales.",
   "Ayuda a un animal en apuros cuando puedas hacerlo sin riesgo.",
   "La faena kasher misma está pensada para ser rápida, y es una de las razones por las que la tradición toma en serio el bienestar animal."],
  "El Midrash dice que Moshé y el rey David fueron elegidos para guiar al pueblo por la delicadeza con que cuidaban sus rebaños. Cómo alguien trata a quienes no pueden hablar por sí mismos dice mucho de él. Si tienes una mascota, prueba darle de comer primero hoy — un pequeño recordatorio diario.");

MZ("blessings-of-wonder", "Berajot por lo que se ve y se huele",
  "Un arco iris, un trueno, el mar, un perfume dulce — cada uno tiene su berajá",
  "La tradición judía tiene berajot cortas para los momentos de asombro ante la naturaleza. Ver un arco iris, oír un trueno, oler especias aromáticas o ver el mar después de mucho tiempo — cada uno tiene su propia línea de alabanza, que convierte un momento pasajero en uno consciente.",
  ["Arco iris: «…zojer habrit» — «que recuerda el pacto» (y, dice la tradición, míralo pero no te quedes contemplándolo).",
   "Trueno: «…shekojó ugvurató malé olam» — «cuya fuerza y poder llenan el mundo». Relámpago: «…osé maasé bereshit» — «que hace la obra de la creación».",
   "Especias o plantas aromáticas: «…boré miné besamim» o «…boré atzé besamim» — la berajá depende de dónde viene el aroma.",
   "Todas empiezan «Baruj Atá Adonai, Elohenu Mélej haolam…» — una tarjetita o una app con la lista hace fácil empezar."],
  "El Talmud dice que una persona debería decir cien berajot por día. Parece mucho, hasta que te das cuenta de cuánto hay para notar. La próxima vez que el cielo haga algo extraordinario, prueba detenerte a decir una línea sobre eso.");

MZ("kosher-animals", "Qué alimentos son kasher",
  "Los animales, peces y aves que la Torá permite — y cómo reconocerlos",
  "La Torá enumera qué animales se pueden comer: los animales terrestres que tienen la pezuña partida y además rumian (como las vacas y las ovejas), los peces que tienen aletas y escamas, y ciertas aves. La mayoría de los insectos y de los mariscos no son kasher. La carne kasher además debe faenarse y prepararse de una manera específica.",
  ["La carne y el pollo deben venir de un animal kasher, ser faenados por un shojet preparado y tener la sangre extraída (tradicionalmente remojando y salando).",
   "Los peces necesitan aletas y escamas — el salmón y el atún son kasher; los mariscos, el tiburón y el bagre no.",
   "En los alimentos envasados, busca un hejsher (un sello de certificación kasher) — los ingredientes pueden sorprender.",
   "Muchas veces se empieza a comer kasher paso a paso. Pregúntale a un rabino o a un maestro con qué pasos empezar."],
  "La Torá no da una sola razón para la kashrut — y eso es parte del punto. Elegir lo que comes es un acto diario de compromiso, hecho tres veces por día. A algunos les construye disciplina; a otros les hace sentir cada comida un poco santa.");

MZ("tzniut", "Dignidad y recato",
  "Tzniut — llevarse con una dignidad tranquila",
  "Tzniut suele traducirse como «recato», pero es más amplio que la ropa: se trata de dignidad, humildad e intimidad en cómo una persona se viste, habla y actúa. El profeta Miqueas resume lo que Dios pide así: «hacer justicia, amar la bondad y andar con humildad».",
  ["Se aplica a todos: no presumir, no llamar la atención sobre uno mismo, ayudar en silencio en vez de hacer demostraciones públicas.",
   "El habla también cuenta — hablar de los demás y de uno mismo con discreción.",
   "Las normas de vestimenta varían mucho entre comunidades. Si te estás uniendo a una comunidad en particular, pregúntale a tu rabino o a alguien de allí qué se acostumbra.",
   "El corazón de esto no es juzgar a los demás — es cómo te llevas tú."],
  "Los sabios notaron que los momentos más importantes de la Torá muchas veces suceden en privado. La dignidad no es lo mismo que esconderse — es saber que tu valor no depende de que te vean. ¿Cómo sería hacer hoy una buena acción que nadie sepa?");

MZ("praying-for-others", "Rezar por los demás",
  "Incluir las necesidades de otros en tus propios rezos",
  "Cuando su hermana Miriam estaba enferma, Moshé rezó el rezo más corto de la Torá: «El na, refá na la» — «Por favor, Dios, cúrala, por favor». La tradición judía alienta a rezar por otras personas — los enfermos, quienes pasan por problemas, amigos y desconocidos — con tus propias palabras o con textos tradicionales.",
  ["Cualquiera puede rezar por otra persona, en cualquier idioma, en cualquier momento.",
   "En la sinagoga, durante la lectura de la Torá muchas veces se dice un «Mi Sheberaj» por la curación — con el nombre hebreo de la persona y el de su madre, si se conocen.",
   "Muchas veces se dicen Tehilim (Salmos) por quienes están enfermos o en peligro.",
   "El Talmud enseña que cuando rezas por otro mientras tú necesitas lo mismo, eres respondido primero."],
  "El rezo de Moshé por Miriam tiene apenas cinco palabras hebreas. Un rezo no necesita ser largo ni elocuente para ser verdadero. ¿A quién podrías tener presente hoy, aunque sea en una sola frase?");

MZ("head-covering", "Cubrirse la cabeza",
  "La kipá y otras formas de cubrirse la cabeza — una señal de conciencia",
  "Muchos hombres judíos usan kipá (yarmulke), siempre o durante el rezo y las comidas, como recordatorio de que hay Alguien por encima. Es una costumbre muy antigua, no un mandamiento de la Torá. Las prácticas de las mujeres varían: en muchas comunidades tradicionales, las mujeres casadas se cubren el pelo.",
  ["Práctica común: los hombres se cubren la cabeza durante el rezo, el estudio de Torá y al decir berajot; muchos usan kipá todo el día.",
   "El Talmud cuenta de una madre que le dijo a su hijo que se cubriera la cabeza «para que el temor del Cielo esté sobre ti».",
   "Las costumbres de las mujeres difieren mucho entre comunidades — desde no cubrirse hasta pañuelos, sombreros o pelucas después de casarse. No hay una sola respuesta correcta para todos.",
   "¿Vas a visitar una sinagoga? Por lo general hay kipot en la entrada, y cualquiera es bienvenido a usar una."],
  "La kipá no hace nada práctico — y esa es su fuerza. Es un recordatorio pequeño y constante de que no eres lo más alto en la habitación. Muchos descubren que usar algo a propósito cambia un poco cómo actúan.");

MZ("giving-with-dignity", "Dar con dignidad",
  "Los ocho niveles de tzedaká de Maimónides",
  "Maimónides ordenó el dar en ocho niveles — desde dar de mala gana, abajo de todo, hasta ayudar a alguien a valerse por sí mismo, en lo más alto. En el medio, dar de forma anónima, de modo que ninguno de los dos sepa quién es el otro, protege la dignidad de quien recibe la ayuda.",
  ["Lo más alto: ayudar a alguien a sostenerse por sí mismo — un préstamo, un trabajo, una sociedad.",
   "Después: dar de modo que ni quien da ni quien recibe conozca la identidad del otro (por ejemplo, a través de un fondo de confianza).",
   "Los niveles más bajos incluyen dar antes de que te pidan, después de que te pidan, poco pero con amabilidad — y, abajo de todo, de mala gana. Cada nivel igual cuenta.",
   "Muchos tienen la costumbre de apartar la décima parte de sus ingresos (maaser) para tzedaká. Pregúntale a un rabino o a un maestro cómo podría funcionar para ti."],
  "Incluso el escalón más bajo de la escalera de Maimónides — dar de mala gana — sigue estando en la escalera. Eso alienta: no necesitas motivos perfectos para empezar. Da, y deja que el dar vaya formando el corazón con el tiempo.");

MZ("comforting-mourners", "Consolar a los deudos",
  "Nijum avelim — acompañar a alguien en su pérdida",
  "Después del entierro de un familiar cercano, los deudos judíos «se sientan en shivá» durante siete días, por lo general en su casa, mientras amigos y comunidad vienen a consolarlos. Visitar una casa de shivá es una mitzvá para cualquiera — y se trata sobre todo de estar presente, no de encontrar las palabras justas.",
  ["Deja que el deudo hable primero. Muchas veces lo mejor es escuchar, o compartir un recuerdo de la persona que falleció.",
   "Evita los saludos alegres y los intentos de explicar la pérdida; la simple presencia vale más.",
   "Una frase tradicional al despedirse es «Hamakom ienajem etjem…» — «Que Dios te consuele junto con los deudos de Sión y Jerusalén».",
   "La ayuda práctica — comidas, trámites, sumarse a un minián para que el deudo pueda decir Kadish — es un consuelo real."],
  "Los amigos de Job estuvieron mejor en los primeros siete días, cuando simplemente se sentaron con él en silencio. Consolar no es arreglar el duelo. Estar presente, y quedarse un rato, es la mitzvá.");

MZ("saying-amen", "Decir Amén",
  "Sumarse a la berajá de otra persona",
  "«Amén» significa «es verdad» o «así sea». Cuando alguien dice una berajá cerca de ti, responder amén te une a ella. El Talmud llega a decir que responder amén puede ser incluso más grande que decir la berajá uno mismo.",
  ["Responde «amén» después de escuchar a alguien terminar una berajá — en la mesa, en la sinagoga, en cualquier lugar.",
   "Dilo claro pero sin apuro, y solo después de que terminó la berajá.",
   "Durante el Kadish, la congregación responde «Amén, iehé shemé rabá…» — «Amén, sea Su gran nombre bendito…» — una de las respuestas más importantes del rezo.",
   "Es una manera hermosa de que quien recién empieza participe del rezo antes de saber todas las palabras."],
  "Amén es una de las pocas palabras hebreas que viajó a casi todos los idiomas. Es una palabra de acuerdo — de decir «yo también». En el rezo significa que nadie tiene que estar solo.");

MZ("respecting-elders", "Respetar a los mayores y a los maestros",
  "«Ante las canas te pondrás de pie, y honrarás el rostro del anciano»",
  "La Torá nos dice que nos pongamos de pie ante las personas mayores y que las honremos. El Talmud cuenta de grandes sabios que se ponían de pie ante cualquier anciano — judío o no — por respeto a una vida llena de experiencia. Los maestros, también, merecen una honra especial por lo que dan.",
  ["Ponte de pie cuando entra a la sala una persona mayor o tu maestro, u ofrece tu asiento.",
   "Habla con respeto y paciencia, y valora su experiencia.",
   "Agradece a quienes te enseñaron — la tradición dice que incluso quien te enseñó una sola palabra merece honra.",
   "Visitar o llamar a un familiar o a un vecino mayor es esta mitzvá en acción."],
  "El Talmud dice que Rabí Iojanán se ponía de pie ante ancianos no judíos, diciendo: «¡Cuántas penas pasaron sobre ellos!». Respetar la edad es respetar todo lo que una persona cargó. ¿Qué persona mayor en tu vida podrías honrar esta semana?");

MZ("making-peace", "Hacer las paces entre las personas",
  "Siguiendo a Aharón: «ama la paz y persigue la paz»",
  "La Mishná incluye traer la paz entre las personas entre las acciones cuya recompensa se siente ya en esta vida. Aharón, el hermano de Moshé, era famoso por eso: cuando dos personas se peleaban, iba en silencio a cada una y la ayudaba a encontrar el camino de vuelta a la otra.",
  ["Cuando amigos o familiares están en conflicto, busca maneras de ayudar a cada uno a ver el lado del otro — con suavidad y sin tomar el control.",
   "Habla bien de cada persona ante la otra; no lleves y traigas comentarios hirientes.",
   "Da el primer paso en tus propios desacuerdos — una llamada, una nota, una invitación.",
   "La paz no significa ignorar un daño real; significa no dejar que el orgullo separe a las personas."],
  "Hilel dijo: «Sé de los discípulos de Aharón — ama la paz y persíguela». Perseguir es una palabra activa: la paz casi nunca llega esperando. ¿Hay algún pequeño puente que podrías ayudar a construir hoy?");

MZ("washing-for-bread", "Lavarse las manos antes del pan",
  "Un lavado ritual de manos que convierte una comida en algo especial",
  "Antes de comer pan, las manos se lavan con un vaso y una berajá — no por higiene (las manos ya deberían estar limpias), sino como recuerdo de los sacerdotes que se lavaban antes de comer la comida santa en el Templo. Convierte una comida común en una pequeña ceremonia.",
  ["Llena un vaso, sácate los anillos y vuelca agua sobre la mano derecha, luego sobre la izquierda — comúnmente dos o tres veces cada una, según la costumbre.",
   "Di la berajá «…al netilat yadáyim» y sécate las manos.",
   "Muchos tratan de no hablar entre el lavado y la berajá de Hamotzí sobre el pan.",
   "Es solo para una comida con pan; los demás alimentos no lo necesitan."],
  "Los sabios dijeron que, desde que se destruyó el Templo, la mesa familiar ocupa el lugar del altar. Lavarse antes del pan es una manera de tratar la mesa de tu propia cocina como algo santo. Aunque sea una comida por semana así, cambia cómo se siente.");

MZ("separating-challah", "Separar jalá",
  "Apartar un pedacito de masa al hornear pan",
  "Al hornear pan con una cantidad de harina lo bastante grande, se separa un pedacito de la masa y se aparta, en recuerdo de la porción que se daba a los sacerdotes. Tradicionalmente es una mitzvá asociada a las mujeres, y muchas aprovechan el momento para un rezo personal — aunque cualquiera que hornee puede hacerla.",
  ["Se aplica a la masa de trigo, cebada, espelta, centeno o avena en una cantidad grande — aproximadamente 1,2 kg de harina o más para decir la berajá. Los rabinos difieren en las cantidades exactas.",
   "Separa un pedacito (del tamaño de una aceituna) y di «…lehafrish jalá».",
   "Ese pedacito no se come: se envuelve y se desecha, o se quema, según la costumbre.",
   "Muchas se reúnen para hornear jalá juntas antes de Shabat — una manera cálida y acogedora de probarlo con otras."],
  "Separar jalá dice: no todo lo que hago es solo para mí. Antes de disfrutar el pan, un pedacito vuelve a Dios. Muchas mujeres lo viven como un momento especialmente poderoso para rezar por las personas que aman.");

MZ("after-blessings", "Las berajot después de comer algo",
  "Al Hamijiá y Boré Nefashot — un agradecimiento corto después de comer",
  "Birkat Hamazón se dice después de una comida con pan. Para los demás alimentos hay dos berajot cortas de después: Al Hamijiá, después de tortas, vino o ciertos frutos de la Tierra de Israel, y Boré Nefashot, después de casi todo lo demás.",
  ["Al Hamijiá: después de alimentos de cereal (como torta o pastas), vino o jugo de uva, y uvas, higos, granadas, aceitunas o dátiles.",
   "Boré Nefashot: después de otros alimentos y bebidas — verduras, la mayoría de las frutas, carne, pescado, agua y más. Son apenas unas líneas.",
   "Se dicen después de comer al menos una cantidad pequeña y fija (del tamaño de una aceituna) — y, en las bebidas, un buche. Las costumbres difieren en los detalles.",
   "Muchos tienen una tarjetita con los dos textos en casa o en el bolso."],
  "La berajá antes de comer es fácil de recordar — tienes hambre. La de después es más difícil, porque ya estás lleno y pasas a otra cosa. Justamente por eso importa: la gratitud cuando ya pasó la necesidad es la más honesta.");

MZ("love-of-the-land", "Amar la Tierra de Israel",
  "Un vínculo que atraviesa el rezo, la comida y el calendario",
  "La Tierra de Israel está entretejida en la vida judía: los rezos miran hacia Jerusalén, las festividades siguen sus cosechas, y varias mitzvot solo se pueden cumplir allí. Sean cuales sean las opiniones políticas de cada uno, un vínculo profundo con la Tierra es parte desde siempre de la identidad judía.",
  ["Mira hacia Jerusalén cuando rezas la Amidá — y hacia el Monte del Templo si estás en Jerusalén.",
   "Aprende sobre la Tierra: sus lugares, su historia y las mitzvot ligadas a ella, como el año de Shemitá (el año sabático).",
   "Si puedes, visítala — muchos programas reciben a personas que están aprendiendo o en proceso de conversión.",
   "Muchos tratan de comprar productos de Israel, sobre todo frutos de las Siete Especies cerca de Tu Bishvat."],
  "Durante dos mil años, los judíos terminaron el Séder y Yom Kipur con «El año que viene en Jerusalén» — mucho antes de que la mayoría pudiera ir. El amor por la Tierra se mantuvo vivo primero en palabras. ¿Qué podrías aprender sobre ella esta semana?");

MZ("benefit-of-the-doubt", "Dar el beneficio de la duda",
  "Dan lejaf zejut — juzgar a los demás favorablemente",
  "«Juzga a toda persona favorablemente», enseña Pirkei Avot. Cuando las acciones de alguien pueden leerse como buenas o como malas, la tradición judía nos pide inclinarnos por la lectura generosa — sobre todo con personas que sabemos que son decentes.",
  ["Cuando alguien llega tarde, te contesta mal o no responde, imagina una razón inocente antes de suponer lo peor.",
   "Revisa los hechos antes de actuar según una mala impresión — y pregunta directamente cuando importa.",
   "Juzgar favorablemente no significa ignorar un daño real ni ponerte en riesgo; se trata de no sacar conclusiones apresuradas.",
   "Un relato del Talmud cuenta de un trabajador cuyo patrón parecía tratarlo injustamente — cada vez supuso que había buenas razones, y tenía razón."],
  "El Talmud dice que quien juzga a los demás favorablemente será juzgado favorablemente a su vez. Es una manera generosa de vivir — y casi siempre resulta ser también más acertada. ¿A quién podrías darle hoy el beneficio de la duda?");

MZ("no-grudges", "No guardar rencor",
  "Sin venganza, sin llevar la cuenta — «ama a tu prójimo como a ti mismo»",
  "Justo antes de la famosa frase «ama a tu prójimo como a ti mismo», la Torá prohíbe vengarse o guardar rencor. El Talmud da un ejemplo sencillo: si alguien se negó a prestarte algo, no debes negárselo tú a cambio — ni siquiera decir «te lo presto, no como tú».",
  ["No respondas a la falta de bondad con falta de bondad, ni siquiera en cosas pequeñas.",
   "Nota también la versión sutil: ayudar a alguien recordándole lo que te hizo.",
   "Si algo de verdad te molesta, la Torá prefiere que hables con la persona directamente y con respeto, en vez de guardártelo.",
   "Soltar no significa fingir que el daño no ocurrió — significa no dejar que gobierne tus actos."],
  "El rencor pesa, y por lo general pesa más para quien lo carga. La Torá pone esta mitzvá justo al lado de amar al prójimo — quizás porque no se puede hacer de verdad una sin la otra.");

MZ("praying-with-a-minyan", "Rezar en comunidad",
  "El minián — el rezo es más fuerte juntos",
  "El rezo judío se puede decir solo, pero la tradición da un peso especial a rezar con minián — un grupo de diez. Algunos rezos, como el Kadish, el Barjú y la lectura pública de la Torá, solo se dicen con minián, y el Talmud dice que el rezo comunitario es especialmente escuchado.",
  ["Busca los horarios de rezo de una sinagoga cercana — muchas tienen rezos de mañana y de noche en los días de semana, y todas tienen rezos de Shabat.",
   "Trata de llegar a tiempo, sobre todo para las partes principales del rezo.",
   "Quién cuenta para el minián varía según la comunidad y el movimiento; pregunta en tu lugar.",
   "Si eres nuevo, está bien seguir en silencio, responder «amén» y pedirle a alguien que te muestre en qué parte del sidur están."],
  "Hay una razón por la que los rezos más poderosos necesitan un grupo. Algunas cosas no están hechas para decirse solo. Incluso una sola visita a un minián de día de semana puede sentirse distinta de rezar por tu cuenta.");

MZ("jewish-home-first-things", "Lo primero en un hogar judío",
  "Los pocos objetos que ayudan a que una casa se vuelva un hogar judío",
  "Muchas personas que construyen un hogar judío empiezan con unos pocos objetos: un sidur, un Jumash, candelabros de Shabat, una copa de Kidush, una alcancía de tzedaká y una mezuzá. No son decoración — cada uno se usa para una mitzvá, y tenerlos a mano hace más fácil cumplirlas.",
  ["Un sidur (libro de rezos) y un Jumash con traducción son los lugares más útiles para empezar.",
   "Los candelabros de Shabat y una copa de Kidush hacen que el viernes a la noche se sienta como viernes a la noche.",
   "La tradición dice que tener y usar libros judíos es una manera moderna de cumplir la mitzvá de escribir un rollo de la Torá.",
   "No hace falta comprar todo de una vez — muchos los reciben como regalo en momentos significativos."],
  "Una casa se vuelve judía menos por cómo se ve y más por lo que pasa en ella. Estos pocos objetos son invitaciones a hacer algo. ¿Cuál de ellos haría la mayor diferencia en tu casa este mes?");

MZ("blessing-children", "Bendecir a tus hijos",
  "Una bendición del viernes a la noche, con las manos sobre sus cabezas",
  "El viernes a la noche, muchos padres ponen las manos sobre la cabeza de sus hijos y los bendicen, muchas veces susurrándoles también unas palabras personales. A los varones se los bendice para que sean como Efraim y Menashé, a las niñas como Sará, Rivká, Rajel y Leá — y luego viene la antigua bendición sacerdotal.",
  ["Para un hijo: «Iesimjá Elohim keEfraim vejiMenashé» — «Que Dios te haga como Efraim y Menashé».",
   "Para una hija: «Iesimej Elohim keSará, Rivká, Rajel veLeá» — «Que Dios te haga como Sará, Rivká, Rajel y Leá».",
   "Después: «Que Dios te bendiga y te guarde; que Dios haga brillar Su rostro sobre ti y te dé Su gracia; que Dios vuelva Su rostro hacia ti y te dé paz».",
   "Los abuelos, los maestros y otros también bendicen a los chicos — y los adultos pueden bendecirse entre sí."],
  "Una vez por semana, un chico escucha que alguien reza por él, con las manos sobre su cabeza. Pase lo que haya pasado esa semana, este momento dice: eres amado y eres bendecido. Nunca es tarde para empezar.");

MZ("gratitude", "Gratitud",
  "Hakarat hatov — reconocer el bien que recibiste",
  "Hakarat hatov significa «reconocer el bien». La palabra misma para judío — iehudí — viene de Iehudá, cuyo nombre significa «agradeceré». La gratitud atraviesa el rezo judío, desde Modé Aní a la mañana hasta Modim en la Amidá, y se extiende a las personas, no solo a Dios.",
  ["Agradece a las personas de forma concreta — no solo «gracias», sino qué hicieron y por qué importó.",
   "Recuerda a quienes te ayudaron hace mucho: maestros, guías, personas que fueron amables en un momento difícil.",
   "Rashi señala que Moshé no golpeó él mismo el Nilo en las plagas, porque el río alguna vez lo había protegido — gratitud incluso hacia el agua.",
   "Prueba terminar cada día nombrando tres cosas buenas que pasaron."],
  "«¿Quién es rico?», pregunta Pirkei Avot. «El que está feliz con lo que tiene». La gratitud no cambia lo que tienes — cambia cómo lo ves. ¿Qué es algo que venías dando por sentado y que merece un gracias?");

MZ("tehillim", "Decir Tehilim",
  "El Libro de los Salmos — palabras para cada sentimiento",
  "Tehilim, el Libro de los Salmos, se atribuye tradicionalmente en su mayor parte al rey David. Durante miles de años, los judíos recurrieron a él en la alegría, el miedo, el duelo y la esperanza. Se dicen salmos por alguien que está enfermo, en tiempos difíciles, o simplemente como rezo diario — y ya están entretejidos en el sidur.",
  ["Muchos dicen unos pocos salmos cada día — algunos siguen un ciclo que termina el libro entero cada mes o cada semana.",
   "Cuando alguien está enfermo o en peligro, las comunidades muchas veces se reparten los salmos para decir el libro entero juntos.",
   "El Salmo 23 («El Señor es mi pastor») y el Salmo 121 («Alzo mis ojos a los montes») son buenos lugares para empezar.",
   "Leerlos en español está completamente bien. Su fuerza está en la honestidad de sus sentimientos."],
  "Los salmos no solo alaban — se quejan, suplican, se desesperan y esperan, a veces todo en un mismo capítulo. Muestran que puedes llevarle a Dios todo lo que eres, no solo tu mejor versión. ¿Hay algún salmo que diga lo que sientes ahora?");

MZ("tevilat-kelim", "Sumergir la vajilla nueva",
  "Tevilat kelim — sumergir los utensilios de cocina nuevos en una mikve",
  "Los utensilios nuevos de metal y vidrio que se usan para la comida — ollas, cubiertos, vasos — tradicionalmente se sumergen en una mikve (una pileta ritual) antes de usarlos por primera vez, si los fabricó o vendió alguien que no es judío. Es un ritual corto que le da a lo nuevo una «bienvenida» judía a la cocina.",
  ["Saca las etiquetas y los stickers, y luego sumerge el objeto por completo en una mikve de kelim (muchas comunidades tienen una).",
   "Di la berajá «…al tevilat kelim» (o «kli» para un solo objeto) antes de sumergir.",
   "Qué materiales lo necesitan — y si con berajá — varía: metal y vidrio sí; cerámica, plástico y otros dependen. Pregúntale a tu rabino.",
   "Se hace una sola vez por objeto; los descartables no lo necesitan."],
  "Una olla de un negocio se vuelve parte de un hogar judío a través de un momento de intención. Es un recordatorio de que incluso las cosas más prácticas — aquellas con las que cocinamos y comemos — pueden volverse santas.");

MZ("shaatnez", "Shaatnez: lana y lino",
  "Una prenda no debe mezclar lana y lino",
  "La Torá prohíbe usar una prenda que tenga lana y lino juntos — esto se llama shaatnez. Es uno de los mandamientos que la Torá no explica, un recordatorio de que algunas mitzvot se cumplen simplemente por compromiso, no porque las entendamos del todo.",
  ["Revisa las etiquetas de trajes, sacos y suéteres de lana — el lino puede esconderse en cuellos, forros y entretelas.",
   "Muchas comunidades tienen laboratorios de shaatnez que revisan la ropa por un precio bajo y muchas veces pueden sacar la parte problemática.",
   "Otras mezclas de telas (como algodón con lana, o lino con sintéticos) están bien.",
   "Si recién empiezas, es un buen tema para aprender con un maestro antes de comprar ropa a medida."],
  "Rashi llama al shaatnez un «decreto del Rey» — una ley sin razón explicada. No toda relación se construye solo sobre lo que tiene sentido. A veces hacer algo simplemente porque te lo pidieron es una forma de amor.");

MZ("simchat-chatan-kallah", "Alegrar a los novios",
  "Sumar alegría a una boda es una mitzvá",
  "Traer alegría a los novios el día de su boda es una mitzvá para cada invitado. El Talmud describe a grandes sabios bailando en las bodas y discutiendo cuál es la mejor manera de alabar a la novia — y todos coinciden en que lo que importa es hacer feliz a la pareja.",
  ["Baila, canta y celebra con la pareja — en las bodas judías, los invitados muchas veces hacen números divertidos para ellos.",
   "Habla con calidez a la pareja y sobre la pareja; es un día para hacerlos sentir queridos.",
   "En la semana después de la boda, los amigos muchas veces organizan «Shevá Berajot» — comidas festivas con las siete bendiciones de la boda.",
   "Ayudar a una pareja que no puede pagar una boda (hajnasat kalá) es una forma muy querida de tzedaká."],
  "El Talmud dice que quien alegra a los novios es como si reconstruyera una de las ruinas de Jerusalén. Una boda es un nuevo hogar que se construye. Tu alegría es parte de sus cimientos.");

MZ("free-loans", "Préstamos sin interés",
  "Guemilut jasadim — prestar sin cobrar intereses",
  "La Torá ordena prestar a quien lo necesita, y prohíbe cobrarle intereses a otro judío. Muchas comunidades tienen un guemaj — un fondo de préstamos sin interés — de dinero, o de cosas como artículos para bebés, vestidos de novia y herramientas. El Talmud llama a esta clase de bondad aún más grande que la tzedaká.",
  ["Presta dinero o cosas a quienes las necesitan — y no cobres intereses.",
   "Pon los préstamos por escrito y fija condiciones claras, para proteger a ambas partes y a la amistad.",
   "Piensa en apoyar o empezar un guemaj local de algo que la gente de tu comunidad necesite.",
   "Sé comprensivo con quienes tienen dificultades para devolver; la Torá advierte contra presionar al pobre."],
  "Los sabios explican por qué un préstamo puede ser más grande que un regalo: ayuda a alguien sin hacerlo sentir que recibe caridad. La dignidad es parte de la bondad. ¿Tienes algo que otra persona podría usar?");

MZ("learning-hebrew", "Aprender hebreo",
  "Abrir la puerta al idioma del rezo y de la Torá",
  "Los rezos se pueden decir en cualquier idioma que entiendas, y es un rezo válido. Aun así, aprender aunque sea un poco de hebreo abre una puerta: las palabras de la Torá, del sidur y de las berajot tienen significados y juegos de palabras que las traducciones no pueden contener del todo.",
  ["Empieza por el alfabeto (el alef-bet) y los signos de las vocales — muchas apps y cursos gratuitos enseñan a leer en pocas semanas.",
   "Aprende el significado de palabras que dices seguido: Baruj, Adonai, Mélej, Shalom, Shemá.",
   "Sigue el rezo en un sidur con hebreo y traducción lado a lado.",
   "Aprender con otros — una clase o un compañero de estudio — hace que se te quede."],
  "Cada letra hebrea tiene un nombre, una forma y un número — y la tradición ve significado en todos ellos. No necesitas hablarlo con fluidez para sentir la diferencia. Incluso reconocer una sola palabra en el rezo puede hacerlo sentir tuyo.");

MZ("honoring-shabbat", "Honrar el Shabat",
  "Kavod y óneg — hacer del Shabat algo especial y alegre",
  "El profeta Isaías dice que hay que «llamar al Shabat un deleite» y honrarlo. Más allá del descanso, hay dos mitzvot positivas: kavod (honra) — prepararse y vestirse para el Shabat como para un invitado importante — y óneg (deleite) — disfrutar de buena comida, descanso y compañía.",
  ["Prepárate el viernes: ordena, báñate y pon una mesa linda.",
   "Usa algo especial — muchos guardan ropa solo para Shabat.",
   "Haz comidas festivas, canta, descansa, sal a caminar, estudia — lo que te traiga alegría dentro del Shabat.",
   "El Talmud cuenta de grandes rabinos que ayudaban personalmente a preparar el Shabat, por más importantes que fueran."],
  "Los sabios imaginaban al Shabat como una reina o una novia que llega cada semana. A una reina no se la recibe con ropa vieja y la casa desordenada. ¿Cómo podrías prepararte para recibir este Shabat un poco distinto?");

MZ("remembering-exodus", "Recordar la salida de Egipto",
  "Recordar cada día la salida de Egipto",
  "La Torá nos pide recordar la salida de Egipto «todos los días de tu vida». Por eso la salida de Egipto se menciona en los rezos diarios — el tercer párrafo del Shemá termina con ella — y en el Kidush, en la Bendición de después de las comidas y a lo largo de todo el año, no solo en Pésaj.",
  ["Se cumple cada mañana y cada noche con el último párrafo del Shemá.",
   "Detente en esas palabras y recuerda lo que significan: de la esclavitud a la libertad.",
   "Nota cuántas mitzvot están ligadas a la salida de Egipto — el Shabat, la bondad con el extranjero, las pesas honestas.",
   "A muchos les resulta significativo pensar en alguna forma en que todavía están «saliendo de Egipto» en su propia vida."],
  "La salida de Egipto no es solo historia — es el relato judío de para qué sirve la libertad. Recordarla cada día mantiene viva esa pregunta. ¿Qué significaría vivir hoy como alguien que fue liberado?");

MZ("kiddush-levana", "Bendecir la luna nueva",
  "Kidush Levaná — una berajá mensual bajo el cielo nocturno",
  "Una vez por mes, cuando la luna nueva está creciendo, los judíos salen de noche a bendecir a Dios por la renovación de la luna. Muchas veces se hace un sábado a la noche, en grupo y con alegría, con canciones y saludos de «Shalom aleijem».",
  ["Se dice desde unos días después de la luna nueva hasta la mitad del mes, cuando la luna se ve.",
   "Sal al aire libre donde puedas ver la luna, idealmente en grupo.",
   "El texto está en el sidur; incluye la berajá «…mejadesh jodashim» y versículos alegres.",
   "Muchas comunidades avisan cuándo la van a decir — una buena oportunidad para sumarse."],
  "La luna mengua hasta desaparecer y luego vuelve, mes tras mes. El pueblo judío se vio a sí mismo en ella desde hace mucho: disminuido, pero nunca desaparecido. La próxima vez que veas la luna creciente, deja que te recuerde que la renovación siempre es posible.");

MZ("yahrzeit-kaddish", "Recordar a los seres queridos",
  "Iortzait y Kadish — mantener viva la memoria",
  "Cuando fallece un padre, una madre o un familiar cercano, los deudos dicen Kadish — un rezo que alaba a Dios — en presencia de un minián. Cada año, en el aniversario hebreo del fallecimiento (el iortzait), se enciende una vela de recuerdo, se dice Kadish, y muchos dan tzedaká o estudian en memoria de la persona.",
  ["El Kadish por un padre o una madre comúnmente se dice durante once meses, y luego en cada iortzait.",
   "Enciende una vela de recuerdo de 24 horas la noche en que empieza el iortzait.",
   "Dar tzedaká, estudiar Torá o hacer una mitzvá en memoria de alguien es una manera de honrarlo.",
   "Los conversos pueden hacer duelo y recordar a sus familiares no judíos, y lo hacen — pregúntale a tu rabino qué costumbres tomar."],
  "El Kadish nunca menciona la muerte. Alaba la grandeza de Dios — dicho por alguien que tiene todos los motivos para sentirse perdido. Es un acto silencioso de fe, y una manera de decir «su vida todavía importa». ¿A quién podrías recordar hoy?");

MZ("pikuach-nefesh", "Salvar una vida",
  "Pikúaj néfesh — la vida está antes que casi todo",
  "Salvar una vida humana está por encima de casi todos los demás mandamientos, incluidos el Shabat y Yom Kipur. La Torá dice que hay que «vivir por» sus leyes — y los sabios lo entendieron como «vivir por ellas, no morir por ellas». La Torá también prohíbe quedarse de brazos cruzados cuando la vida de alguien está en peligro.",
  ["En una emergencia, pide ayuda, lleva a la persona al hospital o haz lo que haga falta — incluso en Shabat. No dudes.",
   "Quien está gravemente enfermo debe comer en Yom Kipur si un médico lo indica.",
   "Aprender primeros auxilios o RCP es una manera práctica de estar preparado para esta mitzvá.",
   "La Mishná enseña que salvar una vida es como salvar un mundo entero."],
  "El judaísmo considera la vida tan valiosa que las reglas más importantes se hacen a un lado por ella. Cada persona es un mundo entero. ¿Aprender RCP o primeros auxilios es algo que podrías hacer este año?");

MZ("mikveh", "La mikve",
  "Una pileta de agua natural para la renovación y los cambios de etapa",
  "Una mikve es una pileta conectada a agua natural — de lluvia o de manantial — que se usa para la inmersión ritual. Marca transiciones espirituales: en la práctica tradicional, las mujeres casadas se sumergen cada mes; es el último paso de la conversión; y algunos hombres se sumergen antes de Shabat o de Yom Kipur.",
  ["La inmersión se hace después de una preparación cuidadosa (bañarse, quitar todo lo que se interponga entre el cuerpo y el agua).",
   "En la conversión, la inmersión ante un tribunal rabínico (beit din) es el momento en que la persona se vuelve judía.",
   "Las mikvaot son privadas y están atendidas por encargadas preparadas; las visitas son con turno.",
   "Si tienes curiosidad, muchas mikvaot ofrecen visitas y clases — es una manera respetuosa de aprender más."],
  "El agua aparece en muchos comienzos de la Torá — la creación, el diluvio, la partición del mar. Sumergirse en una mikve es una manera de empezar de nuevo: la misma persona, hecha nueva. ¿Dónde en tu vida te vendría bien un nuevo comienzo?");

MZ("tikkun-olam", "Reparar el mundo",
  "Tikún olam — hacer tu parte, sin tener que terminar",
  "La expresión «tikún olam» — reparar el mundo — aparece en la Mishná y en el rezo de Alenu, que habla de perfeccionar el mundo bajo el reinado de Dios. Hoy muchas veces se refiere a los actos de justicia y bondad que hacen mejor al mundo.",
  ["Ofrécete como voluntario en una causa que ayude a quienes lo necesitan — bancos de alimentos, apoyo escolar, visitar a quienes están solos.",
   "Une tus actos de bondad a los valores judíos: la tzedaká, la justicia y el cuidado de la creación.",
   "Empieza donde estás: tu calle, tu trabajo, tu comunidad.",
   "Pirkei Avot enseña: no estás obligado a terminar la obra, pero tampoco eres libre de abandonarla."],
  "La enseñanza de Rabí Tarfón — no terminar, pero no abandonar — es un alivio amable. Arreglar el mundo no te toca solo a ti. Te toca ayudar, de a una pieza por vez. ¿Qué pequeña reparación podrías hacer esta semana?");

// Theme names on the Everyday Mitzvot page
MITZVOT_ES.__categories = {
  prayer: "Al despertar y el rezo",
  food: "Comida y berajot",
  home: "Hogar y familia",
  shabbat: "Shabat y el calendario",
  kindness: "Bondad con los demás",
  speech: "El habla y el carácter",
  learning: "Torá y estudio",
  life: "Momentos de la vida"
};

// Notes by profile (MITZVA_EXTRAS in personalize.js): taking it on, and each community's custom
MITZVOT_ES.__extras = {
  "modeh-ani": {
    takingOn: "Ten una tarjetita con las palabras junto a la cama hasta que las sepas de memoria. Las mujeres dicen «Modá aní». Modé Aní no tiene las palabras «que nos ordenó», así que es una primera práctica diaria perfecta."
  },
  "netilat-yadayim": {
    takingOn: "Ten un vaso y una palangana chica junto a la cama durante una semana y prueba hacerlo apenas te despiertas. Pregúntale a tu rabino si ya decir la berajá.",
    minhagim: {
      ashkenazi: ["Muchos tienen un vaso y una palangana junto a la cama (néguel vaser) y se lavan tres veces cada mano, alternando."],
      sephardi: ["Tres veces cada mano, alternando, antes de caminar más de cuatro pasos si es posible."],
      chabad: ["Néguel vaser junto a la cama, tres veces cada mano alternando, antes de levantarse."],
      litvish: ["Néguel vaser junto a la cama, tres veces alternando, según la Mishná Berurá."]
    }
  },
  "shoes": {
    takingOn: "Esta no necesita berajá ni hebreo — pruébala mañana a la mañana."
  },
  "food-blessings": {
    takingOn: "Empieza con una categoría — por ejemplo, Shehakol antes de las bebidas — y agrega otra cada semana. Una tarjetita de berajot de bolsillo ayuda.",
    minhagim: {
      ashkenazi: ["Las decisiones ashkenazíes sobre los alimentos dudosos siguen en general la Mishná Berurá."],
      sephardi: ["La práctica sefaradí muchas veces sigue las decisiones del Rav Ovadia Yosef, y algunos alimentos llevan una berajá distinta que en la práctica ashkenazí — vale la pena tener una guía sefaradí de berajot."],
      chabad: ["Jabad sigue las decisiones del Séder Birkat Hanehenín del Alter Rebe."],
      litvish: ["Las decisiones siguen la Mishná Berurá; muchos estudian a fondo las leyes de las berajot."]
    }
  },
  "asher-yatzar": {
    takingOn: "Imprime el texto y cuélgalo cerca de la puerta del baño — así lo aprende mucha gente."
  },
  "birkat-hamazon": {
    takingOn: "Empieza con el primer párrafo corto después de una comida con pan, de un bencher con transliteración, y ve sumando desde ahí.",
    minhagim: {
      ashkenazi: ["En los días de semana se dice antes el Salmo 137 («Al Naharot Bavel»); en Shabat y festividades, el Salmo 126 («Shir Hamaalot»)."],
      sephardi: ["Muchos dicen el Salmo 67 («Lamenatzéaj Binguinot») antes de Birkat Hamazón, y el texto sigue Edot Hamizraj."],
      chabad: ["Al Naharot en los días de semana y Shir Hamaalot en Shabat, con el texto del Nusaj Arí."],
      litvish: ["Al Naharot en los días de semana y Shir Hamaalot en Shabat y festividades."]
    }
  },
  "mezuzah": {
    takingOn: "Pregúntale a tu rabino sobre poner una mezuzá — algunos sugieren esperar hasta después de la conversión, otros recomiendan una sin berajá antes.",
    minhagim: {
      ashkenazi: ["Se pone inclinada, con la parte de arriba hacia la habitación — un punto medio entre las opiniones de Rashi y Rabenu Tam."],
      sephardi: ["Muchos sefaradíes la ponen vertical, siguiendo el Shulján Aruj."],
      chabad: ["Inclinada; la revisa un sofer dos veces cada siete años, y muchos las revisan en Elul."],
      litvish: ["Inclinada, según el Rema."]
    }
  },
  "tzitzit": {
    takingOn: "Esta es una pregunta para tu rabino — las prácticas para quienes están en proceso de conversión varían.",
    minhagim: {
      ashkenazi: ["Los hombres casados usan talit en Shajarit; la mayoría de los solteros no (los judíos alemanes son una excepción)."],
      sephardi: ["Los chicos y los hombres usan talit desde el bar mitzvá, y muchos llevan los hilos de los tzitzit por dentro de la ropa."],
      chabad: ["Los hombres usan talit después de casarse; los hilos de los tzitzit se llevan afuera, a la vista."],
      litvish: ["Los hombres usan talit después de casarse; los hilos de los tzitzit se llevan afuera."]
    }
  },
  "tzedakah-daily": {
    takingOn: "Pon una alcancía de tzedaká en tu cocina y echa una moneda cada día de semana — la tzedaká no necesita berajá, así que puedes empezar hoy.",
    minhagim: {
      chabad: ["El Rebe alentaba a tener una alcancía de tzedaká en cada casa y en el cuarto de cada chico, y a dar cada día de semana — sobre todo antes de rezar y antes de que las mujeres enciendan las velas de Shabat."]
    }
  },
  "sacred-texts": {
    takingOn: "Pregunta en tu sinagoga dónde tienen la caja de guenizá para los textos sagrados gastados."
  }
};
