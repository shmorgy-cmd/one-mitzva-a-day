/**
 * parsha-es.js — the weekly portions' content (parsha-content.js) in Spanish, keyed by
 * the same names: summary, a verse, a thought, questions for the table, and the
 * kids' corner. Loaded only in Spanish (i18n.js). Names as the rest of the Spanish
 * app writes them (Moshé, Iaakov, Itzjak); the verses are translated here.
 * Like the English, it should be reviewed by a rabbi.
 */
var PARSHA_CONTENT_ES = {};
function PS(key, c) { PARSHA_CONTENT_ES[key] = c; }

// --- Génesis ------------------------------------------------------------------------------
PS("Bereshit", {
  summary: "La Torá empieza con la creación: en seis días Dios hace la luz, el cielo, la tierra, las plantas, las estrellas, los animales — y las personas, creadas a imagen de Dios — y el séptimo día Dios descansa y hace santo el Shabat. Adán y Eva viven en el Jardín del Edén hasta que comen del árbol prohibido. Sus hijos Caín y Abel traen ofrendas, y Caín mata a su hermano por celos.",
  quote: { text: "En el principio creó Dios los cielos y la tierra.", ref: "Génesis 1:1" },
  thought: "Toda persona está creada a imagen de Dios — también la persona del otro lado de la mesa. El Shabat es lo primero que la Torá llama santo: no un lugar, sino un tiempo.",
  questions: ["¿Qué significa para ti que toda persona esté hecha a imagen de Dios?", "Dios «descansó» el séptimo día. ¿Qué te ayuda a ti a descansar de verdad?", "Caín preguntó: «¿Acaso soy yo el guardián de mi hermano?». ¿Qué le responderías?"],
  kids: {
    title: "¡Dios hace el mundo!",
    story: "Al principio de todo, Dios hizo el mundo entero en seis días — la luz, el cielo, los océanos, los árboles, el sol, la luna, las estrellas, los peces, los pájaros, los animales y las primeras personas, Adán y Eva. El séptimo día, Dios descansó. ¡Ese fue el primer Shabat!",
    word: { word: "Shabat", meaning: "el día de descanso", emoji: "🕯️" },
    questions: ["¿Qué hizo Dios el primer día?", "¿Qué pasó el séptimo día?", "¿Qué es lo que más te gusta de lo que hizo Dios?"],
    draw: "Dibuja tu día favorito de la creación."
  }
});

PS("Noach", {
  summary: "El mundo se llena de violencia, pero Nóaj es justo. Dios le dice que construya un arca y que entre con su familia y dos animales de cada especie antes de un gran diluvio. Cuando bajan las aguas, Dios promete no volver a destruir el mundo con un diluvio y pone un arco iris en el cielo como señal. Más tarde, la gente construye la Torre de Babel para hacerse un nombre, y su idioma queda dispersado.",
  quote: { text: "Nóaj anduvo con Dios.", ref: "Génesis 6:9" },
  thought: "Nóaj siguió siendo bueno cuando nadie a su alrededor lo era. El arco iris nos recuerda que después de cada tormenta, la promesa de Dios sigue en pie.",
  questions: ["¿Qué hace falta para hacer lo correcto cuando nadie más lo hace?", "¿Qué «arco iris» — una señal de esperanza — viste después de un momento difícil?", "¿Por qué crees que los constructores de la torre querían «hacerse un nombre»?"],
  kids: {
    title: "¡Todos a bordo del arca de Nóaj!",
    story: "Nóaj construyó un barco gigante llamado arca. Al arca entraron la familia de Nóaj y dos animales de cada clase — leones, jirafas, ¡hasta hormiguitas! Llovió y llovió durante cuarenta días. Cuando paró, una paloma trajo una hoja de olivo, y Dios puso un hermoso arco iris en el cielo como promesa.",
    word: { word: "Tevá", meaning: "el arca (un barco grande)", emoji: "🚢" },
    questions: ["¿Cuántos animales de cada clase entraron al arca?", "¿Qué trajo la paloma?", "¿Qué puso Dios en el cielo como promesa?"],
    draw: "Dibuja el arca llena de animales — y el arco iris."
  }
});

PS("Lech-Lecha", {
  summary: "Dios le dice a Abram que deje su tierra y la casa de su padre y vaya a la tierra que Él le mostrará, y le promete que será una gran nación y una bendición. Abram y Sarai viajan a Canaán, bajan a Egipto por una hambruna y vuelven. Abram rescata a su sobrino Lot, y Dios hace un pacto con él, prometiéndole hijos tan numerosos como las estrellas. Sus nombres pasan a ser Abraham y Sará.",
  quote: { text: "Vete de tu tierra… y serás una bendición.", ref: "Génesis 12:1–2" },
  thought: "El viaje de Abraham empezó con un paso hacia lo desconocido. Muchos de nosotros dimos nuestro propio «lej lejá» — dejar lo que conocíamos para encontrar quiénes estamos llamados a ser.",
  questions: ["¿Cuándo diste un paso valiente hacia algo nuevo?", "¿Qué significa «ser una bendición» para los demás?", "Dios cambió los nombres de Abram y Sarai. ¿Alguna vez una nueva etapa cambió quién eres?"],
  kids: {
    title: "El gran viaje de Abraham",
    story: "Dios le dijo a Abraham: «¡Prepara tus cosas y ve a una tierra nueva que Yo te mostraré!». Abraham y Sará se despidieron de su casa y salieron en un largo viaje. Una noche, Dios sacó a Abraham afuera y le dijo: «Cuenta las estrellas — ¡así de grande será tu familia!».",
    word: { word: "Lej Lejá", meaning: "vete, por tu bien", emoji: "🧳" },
    questions: ["¿Quién fue de viaje con Abraham?", "¿Qué le pidió Dios a Abraham que contara?", "¿Alguna vez te mudaste a un lugar nuevo? ¿Cómo te sentiste?"],
    draw: "Dibuja a Abraham bajo un cielo lleno de estrellas."
  }
});

PS("Vayera", {
  summary: "Abraham recibe en su tienda a tres desconocidos — ángeles que anuncian que Sará tendrá un hijo. Abraham discute con Dios para salvar a las ciudades de Sodoma y Gomorra. Nace Itzjak, y Sará ríe de alegría. Por último, Dios pone a prueba a Abraham pidiéndole que traiga a Itzjak como ofrenda — y lo detiene en el último momento.",
  quote: { text: "¿Hay algo demasiado maravilloso para el Señor?", ref: "Génesis 18:14" },
  thought: "Abraham corrió a recibir a unos desconocidos en un día de calor, aunque se estaba recuperando. La hospitalidad — hajnasat orjim — es una de las mitzvot judías más antiguas, y la mesa de Shabat es su casa.",
  questions: ["¿A quién podrías invitar a tu mesa de Shabat?", "Abraham discutió con Dios por los desconocidos de Sodoma. ¿Cuándo está bien levantar la voz?", "Sará se rio cuando escuchó la noticia. ¿Qué te sorprendió con alegría?"],
  kids: {
    title: "Abraham recibe invitados",
    story: "Era un día de mucho, mucho calor. Abraham estaba sentado en la puerta de su tienda y vio a tres viajeros. Corrió a saludarlos, les trajo agua para lavarse los pies y les dio una comida riquísima. Los invitados eran en realidad ángeles, y traían una noticia increíble: ¡Sará iba a tener un bebé llamado Itzjak!",
    word: { word: "Hajnasat Orjim", meaning: "recibir invitados", emoji: "🏕️" },
    questions: ["¿Qué les dio Abraham a sus invitados?", "¿Qué buena noticia trajeron los invitados?", "¿Cómo puedes hacer que un invitado se sienta bienvenido?"],
    draw: "Dibuja la tienda de Abraham con las puertas abiertas para todos."
  }
});

PS("Chayei Sara", {
  summary: "Muere Sará, y Abraham compra la Cueva de Majpelá en Jevrón para enterrarla. Manda a su siervo a buscar una esposa para Itzjak. Junto a un pozo, el siervo pide una señal — y Rivká le ofrece amablemente agua a él y a todos sus camellos. Ella acepta ir, e Itzjak la ama y encuentra consuelo después de la muerte de su madre.",
  quote: { text: "Abraham era anciano, entrado en años, y el Señor había bendecido a Abraham en todo.", ref: "Génesis 24:1" },
  thought: "Rivká fue elegida no por su riqueza sino por su bondad — dar de beber a diez camellos sedientos sin que se lo pidieran. Los pequeños actos de bondad muestran quiénes somos de verdad.",
  questions: ["¿Qué pequeño acto de bondad hizo alguien por ti esta semana?", "¿Por qué crees que la señal que buscó el siervo fue la bondad?", "¿Cómo recuerdas a las personas que amaste y perdiste?"],
  kids: {
    title: "Rivká y los camellos",
    story: "El siervo de Abraham salió a buscar una esposa para Itzjak. Se detuvo junto a un pozo con diez camellos sedientos. Llegó una chica llamada Rivká y dijo: «¡Bebe, y también les daré agua a tus camellos!». Llevó balde tras balde. El siervo supo: ¡esta chica tan buena es la indicada!",
    word: { word: "Jésed", meaning: "bondad", emoji: "🐪" },
    questions: ["¿A cuántos camellos les dio agua Rivká?", "¿Por qué el siervo eligió a Rivká?", "¿Qué cosa buena puedes hacer este Shabat?"],
    draw: "Dibuja a Rivká dando agua a los camellos."
  }
});

PS("Toldot", {
  summary: "Itzjak y Rivká tienen mellizos: Esav, un cazador, y Iaakov, un hombre tranquilo de las tiendas. Esav le vende a Iaakov su primogenitura por un plato de guiso de lentejas. Cuando Itzjak es anciano y ciego, Rivká ayuda a Iaakov a disfrazarse de Esav para recibir la bendición de su padre, y Iaakov tiene que huir de su hermano enojado.",
  quote: { text: "La voz es la voz de Iaakov, pero las manos son las manos de Esav.", ref: "Génesis 27:22" },
  thought: "Dos hermanos, muy distintos desde que nacieron. La Torá no esconde las peleas familiares — muestra que cada hijo tiene su propio camino y su propia bendición.",
  questions: ["¿En qué se diferencian las personas de tu familia?", "Esav cambió algo valioso por algo que quería en ese mismo momento. ¿Alguna vez hiciste eso?", "¿Qué bendición le darías a alguien de esta mesa?"],
  kids: {
    title: "Los mellizos Iaakov y Esav",
    story: "¡Rivká tuvo mellizos muy distintos! A Esav le encantaba cazar afuera, y a Iaakov le gustaba quedarse en las tiendas y aprender. Un día Esav llegó a casa con mucha hambre y cambió sus derechos especiales de «hermano mayor» por un plato de sopa de lentejas rojas.",
    word: { word: "Berajá", meaning: "una bendición", emoji: "🍲" },
    questions: ["¿Cómo se llamaban los mellizos?", "¿Qué cambió Esav por un plato de sopa?", "¿En qué eres distinto de tu hermano, tu hermana o tu amigo?"],
    draw: "Dibuja el plato de sopa de lentejas rojas."
  }
});

