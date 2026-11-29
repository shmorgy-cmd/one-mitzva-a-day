/**
 * prep-es.js — the "get ready" guides (prep.js) in Spanish, keyed by the same keys:
 * when (a function of the date, like the English), history, meaning, practices,
 * prep, shopping and expectNote. The guides' names stay in prep.js (they choose the
 * icons) and are translated on screen by i18n-es.js. Also the guides' notes by
 * profile (__extras, PREP_EXTRAS in personalize.js). Loaded only in Spanish.
 * Like the English, it should be reviewed by a rabbi.
 */
var PREP_GUIDES_ES = {};
function PG(key, g) { PREP_GUIDES_ES[key] = g; }

// --- Los Iamim Tovim (sin conexión) --------------------------------------------------------
PG("rosh-hashana", {
  shopping: [
    "Manzanas y miel (para mojar)",
    "Jalá redonda — simple o con pasas",
    "Granada, dátiles y otros simanim (puerro, remolacha o acelga, calabaza, porotos de ojo negro) si haces el séder de comidas simbólicas",
    "Una fruta nueva que todavía no comiste en la temporada, para el Shehejeyanu de la segunda noche",
    "Vino o jugo de uva para el Kidush, las dos noches",
    "Velas — suficientes para las dos noches, y una manera de pasar una llama ya encendida para encender la segunda noche",
    "Compras para las comidas festivas de dos (o más, con Shabat) días de Yom Tov",
    "Dinero de tzedaká apartado para dar antes de que empiece la fiesta"
  ],
  prep: [
    "Si tu rabino o tu comunidad lo organiza, revisa si este año hace falta el Eruv Tavshilín (la página lo marca sola cuando corresponde) — tiene que hacerse antes de que empiece la fiesta.",
    "Avísales a quienes podrían contactarte que vas a estar desconectado durante la fiesta.",
    "Planea el Tashlij — una caminata hasta un lugar con agua que corre la primera tarde (o más adelante en los Diez Días si no es posible).",
    "Prepara o repasa el majzor (el libro de rezos especial de las fiestas) si no conoces el rezo.",
    "Programa recordatorios o temporizadores para el encendido de velas si los usas, porque una vez que empiece el día no vas a tener el celular para revisar los horarios."
  ],
  expectNote: "Rosh Hashaná es un Yom Tov completo: sin celular, sin manejar, sin escribir y sin cocinar desde cero (solo recalentar o usar una llama ya encendida) durante toda la fiesta — la mayoría de quienes lo guardan por completo están desconectados todo el tiempo."
});

PG("yom-kippur", {
  shopping: [
    "Ingredientes para una buena comida antes del ayuno (esa comida ya es en sí una mitzvá)",
    "Ingredientes para la comida de después del ayuno, listos para el momento en que termina",
    "Ropa blanca y/o un kitel, si es tu costumbre",
    "Zapatos que no sean de cuero",
    "Una vela de recuerdo (iortzait), si vas a decir Izkor",
    "Dinero de tzedaká para dar antes de que empiece el ayuno"
  ],
  prep: [
    "Comunícate ya con quien necesites pedirle perdón — no vas a tener el celular una vez que empiece el ayuno.",
    "Organiza las Kaparot con anticipación si es tu costumbre.",
    "Llena botellas de agua y prepara comidas con anticipación para quienes de la casa no ayunan (los chicos, etc.).",
    "Carga los aparatos médicos que vayas a necesitar — las preguntas sobre ayunar con una condición médica se consultan antes con un médico y un rabino, no se deciden en el momento.",
    "Deja preparados la noche anterior la ropa blanca, el kitel y los zapatos que no son de cuero, para no tener que pensar en nada esa mañana."
  ],
  expectNote: "Yom Kipur es un solo día de ayuno de 25 horas, desconectado desde antes de la puesta del sol hasta la salida de las estrellas del día siguiente — sin comer, beber, bañarse, usar zapatos de cuero ni las comodidades de todos los días."
});

PG("sukkot", {
  shopping: [
    "Materiales para la sucá (o un kit armado) si construyes la tuya — madera o estructura más el sejaj (el techo)",
    "Un juego de lulav y etrog — encárgalo temprano, los buenos se agotan a medida que se acerca la fiesta",
    "Decoraciones para la sucá, si es tu costumbre",
    "Compras para varios días de comidas en la sucá",
    "Velas para las dos primeras noches (y las dos últimas, de Sheminí Atzéret y Simjat Torá)"
  ],
  prep: [
    "Construye y revisa la sucá antes de que empiece la fiesta — tiene que estar firme y con el sejaj correcto antes de Yom Tov, porque una vez que empieza no se puede construir.",
    "Revisa el pronóstico y ten un plan (lonas, más peso) si se espera lluvia o viento.",
    "Revisa si este año hace falta el Eruv Tavshilín (la página lo marca sola).",
    "Si vas a invitar gente (al estilo de los Ushpizín o no), manda las invitaciones ahora.",
    "Los días intermedios (Jol Hamoed) son más flexibles que los dos primeros y los dos últimos — planea en consecuencia tus tramos sin conexión."
  ],
  expectNote: "Los dos primeros días y los dos últimos (Sheminí Atzéret y Simjat Torá) son Yom Tov completo y sin conexión; los días intermedios (Jol Hamoed) tienen restricciones más livianas, aunque las comidas se siguen haciendo en la sucá."
});

PG("pesach", {
  shopping: [
    "Comida kasher para Pésaj para los ocho días, más matzá",
    "Vino o jugo de uva — cuatro copas por persona, para cada noche de Séder",
    "Lo del plato del Séder: un hueso asado, un huevo asado, maror (hierbas amargas), ingredientes para el jaróset, karpás (una verdura verde) y agua salada",
    "Suficientes Hagadot para todos en tu mesa del Séder",
    "Productos de limpieza para sacar el jametz, y papel de aluminio o cubiertas si haces kasher mesadas o la cocina"
  ],
  prep: [
    "Arregla la venta del jametz (mejirat jametz) a través de un rabino con bastante anticipación — no se puede hacer a último momento.",
    "Limpia a fondo la casa de jametz en los días previos; haz la búsqueda formal (Bedikat Jametz) la noche antes de Érev Pésaj, y quémalo (Biur Jametz) a la mañana siguiente.",
    "Planea tu Séder: quién lo dirige, quién lee cada parte, y lugares para reclinarse.",
    "Revisa si este año hace falta el Eruv Tavshilín para el séptimo u octavo día (la página lo marca sola).",
    "Avísale a la gente que vas a estar desconectado los dos primeros y los dos últimos días — los cuatro días del medio (Jol Hamoed) son más flexibles."
  ],
  expectNote: "Los dos primeros días y los dos últimos son Yom Tov completo y sin conexión; los cuatro días del medio (Jol Hamoed) son más livianos, aunque el jametz sigue prohibido los ocho días."
});

PG("shavuot", {
  shopping: [
    "Lácteos para las comidas de la fiesta — el cheesecake es el clásico, pero cualquier mesa láctea sirve",
    "Flores o plantas, si tienes la costumbre de decorar para la fiesta",
    "Café u otras maneras de mantenerte despierto, si vas a estudiar Torá toda la noche (Tikún Leil Shavuot)",
    "Velas para las dos noches"
  ],
  prep: [
    "Si te vas a sumar a una noche de estudio, planea qué vas a estudiar o a qué shiurim (clases) vas a ir.",
    "Revisa si este año hace falta el Eruv Tavshilín (la página lo marca sola).",
    "Avísale a la gente que vas a estar desconectado — esta fiesta suele llegar de sorpresa, después de la larga preparación de Pésaj."
  ],
  expectNote: "Shavuot es un Yom Tov de dos días (fuera de Israel), sin conexión durante toda la fiesta, y muchos se quedan despiertos toda la primera noche estudiando."
});

// --- Días que no son Yom Tov ------------------------------------------------------------------
PG("chanukah", {
  when: (d, fmt) => `Primera vela: la noche del ${fmt(d)}`,
  history: [
    "En el siglo II a. e. c., la Tierra de Israel estaba gobernada por el imperio griego seléucida. El rey Antíoco IV prohibió el Shabat, la circuncisión y el estudio de la Torá, y convirtió el Templo de Jerusalén en un santuario de dioses griegos.",
    "Una familia de sacerdotes — Matitiahu y sus hijos, los macabeos (también llamados jashmonaim) — encabezó una rebelión. Contra ejércitos mucho más grandes, recuperaron Jerusalén en el 164 a. e. c., limpiaron el Templo y lo volvieron a inaugurar. «Janucá» significa «inauguración».",
    "El Talmud cuenta que encontraron una sola vasija sellada de aceite puro, suficiente para encender la menorá del Templo un solo día — y ardió ocho días, hasta que se pudo hacer aceite nuevo. Por eso los sabios fijaron ocho días de encendido, alabanza y agradecimiento."
  ],
  meaning: "Janucá celebra una luz que se niega a apagarse: un grupo pequeño que mantuvo su identidad cuando la cultura de alrededor lo empujaba a mezclarse, y un poco de aceite que duró mucho más de lo esperado. Las luces van en una ventana, para «dar a conocer el milagro» — el judaísmo vivido a la vista. Y cada noche agregamos una luz más, porque en la santidad siempre se sube.",
  practices: [
    "Elige una pequeña manera de sumar luz cada noche — una llamada amable, unos minutos de estudio, una moneda en la alcancía de tzedaká — creciendo noche a noche como las velas.",
    "Practica ahora las berajot, para que la primera noche te salgan con naturalidad.",
    "Lee la historia — o Al Hanisim, el rezo que se agrega en Janucá — y cuéntasela con tus propias palabras a otra persona.",
    "Invita a alguien a encender contigo, sobre todo a alguien que de otro modo estaría solo."
  ],
  prep: [
    "Consigue una janukiá: ocho luces en una fila recta, más una novena luz ayudante (el shamash) aparte. Sirven velas o aceite; el aceite de oliva recuerda al Templo.",
    "Cuenta tus velas: 44 para las ocho noches (36 más un shamash cada noche). Las del viernes tienen que ser lo bastante grandes para arder hasta 30 minutos después de la salida de las estrellas, porque se encienden antes de Shabat.",
    "Elige el lugar: una ventana que dé a la calle, o junto a la puerta de entrada frente a la mezuzá — lejos de las cortinas.",
    "Atención al viernes y al sábado a la noche: el viernes la janukiá se enciende antes de las velas de Shabat; el sábado a la noche, solo después de que termina el Shabat.",
    "Planea algo frito en aceite — latkes o sufganiot (donas rellenas) — y un juego de dreidel."
  ],
  shopping: [
    "Una janukiá, si no tienes",
    "Velas de Janucá (una caja de 44) — o aceite de oliva y mechas",
    "Papas y aceite para los latkes, o donas",
    "Un dreidel y algunas monedas de chocolate (guelt)"
  ],
  expectNote: "Janucá no es Yom Tov: se puede trabajar, usar el celular y manejar. La mitzvá principal es encender cada noche; durante los ocho días se agregan el Halel y Al Hanisim a los rezos."
});