PS("Vayetzei", {
  summary: "Iaakov huye de Esav. En el camino sueña con una escalera que llega al cielo, con ángeles que suben y bajan, y Dios promete protegerlo. En Jarán se enamora de Rajel y trabaja siete años por ella, pero su padre Laván lo engaña para que primero se case con Leá. La familia de Iaakov crece hasta tener once hijos y una hija, y después de veinte años emprende el regreso a casa.",
  quote: { text: "Ciertamente el Señor está en este lugar, y yo no lo sabía.", ref: "Génesis 28:16" },
  thought: "Iaakov encontró a Dios en una noche solitaria, con una piedra dura como almohada. La santidad se puede encontrar en cualquier parte — incluso en los lugares menos esperados.",
  questions: ["¿Dónde sentiste algo santo sin esperarlo?", "Iaakov trabajó catorce años por amor. ¿Qué vale la pena esperar?", "¿Cómo reaccionas cuando alguien es injusto contigo, como Laván con Iaakov?"],
  kids: {
    title: "El sueño de Iaakov",
    story: "Iaakov viajaba solo y se durmió con una piedra como almohada. Soñó con una escalera gigante que llegaba hasta el cielo, ¡con ángeles subiendo y bajando! Dios le dijo: «Yo estoy contigo, y te cuidaré adondequiera que vayas».",
    word: { word: "Sulam", meaning: "una escalera", emoji: "🪜" },
    questions: ["¿Qué usó Iaakov como almohada?", "¿Quiénes subían y bajaban por la escalera?", "¿Qué le prometió Dios a Iaakov?"],
    draw: "Dibuja la escalera de Iaakov con ángeles."
  }
});

PS("Vayishlach", {
  summary: "Iaakov vuelve a casa después de veinte años lejos. Con miedo de encontrarse con su hermano Esav, reza, manda regalos — y esa noche lucha con un desconocido misterioso hasta el amanecer. Sale herido, pero no lo suelta, y recibe un nombre nuevo: Israel, «el que lucha con Dios y vence». Al día siguiente los hermanos se encuentran — y se abrazan.",
  quote: { text: "Tu nombre ya no será Iaakov, sino Israel.", ref: "Génesis 32:29" },
  thought: "Iaakov se convirtió en Israel no por ganar fácil, sino por no soltar. El nombre de nuestro pueblo habla de luchar con honestidad — con la vida, con el miedo, con Dios — y salir con una bendición.",
  questions: ["¿Cuándo un momento difícil te dejó una bendición?", "Iaakov se preparó para encontrarse con Esav con regalos, rezo y disposición. ¿Cómo te preparas tú para una conversación difícil?", "Si pudieras elegir un nombre nuevo que describa en quién te estás convirtiendo, ¿cuál sería?"],
  kids: {
    title: "¡Iaakov recibe un nombre nuevo!",
    story: "Iaakov volvía a casa a ver a su hermano mayor Esav. Hacía mucho se habían peleado, ¡e Iaakov tenía miedo! Esa noche, alguien vino y luchó con Iaakov toda la noche. Iaakov se agarró fuerte y no se rindió. A la mañana, Iaakov recibió un nombre nuevo y especial — Israel. Y al día siguiente, Iaakov y Esav se abrazaron e hicieron las paces.",
    word: { word: "Israel", meaning: "el que lucha con Dios y gana", emoji: "💪" },
    questions: ["¿Qué nombre nuevo recibió Iaakov?", "¿Cuánto tiempo luchó Iaakov?", "¿Qué hicieron Iaakov y Esav cuando se encontraron?"],
    draw: "Dibuja a Iaakov y Esav abrazándose."
  }
});

PS("Vayeshev", {
  summary: "Iaakov quiere a Yosef más que a nadie y le regala una túnica especial. Yosef sueña que sus hermanos se inclinarán ante él, y por celos lo venden como esclavo y le dicen a su padre que lo mataron. En Egipto, Yosef asciende en la casa de Potifar, es acusado falsamente y encarcelado, y allí interpreta los sueños del copero y del panadero del Faraón.",
  quote: { text: "¡Ahí viene el soñador!", ref: "Génesis 37:19" },
  thought: "Los celos destrozaron a la familia de Yosef. Pero incluso en el fondo de un pozo y en la cárcel, la historia de Yosef no había terminado — Dios estaba con él.",
  questions: ["¿Cómo puede una familia manejar que una persona parezca la preferida?", "Yosef mantuvo su integridad incluso cuando nadie lo veía. ¿Por qué importa eso?", "¿Alguna vez estuviste en un «pozo» que después te llevó a algo bueno?"],
  kids: {
    title: "La túnica de colores de Yosef",
    story: "Iaakov le regaló a su hijo Yosef una hermosa túnica de muchos colores. Yosef soñaba que sus hermanos se inclinaban ante él — y sus hermanos se pusieron muy celosos. Tiraron a Yosef a un pozo y lo vendieron a unos viajeros que iban a Egipto. Pero Yosef nunca se rindió, y Dios siempre estuvo con él.",
    word: { word: "Ketónet Pasim", meaning: "la túnica de colores", emoji: "🧥" },
    questions: ["¿Qué regalo especial le dio Iaakov a Yosef?", "¿Por qué estaban celosos los hermanos?", "¿Qué puedes hacer cuando sientes celos?"],
    draw: "Dibuja y pinta la túnica de muchos colores de Yosef."
  }
});

PS("Miketz", {
  summary: "El Faraón sueña con siete vacas gordas que son devoradas por siete vacas flacas. Yosef, traído de la cárcel, explica: siete años de abundancia, y luego siete de hambruna. El Faraón lo pone a cargo de Egipto. Durante la hambruna, los hermanos de Yosef vienen a comprar comida y no lo reconocen; Yosef los pone a prueba, se queda con Shimón y luego exige que traigan al pequeño Biniamín.",
  quote: { text: "¿Podríamos encontrar a otro como él, un hombre en quien está el espíritu de Dios?", ref: "Génesis 41:38" },
  thought: "Yosef le dio el mérito a Dios: «No soy yo — Dios responderá». Planificar en los años buenos para compartir en los años difíciles es una lección para cada casa y cada país.",
  questions: ["Yosef guardó comida en los años buenos. ¿Qué «guardas» tú para los tiempos más difíciles?", "¿Por qué crees que Yosef no se dio a conocer enseguida a sus hermanos?", "¿Cómo te mantienes humilde cuando las cosas van bien?"],
  kids: {
    title: "Los sueños extraños del Faraón",
    story: "El rey Faraón soñó con siete vacas gordas y siete vacas flacas. ¡Nadie lo entendía, salvo Yosef! Él dijo: «Vienen siete años con mucha comida, y después siete años de hambre. ¡Guarden comida ahora!». El Faraón hizo a Yosef un líder, y Yosef guardó comida suficiente para todos.",
    word: { word: "Jalom", meaning: "un sueño", emoji: "🐄" },
    questions: ["¿Qué animales había en el sueño del Faraón?", "¿Qué le dijo Yosef al Faraón que hiciera?", "¿Cuál es el sueño más lindo que tuviste?"],
    draw: "Dibuja las siete vacas gordas y las siete vacas flacas."
  }
});

PS("Vayigash", {
  summary: "Iehudá da un paso al frente y se ofrece como esclavo en lugar de Biniamín. Conmovido, Yosef ya no puede contenerse y se da a conocer: «¡Yo soy Yosef!». Perdona a sus hermanos, diciendo que Dios lo envió antes para salvar vidas. Iaakov, feliz de que Yosef esté vivo, baja con toda la familia a Egipto.",
  quote: { text: "Yo soy Yosef. ¿Vive todavía mi padre?", ref: "Génesis 45:3" },
  thought: "Iehudá, que una vez vendió a su hermano, ahora se arriesga por su hermano — así se ve la teshuvá. Y Yosef eligió el perdón en lugar de la venganza.",
  questions: ["¿Cómo se ve un cambio verdadero en una persona?", "¿Cómo logró perdonar Yosef?", "¿Hay alguien con quien te gustaría hacer las paces?"],
  kids: {
    title: "«¡Yo soy Yosef!»",
    story: "Los hermanos de Yosef llegaron a Egipto, ¡pero no sabían que el líder era Yosef! Entonces Yosef ya no pudo esperar más. Lloró y dijo: «¡Yo soy Yosef, su hermano!». Los abrazó y los perdonó, y toda la familia — incluso el anciano Iaakov — se fue a vivir junta a Egipto.",
    word: { word: "Slijá", meaning: "perdón", emoji: "🤗" },
    questions: ["¿Los hermanos reconocieron a Yosef al principio?", "¿Qué hizo Yosef cuando les dijo quién era?", "¿Cómo se siente cuando alguien te perdona?"],
    draw: "Dibuja a la familia de Yosef reunida otra vez."
  }
});

PS("Vayechi", {
  summary: "Iaakov vive sus últimos años en Egipto. Bendice a los hijos de Yosef, Efraim y Menashé, y luego da una bendición a cada uno de sus doce hijos. Pide que lo entierren en la Cueva de Majpelá. Cuando muere Iaakov, los hermanos temen la venganza de Yosef, pero Yosef los consuela: lo que ellos pensaron para mal, Dios lo pensó para bien. Termina el libro de Génesis.",
  quote: { text: "Ustedes pensaron hacerme mal, pero Dios lo pensó para bien.", ref: "Génesis 50:20" },
  thought: "Hasta hoy, los padres bendicen a sus hijos el viernes a la noche: «Que Dios te haga como Efraim y Menashé». Una bendición es algo que podemos dar cada semana.",
  questions: ["¿Qué bendición le darías a cada persona de la mesa?", "Yosef vio la mano de Dios en su historia difícil. ¿Puedes verla en la tuya?", "¿Qué quieres que tu familia recuerde de ti?"],
  kids: {
    title: "Iaakov bendice a su familia",
    story: "El anciano Iaakov llamó a sus hijos y nietos a su alrededor. Puso las manos sobre la cabeza de los hijos de Yosef, Efraim y Menashé, y los bendijo. ¡Hoy muchos padres bendicen a sus hijos cada viernes a la noche con las mismas palabras!",
    word: { word: "Birkat Habanim", meaning: "la bendición de los hijos", emoji: "🙌" },
    questions: ["¿Cómo se llamaban los dos hijos de Yosef?", "¿Cuándo bendicen hoy muchos padres a sus hijos?", "¿Qué bendición le darías a tu familia?"],
    draw: "Dibuja a tu familia en la mesa de Shabat, dando bendiciones."
  }
});