PG("asara-btevet", {
  when: (d, fmt) => `Día de ayuno: ${fmt(d)}, del alba a la salida de las estrellas`,
  history: [
    "El diez de Tevet, hace unos 2.600 años, Nabucodonosor, rey de Babilonia, sitió Jerusalén (II Reyes 25:1). El sitio terminó dos años y medio después con la caída de la ciudad, la destrucción del Primer Templo y el exilio a Babilonia.",
    "Es uno de los cuatro ayunos de duelo por el Templo. El profeta Zacarías ya lo llama «el ayuno del décimo mes» — y promete que un día estos ayunos se convertirán en días de alegría.",
    "Desde 1949, el Gran Rabinato de Israel lo fijó también como día general de Kadish por las víctimas del Holocausto cuya fecha de muerte no se conoce."
  ],
  meaning: "Este ayuno marca el comienzo de una tragedia, no su final — el momento en que todavía se podía cambiar el rumbo. Por eso es un día de teshuvá (regreso): mirar con honestidad qué en nuestra propia vida está «sitiado» y todavía puede cambiar.",
  practices: [
    "Elige algo que te gustaría reparar — un hábito, una relación — y da un paso concreto ese día.",
    "Da tzedaká; una costumbre es dar lo que costarían las comidas que no vas a comer.",
    "Aprende un poco sobre la destrucción del Primer Templo — II Reyes 25 o un capítulo de Jeremías.",
    "Enciende una vela o di Kadish (con minián) por las víctimas del Holocausto cuya fecha de muerte no se conoce."
  ],
  prep: [
    "Es un ayuno menor: no se come ni se bebe del alba a la salida de las estrellas. Los horarios exactos de tu ciudad aparecen ese día en «Qué hacer hoy» y en la tarjeta de horarios.",
    "Toma mucho líquido y come bien la noche anterior. Si quieres comer antes del alba, decídelo antes de irte a dormir.",
    "Las embarazadas, las mujeres que amamantan, las personas enfermas y muchas otras están exentas — y si estás en proceso de conversión, pregúntale a tu rabino qué es lo correcto para ti.",
    "Si tomas café, reduce unos días antes para evitar el dolor de cabeza.",
    "A diferencia de los otros ayunos menores, Asará BeTevet se guarda incluso cuando cae en viernes."
  ],
  expectNote: "Se puede trabajar, usar el celular y viajar. En Shajarit se agregan Selijot y Avinu Malkenu; en la Amidá se agrega Anenu, y se lee la Torá en Shajarit y en Minjá."
});

PG("tu-bishvat", {
  when: (d, fmt) => `${fmt(d)} (empieza la noche anterior)`,
  history: [
    "La Mishná llama al quince de Shevat «el Año Nuevo de los árboles». Era una fecha práctica: la fruta que florecía antes contaba para los diezmos del año anterior, y la que florecía después, para el año nuevo.",
    "En el siglo XVI, los místicos de Tzfat crearon un séder de Tu Bishvat: una comida de frutas y cuatro copas de vino, del blanco al tinto, con lecturas sobre el crecimiento y la bendición.",
    "En el Israel moderno se convirtió en un día para plantar árboles — el Keren Kayemet LeIsrael plantó cientos de millones desde principios del siglo XX."
  ],
  meaning: "A mitad del invierno en Israel, los árboles todavía se ven pelados, pero la savia ya está subiendo. La Torá compara a la persona con un árbol del campo: el crecimiento muchas veces empieza en silencio, bajo la superficie. Tu Bishvat pregunta qué está creciendo en silencio dentro de ti.",
  practices: [
    "Haz un séder de Tu Bishvat sencillo: prueba distintas frutas, di la berajá correcta sobre cada una y comparte lo que significa cada una para ti.",
    "Aprende las berajot antes de la fruta (boré prí haetz) y después de comer (boré nefashot, o al haetz después de los frutos especiales de Israel).",
    "Planta algo — un árbol, o aunque sea una hierba en el alféizar — o dona para plantar árboles en Israel.",
    "Di Shehejeyanu sobre una fruta que todavía no probaste en la temporada."
  ],
  prep: [
    "Junta las Siete Especies de la Tierra de Israel (Deuteronomio 8:8): trigo, cebada, uvas, higos, granadas, aceitunas y dátiles.",
    "Busca una fruta que no hayas comido en la temporada, para el Shehejeyanu.",
    "Si vas a organizar un séder, imprime o consigue una Hagadá de Tu Bishvat — hay muchas gratis en internet."
  ],
  shopping: [
    "Higos, dátiles, aceitunas, uvas o pasas, y una granada",
    "Algo hecho de trigo y de cebada (pan, galletitas, sopa de cebada)",
    "Una fruta nueva de estación",
    "Vino o jugo de uva blanco y tinto, si haces un séder",
    "Algarroba (bokser), un clásico de Tu Bishvat"
  ],
  expectNote: "Tu Bishvat es un día alegre sin restricciones; no se dice Tajanún en los rezos."
});