// --- Éxodo -----------------------------------------------------------------------------
PS("Shemot", {
  summary: "Un nuevo Faraón esclaviza a los israelitas y ordena arrojar a sus bebés varones al Nilo. Moshé se salva — escondido en una canasta y criado por la hija del Faraón. Ya grande, huye a Midián, y junto a una zarza que arde pero no se consume, Dios lo envía a liberar a su pueblo. Moshé y Aharón le piden al Faraón que deje ir al pueblo, y el Faraón les endurece el trabajo.",
  quote: { text: "La zarza ardía en fuego, pero la zarza no se consumía.", ref: "Éxodo 3:2" },
  thought: "La historia de la libertad empieza con mujeres valientes — las parteras Shifrá y Puá, la madre y la hermana de Moshé, la hija del Faraón — que le dijeron que no a la crueldad.",
  questions: ["¿Quiénes son los héroes silenciosos de tu vida?", "Moshé se desvió para mirar la zarza ardiente. ¿Qué nos hace detenernos y prestar atención?", "Moshé dudaba de poder guiar al pueblo. ¿Cuándo dudaste de ti y lo hiciste igual?"],
  kids: {
    title: "El bebé Moshé en una canasta",
    story: "El Faraón quería hacerles daño a los bebés hebreos, así que la mamá de Moshé lo escondió en una canasta en el río. Su hermana Miriam lo cuidaba. La hija del Faraón encontró la canasta y crio a Moshé como su hijo. Años después, Dios le habló a Moshé desde una zarza ardiente: «¡Ve y libera a Mi pueblo!».",
    word: { word: "Snéh", meaning: "la zarza ardiente", emoji: "🔥" },
    questions: ["¿Dónde estaba escondido el bebé Moshé?", "¿Quién lo cuidaba?", "¿Qué tenía de especial la zarza ardiente?"],
    draw: "Dibuja al bebé Moshé en su canasta en el río."
  }
});

PS("Vaera", {
  summary: "Dios promete sacar a los israelitas de Egipto con cuatro expresiones de redención. Moshé y Aharón vuelven ante el Faraón, y la vara de Aharón se convierte en serpiente. El Faraón se niega, y Dios trae plagas sobre Egipto — sangre, ranas, piojos, animales salvajes, peste del ganado, sarpullido y granizo — pero el corazón del Faraón sigue endurecido.",
  quote: { text: "Los sacaré… los salvaré… los redimiré… los tomaré como Mi pueblo.", ref: "Éxodo 6:6–7" },
  thought: "Las cuatro copas del Séder vienen de estas cuatro promesas. La libertad llega por etapas — primero salir, luego ser salvado, luego redimido, luego pertenecer.",
  questions: ["¿Cuál de las cuatro promesas te habla más en este momento?", "¿Por qué crees que el Faraón seguía diciendo que no?", "¿Qué te ayuda a no «endurecer el corazón»?"],
  kids: {
    title: "Empiezan las plagas",
    story: "Moshé le pidió al Faraón que dejara ir al pueblo, ¡pero el Faraón dijo que no! Entonces Dios mandó plagas: el río se convirtió en sangre, las ranas saltaban por todos lados — ¡hasta en las camas y los hornos! — después piojos, animales salvajes, vacas enfermas, sarpullido y granizo. Pero el Faraón seguía diciendo que no.",
    word: { word: "Makot", meaning: "las plagas", emoji: "🐸" },
    questions: ["¿En qué se convirtió el río?", "¿Adónde fueron las ranas?", "¿Por qué crees que el Faraón seguía diciendo que no?"],
    draw: "Dibuja las ranas saltando por todo Egipto."
  }
});

PS("Bo", {
  summary: "Llegan las últimas tres plagas: langostas, oscuridad y la muerte de los primogénitos. Dios le da al pueblo el primer mandamiento — contar los meses — y las leyes de la ofrenda de Pésaj y de la matzá. Los israelitas ponen sangre en los marcos de sus puertas, y a medianoche por fin salen de Egipto apurados, sin tiempo para que el pan leude.",
  quote: { text: "Este mes será para ustedes el principio de los meses.", ref: "Éxodo 12:2" },
  thought: "La primera mitzvá dada a un pueblo libre fue sobre el tiempo: ser dueños de nuestro calendario y hacerlo santo. El Shabat es esa libertad cada semana.",
  questions: ["¿Qué significa ser verdaderamente libre?", "¿Por qué crees que la primera mitzvá fue sobre el tiempo?", "¿Cómo haces santo tu tiempo?"],
  kids: {
    title: "¡Salimos de Egipto!",
    story: "Después de diez plagas, el Faraón por fin dijo: «¡Váyanse!». Los israelitas salieron de Egipto tan rápido que el pan no tuvo tiempo de leudar — ¡quedó chato, se volvió matzá! Marcaron sus puertas, juntaron sus cosas y salieron juntos hacia la libertad.",
    word: { word: "Matzá", meaning: "pan chato, sin levadura", emoji: "🫓" },
    questions: ["¿Por qué la matzá es chata?", "¿Cuántas plagas hubo?", "¿Qué llevarías si tuvieras que irte apurado?"],
    draw: "Dibuja a los israelitas saliendo de Egipto con matzá."
  }
});

PS("Beshalach", {
  summary: "El Faraón persigue a los israelitas hasta el mar. Dios parte el mar, el pueblo cruza por tierra seca y los egipcios se ahogan. Moshé y Miriam dirigen cantos de alabanza. En el desierto, Dios da el maná del cielo — doble porción el viernes, nada en Shabat — y agua de una roca, e Israel rechaza el ataque de Amalek.",
  quote: { text: "Este es mi Dios, y lo glorificaré.", ref: "Éxodo 15:2" },
  thought: "La doble porción de maná del viernes es la razón por la que hay dos jalot en la mesa de Shabat — un recordatorio de que hay suficiente, y podemos descansar.",
  questions: ["¿Por qué crees que hay dos jalot en nuestra mesa?", "Miriam bailó con una pandereta. ¿Cómo celebras tú las cosas buenas?", "¿Cuándo tuviste que «dar el primer paso» antes de que se abriera el camino?"],
  kids: {
    title: "¡El mar se parte!",
    story: "El ejército del Faraón persiguió a los israelitas hasta el mar. ¡No había adónde ir! Entonces Dios le dijo a Moshé que levantara su vara — ¡y el mar se partió en dos, con paredes de agua a cada lado! Todos cruzaron por tierra seca, y Miriam tocó su pandereta y bailó.",
    word: { word: "Kriat Iam Suf", meaning: "la partición del mar", emoji: "🌊" },
    questions: ["¿Qué pasó cuando Moshé levantó su vara?", "¿Qué instrumento tocó Miriam?", "¿Por qué hay dos jalot en Shabat?"],
    draw: "Dibuja a la gente caminando por el mar partido."
  }
});

PS("Yitro", {
  summary: "Itró, el suegro de Moshé, se une al pueblo y le aconseja a Moshé que comparta con otros el trabajo de juzgar. En el monte Sinaí, con truenos, relámpagos y el sonido del shofar, Dios da los Diez Mandamientos a todo el pueblo. Se los invita a ser «un reino de sacerdotes y una nación santa».",
  quote: { text: "Yo soy el Señor tu Dios, que te sacó de la tierra de Egipto.", ref: "Éxodo 20:2" },
  thought: "La Torá se dio en el desierto abierto, a todos juntos — y la porción lleva el nombre de Itró, alguien de afuera que se sumó. En el Sinaí hay lugar para todo el que busca.",
  questions: ["¿Cuál de los Diez Mandamientos te parece más importante hoy?", "Itró le dijo a Moshé que no podía hacerlo todo solo. ¿Quién te ayuda a llevar tu carga?", "¿Por qué crees que la Torá se dio a todos a la vez?"],
  kids: {
    title: "Los Diez Mandamientos",
    story: "Todo el pueblo estaba alrededor del monte Sinaí. ¡Había truenos, relámpagos y un shofar que sonaba muy fuerte! Entonces Dios dijo los Diez Mandamientos — como «Recuerda el Shabat», «Honra a tu padre y a tu madre» y «No robes». Todos los escucharon juntos.",
    word: { word: "Aséret Hadibrot", meaning: "los Diez Mandamientos", emoji: "📜" },
    questions: ["¿Dónde se dio la Torá?", "¿Qué sonido escuchó el pueblo?", "¿Puedes decir uno de los Diez Mandamientos?"],
    draw: "Dibuja el monte Sinaí con las dos tablas."
  }
});

PS("Mishpatim", {
  summary: "Después de los Diez Mandamientos vienen muchas leyes para la vida diaria: el trato justo a los trabajadores y a los siervos, la responsabilidad por los daños, el cuidado del extranjero, la viuda y el huérfano, devolver un animal perdido incluso a un enemigo, y las tres fiestas de peregrinación. El pueblo responde: «Haremos y entenderemos».",
  quote: { text: "Haremos y entenderemos.", ref: "Éxodo 24:7" },
  thought: "La santidad no está solo en el Sinaí — está en cómo les pagamos a los trabajadores, cómo tratamos al extranjero y cómo devolvemos lo perdido. La justicia de todos los días es una manera de servir a Dios.",
  questions: ["«No oprimas al extranjero, porque extranjeros fueron ustedes». ¿Quién es el extranjero hoy?", "¿Por qué podríamos «hacer» antes de «entender» del todo?", "¿Qué acto cotidiano de justicia podrías hacer esta semana?"],
  kids: {
    title: "Reglas para ser buenos",
    story: "Dios dio muchas reglas sobre cómo tratarnos bien: ayudar a alguien aunque no sea tu amigo, ser justo, devolver lo que la gente pierde, y ser todavía más amable con quien es nuevo o está solo. ¡Vivir así hace que el mundo sea un lugar mejor!",
    word: { word: "Mishpat", meaning: "justicia, ser justo", emoji: "⚖️" },
    questions: ["¿Qué tienes que hacer si encuentras algo que alguien perdió?", "¿Cómo puedes ayudar a alguien que es nuevo?", "¿Qué regla tiene tu familia para ser amables?"],
    draw: "Dibújate ayudando a alguien."
  }
});

PS("Terumah", {
  summary: "Dios le pide al pueblo que traiga regalos de corazón — oro, plata, madera, telas y más — para construir el Mishkán, un santuario portátil. La Torá describe el Arca con sus querubines, la mesa del pan de la proposición, la menorá de oro, y las cortinas y las vigas del Mishkán.",
  quote: { text: "Háganme un santuario, y habitaré en medio de ellos.", ref: "Éxodo 25:8" },
  thought: "No «en él» sino «en medio de ellos» — Dios habita entre las personas. Cada casa con una mesa de Shabat puede volverse un pequeño santuario.",
  questions: ["¿Qué hace que tu casa se sienta como un lugar santo?", "Los regalos vinieron de «todo corazón dispuesto». ¿Qué das tú de todo corazón?", "Si pudieras agregar una cosa para hacer tu casa más sagrada, ¿cuál sería?"],
  kids: {
    title: "Construyendo la tienda especial de Dios",
    story: "Dios le pidió al pueblo que construyera una tienda especial llamada Mishkán, para estar cerca de ellos. Todos trajeron regalos — oro, telas de colores, madera y joyas. Adentro estaban el Arca dorada, una hermosa menorá y una mesa con pan.",
    word: { word: "Mishkán", meaning: "la tienda especial para Dios", emoji: "⛺" },
    questions: ["¿Qué era el Mishkán?", "¿Qué trajo el pueblo?", "¿Qué llevarías tú de regalo?"],
    draw: "Dibuja el Mishkán y la menorá de oro."
  }
});

PS("Tetzaveh", {
  summary: "El pueblo debe traer aceite de oliva puro para una luz que arda siempre. La Torá describe la ropa especial de los sacerdotes — el pectoral de Aharón con doce piedras por las doce tribus, la túnica con campanitas y la placa de oro que dice «Santo para el Señor» — y la ceremonia para consagrarlos. El nombre de Moshé no aparece en esta porción.",
  quote: { text: "Para hacer arder una luz eterna.", ref: "Éxodo 27:20" },
  thought: "El ner tamid, la luz eterna, sigue colgando en cada sinagoga. Una llama pequeña y constante puede importar más que un gran fuego que se apaga.",
  questions: ["¿Qué «luz constante» mantienes encendida en tu vida?", "Aharón llevaba los nombres de todas las tribus sobre el corazón. ¿A quién llevas tú sobre el corazón?", "¿Por qué crees que la ropa importa en los momentos santos?"],
  kids: {
    title: "Una luz que nunca se apaga",
    story: "Dios pidió aceite de oliva puro para mantener una luz encendida todo el tiempo — el ner tamid. El cohén gadol, Aharón, usaba ropa hermosa con un pectoral de doce piedras brillantes — una por cada tribu — y campanitas en su túnica.",
    word: { word: "Ner Tamid", meaning: "la luz que siempre arde", emoji: "🪔" },
    questions: ["¿Qué era el ner tamid?", "¿Cuántas piedras tenía el pectoral de Aharón?", "¿Dónde puedes ver hoy un ner tamid?"],
    draw: "Dibuja el pectoral de Aharón con doce piedras de colores."
  }
});

PS("Ki Tisa", {
  summary: "Moshé pasa cuarenta días en el monte Sinaí, y el pueblo, con miedo de que no vuelva, construye un becerro de oro. Moshé rompe las tablas, y luego le suplica a Dios que perdone al pueblo. Dios revela los Trece Atributos de Misericordia, y Moshé talla tablas nuevas. La porción también enseña el medio shékel y el mandamiento de guardar el Shabat.",
  quote: { text: "El Señor, el Señor, Dios compasivo y clemente, lento para la ira, abundante en bondad y en verdad.", ref: "Éxodo 34:6" },
  thought: "Después del peor fracaso llegaron las segundas tablas y palabras de misericordia que todavía rezamos hoy. En el judaísmo, un error nunca es el final de la historia.",
  questions: ["¿Por qué crees que el pueblo necesitaba algo que pudiera ver?", "¿Qué te ayuda a volver a empezar después de un error?", "¿De cuál de las cualidades de Dios — compasión, paciencia, bondad — quieres tener más?"],
  kids: {
    title: "El becerro de oro",
    story: "Moshé estuvo mucho tiempo arriba en el monte, y el pueblo se asustó y se impacientó. Hicieron una estatua de un becerro de oro. ¡Moshé se puso tan triste que rompió las tablas! Pero después rezó, Dios perdonó al pueblo, y Moshé recibió tablas nuevas.",
    word: { word: "Teshuvá", meaning: "pedir perdón y empezar de nuevo", emoji: "🔄" },
    questions: ["¿Por qué el pueblo hizo el becerro de oro?", "¿Qué hizo Moshé con las primeras tablas?", "¿Qué puedes hacer después de cometer un error?"],
    draw: "Dibuja a Moshé bajando con las tablas nuevas."
  }
});

PS("Vayakhel", {
  summary: "Moshé reúne al pueblo y le recuerda guardar el Shabat. Todos traen regalos para el Mishkán — ¡tantos que Moshé tiene que pedirles que paren! Betzalel, lleno de sabiduría, dirige a los artesanos, y mujeres y hombres juntos hacen el Arca, la menorá, el altar y las cortinas.",
  quote: { text: "Vino todo aquel a quien su corazón movió.", ref: "Éxodo 35:21" },
  thought: "La construcción se detiene por el Shabat: incluso el trabajo santo para por el descanso santo. Y el pueblo dio con tanta generosidad que tuvieron que decirle «basta» — un problema raro y hermoso.",
  questions: ["¿Qué regalo o talento aportas a tu comunidad?", "¿Por qué crees que la Torá une la construcción del Mishkán con el Shabat?", "¿Cuándo diste con tantas ganas que no querías parar?"],
  kids: {
    title: "¡Todos ayudan a construir!",
    story: "Moshé pidió ayuda para construir el Mishkán, y todos trajeron algo — ¡joyas, lana, madera, especias! Trajeron tanto que Moshé dijo: «¡Paren, ya tenemos suficiente!». Un artista sabio llamado Betzalel dirigió la construcción. Y todos descansaron en Shabat.",
    word: { word: "Nedivut", meaning: "generosidad", emoji: "🎁" },
    questions: ["¿Por qué Moshé dijo «paren»?", "¿Quién dirigió la construcción?", "¿Qué talento puedes compartir con los demás?"],
    draw: "Dibuja a todos trayendo regalos para el Mishkán."
  }
});

PS("Pekudei", {
  summary: "Moshé rinde cuentas con cuidado de todo el oro, la plata y el cobre usados para el Mishkán. Se termina la ropa de los sacerdotes, y Moshé arma el Mishkán. Una nube lo cubre y la gloria de Dios lo llena — y desde entonces la nube guía al pueblo en sus viajes. Termina el libro de Éxodo.",
  quote: { text: "La nube cubrió la Tienda del Encuentro, y la gloria del Señor llenó el Mishkán.", ref: "Éxodo 40:34" },
  thought: "Moshé rindió cuentas de cada moneda — la honestidad con lo que otros nos confían ya es algo santo. Al terminar el libro decimos: Jazak, jazak, venitjazek — sé fuerte, y fortalezcámonos unos a otros.",
  questions: ["¿Por qué crees que Moshé rindió cuentas con tanto cuidado?", "¿Qué significa fortalecernos unos a otros?", "¿Dónde sientes que la «nube» de Dios te guía?"],
  kids: {
    title: "¡El Mishkán está terminado!",
    story: "¡Por fin el Mishkán estaba listo! Moshé lo armó, y una nube especial lo cubrió — Dios estaba ahí. Cuando la nube se levantaba, el pueblo viajaba, y cuando se quedaba, ellos se quedaban. La nube de Dios los guio por todo el desierto.",
    word: { word: "¡Jazak!", meaning: "¡sé fuerte!", emoji: "☁️" },
    questions: ["¿Qué cubrió el Mishkán cuando estuvo terminado?", "¿Cómo sabía el pueblo cuándo viajar?", "¿Qué decimos cuando terminamos un libro de la Torá?"],
    draw: "Dibuja la nube sobre el Mishkán."
  }
});

// --- Levítico -----------------------------------------------------------------------------
PS("Vayikra", {
  summary: "Dios llama a Moshé desde el Mishkán y le enseña los distintos tipos de ofrendas (korbanot): el holocausto que sube entero a Dios, la ofrenda de harina, la ofrenda de paz que se comparte en una comida, y las ofrendas que se traen para reparar errores — con opciones más baratas para que hasta los pobres puedan traer una.",
  quote: { text: "Cuando alguno de ustedes traiga una ofrenda al Señor…", ref: "Levítico 1:2" },
  thought: "La palabra korbán viene de karov — cerca. Hoy nuestros rezos y nuestros actos de dar ocupan el lugar de las ofrendas; el objetivo es el mismo: acercarse.",
  questions: ["¿Qué te acerca a Dios o a las personas que amas?", "¿Por qué crees que había ofrendas más baratas para quienes no podían pagar más?", "¿Qué podrías «ofrecer» esta semana — tiempo, bondad, atención?"],
  kids: {
    title: "Acercarse a Dios",
    story: "Hace mucho tiempo, la gente traía regalos llamados korbanot al Mishkán para sentirse cerca de Dios. Los ricos podían traer una vaca, y los pobres un pájaro o un poco de harina — ¡todos los regalos contaban! Hoy nos acercamos a Dios con rezos y buenas acciones.",
    word: { word: "Karov", meaning: "cerca", emoji: "🤲" },
    questions: ["¿Qué traía la gente al Mishkán?", "¿Una persona pobre también podía traer un regalo?", "¿Cómo nos acercamos hoy a Dios?"],
    draw: "Dibuja algo que podrías regalar para hacer feliz a alguien."
  }
});

PS("Tzav", {
  summary: "Aharón y sus hijos reciben instrucciones para el trabajo diario de las ofrendas, incluido mantener un fuego siempre encendido sobre el altar. Moshé consagra a Aharón y a sus hijos como sacerdotes en una ceremonia de siete días, vistiéndolos con su ropa y ungiéndolos con aceite.",
  quote: { text: "Un fuego arderá siempre sobre el altar; no se apagará.", ref: "Levítico 6:6" },
  thought: "Los sacerdotes tenían que cuidar el fuego cada mañana. Mantener viva una llama espiritual pide pequeños cuidados diarios, no solo grandes momentos.",
  questions: ["¿Qué pequeño hábito diario mantiene encendido tu «fuego»?", "¿Por qué importa la rutina diaria en una vida espiritual?", "¿Qué te ayuda a seguir cuando la inspiración se apaga?"],
  kids: {
    title: "¡Que el fuego siga encendido!",
    story: "Dios les dijo a los cohanim, los sacerdotes, que mantuvieran el fuego del altar encendido todo el tiempo — de día y de noche, ¡nunca se apagaba! Cada mañana le agregaban leña. Aharón y sus hijos se vistieron con ropa especial para empezar su trabajo santo.",
    word: { word: "Esh Tamid", meaning: "un fuego que siempre arde", emoji: "🔥" },
    questions: ["¿Alguna vez se apagó el fuego del altar?", "¿Qué agregaban los cohanim cada mañana?", "¿Qué cosa buena haces todos los días?"],
    draw: "Dibuja el altar con su fuego encendido."
  }
});

PS("Shmini", {
  summary: "En el octavo día se inaugura el Mishkán y baja fuego del cielo. Pero los hijos de Aharón, Nadav y Avihú, traen un «fuego extraño» y mueren, y Aharón calla en su dolor. Luego la porción enseña qué animales, peces y aves se pueden comer — las leyes de la kashrut.",
  quote: { text: "Y Aharón calló.", ref: "Levítico 10:3" },
  thought: "A veces no hay palabras, y el silencio es la respuesta más honesta. La kashrut también enseña que incluso comer se puede hacer con conciencia y santidad.",
  questions: ["¿Cuándo el silencio es más sabio que las palabras?", "¿Por qué crees que a la Torá le importa lo que comemos?", "¿Cómo puede una comida volverse algo santo?"],
  kids: {
    title: "¿Qué animales podemos comer?",
    story: "Dios enseñó qué animales son kasher. Los animales que rumian y tienen la pezuña partida — como las vacas y las ovejas — son kasher. Los peces necesitan aletas y escamas. Los cerdos, los camellos y los conejos no son kasher. Comer kasher ayuda a que cada comida sea especial.",
    word: { word: "Kasher", meaning: "apto para comer", emoji: "🐟" },
    questions: ["¿Qué dos señales tiene un animal kasher?", "¿Qué necesita un pez kasher?", "¿Cuál es tu comida favorita de Shabat?"],
    draw: "Dibuja un pez kasher con aletas y escamas."
  }
});