PG("purim", {
  when: (d, fmt) => `Lectura de la Meguilá: la noche del ${fmt(addDays(d, -1))} · Día de Purim: ${fmt(d)}`,
  history: [
    "El Libro de Ester transcurre en el imperio persa, hace unos 2.400 años. El primer ministro del rey, Hamán, planeó matar a todos los judíos en un solo día — el trece de Adar, elegido por sorteo («pur», que le da a Purim su nombre).",
    "La reina Ester, que había mantenido en secreto su identidad judía, decidió arriesgar su vida yendo a ver al rey sin ser llamada. Primero les pidió a todos los judíos de Shushán que ayunaran tres días con ella. Su primo Mordejai la alentó: «¿Quién sabe si no llegaste a ser reina justamente para un momento como este?».",
    "El plan se dio vuelta. Los judíos se defendieron el 13 y celebraron el 14 — y en la capital amurallada, Shushán, el 15. Por eso Jerusalén todavía celebra un día después, en Shushán Purim."
  ],
  meaning: "El nombre de Dios nunca aparece en el Libro de Ester: la historia parece política de palacio y buena suerte. Purim nos enseña a buscar la mano oculta en los hechos cotidianos. Y la salvación llegó a través de la unidad — por eso cada mitzvá del día tiene que ver con los demás: compartir comida, dar a los pobres y celebrar juntos.",
  practices: [
    "Lee el Libro de Ester en español antes de Purim, para que la lectura en hebreo tenga sentido cuando la escuches.",
    "Piensa a quién mandarle Mishlóaj Manot — quizás a alguien con quien perdiste contacto, o a alguien nuevo en tu comunidad.",
    "Aparta dinero para Matanot Laevionim, regalos para al menos dos personas necesitadas; muchas sinagogas lo juntan y lo reparten ese día.",
    "Averigua dónde vas a escuchar la Meguilá — a la noche y otra vez a la mañana."
  ],
  prep: [
    "El Ayuno de Ester (Taanit Ester) es el día antes de Purim — o el jueves anterior, cuando Purim cae domingo: no se come ni se bebe del alba a la salida de las estrellas, en recuerdo del ayuno de Ester.",
    "Majatzit Hashékel: antes de Purim, da a la caridad tres medias unidades de tu moneda (por ejemplo, tres monedas de medio dólar), en recuerdo del medio shékel del Templo.",
    "Planea el Mishlóaj Manot: al menos dos clases de comida lista para comer, mandadas a al menos un amigo.",
    "Planea la comida festiva de Purim (seudá) para la tarde del día de Purim.",
    "Muchos se disfrazan — un recordatorio de que el milagro estaba «oculto»."
  ],
  shopping: [
    "Una matraca (gragger) para el nombre de Hamán",
    "Comida y bebida para los paquetes de Mishlóaj Manot",
    "Hamantashen, o los ingredientes para hornearlos",
    "Efectivo para los regalos a los pobres y el medio shékel",
    "Un disfraz, si quieres"
  ],
  expectNote: "Purim no es Yom Tov — se puede trabajar, aunque muchos se toman el día. La Meguilá se lee a la noche y a la mañana, se agrega Al Hanisim a los rezos y no se dice Tajanún."
});

PG("yom-hashoah", {
  when: (d, fmt) => `${fmt(d)} (empieza la noche anterior)`,
  history: [
    "Entre 1933 y 1945, la Alemania nazi y sus colaboradores asesinaron a seis millones de judíos — alrededor de un millón y medio de ellos, chicos. Comunidades enteras, con siglos de vida judía, estudio y cultura, fueron destruidas.",
    "En 1951 la Knéset de Israel fijó el 27 de Nisán como Yom Hashoá Vehaguevurá — el Día del Holocausto y del Heroísmo — cerca del aniversario del levantamiento del Gueto de Varsovia, que empezó en la víspera de Pésaj de 1943. La fecha se mueve un día cuando tocaría el Shabat.",
    "En Israel suena una sirena durante dos minutos a las 10 de la mañana y todo el país se detiene y se pone de pie en silencio. El acto nacional en Yad Vashem, en Jerusalén, se hace la noche anterior."
  ],
  meaning: "Recordar es en sí un mandato judío — «Zajor», recuerda. En este día recordamos personas, no números, y honramos tanto a los asesinados como a quienes resistieron, rescataron, sobrevivieron y reconstruyeron la vida judía después.",
  practices: [
    "Elige un nombre para recordar. La base de datos en línea de Yad Vashem guarda millones de nombres de víctimas, muchos con fotos e historias.",
    "Escucha o lee el testimonio de un sobreviviente — Yad Vashem y la USC Shoah Foundation tienen miles en internet.",
    "Enciende una vela de recuerdo la noche anterior.",
    "Di un capítulo de Salmos o el rezo de recuerdo El Malé Rajamim; con minián, se dice Kadish."
  ],
  prep: [
    "Busca un acto cerca de ti — las sinagogas, los centros comunitarios judíos y las escuelas muchas veces hacen uno la noche anterior o ese día.",
    "Consigue una vela de recuerdo (iortzait) de 24 horas.",
    "Si tienes hijos, piensa de antemano cómo hablarles del Holocausto según su edad.",
    "Algunas comunidades recuerdan el Holocausto sobre todo en Asará BeTevet o en Tishá BeAv — sigue a tu comunidad."
  ],
  shopping: ["Una vela de recuerdo de 24 horas"],
  expectNote: "Es un día nacional de recuerdo más que una festividad religiosa: la mayoría de los sidurim no tienen cambios en los rezos, y se puede trabajar. En Israel, los lugares de entretenimiento cierran desde la noche anterior."
});