PS("Tazria", {
  summary: "Esta porción empieza con las leyes después del parto y el brit milá en el octavo día. Después describe la tzaráat — una afección de la piel que examina el sacerdote. Quien tiene tzaráat se queda un tiempo fuera del campamento hasta curarse. Los rabinos relacionaron la tzaráat con el lashón hará, el habla que lastima.",
  quote: { text: "Habitará solo; fuera del campamento será su morada.", ref: "Levítico 13:46" },
  thought: "Los rabinos enseñaron que la tzaráat venía del lashón hará — las palabras que lastiman. Las palabras que separan a las personas llevaban a un tiempo de separación, para pensar en el poder de lo que decimos.",
  questions: ["¿Por qué las palabras que lastiman podrían compararse con una enfermedad?", "¿Cómo podemos frenar un chisme antes de que empiece?", "¿Qué palabras te sanaron?"],
  kids: {
    title: "El poder de las palabras",
    story: "Nuestros maestros dicen que decir cosas feas sobre las personas — lashón hará — puede lastimar como una enfermedad. ¡Las palabras son poderosas! Las palabras amables pueden hacer sentir muy bien a alguien, y las palabras feas pueden lastimar de verdad. Por eso tratamos de usar nuestras palabras para ser amables.",
    word: { word: "Lashón Hará", meaning: "hablar mal de los demás", emoji: "💬" },
    questions: ["¿Qué es el lashón hará?", "¿Cómo pueden lastimar las palabras?", "¿Qué palabras amables puedes decirle hoy a alguien?"],
    draw: "Dibuja un globo de diálogo con palabras amables adentro."
  }
});

PS("Metzora", {
  summary: "La persona que se curó de la tzaráat pasa por una ceremonia de purificación con dos pájaros, madera de cedro, hilo carmesí e hisopo, y vuelve a la comunidad. La porción también describe la tzaráat que puede aparecer en las paredes de una casa, y otras leyes de pureza.",
  quote: { text: "Esta será la ley del metzorá el día de su purificación.", ref: "Levítico 14:2" },
  thought: "El sacerdote sale a buscar a la persona fuera del campamento para traerla de vuelta. Sanar no es solo mejorarse — es ser recibido de nuevo en casa.",
  questions: ["¿Cómo podemos ayudar a volver a alguien que se siente dejado de lado?", "¿Por qué crees que el sacerdote salía a buscar a la persona, en vez de esperarla?", "¿Qué te ayuda a empezar de nuevo?"],
  kids: {
    title: "¡Bienvenido de vuelta!",
    story: "Cuando alguien que tenía que quedarse fuera del campamento se mejoraba, el cohén salía a verlo. Después había una ceremonia especial, ¡y podía volver a casa con todos! Es una mitzvá ayudar a que las personas se sientan bienvenidas otra vez.",
    word: { word: "Tahará", meaning: "volverse puro, un nuevo comienzo", emoji: "🕊️" },
    questions: ["¿Quién iba a ver a la persona fuera del campamento?", "¿Adónde iba la persona después de mejorarse?", "¿Cómo puedes incluir a alguien que se siente dejado de lado?"],
    draw: "Dibuja una fiesta de bienvenida."
  }
});

PS("Achrei Mot", {
  summary: "Después de la muerte de los hijos de Aharón, Dios enseña el servicio de Yom Kipur: el sumo sacerdote entra al Santo de los Santos una vez al año, y se eligen dos chivos — uno se ofrece a Dios, el otro se envía al desierto llevando los errores del pueblo. La porción también enseña leyes de santidad en la vida familiar.",
  quote: { text: "Porque en este día se hará expiación por ustedes, para purificarlos.", ref: "Levítico 16:30" },
  thought: "Una vez al año todo se limpia y volvemos a empezar. Pero no hace falta esperar a Yom Kipur — cada Shabat es una pequeña oportunidad de dejar lo que nos pesa.",
  questions: ["¿Qué te gustaría «mandar lejos» esta semana?", "¿Por qué crees que necesitamos un día para empezar de nuevo?", "¿Cómo haces las paces contigo mismo después de una semana difícil?"],
  kids: {
    title: "Un día para empezar de nuevo",
    story: "Dios le enseñó a Aharón sobre un día muy especial — Yom Kipur. Una vez al año, el cohén gadol entraba a la habitación más santa y le pedía a Dios que perdonara a todos. Es un día para pedir perdón y empezar de nuevo, como una página limpia y nueva.",
    word: { word: "Kapará", meaning: "ser perdonado", emoji: "📄" },
    questions: ["¿De qué día especial habla esta porción?", "¿Quién entraba a la habitación más santa?", "¿A quién podrías pedirle perdón?"],
    draw: "Dibuja una página limpia y nueva con algo bueno que vas a hacer."
  }
});

PS("Kedoshim", {
  summary: "Dios le dice a todo el pueblo: «Sean santos, porque Yo soy santo». La santidad se explica en la vida cotidiana: respetar a los padres, guardar el Shabat, dejar las esquinas del campo para los pobres, pagar a tiempo a los trabajadores, no poner un obstáculo delante del ciego, juzgar con justicia, no vengarse ni guardar rencor — y amar al prójimo como a uno mismo.",
  quote: { text: "Amarás a tu prójimo como a ti mismo.", ref: "Levítico 19:18" },
  thought: "Aquí la santidad no se trata de estar lejos del mundo — se trata de cómo tratamos a los vecinos, a los trabajadores y a los extranjeros. Rabí Akiva llamó a «ama a tu prójimo» un gran principio de la Torá.",
  questions: ["¿Qué significa amar al prójimo «como a ti mismo»?", "¿Qué acto cotidiano de esta porción podrías probar esta semana?", "¿En qué se diferencia la santidad de simplemente ser amable?"],
  kids: {
    title: "Ama a tu prójimo",
    story: "Dios dijo: «¡Sean santos!». ¿Cómo? Siendo buenos todos los días: respetar a los padres, compartir con quien necesita ayuda, no engañar a nadie y querer a tu prójimo como te quieres a ti mismo. ¡Ser santo es ser bueno con los demás!",
    word: { word: "Kedushá", meaning: "santidad", emoji: "❤️" },
    questions: ["¿Cómo podemos ser santos?", "¿Qué significa «ama a tu prójimo como a ti mismo»?", "¿Cómo puedes ser un buen vecino esta semana?"],
    draw: "Dibújate con un amigo ayudándose el uno al otro."
  }
});

PS("Emor", {
  summary: "Se enseñan reglas especiales para los sacerdotes. Después la Torá enumera los tiempos santos del año: Shabat, Pésaj, la cuenta del Ómer, Shavuot, Rosh Hashaná, Yom Kipur y Sucot. La porción termina con la lámpara del Mishkán y el pan de la proposición.",
  quote: { text: "Estas son las fiestas señaladas del Señor, convocaciones santas.", ref: "Levítico 23:4" },
  thought: "El calendario judío es un viaje a través del año — de la libertad en Pésaj a la Torá en Shavuot y a la alegría en Sucot. Cada festividad es un encuentro con Dios, y el Shabat aparece primero en la lista.",
  questions: ["¿Cuál es tu festividad judía favorita, y por qué?", "¿Por qué crees que el Shabat aparece antes que todas las festividades?", "¿Cómo nos ayudan las festividades a recordar quiénes somos?"],
  kids: {
    title: "Las fiestas del año",
    story: "¡Dios nos dio días especiales para celebrar! El Shabat cada semana, Pésaj con matzá, Shavuot cuando recibimos la Torá, Rosh Hashaná con el shofar, Yom Kipur, y Sucot cuando nos sentamos en la sucá. ¡Cada fiesta es como una celebración con Dios!",
    word: { word: "Moadim", meaning: "las fiestas", emoji: "🎉" },
    questions: ["¿Qué fiesta llega todas las semanas?", "¿Qué comemos en Pésaj?", "¿Cuál es tu fiesta favorita?"],
    draw: "Dibuja tu fiesta favorita."
  }
});

PS("Behar", {
  summary: "En el monte Sinaí, Dios enseña la Shemitá: cada séptimo año la tierra descansa y no se cultiva. Cada quincuagésimo año es el Iovel (Jubileo), cuando la tierra vuelve a sus familias originales y los siervos quedan libres. La porción enseña a cuidar a quienes pasan por tiempos difíciles — prestar sin interés y ayudarlos a ponerse de pie.",
  quote: { text: "Proclamarán libertad en la tierra para todos sus habitantes.", ref: "Levítico 25:10" },
  thought: "Hasta la tierra tiene su Shabat. Estas palabras están grabadas en la Campana de la Libertad de Estados Unidos — la idea de que la libertad y el descanso son de todos.",
  questions: ["¿Por qué crees que hasta la tierra necesita descansar?", "¿Cómo podemos ayudar a alguien a ponerse de pie sin avergonzarlo?", "¿Cómo sería un «año de Shabat» en tu vida?"],
  kids: {
    title: "¡Hasta la tierra descansa!",
    story: "Dios dijo: cada siete años, los agricultores tienen que dejar descansar los campos — ¡nada de sembrar! Es como un Shabat para la tierra. Y cada cincuenta años, en el Iovel, todos los que tenían que trabajar para otros quedaban libres, y las familias recuperaban su tierra.",
    word: { word: "Shemitá", meaning: "el año de descanso de la tierra", emoji: "🌱" },
    questions: ["¿Cada cuántos años descansa la tierra?", "¿Qué pasaba en el año cincuenta?", "¿Por qué es bueno descansar?"],
    draw: "Dibuja un campo descansando al sol."
  }
});

PS("Bechukotai", {
  summary: "Dios promete bendiciones si el pueblo sigue los mandamientos — lluvia a su tiempo, paz en la tierra y Dios caminando entre ellos — y advierte de dificultades si los abandonan. Aun así, Dios promete no romper nunca el pacto. El libro de Levítico termina con las leyes de los votos y de los regalos al Mishkán.",
  quote: { text: "Caminaré entre ustedes, y seré su Dios.", ref: "Levítico 26:12" },
  thought: "Incluso después de las advertencias más duras, la Torá promete: Dios recordará el pacto. La relación nunca se rompe del todo.",
  questions: ["¿Qué significa «caminar» con Dios?", "¿Qué bendiciones de tu vida son fáciles de olvidar?", "¿Cómo cumples una promesa cuando se vuelve difícil?"],
  kids: {
    title: "La promesa de Dios",
    story: "Dios prometió: si seguimos la Torá, habrá lluvia en el momento justo, mucha comida y paz. Y Dios dijo: «¡Caminaré entre ustedes!». Aunque las cosas sean difíciles, Dios nunca se olvida de la promesa especial con el pueblo judío.",
    word: { word: "Brit", meaning: "una promesa, un pacto", emoji: "🤝" },
    questions: ["¿Qué prometió Dios?", "¿Dios se olvida de la promesa?", "¿Qué promesa hiciste y cumpliste?"],
    draw: "Dibuja la lluvia cayendo sobre un jardín."
  }
});