PG("yom-hazikaron", {
  when: (d, fmt) => `Yom Hazikarón: ${fmt(d)} · Yom Haatzmaut: ${fmt(addDays(d, 1))} (cada uno empieza la noche anterior)`,
  history: [
    "El 5 de Iyar de 5708 — el 14 de mayo de 1948 — David Ben Gurión leyó en Tel Aviv la Declaración de Independencia de Israel. Al día siguiente invadieron los ejércitos de cinco Estados árabes, y la Guerra de la Independencia costó unas 6.000 vidas israelíes.",
    "El día anterior al Día de la Independencia es Yom Hazikarón, el Día del Recuerdo de Israel por los soldados caídos — y, desde 1997, también por las víctimas del terrorismo. En Israel suenan sirenas a las 20 h, cuando empieza, y a las 11 h de la mañana siguiente, y todo se detiene.",
    "Los dos días están uno al lado del otro a propósito: la alegría de la independencia está unida a lo que costó. El paso del duelo a la celebración se hace al anochecer, en un acto en el monte Herzl en Jerusalén. Las fechas se mueven uno o dos días cuando tocarían el Shabat."
  ],
  meaning: "Para muchos, estos dos días contienen en una sola noche la historia de todo un pueblo: el dolor por quienes dieron su vida y la gratitud por un Estado judío después de casi 2.000 años de exilio. Las comunidades judías viven el aspecto religioso de distintas maneras — algunas dicen el Halel con berajá, otras sin ella, y muchas comunidades jaredíes no marcan el día religiosamente. Cada una de estas posturas merece respeto.",
  practices: [
    "Aprende sobre un soldado caído o una víctima del terrorismo — el sitio oficial Izkor de Israel cuenta la historia de cada uno.",
    "Quédate un minuto en silencio cuando suene la sirena en Israel, estés donde estés.",
    "Lee la Declaración de Independencia de Israel, o aprende la letra del Hatikva.",
    "En Yom Haatzmaut, celebra: comida y música israelíes, o una llamada a amigos y familiares en Israel."
  ],
  prep: [
    "Busca un acto cerca de ti — muchas comunidades hacen un evento conjunto de Yom Hazikarón y Yom Haatzmaut.",
    "Pregunta en tu sinagoga qué agrega a los rezos (algunas dicen el Halel) — la tarjeta «En el rezo» muestra las costumbres ese día.",
    "Planea una comida festiva para Yom Haatzmaut — en Israel, el asado («mangal») es el clásico.",
    "Consigue una bandera de Israel para colgar."
  ],
  shopping: [
    "Una bandera de Israel",
    "Comida israelí: hummus, pita, falafel, ensalada israelí",
    "Una vela de recuerdo para Yom Hazikarón, si quieres"
  ],
  expectNote: "Los dos son días nacionales, no Yom Tov: se puede trabajar y usar el celular. Las costumbres de rezo varían según la comunidad. Como estos días caen durante el Ómer, muchos de quienes guardan sus costumbres de duelo las levantan en Yom Haatzmaut."
});

PG("lag-baomer", {
  when: (d, fmt) => `${fmt(d)} (empieza la noche anterior)`,
  history: [
    "Lag Baómer es el día 33 de la cuenta del Ómer — «Lag» es como se escribe 33 con letras hebreas (ל״ג). Cae el 18 de Iyar.",
    "El Talmud cuenta que 24.000 alumnos de Rabí Akiva murieron en una plaga entre Pésaj y Shavuot «porque no se trataban con respeto». Según la tradición, las muertes pararon en Lag Baómer — por eso ese día se levantan las costumbres de duelo del Ómer (para algunos, desde ese día en adelante; para otros, solo ese día).",
    "También es el iortzait (aniversario del fallecimiento) de Rabí Shimón bar Iojai, el sabio del siglo II al que la tradición vincula con el Zóhar, el libro central de la Cabalá. Él pidió que su día fuera de alegría, y cientos de miles se reúnen junto a su tumba en Merón, en el norte de Israel."
  ],
  meaning: "Un día sobre el respeto y sobre la luz. Los alumnos de Rabí Akiva eran grandes eruditos que fallaron en lo básico: cómo se trataban entre sí; las enseñanzas de Rabí Shimón hablan de la luz oculta de la Torá. Las fogatas que se encienden en Lag Baómer representan esa luz.",
  practices: [
    "Fortalece una relación — acércate a alguien con quien estuviste cortante.",
    "Aprende la enseñanza de Rabí Akiva: «Ama a tu prójimo como a ti mismo — este es un gran principio de la Torá».",
    "Súmate a una fogata, un picnic o un desfile comunitario.",
    "Cuenta el Ómer la noche anterior: día 33."
  ],
  prep: [
    "Busca una fogata, un picnic o un desfile de Lag Baómer cerca — los centros de Jabad organizan muchos.",
    "Si guardas las costumbres de duelo del Ómer, Lag Baómer es cuando muchos programan cortes de pelo, casamientos y música en vivo — consulta la costumbre de tu comunidad.",
    "Algunas familias hacen ese día el primer corte de pelo (upsherin) de un nene de tres años.",
    "Lleva comida para el aire libre; los chicos tradicionalmente juegan con arcos y flechas."
  ],
  shopping: ["Comida para un picnic o un asado", "Malvaviscos para la fogata"],
  expectNote: "Un día alegre sin restricciones de trabajo; no se dice Tajanún en los rezos."
});

PG("yom-yerushalayim", {
  when: (d, fmt) => `${fmt(d)} (empieza la noche anterior)`,
  history: [
    "Jerusalén es el centro del rezo judío desde hace 3.000 años, desde que el rey David la hizo su capital y el rey Salomón construyó allí el Templo. Los judíos miran hacia ella en cada Amidá, y el Séder termina con «El año que viene en Jerusalén».",
    "De 1948 a 1967, la Ciudad Vieja estuvo bajo dominio jordano y los judíos no podían rezar en el Muro Occidental. El 28 de Iyar de 5727 — el 7 de junio de 1967 — durante la Guerra de los Seis Días, paracaidistas israelíes llegaron a la Ciudad Vieja y al Muro.",
    "El Gran Rabinato de Israel declaró el día como día de agradecimiento en 1968, y en 1998 la Knéset lo hizo fiesta nacional."
  ],
  meaning: "Un día de agradecimiento por poder volver a los lugares hacia los que los judíos rezaron durante siglos — y de rezo por la paz de la ciudad: «Pidan por la paz de Jerusalén» (Salmo 122). Como en Yom Haatzmaut, las comunidades lo marcan de distintas maneras.",
  practices: [
    "Lee el Salmo 122 o el Salmo 126 («Cuando Dios hizo volver a los cautivos de Sión, éramos como soñadores»).",
    "Haz un recorrido virtual por la Ciudad Vieja o el Muro Occidental, o aprende sobre la historia del Templo.",
    "Di con más atención la berajá por Jerusalén en la Bendición de después de las comidas («Uvné Ierushaláim»).",
    "Reza por la paz de Jerusalén, por todos los que viven allí."
  ],
  prep: [
    "Busca un evento o una celebración comunitaria cerca de ti.",
    "Pregunta en tu sinagoga por sus costumbres de rezo — algunas dicen el Halel.",
    "Cae durante el Ómer; muchos de quienes guardan sus costumbres de duelo las levantan ese día."
  ],
  expectNote: "Un día nacional más que un Yom Tov: se puede trabajar y usar el celular."
});