// --- Números -----------------------------------------------------------------------------
PS("Bamidbar", {
  summary: "En el desierto de Sinaí, Moshé cuenta a los israelitas tribu por tribu. Cada tribu acampa en su lugar alrededor del Mishkán, bajo su propia bandera, y a los levitas se les da la tarea de cuidar el Mishkán y llevarlo en el viaje.",
  quote: { text: "Hagan el censo de toda la comunidad… por el número de los nombres.", ref: "Números 1:2" },
  thought: "Dios contó al pueblo «por nombre» — no como una multitud, sino uno por uno. Cada persona cuenta, y cada tribu tenía su propio lugar alrededor del centro.",
  questions: ["¿Qué te hace sentir tenido en cuenta — que de verdad importas?", "Cada tribu tenía su propia bandera. ¿Qué habría en la bandera de tu familia?", "¿Por qué crees que la Torá se dio en un desierto, un lugar que no es de nadie?"],
  kids: {
    title: "¡Todos cuentan!",
    story: "En el desierto, Dios le dijo a Moshé que contara a todo el pueblo — ¡uno por uno, por su nombre! Cada una de las doce tribus acampaba alrededor del Mishkán con su propia bandera de colores. Todos tenían un lugar especial.",
    word: { word: "Midbar", meaning: "el desierto", emoji: "🏜️" },
    questions: ["¿Dónde estaban los israelitas?", "¿Cuántas tribus había?", "¿Qué pondrías en tu propia bandera?"],
    draw: "Diseña la bandera de tu familia."
  }
});

PS("Nasso", {
  summary: "Las familias levitas reciben sus tareas. La Torá enseña sobre el nazir, que promete no tomar vino ni cortarse el pelo durante un tiempo, y da la bendición sacerdotal. En la inauguración del Mishkán, cada uno de los doce jefes de tribu trae un regalo idéntico, cada uno en su día.",
  quote: { text: "Que el Señor te bendiga y te guarde.", ref: "Números 6:24" },
  thought: "Doce jefes trajeron exactamente el mismo regalo, pero la Torá enumera cada uno completo — porque cada regalo venía de un corazón distinto. Y muchos padres dan la bendición sacerdotal a sus hijos cada viernes a la noche.",
  questions: ["¿Por qué crees que la Torá repite el mismo regalo doce veces?", "¿Qué bendición le darías a alguien esta noche?", "¿Cómo puede un mismo acto significar algo distinto para personas distintas?"],
  kids: {
    title: "La bendición sacerdotal",
    story: "Dios les dio a los cohanim palabras hermosas para bendecir al pueblo: «Que Dios te bendiga y te guarde. Que Dios brille sobre ti. Que Dios te dé paz». ¡Muchos padres les dicen estas mismas palabras a sus hijos cada viernes a la noche!",
    word: { word: "Birkat Kohanim", meaning: "la bendición sacerdotal", emoji: "✋" },
    questions: ["¿Quién daba la bendición al pueblo?", "¿Cuándo se la dicen muchos padres a sus hijos?", "¿Qué significa «shalom»?"],
    draw: "Dibuja unas manos dando una bendición."
  }
});

PS("Beha’alotcha", {
  summary: "Aharón enciende la menorá, y el pueblo parte del Sinaí siguiendo a la nube. El pueblo se queja del maná y extraña la comida de Egipto. Moshé, desbordado, recibe a setenta ancianos para que lo ayuden. Miriam habla contra Moshé y le sale tzaráat; Moshé reza por ella: «¡Por favor, Dios, cúrala!».",
  quote: { text: "Cuando enciendas las lámparas…", ref: "Números 8:2" },
  thought: "El rezo de Moshé por Miriam tiene apenas cinco palabras hebreas — El na refá na la. A veces los rezos más cortos son los más poderosos.",
  questions: ["¿Por qué a veces la gente extraña incluso los tiempos difíciles del pasado?", "Moshé necesitaba ayuda para guiar. ¿Cuándo pides ayuda tú?", "¿Por quién dirías ahora un rezo corto?"],
  kids: {
    title: "Encendiendo la menorá",
    story: "Aharón encendió la menorá de oro en el Mishkán, y su luz brilló con fuerza. Después el pueblo empezó a viajar, siguiendo la nube de Dios. Cuando Miriam se enfermó, Moshé dijo un rezo cortito: «¡Por favor, Dios, cúrala!» — y ella se mejoró.",
    word: { word: "Menorá", meaning: "la lámpara", emoji: "🕎" },
    questions: ["¿Quién encendió la menorá?", "¿Qué seguía el pueblo cuando viajaba?", "¿Qué rezo cortito dijo Moshé?"],
    draw: "Dibuja a Aharón encendiendo la menorá."
  }
});

PS("Sh’lach", {
  summary: "Moshé envía a doce espías a explorar la Tierra de Israel. Vuelven con uvas gigantes, pero diez dicen que la gente de allí es demasiado fuerte. Solo Kalev y Iehoshúa dicen: «¡Podemos hacerlo!». El pueblo se desanima, y tiene que andar cuarenta años por el desierto. La porción termina con la mitzvá del tzitzit.",
  quote: { text: "Subamos ahora mismo y tomemos posesión de ella, porque sin duda podemos hacerlo.", ref: "Números 13:30" },
  thought: "Los doce vieron la misma tierra. Diez vieron gigantes; dos vieron un regalo. Cómo miramos las cosas puede cambiar adónde llegamos.",
  questions: ["¿Cuándo el miedo hizo que algo pareciera más grande de lo que era?", "¿Qué ayudó a Kalev y a Iehoshúa a ver distinto?", "El tzitzit nos recuerda las mitzvot. ¿Qué te recuerda a ti lo que importa?"],
  kids: {
    title: "Los doce espías",
    story: "Moshé envió a doce espías a ver la Tierra de Israel. ¡Trajeron uvas tan grandes que hacían falta dos personas para cargarlas! Diez espías dijeron: «¡Somos demasiado pequeños!». Pero Kalev y Iehoshúa dijeron: «¡Con la ayuda de Dios, podemos!».",
    word: { word: "Emuná", meaning: "confianza, fe", emoji: "🍇" },
    questions: ["¿Cuántos espías fueron?", "¿Qué trajeron de vuelta?", "¿Qué dos espías fueron valientes?"],
    draw: "Dibuja a dos espías cargando un racimo de uvas gigante."
  }
});

PS("Korach", {
  summary: "Kóraj, un levita, reúne seguidores y desafía el liderazgo de Moshé y Aharón, diciendo que todos son igual de santos. La tierra se abre y se traga a los rebeldes. Para mostrar a quién eligió Dios, cada jefe de tribu deja una vara en el Mishkán, y la vara de Aharón florece y da almendras.",
  quote: { text: "Toda la congregación es santa, todos ellos.", ref: "Números 16:3" },
  thought: "Las palabras de Kóraj suenan nobles, pero su objetivo era el poder para sí mismo. Pirkei Avot llama a su disputa «no en nombre del cielo». Un buen desacuerdo busca la verdad, no la victoria.",
  questions: ["¿Qué hace que una discusión sea «en nombre del cielo»?", "¿Cómo puedes darte cuenta de que alguien quiere poder y no lo correcto?", "¿Cómo discrepan con respeto en tu casa?"],
  kids: {
    title: "La vara que floreció",
    story: "Kóraj quería ser el líder en lugar de Moshé y Aharón, y armó una gran pelea. Para mostrar a quién eligió Dios, cada tribu dejó un palo en el Mishkán durante la noche. ¡A la mañana, en el palo de Aharón habían crecido flores y almendras!",
    word: { word: "Majloket", meaning: "una discusión", emoji: "🌸" },
    questions: ["¿Quién quería ser el líder?", "¿Qué creció en el palo de Aharón?", "¿Cómo puedes no estar de acuerdo con alguien de buena manera?"],
    draw: "Dibuja la vara de Aharón con flores y almendras."
  }
});

PS("Chukat", {
  summary: "La Torá enseña la ley misteriosa de la vaca roja. Muere Miriam, y el pozo que la seguía se seca. El pueblo se queja de sed; Dios le dice a Moshé que le hable a la roca, pero Moshé la golpea, y se entera de que no entrará en la tierra. Muere Aharón, y el pueblo lo llora durante treinta días.",
  quote: { text: "Háblenle a la roca delante de ellos, y dará su agua.", ref: "Números 20:8" },
  thought: "La tradición dice que un pozo seguía al pueblo por el mérito de Miriam. Cuando una persona querida ya no está, muchas veces descubrimos cuánto nos daba en silencio.",
  questions: ["¿Quién te da «agua» en silencio — fuerza y cuidado?", "¿Por qué crees que hablar importaba más que golpear?", "¿Cómo manejas el enojo con las personas que quieres?"],
  kids: {
    title: "Agua de una roca",
    story: "El pueblo tenía sed en el desierto. Dios le dijo a Moshé: «Háblale a la roca, y saldrá agua». Pero Moshé estaba enojado y golpeó la roca. Salió agua a borbotones para todos — pero Dios quería que Moshé usara palabras, no un palo.",
    word: { word: "Máim", meaning: "agua", emoji: "💧" },
    questions: ["¿Qué le dijo Dios a Moshé que hiciera con la roca?", "¿Qué hizo Moshé en cambio?", "¿Por qué es mejor usar palabras cuando estamos enojados?"],
    draw: "Dibuja el agua saliendo a borbotones de la roca."
  }
});

PS("Balak", {
  summary: "Balak, rey de Moab, contrata al profeta Bilam para maldecir a Israel. En el camino, la burra de Bilam ve a un ángel que bloquea el paso ¡y habla! Bilam intenta tres veces maldecir a Israel, pero cada vez le salen bendiciones — entre ellas «Qué hermosas son tus tiendas, Iaakov».",
  quote: { text: "¡Qué hermosas son tus tiendas, Iaakov, tus moradas, Israel!", ref: "Números 24:5" },
  thought: "Palabras pensadas para maldecir se volvieron uno de nuestros rezos más queridos, Ma Tovu, que se dice al entrar a la sinagoga. Y a veces hasta una burra ve lo que un profeta no ve.",
  questions: ["¿Qué hace que una casa sea una «tienda hermosa»?", "¿Cuándo algo pensado para hacer daño se convirtió en una bendición?", "¿Qué podríamos estar pasando por alto que alguien «más simple» ve con claridad?"],
  kids: {
    title: "La burra que habla",
    story: "El rey Balak quería que Bilam dijera cosas feas sobre los israelitas. En el camino, la burra de Bilam vio un ángel y se detuvo — ¡y después la burra habló! Cuando Bilam intentó maldecir a los israelitas, solo le salieron bendiciones hermosas: «¡Qué lindas son tus tiendas, Israel!».",
    word: { word: "Ma Tovu", meaning: "¡qué hermoso!", emoji: "🫏" },
    questions: ["¿Qué vio la burra?", "¿Qué cosa sorprendente hizo la burra?", "¿Qué salió cuando Bilam intentó maldecir?"],
    draw: "Dibuja la burra que habla de Bilam."
  }
});

PS("Pinchas", {
  summary: "Pinjás es recompensado con un pacto de paz. Se hace un nuevo censo antes de entrar en la tierra. Las cinco hijas de Tzelofjad piden la herencia de su padre, y Dios dice que tienen razón. Iehoshúa es elegido para guiar al pueblo después de Moshé, y la porción enumera las ofrendas de cada festividad del año.",
  quote: { text: "Dennos una parte entre los hermanos de nuestro padre.", ref: "Números 27:4" },
  thought: "Cinco hermanas se pusieron de pie y pidieron con respeto lo que era justo — y la ley cambió. Hacer una buena pregunta puede hacer brillar la justicia de la Torá.",
  questions: ["¿Cuándo está bien pedir que cambie una regla?", "¿Qué hizo tan fuerte el pedido de las hijas de Tzelofjad?", "¿Qué cualidades buscas en un líder como Iehoshúa?"],
  kids: {
    title: "Cinco hermanas valientes",
    story: "Cinco hermanas — Majlá, Noá, Joglá, Milká y Tirtzá — no tenían hermanos. Le preguntaron a Moshé: «¿Podemos quedarnos con la tierra de nuestro padre?». Moshé le preguntó a Dios, y Dios dijo: «¡Tienen razón!». Y Iehoshúa fue elegido como el próximo líder.",
    word: { word: "Tzédek", meaning: "justicia", emoji: "👭" },
    questions: ["¿Cuántas hermanas eran?", "¿Qué pidieron?", "¿Qué dijo Dios?"],
    draw: "Dibuja a las cinco hermanas juntas."
  }
});

PS("Matot", {
  summary: "Moshé enseña la importancia de cumplir los votos y las promesas. Los israelitas pelean contra los midianitas. Las tribus de Reuvén y Gad piden establecerse al este del Jordán, donde la tierra es buena para sus rebaños; Moshé acepta, siempre que primero ayuden a sus hermanos a conquistar la tierra.",
  quote: { text: "No faltará a su palabra; hará todo lo que salga de su boca.", ref: "Números 30:3" },
  thought: "Nuestras palabras crean compromisos. Y Reuvén y Gad pudieron establecerse solo después de prometer estar junto a todos los demás — ninguna tribu está sola.",
  questions: ["¿Por qué las palabras importan tanto en el judaísmo?", "¿Cuándo es difícil cumplir una promesa?", "¿Cómo podemos estar junto a otros aunque nosotros ya estemos «establecidos»?"],
  kids: {
    title: "Cumplir tu palabra",
    story: "Moshé enseñó: cuando haces una promesa, ¡cúmplela! Dos tribus, Reuvén y Gad, tenían muchas ovejas y querían quedarse del otro lado del río, donde había pasto verde. Moshé dijo que sí — si prometían ayudar primero a todos los demás. ¡Y cumplieron su promesa!",
    word: { word: "Néder", meaning: "una promesa", emoji: "🐑" },
    questions: ["¿Qué enseña Moshé sobre las promesas?", "¿Por qué Reuvén y Gad querían esa tierra?", "¿Qué prometieron hacer primero?"],
    draw: "Dibuja ovejas en campos verdes junto al río."
  }
});

PS("Masei", {
  summary: "La Torá enumera las cuarenta y dos paradas del viaje de los israelitas desde Egipto hasta la orilla de la Tierra Prometida. Se describen las fronteras de la tierra, se dan ciudades a los levitas y se apartan seis ciudades de refugio. Termina el libro de Números.",
  quote: { text: "Estos son los viajes de los Hijos de Israel.", ref: "Números 33:1" },
  thought: "Cada parada se recuerda — incluso las difíciles. Nuestros propios viajes, con todos sus desvíos, son parte de quienes llegamos a ser.",
  questions: ["¿Qué «paradas» de tu vida te formaron más?", "¿Por qué crees que la Torá enumera cada una de las paradas?", "¿Hacia dónde crees que va tu viaje?"],
  kids: {
    title: "El largo viaje",
    story: "La Torá recuerda cada lugar donde acamparon los israelitas en su largo viaje por el desierto — ¡cuarenta y dos paradas! Algunas fueron fáciles y otras difíciles, pero cada una fue parte de la aventura. ¡Ahora ya estaban casi en la Tierra de Israel!",
    word: { word: "Masá", meaning: "un viaje", emoji: "🗺️" },
    questions: ["¿Cuántas paradas tuvo el viaje?", "¿Adónde iban?", "¿Cuál es el mejor viaje que hiciste?"],
    draw: "Dibuja el mapa de un viaje con muchas paradas."
  }
});

// --- Deuteronomio ---------------------------------------------------------------------------
PS("Devarim", {
  summary: "En las últimas semanas de su vida, Moshé empieza sus discursos de despedida al pueblo en las llanuras de Moab. Repasa sus cuarenta años en el desierto — el nombramiento de los jueces, la historia de los espías y las batallas del camino — recordándoles todo lo que vivieron juntos.",
  quote: { text: "Estas son las palabras que habló Moshé a todo Israel.", ref: "Deuteronomio 1:1" },
  thought: "Moshé dijo una vez «no soy hombre de palabras» — y ahora da un libro entero de ellas. Las personas crecen hasta llegar a lo que alguna vez creyeron que no podían hacer.",
  questions: ["¿En qué creciste que alguna vez parecía imposible?", "¿Por qué crees que Moshé volvió a contar la historia del viaje?", "¿Qué lecciones de tu pasado compartirías con la próxima generación?"],
  kids: {
    title: "Moshé recuerda",
    story: "Moshé se estaba poniendo viejo, y reunió a todo el pueblo para recordar juntos su largo viaje: la salida de Egipto, cuando recibieron la Torá, el camino por el desierto. ¡Moshé, que una vez dijo que no sabía hablar bien, ahora daba los discursos más hermosos!",
    word: { word: "Devarim", meaning: "palabras", emoji: "🗣️" },
    questions: ["¿Quién dio los grandes discursos?", "¿Qué le recordó Moshé al pueblo?", "¿Cuál es un recuerdo favorito de tu familia?"],
    draw: "Dibuja un recuerdo favorito de tu familia."
  }
});

PS("Vaetchanan", {
  summary: "Moshé suplica entrar en la tierra, y Dios dice que no. Repite los Diez Mandamientos y enseña el Shemá: «Escucha, Israel, el Señor es nuestro Dios, el Señor es Uno», con el mandato de amar a Dios con todo el corazón, toda el alma y todas las fuerzas, de enseñar estas palabras a los hijos y de escribirlas en los marcos de las puertas.",
  quote: { text: "Escucha, Israel: el Señor es nuestro Dios, el Señor es Uno.", ref: "Deuteronomio 6:4" },
  thought: "El Shemá — que se dice a la mañana, a la noche y antes de dormir — aparece aquí por primera vez. El amor a Dios está pensado para llenar el corazón, la casa, el marco de la puerta y la conversación con nuestros hijos.",
  questions: ["¿Qué significa amar a Dios «con todo tu corazón»?", "¿Cómo transmites lo que más importa a la próxima generación?", "El rezo de Moshé no fue respondido como él quería. ¿Cómo manejas tú un «no»?"],
  kids: {
    title: "Shemá Israel",
    story: "Moshé enseñó las palabras más famosas de la Torá: «Shemá Israel — Escucha, Israel, ¡Dios es Uno!». Decimos el Shemá a la mañana, a la noche y antes de dormir. ¡Y lo escribimos en la mezuzá de nuestras puertas!",
    word: { word: "Shemá", meaning: "escucha", emoji: "👂" },
    questions: ["¿Qué significa «Shemá»?", "¿Cuándo decimos el Shemá?", "¿Dónde más está escrito el Shemá?"],
    draw: "Dibuja una mezuzá en tu puerta."
  }
});

PS("Eikev", {
  summary: "Moshé promete bendiciones por cumplir las mitzvot y le recuerda al pueblo el maná y cómo Dios los cuidó en el desierto. Les advierte que no se olviden de Dios cuando estén cómodos, y enseña la mitzvá de bendecir a Dios después de comer. Aquí aparece el segundo párrafo del Shemá.",
  quote: { text: "Comerás, te saciarás y bendecirás al Señor tu Dios.", ref: "Deuteronomio 8:10" },
  thought: "La mitzvá de bendecir después de comer viene de este versículo — Birkat Hamazón. Es fácil rezar cuando tenemos hambre; la Torá nos pide recordar agradecer cuando estamos llenos.",
  questions: ["¿Por qué es más difícil decir gracias cuando las cosas van bien?", "¿Por qué estás agradecido en esta comida?", "¿Cómo te mantienes humilde cuando la vida es cómoda?"],
  kids: {
    title: "Decir gracias después de comer",
    story: "Moshé enseñó: «¡Cuando comas y estés lleno, dale las gracias a Dios!». Por eso decimos una berajá después de las comidas, llamada Birkat Hamazón. Moshé también les recordó a todos cómo Dios les dio maná del cielo en el desierto.",
    word: { word: "Hakarat Hatov", meaning: "decir gracias", emoji: "🙏" },
    questions: ["¿Cuándo decimos Birkat Hamazón?", "¿Qué comida caía del cielo en el desierto?", "¿Por qué estás agradecido hoy?"],
    draw: "Dibuja tu comida favorita y un gran «gracias»."
  }
});

PS("Re’eh", {
  summary: "Moshé pone delante del pueblo una bendición y una maldición — la elección es de ellos. Enseña sobre el lugar que Dios elegirá para el culto, las leyes de la kashrut, los diezmos, la condonación de deudas de la Shemitá, abrir la mano al pobre y las tres fiestas de peregrinación en las que todos se alegran juntos.",
  quote: { text: "Miren, hoy pongo delante de ustedes una bendición y una maldición.", ref: "Deuteronomio 11:26" },
  thought: "«Abrirás tu mano» al pobre — y te alegrarás en las fiestas con el extranjero, el huérfano y la viuda. En el judaísmo, la alegría está hecha para compartirse.",
  questions: ["¿Qué decisiones de esta semana fueron, en el fondo, elegir entre la bendición y su contrario?", "¿A quién podrías incluir en tu celebración?", "¿Por qué crees que la Torá nos ordena estar alegres en las fiestas?"],
  kids: {
    title: "¡Elige lo bueno!",
    story: "Moshé le dijo al pueblo: «¡Miren! ¡Pueden elegir una bendición!». Cada día podemos elegir ser buenos, compartir y hacer mitzvot. Moshé también dijo que abramos la mano para ayudar a quien lo necesita, y que nos aseguremos de que todos estén felices en las fiestas.",
    word: { word: "Bejirá", meaning: "elección", emoji: "✋" },
    questions: ["¿Qué dijo Moshé que podemos elegir?", "¿Cómo podemos ayudar a quien lo necesita?", "¿Qué buena elección hiciste hoy?"],
    draw: "Dibuja una mano abierta compartiendo con los demás."
  }
});