PG("tzom-tammuz", {
  when: (d, fmt) => `Día de ayuno: ${fmt(d)}, del alba a la salida de las estrellas · abre las Tres Semanas`,
  history: [
    "La Mishná enumera cinco tragedias del 17 de Tamuz. Entre ellas: Moshé rompió las primeras Tablas de la Ley al ver el Becerro de Oro, se interrumpió la ofrenda diaria del Templo y — en el año 70 e. c. — los romanos abrieron una brecha en las murallas de Jerusalén.",
    "Tres semanas después de la caída de las murallas, el 9 de Av, fue destruido el Segundo Templo. Por eso este ayuno abre las Tres Semanas («Bein Hametzarim», «entre los estrechos»), un período de duelo creciente que termina en Tishá BeAv.",
    "El profeta Zacarías ya lo llama «el ayuno del cuarto mes» — Tamuz es el cuarto mes contando desde Nisán."
  ],
  meaning: "La brecha en la muralla llegó semanas antes de la destrucción. Las Tres Semanas nos piden notar las pequeñas grietas — en nuestras comunidades y en nosotros mismos — antes de que crezcan. Los sabios dicen que el Segundo Templo cayó por el odio gratuito; la respuesta que enseñan es el amor gratuito.",
  practices: [
    "Asume un acto extra de bondad cada día de las Tres Semanas — el «amor gratuito» en la práctica.",
    "Aprende un poco cada día sobre el Templo y por qué importa.",
    "Da tzedaká; una costumbre en los días de ayuno es dar lo que costarían las comidas que no comes.",
    "Repara una relación que se haya agrietado."
  ],
  prep: [
    "Es un ayuno menor: no se come ni se bebe del alba a la salida de las estrellas. Los horarios exactos de tu ciudad aparecen ese día en «Qué hacer hoy» y en la tarjeta de horarios.",
    "Toma mucho líquido la noche anterior (los ayunos de verano son largos y calurosos). Si quieres comer antes del alba, decídelo antes de irte a dormir.",
    "Las embarazadas, las mujeres que amamantan, las personas enfermas y otras muchas veces están exentas — y si estás en proceso de conversión, pregúntale a tu rabino qué es lo correcto para ti.",
    "Desde el ayuno hasta Tishá BeAv, los ashkenazíes no hacen casamientos, no se cortan el pelo ni escuchan música en vivo; muchos sefaradíes empiezan estas costumbres más tarde, desde Rosh Jódesh Av o la semana de Tishá BeAv. Pregúntale a tu rabino.",
    "Muchos evitan decir Shehejeyanu durante las Tres Semanas — así que estrena esa ropa nueva o prueba esa fruta nueva antes del ayuno (o en Shabat)."
  ],
  expectNote: "Se puede trabajar y usar el celular. En Shajarit se agregan Selijot y Avinu Malkenu, en la Amidá Anenu, y se lee la Torá en Shajarit y en Minjá."
});

PG("tisha-bav", {
  when: (d, fmt) => `El ayuno: desde la puesta del sol del ${fmt(addDays(d, -1))} hasta la salida de las estrellas del ${fmt(d)}`,
  history: [
    "El 9 de Av fueron destruidos los dos Templos de Jerusalén: el Primero por los babilonios en el 586 a. e. c., el Segundo por los romanos en el 70 e. c. La Mishná agrega más: el informe desalentador de los espías en el desierto, la caída de la fortaleza de Betar al final de la rebelión de Bar Kojba (135 e. c.) y el arado de Jerusalén.",
    "Más tarde, otras tragedias quedaron ligadas también a ese día — la expulsión de los judíos de España en 1492 se relaciona tradicionalmente con él, y la Primera Guerra Mundial, que llevó hacia tanto sufrimiento judío, estalló el 9 de Av de 1914.",
    "Es el día más triste del año judío: un ayuno completo de la puesta del sol a la salida de las estrellas, como Yom Kipur, que cierra las Tres Semanas de duelo."
  ],
  meaning: "Tishá BeAv habla de pérdida y de exilio, pero no de desesperanza. Los sabios dicen que el Mashíaj nace en Tishá BeAv, y a la tarde el clima empieza a levantarse. Hacer el duelo juntos mantiene viva tanto la memoria de lo que se perdió como la esperanza de reconstruir.",
  practices: [
    "Lee Eijá (Lamentaciones) en español antes del ayuno, para poder seguirla cuando se cante a la noche.",
    "Aprende la historia del Talmud de Kamtza y Bar Kamtza — cómo una humillación pública ayudó a derribar el Templo.",
    "A la tarde, muchos ven una película o escuchan una charla sobre la historia y las pérdidas judías.",
    "Elige una manera de traer más «amor gratuito» a tu vida después del ayuno."
  ],
  prep: [
    "Los Nueve Días empiezan en Rosh Jódesh Av. Muchos no comen carne ni toman vino (salvo en Shabat), no lavan ropa ni compran ropa nueva, y evitan nadar y los paseos de placer. Las costumbres varían — pregúntale a tu rabino.",
    "El ayuno empieza a la puesta del sol: sin comer ni beber, sin lavarse por placer, sin cremas, sin zapatos de cuero ni relaciones conyugales, hasta la salida de las estrellas del día siguiente.",
    "La última comida antes del ayuno (seudá hamafséket) es sencilla — tradicionalmente pan y un huevo duro pasado por ceniza, comido sentado en un lugar bajo. Cuando Tishá BeAv cae en Shabat, el ayuno pasa al domingo y las comidas de Shabat siguen siendo festivas.",
    "Prepara zapatos que no sean de cuero (de lona o de goma).",
    "Averigua dónde se lee Eijá a la noche y las Kinot (elegías) a la mañana."
  ],
  shopping: [
    "Zapatos que no sean de cuero",
    "Comida sencilla para la comida antes del ayuno, y algo liviano para cortarlo",
    "Un ejemplar de Eijá y de las Kinot con traducción"
  ],
  expectNote: "Las sinagogas bajan las luces, y la gente se sienta en el piso o en asientos bajos hasta el mediodía. Muchos evitan trabajar y saludarse hasta el mediodía. El talit y los tefilín se ponen en Minjá en vez de a la mañana."
});