PS("Shoftim", {
  summary: "El pueblo debe nombrar jueces y funcionarios justos en cada ciudad — «Justicia, justicia perseguirás». La Torá fija reglas para los reyes, los sacerdotes y los profetas, las ciudades de refugio, los testigos honestos e incluso para la guerra: no talar los árboles frutales durante un sitio.",
  quote: { text: "Justicia, justicia perseguirás.", ref: "Deuteronomio 16:20" },
  thought: "¿Por qué «justicia» dos veces? Nuestros maestros dijeron: persigue la justicia con medios justos. E incluso en la guerra la Torá protege los árboles frutales — cuidar la creación es parte de la justicia.",
  questions: ["¿Qué significa «perseguir» la justicia, y no solo esperarla?", "¿Por qué crees que la Torá protege los árboles frutales?", "¿Dónde puedes traer más justicia a tu mundo?"],
  kids: {
    title: "Ser justos",
    story: "Dios dijo que cada ciudad necesita jueces justos que no tomen partido ni acepten regalos para cambiar de opinión. «Tzédek, tzédek tirdof — ¡Justicia, justicia, corre detrás de ella!». La Torá dice incluso que hay que proteger los árboles frutales, porque ayudan a todos.",
    word: { word: "Shofet", meaning: "un juez", emoji: "🌳" },
    questions: ["¿Cómo tiene que ser un buen juez?", "¿Qué árboles protege la Torá?", "¿Cómo puedes ser justo cuando juegas con tus amigos?"],
    draw: "Dibuja un árbol frutal lleno de frutas."
  }
});

PS("Ki Teitzei", {
  summary: "Esta porción tiene más mitzvot que ninguna otra — setenta y cuatro. Entre ellas: devolver objetos perdidos, ayudar a un animal caído, poner una baranda en el techo por seguridad, ahuyentar a la madre pájaro antes de tomar los huevos, pagar a tiempo a los trabajadores, pesas y medidas justas, y recordar a Amalek.",
  quote: { text: "No podrás desentenderte.", ref: "Deuteronomio 22:3" },
  thought: "Ver un objeto perdido o un animal caído y mirar para otro lado no está permitido: «No podrás desentenderte». La santidad es notar y dar un paso adelante.",
  questions: ["¿Cuándo es tentador «mirar para otro lado»?", "¿Cuál de estas mitzvot cotidianas te sorprende?", "¿Cómo podemos hacer más seguras nuestras casas y nuestros caminos para los demás?"],
  kids: {
    title: "¡Muchas mitzvot!",
    story: "¡Esta porción tiene más mitzvot que ninguna otra en toda la Torá! Si encuentras algo que alguien perdió — devuélvelo. Si un animal se cae — ayúdalo a levantarse. Pon una baranda en el techo para que nadie se caiga. Y sé delicado con la mamá pájaro. ¡Cada mitzvá es una manera de cuidar!",
    word: { word: "Hashavat Avedá", meaning: "devolver lo perdido", emoji: "🐦" },
    questions: ["¿Qué tienes que hacer si encuentras algo perdido?", "¿Por qué poner una baranda en el techo?", "¿Qué mitzvá puedes hacer esta semana?"],
    draw: "Dibújate devolviendo algo que alguien perdió."
  }
});

PS("Ki Tavo", {
  summary: "Cuando el pueblo entre en la tierra, tiene que llevar sus primeros frutos al Templo y contar con gratitud la historia de sus antepasados. Tiene que escribir la Torá sobre piedras y escuchar bendiciones y maldiciones en dos montes. Moshé les recuerda que Dios les dio «un corazón para entender, ojos para ver y oídos para oír».",
  quote: { text: "Te alegrarás con todo el bien que el Señor tu Dios te dio.", ref: "Deuteronomio 26:11" },
  thought: "El agricultor traía el primerísimo fruto — no lo que sobraba — con un relato de gratitud. La gratitud empieza por notar las primeras cosas buenas antes de darlas por sentadas.",
  questions: ["¿Por qué «primeros frutos» — primeras cosas buenas — estás agradecido?", "¿Por qué crees que el agricultor tenía que contar la historia de la familia?", "¿Qué hace falta para tener «ojos para ver» lo bueno?"],
  kids: {
    title: "Los primeros frutos",
    story: "Cuando empezaban a crecer las frutas de los agricultores en la Tierra de Israel, llevaban las primeras y mejores frutas en una canasta al Templo para agradecerle a Dios. ¡Había música y desfiles! Era una gran fiesta de agradecimiento.",
    word: { word: "Bikurim", meaning: "los primeros frutos", emoji: "🧺" },
    questions: ["¿Qué traían los agricultores?", "¿Adónde los llevaban?", "¿Qué pondrías en tu canasta de agradecimiento?"],
    draw: "Dibuja una canasta con las siete frutas especiales."
  }
});

PS("Nitzavim", {
  summary: "En su último día, Moshé reúne a todos — los jefes, los chicos, los trabajadores, los extranjeros — para entrar en el pacto, incluidos los que «no están aquí hoy», todas las generaciones futuras. Dice que la Torá no está lejos, ni en el cielo ni del otro lado del mar, sino muy cerca, en tu boca y en tu corazón. «¡Elige la vida!»",
  quote: { text: "Puse delante de ti la vida y la muerte, la bendición y la maldición — elige la vida.", ref: "Deuteronomio 30:19" },
  thought: "«No está en el cielo» — la Torá está lo bastante cerca para vivirla. Y el pacto incluye a los que «no están aquí hoy»: cada judío de cada generación, cada converso que algún día se sumaría, estuvo allí.",
  questions: ["¿Qué significa «elige la vida» en tus decisiones de todos los días?", "¿Por qué es importante que la Torá «no esté en el cielo»?", "¿Cómo se siente saber que estuviste incluido en esa reunión?"],
  kids: {
    title: "¡Están todos!",
    story: "Moshé reunió a todos — a los grandes, a los chicos, a los que cortaban leña y llevaban agua, ¡y hasta a los que todavía no habían nacido! Dijo: «La Torá no está lejos. Está cerca de ti, en tu boca y en tu corazón. ¡Elige la vida!».",
    word: { word: "Ubajartá Bajaím", meaning: "elige la vida", emoji: "🌻" },
    questions: ["¿Quiénes estaban junto a Moshé?", "¿Dónde está la Torá, según Moshé?", "¿Cómo puedes elegir cosas buenas?"],
    draw: "Dibuja a todos juntos, ¡incluyéndote a ti!"
  }
});

PS("Vayeilech", {
  summary: "Moshé, que ya tiene 120 años, le dice al pueblo que no cruzará el Jordán. Alienta a Iehoshúa delante de todos: «Sé fuerte y valiente». Moshé escribe la Torá y ordena que se lea a todo el pueblo cada siete años — hombres, mujeres, chicos y extranjeros.",
  quote: { text: "Sean fuertes y valientes; no teman.", ref: "Deuteronomio 31:6" },
  thought: "Moshé pasó el liderazgo con una bendición, no con miedo. Y la Torá debía leerse a todos juntos — el estudio es de toda la comunidad.",
  questions: ["¿Qué te ayuda a ser fuerte cuando las cosas cambian?", "¿Cómo se entrega algo con generosidad?", "¿Por qué los chicos y los extranjeros también deben escuchar la Torá?"],
  kids: {
    title: "¡Sé fuerte!",
    story: "Moshé tenía 120 años. Llamó a Iehoshúa, el nuevo líder, y le dijo delante de todos: «¡Sé fuerte y valiente! Dios estará contigo». Después Moshé escribió la Torá para que todos pudieran leerla — ¡los grandes y también los chicos!",
    word: { word: "Jazak Veematz", meaning: "sé fuerte y valiente", emoji: "🦁" },
    questions: ["¿Cuántos años tenía Moshé?", "¿Quién era el nuevo líder?", "¿Cuándo necesitas ser valiente?"],
    draw: "Dibuja a Moshé dándole una bendición a Iehoshúa."
  }
});

PS("Ha’azinu", {
  summary: "Moshé le enseña al pueblo un canto, llamando al cielo y a la tierra como testigos. Habla del cuidado fiel de Dios — «como el águila que agita su nido» — y de cómo el pueblo olvida y vuelve. Después, Dios le dice a Moshé que suba al monte Nevó para ver la tierra en la que no entrará.",
  quote: { text: "Escuchen, cielos, y hablaré; oiga la tierra las palabras de mi boca.", ref: "Deuteronomio 32:1" },
  thought: "La última enseñanza de Moshé es un canto. Las melodías nos acompañan mucho después de que se borran los discursos — quizás por eso cantamos en la mesa de Shabat.",
  questions: ["¿Qué canción o melodía te une a tu judaísmo?", "Dios se compara con un águila que enseña a volar a sus crías. ¿Quién te enseñó a «volar»?", "¿Por qué crees que Moshé eligió un canto?"],
  kids: {
    title: "El canto de Moshé",
    story: "Antes de despedirse, Moshé le enseñó al pueblo un canto hermoso sobre cómo Dios nos cuida, como una mamá águila que lleva a sus pichones sobre las alas y les enseña a volar. Después Dios le mostró a Moshé la Tierra de Israel desde la cima de un monte.",
    word: { word: "Shirá", meaning: "un canto", emoji: "🦅" },
    questions: ["¿Qué le enseñó Moshé al pueblo antes de despedirse?", "¿Con qué pájaro se compara a Dios?", "¿Cuál es tu canción favorita de Shabat?"],
    draw: "Dibuja una mamá águila enseñando a volar a sus pichones."
  }
});

PS("Vezot Haberakhah", {
  summary: "Moshé bendice a cada tribu antes de morir. Sube al monte Nevó, ve toda la tierra y muere allí; Dios lo entierra, y nadie sabe dónde está su tumba. La Torá termina: nunca más hubo un profeta como Moshé, a quien Dios conoció cara a cara. Esto se lee en Simjat Torá — y volvemos a empezar desde el principio.",
  quote: { text: "Moshé nos ordenó la Torá, herencia de la congregación de Iaakov.", ref: "Deuteronomio 33:4" },
  thought: "La Torá termina e inmediatamente vuelve a empezar — Bereshit. El estudio nunca se termina; cada año encontramos algo nuevo en las mismas palabras.",
  questions: ["¿Qué aprendiste de la Torá este año?", "¿Por qué crees que volvemos a empezar enseguida?", "¿Qué «herencia» te gustaría transmitir?"],
  kids: {
    title: "La Torá termina — ¡y vuelve a empezar!",
    story: "Moshé le dio una bendición especial a cada tribu. Después Dios le mostró toda la Tierra de Israel. ¡Este es el final de la Torá! En Simjat Torá bailamos con la Torá, la terminamos y volvemos a leerla desde el principio.",
    word: { word: "Simjat Torá", meaning: "la alegría de la Torá", emoji: "💃" },
    questions: ["¿Qué le dio Moshé a cada tribu?", "¿Qué pasa en Simjat Torá?", "¿Cuál es tu historia favorita de la Torá?"],
    draw: "Dibuja a gente bailando con la Torá."
  }
});