PG("tu-bav", {
  when: (d, fmt) => `${fmt(d)} (empieza la noche anterior)`,
  history: [
    "La Mishná dice que no hubo días más felices para Israel que Yom Kipur y el 15 de Av. Las jóvenes de Jerusalén salían con ropa blanca prestada — para que nadie se avergonzara por no tener una — y bailaban en los viñedos, adonde iban los jóvenes a buscar pareja.",
    "El Talmud da varias razones para la alegría: ese día se permitió a las tribus de Israel volver a casarse entre sí, se volvió a recibir a la tribu de Biniamín, y la generación del desierto dejó de morir.",
    "En el Israel moderno, Tu BeAv se convirtió en un día del amor, muy elegido para las bodas."
  ],
  meaning: "Apenas seis días después de Tishá BeAv, Tu BeAv muestra que después del duelo llega la alegría. Y la ropa blanca prestada lleva la lección más profunda: la verdadera celebración es cuando nadie se siente dejado de lado.",
  practices: [
    "Junta a la gente — organiza una comida, o presenta a dos personas que deberían conocerse.",
    "Presta o regala algo para que otra persona no se sienta avergonzada.",
    "Dile a alguien que lo quieres o que lo valoras.",
    "Desde Tu BeAv las noches se alargan; el Talmud dice que hay que usar las horas extra para estudiar Torá."
  ],
  prep: [
    "Planea una salida, una celebración familiar o un encuentro con amigos.",
    "Vístete de blanco, en recuerdo de los vestidos prestados, si quieres.",
    "Esta semana son comunes las bodas — ya terminaron las Tres Semanas."
  ],
  expectNote: "Un día alegre sin restricciones; no se dice Tajanún en los rezos."
});

PG("tzom-gedaliah", {
  when: (d, fmt) => `Día de ayuno: ${fmt(d)}, del alba a la salida de las estrellas`,
  history: [
    "Después de que los babilonios destruyeron el Primer Templo, nombraron a Guedaliá ben Ajikam, un judío, gobernador de quienes quedaron en la tierra. Fue asesinado por otro judío, Ishmael ben Netaniá (Jeremías 40–41).",
    "Por miedo a la venganza de Babilonia, los judíos que quedaban huyeron a Egipto — terminando por un tiempo la vida judía en la tierra después de la destrucción.",
    "Es «el ayuno del séptimo mes» de Zacarías, que se guarda el 3 de Tishrí, justo después de Rosh Hashaná (o el 4, cuando el 3 es Shabat)."
  ],
  meaning: "Los sabios dicen que la muerte de un justo es una pérdida tan grande como el incendio del Templo mismo — y esta tragedia vino de judíos que se volvieron contra judíos. Como cae en los Diez Días de Arrepentimiento, es un llamado a la teshuvá, sobre todo en cómo nos tratamos.",
  practices: [
    "Sigue con el trabajo de los Diez Días: una mirada honesta a algo que te gustaría cambiar este año.",
    "Pídele perdón a alguien, u ofrécele el tuyo.",
    "Lee Jeremías 40–41, la historia detrás del ayuno.",
    "Da tzedaká."
  ],
  prep: [
    "Es un ayuno menor: no se come ni se bebe del alba a la salida de las estrellas. Los horarios exactos de tu ciudad aparecen ese día en «Qué hacer hoy» y en la tarjeta de horarios.",
    "Como llega justo después de Rosh Hashaná, come y toma bien en la última comida de la fiesta. Si quieres comer antes del alba, decídelo antes de irte a dormir.",
    "Las embarazadas, las mujeres que amamantan, las personas enfermas y otras muchas veces están exentas — y si estás en proceso de conversión, pregúntale a tu rabino qué es lo correcto para ti."
  ],
  expectNote: "Se puede trabajar y usar el celular. Se agregan Selijot, Avinu Malkenu y Anenu, se lee la Torá en Shajarit y en Minjá, y siguen los cambios de la Amidá de los Diez Días."
});

// Notes by profile for each guide (PREP_EXTRAS in personalize.js)
PREP_GUIDES_ES.__extras = {
  "rosh-hashana": {
    takingOn: "Reserva con tiempo un lugar para los rezos — muchas sinagogas ofrecen lugares gratis o con descuento a quienes están explorando el judaísmo — y pide un majzor con traducción.",
    minhagim: {
      ashkenazi: ["La torta de miel y el tzimes (zanahorias dulces) son tradicionales; evita todo lo que tenga nueces."],
      sephardi: ["Compra el juego completo de comidas del Yehí Ratzón: dátiles, granada, porotos de ojo negro, puerro, remolacha o acelga, calabaza y una cabeza de pescado o de cordero."],
      chabad: ["Escribe tu «pan» para el Ohel, y planea decir Tehilim durante la fiesta."],
      litvish: ["Simanim según la Mishná Berurá, sin nueces, y un majzor con el que te sientas cómodo para los rezos largos."]
    }
  },
  "yom-kippur": {
    takingOn: "Habla con tu rabino antes del día sobre el ayuno, y planea dónde vas a estar para Kol Nidré y Neilá.",
    minhagim: {
      ashkenazi: ["Un kitel para los hombres casados, y una gallina o dinero para las Kaparot."],
      sephardi: ["Ropa blanca; organiza las Kaparot con dinero si tu comunidad las hace."],
      chabad: ["Organiza las Kaparot con una gallina antes del alba de Érev Yom Kipur, y consigue lekaj (torta de miel)."],
      litvish: ["Un kitel, y Kaparot — por lo general con dinero."]
    }
  },
  "sukkot": {
    takingOn: "Busca una sucá que puedas visitar, y pregunta si alguien puede mostrarte cómo tomar las Cuatro Especies.",
    minhagim: {
      ashkenazi: ["Decoraciones para la sucá, sobre todo con los chicos."],
      sephardi: ["Frutas y colgantes para decorar la sucá."],
      chabad: ["Deja la sucá sin decorar, y planea comer y beber todo dentro de ella — incluso el agua. Consigue un portaramas de palma tejida (koishiklaj) para los hadasim y las aravot."],
      litvish: ["Haz revisar tu sucá y tus Cuatro Especies por alguien que sepa."]
    }
  },
  "pesach": {
    takingOn: "Busca un Séder al que ir — pregúntale a tu rabino o a una casa de Jabad cercana — y prueba una semana sin jametz, aunque tu cocina todavía no sea kasher para Pésaj.",
    minhagim: {
      ashkenazi: ["Solo productos sin kitniot — revisa las etiquetas."],
      sephardi: ["Los kitniot están bien si tu familia los come, pero revisa el arroz a mano tres veces buscando granos de trigo sueltos."],
      chabad: ["Matzá shemurá hecha a mano para todo Pésaj, y sin guebrojts — planea recetas sin harina de matzá."],
      litvish: ["Matzá shemurá hecha a mano para el Séder; mide de antemano las cantidades de matzá y de vino."]
    }
  },
  "shavuot": {
    takingOn: "Busca el programa de estudio de toda la noche de tu comunidad, y lee el Libro de Rut antes de la fiesta.",
    minhagim: {
      ashkenazi: ["Flores y plantas para la casa y la sinagoga."],
      sephardi: ["Un ejemplar del Tikún Leil Shavuot y de las Azharot."],
      chabad: ["Planea llevar a los chicos a la sinagoga a escuchar los Diez Mandamientos."],
      litvish: ["No decores con plantas si sigues al Gaón de Vilna, y planea tu horario de estudio de la noche."]
    }
  },
  "chanukah": {
    takingOn: "Encender la janukiá es una de las prácticas más acogedoras para empezar: no hay restricción de trabajo, y toda la familia puede sumarse. Pregúntale a tu rabino si decir las berajot antes de tu conversión — encender siempre es bienvenido.",
    minhagim: {
      ashkenazi: ["Muchas veces cada miembro de la familia tiene su propia janukiá; después de encender se canta Maoz Tzur."],
      sephardi: ["Una janukiá para toda la casa, que enciende el jefe de familia; después se dice el Salmo 30."],
      chabad: ["Compra una janukiá de brazos rectos y parejos, y ponla en la puerta, frente a la mezuzá."]
    }
  },
  "asara-btevet": {
    takingOn: "Ayunar es un compromiso serio — habla con tu rabino antes de asumirlo. Un primer paso suave es dar tzedaká y dedicar unos minutos a aprender sobre el día."
  },
  "tu-bishvat": {
    takingOn: "Un séder de Tu Bishvat con amigos es una manera relajada y alegre de practicar las berajot de los alimentos — no hace falta hebreo para empezar."
  },
  "purim": {
    takingOn: "Escuchar la Meguilá en una sinagoga es una gran primera experiencia de Purim — es ruidosa, alegre y acogedora. El Mishlóaj Manot es una linda manera de conectarte con tu nueva comunidad.",
    minhagim: {
      ashkenazi: ["Los hamantashen son la masita clásica de Purim."],
      sephardi: ["Entre los dulces tradicionales están las orejas de Hamán (fritas) y el maamul."]
    }
  },
  "yom-hashoah": {
    takingOn: "Ir a un acto comunitario de Yom Hashoá es una manera significativa de estar junto al pueblo judío — todos son bienvenidos."
  },
  "yom-hazikaron": {
    takingOn: "Un acto comunitario de Yom Hazikarón y Yom Haatzmaut es una manera conmovedora de sentir el vínculo entre el pueblo judío e Israel — todos son bienvenidos."
  },
  "lag-baomer": {
    takingOn: "Una fogata o un picnic de Lag Baómer es uno de los eventos comunitarios más amigables del año — un gran lugar para conocer gente."
  },
  "yom-yerushalayim": {
    takingOn: "Leer despacio el Salmo 122, en español o en hebreo, es una manera sencilla de conectarse con el día."
  },
  "tzom-tammuz": {
    takingOn: "Antes de asumir un ayuno, habla con tu rabino. El foco de las Tres Semanas en la bondad es algo que cualquiera puede empezar ya mismo."
  },
  "tisha-bav": {
    takingOn: "Escuchar la lectura de Eijá la noche de Tishá BeAv, sentado en el piso de una sinagoga a oscuras, es una de las experiencias más fuertes del año judío — y quienes recién llegan son bienvenidos. Pregúntale a tu rabino sobre el ayuno antes de asumirlo."
  },
  "tu-bav": {
    takingOn: "Tu BeAv es un día suave y alegre — juntar a la gente es toda la idea."
  },
  "tzom-gedaliah": {
    takingOn: "Antes de asumir un ayuno, habla con tu rabino. Pedirle perdón a alguien durante los Diez Días es un paso significativo que cualquiera puede dar."
  }
};
