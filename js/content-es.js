/**
 * content-es.js — the day's content (content.js occasions) in Spanish, keyed by the
 * same ids: intro, halacha, customs, beginnerNote and inspiration (a field may be a
 * function of the day, like the English). Plus the occasions' notes by profile
 * (__extras: why today, taking it on, each community's custom — personalize.js) and
 * the notes for people converting (__convert). Loaded only in Spanish (i18n.js).
 * Spellings follow the rest of the Spanish app. Like the English, it should be
 * reviewed by a rabbi.
 */
var OCCASIONS_ES = {};
function OC(id, fields) { OCCASIONS_ES[id] = fields; }

// --- Elul, Selijot y los Días Temibles ----------------------------------------------
OC("elul-general", {
  intro: (ctx) => "Estamos en el mes de Elul, la antesala de Rosh Hashaná. La tradición compara este mes con un rey que sale de su palacio y camina entre su pueblo en el campo — accesible, cercano, queriendo ser encontrado incluso por quienes nunca se atreverían a visitar la sala del trono." +
    (ctx.isSephardi ? " Según la costumbre sefaradí, seguramente ya empezaste a decir Selijot cada noche desde Rosh Jódesh Elul." : ""),
  halacha: (ctx) => [
    "Es costumbre tocar el shofar cada mañana de día de semana después del rezo durante todo Elul, como un despertador (se deja de tocar uno o dos días antes de Rosh Hashaná).",
    "Muchos agregan el Salmo 27 («LeDavid Hashem Orí») a los rezos diarios, de mañana y de noche, desde el comienzo de Elul hasta Hoshaná Rabá.",
    "Es costumbre revisar las propias acciones, apartar más tiempo para la tzedaká y — si hay algo pendiente entre tú y otra persona — empezar a arreglarlo antes de que lleguen los Días Temibles.",
    ...(ctx.isSephardi ? ["La costumbre sefaradí es decir Selijot cada noche (de domingo a viernes) desde Rosh Jódesh Elul hasta Yom Kipur — más de un mes de regreso cada noche, en vez del período ashkenazí más corto."] : [])
  ],
  customs: [
    "Algunos tienen la costumbre de ir a la mikve con más frecuencia durante Elul, como expresión física de renovación espiritual.",
    "Elul se escribe en hebreo א-ל-ו-ל, que la tradición lee como las iniciales de «Aní LeDodí VeDodí Li» — «Yo soy de mi Amado y mi Amado es mío», del Cantar de los Cantares. Marca el tono: esta temporada no se trata de miedo, sino de una relación que se renueva."
  ],
  beginnerNote: "Una «costumbre» (minhag) es una práctica que una comunidad adoptó con el tiempo — no siempre una obligación legal estricta (halajá), pero igual tiene un peso real en la vida judía. Las distintas comunidades (ashkenazíes, sefaradíes, Jabad y otras) muchas veces tienen sus propios minhaguim lado a lado, y eso es completamente normal — rara vez hay una sola manera «correcta».",
  inspiration: "El trabajo de Elul no es castigarse, es volver a casa. Nada de lo que hayas hecho te deja fuera del campo por donde camina el Rey. Elige una cosa — de verdad una sola — que te gustaría que fuera distinta para Rosh Hashaná, y empieza hoy."
});

OC("selichot-start", {
  intro: "Esta noche empiezan las Selijot — los rezos especiales de arrepentimiento que se dicen en las semanas previas a Rosh Hashaná. La costumbre ashkenazí y de Jabad es empezar las Selijot el sábado a la noche (Motzaé Shabat) antes de Rosh Hashaná, de modo que haya al menos cuatro días de Selijot antes de que empiece el año nuevo.",
  halacha: [
    "El rezo de Selijot de la primera noche se hace por lo general tarde a la noche (muchas veces alrededor de la medianoche o después), con un texto más largo y especial que las Selijot cortas que se dicen las mañanas siguientes antes del alba.",
    "Las Selijot se dicen por lo general antes del rezo de la mañana cada día de semana que queda de Elul (y siguen durante los Diez Días de Arrepentimiento, salvo en Shabat).",
    "Si no puedes ir a un minián para las Selijot, al decirlas en privado se pierden algunas partes (como los Trece Atributos dichos en comunidad), pero el espíritu de la práctica — un balance honesto ante Dios — está al alcance de cualquiera, en cualquier lugar."
  ],
  customs: [
    "Es costumbre vestirse un poco más formal para la primera noche de Selijot, y en muchas comunidades es también un punto de encuentro antes de la intensidad de las semanas que vienen."
  ],
  inspiration: "Selijot significa literalmente «perdones». Fíjate en el plural — no pide una sola página en blanco, abre una conversación que se repite, noche tras noche, porque la teshuvá (el regreso) es un proceso, no un acontecimiento. Puedes volver más de una vez."
});

OC("selichot-start-sephardi", {
  intro: "Esta noche empiezan las Selijot según la costumbre sefaradí — se dicen cada noche desde Rosh Jódesh Elul hasta Yom Kipur (salvo Shabat), más de un mes de regreso cada noche, en vez del período ashkenazí más corto cerca de Rosh Hashaná.",
  halacha: [
    "Las Selijot se dicen por lo general muy temprano a la mañana, antes del alba, aunque algunas comunidades las dicen a la noche.",
    "El texto incluye los Trece Atributos de Misericordia, rezos de confesión y piutim (poemas litúrgicos) que van cambiando a medida que el mes avanza hacia Rosh Hashaná y luego hacia Yom Kipur.",
    "Si no puedes ir a un minián, al decirlas en privado se pierden algunas partes comunitarias, pero el espíritu de la práctica — un balance honesto ante Dios — está al alcance de cualquiera, en cualquier lugar."
  ],
  customs: [
    "Como la temporada es mucho más larga que en la costumbre ashkenazí, muchos la viven como una entrada más suave y sostenible a los Días Temibles, en vez de una carrera de último momento."
  ],
  inspiration: "Un mes entero de Selijot cada noche, en vez de una semana apretada, es en sí mismo una enseñanza: el cambio verdadero no suele llegar en un momento dramático — llega al volver una y otra vez, incluso cuando ya pasó la novedad. Esa constancia es todo el punto."
});

OC("erev-rosh-hashana", {
  intro: "Hoy es Érev Rosh Hashaná — el último día del año que termina, y la recta final antes de que empiecen los Días Temibles al anochecer.",
  halacha: [
    "Es costumbre visitar un cementerio (si uno tiene seres queridos fallecidos, o la tumba de un Rebe) antes de Rosh Hashaná, y dar tzedaká extra hoy.",
    "Muchos tienen la costumbre de sumergirse en la mikve antes de que empiece la fiesta.",
    "Prepara un eruv tavshilín solo si el calendario de este año lo requiere (revisa la tarjeta de hoy más arriba) — permite cocinar en Yom Tov para Shabat si Rosh Hashaná se une directamente con Shabat.",
    "El encendido de velas da comienzo a la fiesta a la puesta del sol; la segunda noche de Rosh Hashaná se puede encender, después de la salida de las estrellas, una vela nueva desde una llama ya existente.",
    "Es tradicional una última comida festiva pero no muy pesada antes de que empiecen las comidas de la fiesta; algunos tienen una costumbre parecida a la de Érev Yom Kipur, aunque Rosh Hashaná en sí no es un ayuno."
  ],
  customs: [
    "Muchas veces hoy se hornean jalot redondas para la mesa de Rosh Hashaná, que simbolizan el ciclo del año y la idea de coronar a Dios como Rey.",
    "Hoy se suelen preparar manzanas, miel, granadas y otros simanim (comidas simbólicas) para la comida de mañana a la noche."
  ],
  inspiration: "Cada érev — cada «víspera» — en el tiempo judío es un acto de preparación, y prepararse ya es un acto espiritual: dice que lo que viene importa lo suficiente como para prepararse. Pase lo que haya pasado este año, puedes entrar en el nuevo habiendo elegido, hoy, estar presente."
});

OC("rosh-hashana", {
  intro: "Hoy es Rosh Hashaná, el Año Nuevo judío — el aniversario de la creación del ser humano, y el día que la tradición llama Yom Hadín, el Día del Juicio, y también Yom Hazikarón, el Día del Recuerdo. Se celebra dos días, incluso en Israel.",
  halacha: [
    "La mitzvá central del día es escuchar el toque del shofar (cuerno de carnero) — es costumbre tocar 100 sonidos a lo largo del rezo. (El shofar no se toca cuando el primer día cae en Shabat.)",
    "Es costumbre comer manzana con miel después de la berajá sobre el pan, pidiendo un año dulce — muchas veces con el breve rezo «Yehí ratzón… shetejadesh alenu shaná tová umetuká».",
    "Muchas comunidades hacen Tashlij la primera tarde (o durante los Diez Días si no es posible) — ir a un lugar con agua que corre y arrojar simbólicamente los pecados, diciendo versículos de Miqueas.",
    "La Amidá y las lecturas de la Torá se amplían con los temas del reinado de Dios, el recuerdo y el shofar mismo.",
    "En Rosh Hashaná no se acostumbra decir Tajanún (el rezo de súplica) ni ayunar — a pesar de la solemnidad del día, se lo trata como Yom Tov, con comidas festivas."
  ],
  customs: [
    "Simanim — un séder de comidas simbólicas la primera noche (manzana con miel, granada, cabeza de pescado o de carnero, dátiles, puerro, remolacha, calabaza) — cada una con un deseo en juego de palabras para el año que viene. Es una manera muy concreta de poner intenciones.",
    "Se come jalá redonda, a veces con pasas, en vez de la jalá trenzada de siempre.",
    "Es costumbre saludar con «Shaná Tová» (un buen año) o con el más completo «Ketivá Vajatimá Tová» (que seas inscripto y sellado para bien)."
  ],
  beginnerNote: "Si eres nuevo en esto: no necesitas saber los rezos, seguir el hebreo ni hacer todo lo que aparece aquí para participar. Ir, escuchar el shofar y compartir una comida es una manera completamente legítima de vivir el día — el resto puede venir con el tiempo.",
  inspiration: "Rosh Hashaná es juicio, sí — pero la enseñanza jasídica es que no llegamos ante el Rey como un acusado que teme el veredicto, sino como un ciudadano que renueva su juramento de lealtad. El sonido del shofar no tiene palabras porque algunas verdades — quiero volver, quiero importar, quiero que este año cuente — son demasiado hondas para las frases. Hoy deja que hable el sonido."
});

OC("tzom-gedaliah", {
  intro: "Hoy es el Ayuno de Guedaliá, un ayuno menor (del alba a la salida de las estrellas) que recuerda el asesinato de Guedaliá ben Ajikam, el gobernador de Judea nombrado por Babilonia después de la destrucción del Primer Templo — un hecho que apagó la última chispa de autogobierno judío en la tierra y profundizó el exilio.",
  halacha: [
    "El ayuno va del alba (alot hashajar) a la salida de las estrellas — no se come ni se bebe, pero por lo demás es un día normal (se puede trabajar, bañarse y usar zapatos de cuero, a diferencia de Yom Kipur o Tishá BeAv).",
    "Se agregan Selijot al rezo de la mañana, y se dice Avinu Malkenu.",
    "Las embarazadas, las mujeres que amamantan y las personas enfermas en general están exentas — como en toda pregunta sobre ayunos, vale la pena una consulta rápida con un rabino si tienes dudas."
  ],
  customs: [],
  inspiration: "Es una enseñanza fuerte que un judío asesinado por otro judío tenga su propio día de ayuno, puesto justo en medio de la alegría del Año Nuevo. La lección que saca la tradición: el odio gratuito entre judíos se toma con la misma gravedad que una catástrofe nacional, porque lo es. Hoy es un buen día para pensar en una relación que valga la pena reparar."
});

OC("aseret-yemei-teshuva", {
  intro: "Estamos en los Aseret Iemé Teshuvá, los Diez Días de Arrepentimiento que van de Rosh Hashaná a Yom Kipur — el tramo más intenso del año judío para una revisión honesta de uno mismo.",
  halacha: [
    "En este período se hacen pequeños cambios en los rezos diarios (líneas agregadas en la Amidá, «Hamélej Hakadosh» en lugar de «Hakel Hakadosh»).",
    "Es costumbre ser especialmente cuidadoso con las mitzvot de aquí a Yom Kipur — muchos asumen una pequeña exigencia extra o un buen hábito específicamente para estos diez días.",
    "Es el momento de pedir perdón directamente a las personas a las que puedas haber lastimado este año — Yom Kipur expía los pecados contra Dios, pero no las faltas pendientes contra otra persona hasta que hagas las paces con ella."
  ],
  customs: ["El Shabat de este período se llama Shabat Shuvá («Shabat del Regreso»), por la primera palabra de su Haftará — en muchas comunidades el rabino da un discurso especial."],
  inspiration: "Diez días es una medida extraña — lo bastante largo para que la fuerza de voluntad sola no alcance, lo bastante corto para no poder postergarlo. La tradición no pide una persona terminada para Yom Kipur, solo una persona honesta. Avanzar, no ser perfecto, es todo lo que importa ahora."
});

OC("erev-yom-kippur", {
  intro: "Hoy es Érev Yom Kipur — los últimos preparativos antes de que empiece, a la puesta del sol, el día más santo del año judío.",
  halacha: [
    "Hoy es una mitzvá comer bien — de hecho, los sabios consideran que comer en Érev Yom Kipur es tan valioso como ayunar en Yom Kipur mismo, porque la comida es una preparación para servir a Dios con el ayuno.",
    "La costumbre de Kaparot (transferir simbólicamente los pecados, tradicionalmente con una gallina viva o, muy comúnmente hoy, con dinero que luego se da a la caridad) se hace hoy o en los días anteriores.",
    "Es costumbre pedir perdón a quien puedas haber lastimado, y dar tzedaká extra antes de que empiece el ayuno.",
    "El encendido de velas y el ayuno empiezan antes de la puesta del sol — revisa los horarios de encendido de tu ciudad, porque Yom Kipur, a diferencia de un ayuno de día de semana, empieza temprano, antes de la puesta del sol misma.",
    "Muchos tienen la costumbre de bendecir a sus hijos antes de ir a la sinagoga para Kol Nidré.",
    "La última comida antes del ayuno (seudá hamafséket) debe terminar bastante antes del encendido de velas, para dejar tiempo de prepararse."
  ],
  customs: ["Vestirse de blanco y, algunos, con un kitel (la túnica blanca simple que también se usa para el entierro) para los rezos de Yom Kipur — un recordatorio de la mortalidad que, lejos de ser morboso, suele aclarar lo que de verdad importa."],
  inspiration: "Que los sabios insistan en hacer un banquete antes del ayuno ya es una enseñanza: el arrepentimiento no es castigarse. No te mandan a Yom Kipur a sufrir — te alimentan y te visten para una audiencia con un Rey que te estuvo esperando todo el tiempo."
});

OC("yom-kippur", {
  intro: "Hoy es Yom Kipur, el Día del Perdón — el día más santo del año judío, en el que, enseña la tradición, hasta los ángeles envidian la oportunidad del pueblo judío de llegar a una cercanía con Dios que ellos no pueden alcanzar.",
  halacha: [
    "Tradicionalmente se guardan cinco abstenciones: no comer ni beber, no lavarse ni bañarse (por placer), no untarse aceites ni cremas, no usar zapatos de cuero y no tener relaciones conyugales.",
    "El día se pasa en gran parte en la sinagoga, a lo largo de cinco rezos: Kol Nidré (la noche anterior), Shajarit, Musaf, Minjá y por último Neilá, cuando se describe que las puertas se cierran al atardecer.",
    "El Vidui (la confesión) se dice en comunidad, en plural («hemos pecado») — incluso el pecado más privado se confiesa como parte de una condición humana compartida, no como una vergüenza solitaria.",
    "Hay exenciones del ayuno para las embarazadas, las mujeres que amamantan, los enfermos, los ancianos o quienes tienen otro riesgo médico — es una pregunta halájica seria, no una decisión personal, y si hay cualquier duda debe hablarse antes con un médico y con un rabino.",
    "El ayuno termina con un único toque largo de shofar (tekiá guedolá) al final de Neilá."
  ],
  customs: ["Muchos pasan el día entero en la sinagoga si pueden, y es costumbre estar de pie durante buena parte de los rezos."],
  beginnerNote: "Ayunar 25 horas es algo serio, sobre todo la primera vez. Si no estás seguro de que ayunar sea lo correcto para ti este año — por salud o por otra razón — es una pregunta halájica real, no solo una preferencia personal; pregúntale a un rabino en vez de adivinar en cualquiera de los dos sentidos.",
  inspiration: "Yom Kipur no es una cita en el tribunal para temer, es el único día del año en que la Torá describe a Dios como más cercano — tan cerca que la tradición dice que la teshuvá ofrecida hoy es aceptada antes de terminar de decirla. Pase lo que haya pasado este año, hoy no estás descalificado. Ven tal como eres."
});

// --- Sucot y Simjat Torá ---------------------------------------------------------------
OC("erev-sukkot", {
  intro: "Hoy es Érev Sucot, el último día para construir y preparar la sucá antes de que empiece esta noche la Fiesta de las Cabañas — apenas cinco días después de la intensidad de Yom Kipur.",
  halacha: [
    "La sucá (cabaña temporaria) debe estar terminada hoy si todavía no lo está; necesita al menos dos paredes y media y un techo (sejaj) de material vegetal que dé más sombra que sol, pero que todavía deje ver las estrellas.",
    "Las Cuatro Especies — lulav (palma), etrog (cidra), hadasim (mirto) y aravot (sauce) — deben conseguirse y revisarse (que sean aptas) antes de la fiesta, idealmente con la guía de alguien con experiencia en elegirlas.",
    "Prepara el eruv tavshilín si hace falta este año (revisa la tarjeta de hoy más arriba)."
  ],
  customs: [],
  inspiration: "De la solemnidad de Yom Kipur directo a la alegría de Sucot — la tradición la llama Zman Simjatenu, «el tiempo de nuestra alegría». Una cabaña frágil, abierta al clima, se vuelve la expresión más completa de la confianza: acabamos de pasar diez días revisando nuestra vida, y la respuesta no es construir paredes más gruesas, sino sentarnos bajo un techo a través del cual se ve el cielo."
});

OC("sukkot", {
  intro: "Hoy es Sucot, la Fiesta de las Cabañas, que recuerda las nubes de gloria que protegieron a los israelitas en el desierto — y, en sentido más amplio, la fragilidad y la confianza de ese viaje.",
  halacha: [
    "Las comidas se hacen en la sucá durante los siete días (hay exenciones según el clima — es una halajá que de verdad depende de cada caso, y vale la pena preguntarle a un rabino si las condiciones son malas).",
    "Las Cuatro Especies (lulav, etrog, hadasim, aravot) se toman y se agitan (naanuim) cada mañana de la fiesta, salvo en Shabat, con una berajá.",
    "Cada día se dice el Halel (salmos de alabanza) completo.",
    "El primer día (o los primeros) — los días de Yom Tov — rigen las restricciones habituales de una festividad (parecidas a Shabat, pero se permite cocinar para las necesidades del día); los días intermedios (Jol Hamoed) tienen un estatus más flexible."
  ],
  customs: ["Ushpizín — la costumbre de invitar simbólicamente cada noche a la sucá a uno de los siete «invitados» bíblicos (Abraham, Itzjak, Iaakov, Moshé, Aharón, Yosef, David), y reflexionar sobre la cualidad que representa cada uno."],
  beginnerNote: "¿No tienes sucá propia? La mayoría de las sinagogas construyen una comunitaria abierta a los visitantes — comer aunque sea una comida en la sucá de otra persona, o en una comunitaria, cuenta, y eres bienvenido allí aunque sea como invitado.",
  inspiration: "El techo de la sucá tiene que dejar pasar las estrellas — no es un defecto de diseño, es todo el punto. La seguridad no viene de paredes más gruesas; viene de saber Quién sostiene de verdad el techo. Siéntate en una si puedes, aunque sea unos minutos, y nota qué se siente estar protegido sin sentirse encerrado."
});

OC("hoshana-rabbah", {
  intro: "Hoy es Hoshaná Rabá, el séptimo y último día de Sucot, entendido tradicionalmente como el cierre final del proceso de juicio que empezó en Rosh Hashaná.",
  halacha: [
    "Se dice una serie especial y más larga de Hoshanot (procesiones con el lulav y el etrog), dando siete vueltas a la sinagoga en vez de la única vuelta de los días anteriores.",
    "Hacia el final del rezo se golpea contra el suelo un ramo de cinco ramas de sauce (hoshanot), una costumbre antigua con varias explicaciones superpuestas."
  ],
  customs: [],
  inspiration: "Algunos llaman a este día el último eco de Yom Kipur — una oportunidad final de cerrar con un moño la temporada del regreso antes de que el calendario gire del todo hacia la alegría. Nada queda cerrado para siempre, y está bien; siempre hay otro Elul."
});

OC("shmini-atzeret", {
  intro: "Hoy es Sheminí Atzéret, el «Octavo Día de Asamblea» — técnicamente una festividad propia agregada al final de Sucot, que expresa el deseo de Dios, como dice el Midrash, de un día más a solas juntos después de la fiesta de siete días, «como un rey que les pide a sus hijos que se queden solo un día más».",
  halacha: [
    "Ya no se toman las Cuatro Especies y ya no es obligatorio comer en la sucá (aunque muchos siguen comiendo allí sin la berajá, sin ganas de despedirse).",
    "El rezo por la lluvia (Tefilat Guéshem) se agrega al Musaf, y marca el comienzo de la mención de la lluvia en el rezo.",
    "En Israel, Sheminí Atzéret y Simjat Torá son el mismo día; fuera de Israel son dos días seguidos, con Simjat Torá el segundo."
  ],
  customs: [],
  inspiration: "«Quédate un día más» es una de las frases más tiernas de todo el calendario. Después de todas las mitzvot de Sucot — la sucá, el lulav, la estructura — hoy no pide nada más que tu presencia. No todo acto de amor necesita una tarea."
});

OC("simchat-torah", {
  intro: "Hoy es Simjat Torá, la «Alegría de la Torá» — el día en que terminamos el ciclo anual de lectura de la Torá (la última porción de Deuteronomio) y volvemos a empezar enseguida desde Bereshit/Génesis 1:1, sin un instante de pausa.",
  halacha: [
    "Se hacen hakafot — vueltas alegres de baile alrededor de la sinagoga con los rollos de la Torá — muchas veces siete, a la noche y otra vez a la mañana siguiente.",
    "Tradicionalmente cada miembro de la congregación, incluidos los chicos, es llamado a la Torá en algún momento de las lecturas del día, reflejando la idea de que la Torá pertenece a todo el pueblo, no solo a los eruditos."
  ],
  customs: ["Muchas veces a los chicos se les dan banderitas, caramelos o pequeños regalos y se los incluye directamente en el baile — es de verdad un día hecho para la alegría sin pretensiones."],
  inspiration: "Terminar la Torá y empezarla de nuevo en el mismo aliento es la afirmación más audaz que hace el calendario judío en todo el año: no existe terminar tu relación con la Torá. Cada final es solo la puerta para volver a leerla — un poco distinto, porque tú eres un poco distinto que el año pasado."
});

// --- Invierno: Janucá, Tu Bishvat, Purim -------------------------------------------------
OC("chanukah", {
  intro: (ctx) => {
    const n = ctx.chanukahCandlesTonight;
    const lead = n === 1
      ? "Janucá empieza esta noche: enciende la primera vela (más el shamash) después de la salida de las estrellas, con tres berajot. "
      : n > 1
        ? `Esta noche es la noche ${n} de Janucá: enciende ${n} velas más el shamash, con dos berajot. `
        : ctx.chanukahLastDay
          ? "Hoy es el octavo y último día de Janucá — esta noche no se enciende. "
          : "";
    return lead + "Janucá es la Fiesta de las Luces, de ocho días, que recuerda la victoria militar de los macabeos sobre el imperio griego seléucida y la nueva inauguración del Templo — y la pequeña vasija de aceite, suficiente para un día, que milagrosamente ardió durante ocho.";
  },
  halacha: [
    "La janukiá se enciende cada noche después de la salida de las estrellas (el viernes, antes, antes de las velas de Shabat), agregando una llama más cada noche, idealmente donde se vea desde la calle o desde una ventana, para dar a conocer el milagro.",
    "Las berajot se dicen antes de encender: «lehadlik ner shel Janucá», «sheasá nisim» y, la primera noche, Shehejeyanu.",
    "Cada mañana se dice el Halel completo, y se agrega un párrafo (Al Hanisim) a los rezos diarios y a la Bendición de después de las comidas."
  ],
  customs: ["Las comidas fritas (latkes, sufganiot/donas) recuerdan el aceite; se juega al dreidel, muchas veces por guelt (monedas de chocolate o monedas de verdad)."],
  beginnerNote: "No necesitas una janukiá especial de una tienda judaica para empezar — cualquier forma segura de encender ocho llamas que se distingan (o una janukiá eléctrica donde no se puede usar fuego) es una buena manera de comenzar la costumbre.",
  inspiration: "La victoria militar quedó en los libros de historia, pero la fiesta lleva el nombre de la luz, no de la guerra. El judaísmo, pudiendo elegir qué recordar, eligió el milagro que era casi demasiado pequeño para notarse — el aceite de un día, estirado a ocho. No necesitas una gran victoria para sumar luz a tu vida; una llama pequeña y honesta, encendida con constancia, es toda la idea."
});

OC("tu-bishvat", {
  intro: "Hoy es Tu Bishvat, el 15 de Shevat, el «Año Nuevo de los Árboles» — una fecha que la halajá usa para contar la edad de los árboles frutales para el diezmo, y que hoy se celebra como una especie de Día de la Tierra judío, con capas espirituales profundas.",
  halacha: [
    "Históricamente importante para calcular la orlá (la prohibición de comer la fruta de los primeros tres años de un árbol) y los diezmos — sobre todo relevante en la Tierra de Israel, con lo que se cultiva allí.",
    "Es costumbre comer frutas, sobre todo de las Siete Especies ligadas a la Tierra de Israel (trigo, cebada, uvas, higos, granadas, aceitunas, dátiles), y en especial una fruta que todavía no se probó en la temporada, para decir Shehejeyanu."
  ],
  customs: ["Un séder de Tu Bishvat, inspirado libremente en el Séder de Pésaj, que surgió entre los cabalistas de Tzfat del siglo XVI: recorre cuatro «mundos» representados por distintos tipos de fruta y un vino cada vez más diluido (del blanco al tinto)."],
  inspiration: "Las raíces de un árbol hacen todo el trabajo de verdad mientras arriba no parece pasar nada. Tu Bishvat, metido en pleno invierno, es un voto de confianza: el crecimiento que todavía no se ve igual es crecimiento. Planta algo hoy — literalmente o no — que no vas a poder disfrutar por un tiempo."
});

OC("taanit-esther", {
  intro: "Hoy es Taanit Ester, un ayuno menor del alba a la salida de las estrellas el día antes de Purim, que recuerda los tres días que ayunaron Ester y los judíos de Shushán antes de que ella se presentara ante el rey para suplicar por su pueblo.",
  halacha: ["Un ayuno menor común — no se come ni se bebe del alba a la salida de las estrellas, pero por lo demás es un día normal; rigen las exenciones habituales por salud, embarazo y lactancia."],
  customs: ["Antes de Purim se acostumbra dar el medio shékel (Majatzit Hashékel) a la caridad, en recuerdo de la antigua donación al Templo; hoy se usa para cubrir las necesidades de Purim de quienes tienen menos."],
  inspiration: "Ester no ayunó porque estuviera segura de que iba a funcionar — ayunó porque había decidido actuar sin importar las probabilidades («y si he de perecer, que perezca»). El coraje, en el judaísmo, no es la ausencia de miedo; es presentarse igual."
});

OC("purim", {
  intro: "Hoy es Purim, que celebra la salvación de los judíos del Imperio Persa del plan de Hamán de destruirlos, como se cuenta en el Rollo (Meguilat) de Ester — el único libro bíblico donde nunca aparece el nombre de Dios, y toda una fiesta hecha para notarlo igual.",
  halacha: [
    "La Meguilá (el Libro de Ester) se lee en público, una vez a la noche y otra vez a la mañana siguiente, y es una mitzvá escuchar cada palabra.",
    "Matanot Laevionim — dar regalos (tradicionalmente dinero) a al menos dos personas pobres — es una mitzvá del día, igual que Mishlóaj Manot — mandar al menos dos alimentos listos para comer a al menos un amigo.",
    "Durante el día se hace una comida festiva de Purim (Seudá).",
    "Hay una costumbre conocida, con fuente en el Talmud, de beber en Purim — aunque muchas autoridades posteriores la limitan mucho a una cantidad simbólica, y nunca debe ser a costa de la seguridad, la salud o de perder de verdad el control; pregúntale a un rabino qué es apropiado para ti."
  ],
  customs: ["Los disfraces — lo oculto del disfraz refleja lo oculto de la mano de Dios a lo largo de toda la historia de Purim."],
  beginnerNote: "Las lecturas de la Meguilá suelen anunciarse con anticipación en las sinagogas locales y en general están abiertas a cualquiera que quiera ir — no necesitas ser socio, y es una manera de verdad divertida y sin presiones de ver un rezo judío por primera vez.",
  inspiration: "Todo el mensaje de Purim es que la casualidad, mirada de cerca, resulta ser la providencia disfrazada. Nada en la historia de Purim parece milagroso mientras sucede — un concurso de belleza, un rey que no puede dormir, un favor olvidado. Busca la mano oculta en tu propia semana común; está ahí más seguido de lo que parece."
});

// --- Pésaj, el Ómer y Shavuot ---------------------------------------------------------
OC("erev-pesach", {
  intro: "Hoy es Érev Pésaj — el último día del jametz (los productos de cereal leudado), y la recta final de preparativos antes del Séder de esta noche.",
  halacha: [
    "Todo el jametz debe sacarse, venderse o guardarse cerrado antes del horario límite halájico de esta mañana (los horarios dependen del lugar — revisa un calendario judío local); la búsqueda formal del jametz (Bedikat Jametz) se hace la noche anterior, y el jametz que queda se quema esta mañana (Biur Jametz).",
    "Un hijo primogénito (o su padre por él, o por medio de un siyum) tradicionalmente ayuna hoy, o — lo más común — participa de un siyum (la conclusión de un tratado de Torá) para quedar exento gracias a la comida de celebración que le sigue.",
    "Prepara lo del plato del Séder — matzá, maror, jaróset, karpás, un hueso asado y un huevo — y pon la mesa para esta noche.",
    "Prepara el eruv tavshilín si hace falta este año (revisa la tarjeta de hoy más arriba)."
  ],
  customs: [],
  inspiration: "Limpiar el jametz es famoso por lo agotador — y famoso por ser más que una tarea. El jametz, inflado de aire, es el símbolo clásico del ego. La búsqueda por cada cajón y cada bolsillo es también, si lo dejas, una búsqueda por los rincones del año de los pequeños momentos inflados que vale la pena soltar antes de sentarte esta noche como una persona libre."
});

OC("pesach-seder-nights", {
  intro: "Esta noche es una noche de Séder de Pésaj, que recuerda la salida de la esclavitud de Egipto — probablemente el relato fundacional del pueblo judío, y el acontecimiento que la Torá invoca más que ningún otro como razón de sus mandamientos.",
  halacha: [
    "El Séder sigue el orden de quince pasos de la Hagadá: desde Kadesh (la primera copa de vino) hasta Nirtzá (el cierre del Séder), con cuatro copas de vino, matzá, maror (hierbas amargas) y el relato de la salida de Egipto.",
    "Contar la historia a otros — sobre todo a los chicos — es la mitzvá central de la noche; la Hagadá está armada alrededor de preguntas (el Ma Nishtaná) precisamente para provocarlo.",
    "El jametz se evita por completo durante los ocho días (siete en Israel); solo se come comida kasher para Pésaj y matzá."
  ],
  customs: ["Reclinarse hacia la izquierda al tomar las cuatro copas y comer la matzá, como hacían las personas libres en las comidas; una copa para el profeta Eliahu y, hoy en muchas casas, también una copa para Miriam."],
  beginnerNote: "Si nunca fuiste a un Séder, pregúntale a un amigo o a una sinagoga cercana si puedes participar de uno — muchas comunidades reciben especialmente a invitados y recién llegados en su mesa del Séder, y es una de las puertas de entrada más fáciles y cálidas a la práctica judía.",
  inspiration: "La Hagadá insiste en que, en cada generación, una persona debe verse a sí misma como si hubiera salido de Egipto en persona — no solo haber escuchado sobre eso. Sea cual sea tu «Egipto» personal — un lugar estrecho, un hábito, un miedo, una vieja historia sobre quién eres — esta noche no es solo historia. Es una invitación a salir."
});

OC("pesach-chol-hamoed", {
  intro: "Hoy es uno de los días intermedios (Jol Hamoed) de Pésaj — un estatus intermedio entre las restricciones más completas de los primeros días y un día de semana común.",
  halacha: [
    "El jametz sigue prohibido durante toda la fiesta.",
    "Las restricciones de trabajo son más flexibles que en los primeros y últimos días, aunque muchos igual evitan el trabajo innecesario y le dan a estos días un carácter festivo — las costumbres sobre qué se permite exactamente varían según la comunidad; vale la pena consultar en tu lugar.",
    "En el rezo de la mañana de estos días se dice medio Halel."
  ],
  customs: [],
  inspiration: "Jol Hamoed — «lo cotidiano del tiempo señalado» — es una contradicción hermosa: un tramo de días que son a la vez vida común y tiempo sagrado. La mayor parte de la vida sucede en esa zona intermedia, no en los días de la cima de la montaña. Pésaj le hace lugar a propósito."
});

OC("pesach-last-days", {
  intro: "Hoy es uno de los últimos días de Pésaj, que recuerda la partición del Mar Rojo (Iam Suf) — el momento en que la salida de Egipto quedó sellada y el ejército del Faraón ya no pudo seguirlos.",
  halacha: ["Rigen las restricciones completas de Yom Tov, parecidas a Shabat, pero se permite cocinar para las necesidades del día; fuera de Israel, el octavo día incluye el rezo de recuerdo de Izkor."],
  customs: ["Muchas comunidades jasídicas hacen la «Seudá del Mashíaj» la tarde del último día, una costumbre instituida por el Baal Shem Tov, centrada en la redención final."],
  inspiration: "Salir de Egipto fue el primer paso; la partición del mar fue el momento en que ya no había vuelta atrás. La redención, en el pensamiento judío, rara vez es un solo instante — es un proceso con umbrales. Pregúntate cuál podría ser tu propio «mar»: el punto a partir del cual dejas de sentir la tentación de volver a lo conocido pero pequeño."
});

OC("sefirat-haomer", {
  intro: "Hoy es el día {{OMER_DAY}} del Ómer — la cuenta de 49 días que une Pésaj (la libertad de la esclavitud) con Shavuot (la entrega de la Torá), una cuenta de cada noche que convierte el calendario mismo en una cuenta regresiva llena de expectativa.",
  halacha: [
    "El Ómer se cuenta cada noche después de la salida de las estrellas, con una berajá, diciendo el número del día y el número de semanas completas (por ejemplo, «hoy son doce días, que son una semana y cinco días, del Ómer»).",
    "Si se saltea por completo la cuenta de una noche (y no se recuerda hasta la noche siguiente o después), según la mayoría de las opiniones se sigue contando sin la berajá el resto de los 49 días — vale la pena confirmarlo con un rabino la primera vez que pasa.",
    "Muchas comunidades guardan costumbres de duelo parcial durante gran parte de este período (en recuerdo de la plaga que afectó a los alumnos de Rabí Akiva) — sin casamientos, cortes de pelo ni música en vivo durante buena parte de la cuenta; los períodos exactos varían según la tradición de cada comunidad."
  ],
  customs: ["La tradición cabalística asocia cada una de las siete semanas a una de las siete sefirot (atributos divinos — bondad, disciplina, armonía, perseverancia, humildad, vínculo, soberanía), y cada día de la semana a una subcualidad, ofreciendo 49 días de reflexión ordenada sobre el carácter."],
  inspiration: "La libertad por sí sola no es el destino — Pésaj sin Shavuot es solo una huida. La cuenta de 49 días insiste en que la liberación solo cobra sentido cuando apunta a algo: en este caso, estar de pie en el Sinaí y recibir un propósito. ¿Hacia qué estás contando tú ahora?"
});

OC("lag-baomer", {
  intro: "Hoy es Lag Baómer, el día 33 del Ómer — un respiro alegre en el período de semiduelo, recordado tradicionalmente como el día en que terminó la plaga entre los alumnos de Rabí Akiva, y el iortzait de Rabí Shimón bar Iojai, autor del Zóhar, el texto fundamental de la mística judía.",
  halacha: ["Hoy se permiten los casamientos, los cortes de pelo y la música en vivo — restringidos durante gran parte del Ómer; muchos aprovechan para hacer celebraciones."],
  customs: ["Se encienden fogatas, sobre todo en Israel (la más famosa, junto a la tumba de Rabí Shimón bar Iojai en Merón); muchas veces los chicos de tres años tienen ese día su primer corte de pelo (upsherin); son comunes los arcos y flechas y los picnics al aire libre."],
  inspiration: "Rabí Shimón bar Iojai enseñó escondido, en una cueva, durante años — y de esa estrechez salió el Zóhar, un texto sobre cómo una luz infinita llena hasta el recipiente más pequeño. Las fogatas de esta noche no son solo diversión: recuerdan que la luz más brillante muchas veces sale de los lugares más estrechos y difíciles."
});

OC("erev-shavuot", {
  intro: "Hoy es Érev Shavuot — la víspera de la fiesta que recuerda la entrega de la Torá en el monte Sinaí, que llega exactamente 49 días (7 semanas completas) después de Pésaj.",
  halacha: ["Prepara el eruv tavshilín si este año hace falta (revisa la tarjeta de hoy más arriba)."],
  customs: ["Muchos se quedan despiertos toda la noche estudiando Torá (Tikún Leil Shavuot), una costumbre basada en la idea de que los israelitas se quedaron dormidos la mañana original de la entrega de la Torá, y nosotros lo corregimos quedándonos despiertos con expectativa."],
  inspiration: "Hay algo conmovedor en que todo un pueblo elija perder horas de sueño por entusiasmo y no por obligación. Sea lo que sea que tengas ganas de aprender sobre el judaísmo — esta noche es, históricamente, la noche justa para ese impulso."
});

OC("shavuot", {
  intro: "Hoy es Shavuot, la Fiesta de las Semanas, que recuerda el momento en que todo el pueblo judío estuvo junto en el monte Sinaí y recibió la Torá — descrito por los sabios como un momento en que «todo Israel estuvo como una sola persona, con un solo corazón».",
  halacha: [
    "Los Diez Mandamientos se leen en público de la Torá, y es costumbre estar de pie durante esta lectura.",
    "Se lee el Libro de Rut, que cuenta la historia de una mujer moabita que eligió unirse al pueblo judío por lealtad y convicción, no por nacimiento — se lee en Shavuot en parte porque su aceptación de la Torá, como elección, hace eco del día mismo.",
    "Rigen las restricciones completas de Yom Tov, parecidas a Shabat."
  ],
  customs: ["En Shavuot se comen mucho los lácteos (el cheesecake es el ejemplo famoso) — entre las razones que se dan: antes de recibir las leyes de la faena kasher, los israelitas solo tenían lácteos para comer ese primer día."],
  beginnerNote: "El Libro de Rut que se lee hoy es literalmente la propia historia de la Torá sobre alguien que se une al pueblo judío por elección, no por nacimiento — vale la pena leerlo entero si tú estás en ese camino; es corto, y se puso en este día exacto por una razón.",
  inspiration: "La Torá no se le dio solo a Moshé, ni solo a los eruditos — el Midrash insiste en que cada alma que alguna vez sería judía, incluidos los conversos que todavía no llegaron, estuvo en esa montaña. Si estás explorando el judaísmo ahora, del modo que sea, la tradición sostiene que el Sinaí, en cierto sentido, ya era también para ti. La historia de Rut está en la Torá justamente para decirlo."
});

// --- Verano: Tamuz, las Tres Semanas, Av -------------------------------------------------
OC("shiva-asar-btammuz", {
  intro: "Hoy es el 17 de Tamuz, un ayuno menor que recuerda la brecha que abrieron los romanos en las murallas de Jerusalén antes de la destrucción del Segundo Templo (y, según la tradición, varias otras desgracias en esta fecha, entre ellas cuando Moshé rompió las primeras tablas). Abre las Tres Semanas que llevan a Tishá BeAv.",
  halacha: ["Un ayuno común del alba a la salida de las estrellas; rigen las exenciones habituales por salud, embarazo y lactancia."],
  customs: [],
  inspiration: "Moshé rompió las tablas en esta fecha por enojo ante el Becerro de Oro — y los sabios cuentan eso también entre las tragedias que se lloran hoy, junto a las murallas de Jerusalén. Es una idea fuerte: incluso una relación rota con Dios se trata como una pérdida que vale la pena llorar, no como una puerta cerrada de golpe. Lo que se siente roto no tiene por qué verse como irreparable."
});

OC("three-weeks", {
  intro: "Estamos dentro de las Tres Semanas (Bein Hametzarim, «entre los estrechos»), un período de duelo nacional entre el 17 de Tamuz y Tishá BeAv, que recuerda el sitio y la destrucción final de los dos Templos de Jerusalén.",
  halacha: ["Las costumbres de contención se intensifican a medida que avanza el período (muchos evitan casamientos y música en vivo durante todo el tiempo; los cortes de pelo y, para muchos, la carne y el vino se dejan de lado durante los «Nueve Días» finales, más intensos, justo antes de Tishá BeAv) — la práctica varía bastante según la comunidad, así que vale la pena consultar la costumbre local."],
  customs: [],
  inspiration: "El judaísmo no pasa de largo por el duelo, ni siquiera por un duelo de algo que pasó hace dos mil años. Hay una enseñanza de que el consuelo solo puede ser auténtico cuando la pérdida se sintió del todo — por eso el calendario incluye estas semanas antes de que la alegría de las fiestas de otoño pueda significar algo. Sentir algo por completo muchas veces es la forma más rápida de atravesarlo, no de esquivarlo."
});

OC("tisha-bav", {
  intro: "Hoy es Tishá BeAv, el Nueve de Av, el día más triste del calendario judío — que recuerda la destrucción del Primer y del Segundo Templo de Jerusalén (sorprendentemente, en la misma fecha, con siglos de diferencia), junto con una larga lista de otras tragedias que la tradición asocia con este día.",
  halacha: [
    "Un ayuno completo de 25 horas, de la puesta del sol a la salida de las estrellas del día siguiente, con las mismas cinco abstenciones que Yom Kipur (no comer ni beber, no lavarse por placer, no untarse, no usar zapatos de cuero, no tener relaciones conyugales) — aunque el tono es de duelo, no de expiación.",
    "El Libro de Eijá (Lamentaciones) se lee a la noche, muchas veces con poca luz, sentados en banquitos bajos o en el piso, como los deudos.",
    "Durante la mayor parte del día el estudio de Torá se limita a textos tristes, porque el estudio de Torá normalmente se considera una alegría.",
    "Las restricciones se suavizan un poco después del mediodía, y el ayuno termina a la salida de las estrellas."
  ],
  customs: [],
  inspiration: "Hay una enseñanza conocida de que el Mashíaj nacerá en Tishá BeAv — que el punto más hondo del exilio lleva dentro la semilla de la redención más profunda. El duelo judío nunca es un duelo sin esperanza sentada en silencio justo al lado. Quédate con lo que este día te despierte, y sabe que quedarse ya se entiende como parte de la sanación."
});

OC("asara-btevet", {
  intro: "Hoy es Asará BeTevet, un ayuno menor que recuerda el comienzo del sitio babilónico de Jerusalén que, dos años y medio después, terminaría con la destrucción del Primer Templo.",
  halacha: ["Un ayuno común del alba a la salida de las estrellas; rigen las exenciones habituales por salud, embarazo y lactancia."],
  customs: [],
  inspiration: "Este ayuno marca un comienzo, no un final — la primera grieta, no el derrumbe final. La tradición nos pide tomar en serio las primeras señales de alerta, en la historia judía y en nuestra propia vida, en vez de esperar a notar una crisis cuando ya está en marcha."
});

OC("pesach-sheni", {
  intro: "Hoy es Pésaj Shení, el «Segundo Pésaj» — una fecha de recuperación única que la propia Torá da a quien estaba ritualmente impuro o demasiado lejos para traer la ofrenda de Pésaj en su momento, un mes antes.",
  halacha: ["Desde la destrucción del Templo ya no se cumple en la práctica con una ofrenda; hoy se recuerda sobre todo comiendo un pedazo de matzá y notando el significado del día."],
  customs: [],
  inspiration: "De todo lo que la Torá podría haber permitido recuperar, eligió esto: haber perdido la oportunidad de estar cerca de Dios. La enseñanza jasídica que se saca de Pésaj Shení es audaz — nunca es demasiado tarde para una segunda oportunidad. Ninguna puerta, espiritualmente, está nunca cerrada del todo y para siempre."
});

// --- Días del calendario moderno y otros ---------------------------------------------
OC("yom-hashoah", {
  intro: "Hoy es Yom Hashoá, el día de recuerdo de Israel y del mundo judío por los seis millones de judíos asesinados en el Holocausto.",
  halacha: ["No es un día de ayuno halájico tradicional, pero se recuerda ampliamente con actos de memoria, el encendido de velas de recuerdo y el Kadish o el El Malé Rajamim por las víctimas; en Israel suena una sirena y la vida pública se detiene."],
  customs: [],
  inspiration: "Recordar no es solo un acto de duelo — es negarse a que una vida, o seis millones de vidas, sean borradas dos veces. Si hoy tienes una historia para aprender — el testimonio de un sobreviviente, una historia familiar — escuchar ya es una forma de Kadish."
});

OC("yom-hazikaron", {
  intro: "Hoy es Yom Hazikarón, el día de recuerdo de Israel por los soldados caídos y las víctimas del terrorismo — que se guarda, a propósito, justo el día antes de Yom Haatzmaut, el Día de la Independencia de Israel.",
  halacha: ["No es una observancia halájica tradicional, pero se recuerda en todo el país con sirenas, actos y un tono público solemne."],
  customs: [],
  inspiration: "Poner el día más triste justo antes del más festivo no es un accidente del calendario — es una afirmación de que la alegría del día siguiente se entiende, conscientemente, como algo que se pagó. La gratitud y el duelo pueden sentarse uno al lado del otro."
});

OC("yom-haatzmaut", {
  intro: "Hoy es Yom Haatzmaut, que recuerda la fundación del Estado de Israel moderno en 1948 y el regreso de la soberanía judía a la Tierra de Israel después de casi dos mil años.",
  halacha: ["Muchas comunidades dicen el Halel (con costumbres distintas sobre la berajá) y agregan rezos especiales; muchos lo viven como un día de importancia religiosa además de nacional, aunque la práctica varía entre las comunidades judías."],
  customs: ["En Israel se celebra con fuegos artificiales, asados y reuniones públicas; muchas comunidades de la diáspora también hacen desfiles y celebraciones."],
  inspiration: "Para un pueblo que pasó dos milenios rezando hacia Jerusalén sin un Estado propio, la soberanía nunca es solo política — es un acontecimiento teológico. Sean cuales sean las opiniones de cada uno sobre las políticas del Estado, el hecho de fondo — un hogar judío en la patria judía, después de tanto tiempo — merece una pausa hoy."
});

OC("yom-yerushalayim", {
  intro: "Hoy es Yom Yerushalayim, que recuerda la reunificación de Jerusalén en junio de 1967 y el regreso del acceso judío a la Ciudad Vieja y al Muro Occidental por primera vez desde 1948.",
  halacha: ["Muchos dicen el Halel; es un día de agradecimiento sobre todo en buena parte del mundo sionista religioso."],
  customs: [],
  inspiration: "«El año que viene en Jerusalén» cierra el Séder de Pésaj y Yom Kipur todos los años, por una ciudad que la mayoría de los judíos, durante la mayor parte de la historia, nunca llegaría a ver. Hoy marca el momento en que esa frase dejó de ser solo una esperanza. Sea cual sea tu propia «Jerusalén» — eso de lo que sigues diciendo «el año que viene» — hoy es un buen día para preguntarte cómo sería un pequeño paso hacia ella."
});

OC("tu-bav", {
  intro: "Hoy es Tu BeAv, el 15 de Av, descrito por la Mishná como uno de los dos días más felices del año judío (junto con Yom Kipur) — históricamente un día en que las jóvenes solteras bailaban en los viñedos, y hoy a veces llamado el «día del amor» judío.",
  halacha: ["No se dice Tajanún (el rezo de súplica); por lo demás no tiene mitzvot específicas."],
  customs: ["En el Israel moderno muchas veces se vive como el Día de los Enamorados, con el foco en el romance y las relaciones."],
  inspiration: "Que Yom Kipur y Tu BeAv sean nombrados como las dos cimas de alegría del año es una pareja sorprendente — uno trata de estar completamente expuesto ante Dios, el otro del amor y el vínculo humano. La tradición parece decir que no son tan distintos como parecen: los dos tratan de acortar la distancia entre dos que se quieren."
});

// --- Shabat, Rosh Jódesh y los días comunes ---------------------------------------------
OC("erev-shabbat", {
  intro: "Hoy es Érev Shabat — el sexto día, y la antesala del Shabat, el día semanal de descanso que el judaísmo considera la práctica más distintiva de toda la tradición.",
  halacha: [
    "El encendido de velas marca el comienzo del Shabat antes de la puesta del sol — revisa los horarios de encendido de tu ciudad, porque el Shabat empieza antes de la puesta del sol, no en el momento exacto.",
    "Las 39 categorías de trabajo creativo (melajá) — cosas como cocinar, escribir, llevar objetos en el espacio público y usar la electricidad según la interpretación tradicional — se dejan de lado desde antes del encendido de velas hasta que termina el Shabat el sábado a la noche.",
    "Es costumbre preparar las comidas festivas con anticipación, porque una vez que empieza el Shabat no se cocina de nuevo."
  ],
  customs: ["Muchos tienen la costumbre de dar tzedaká extra antes de encender las velas, y de bendecir a los hijos el viernes a la noche."],
  inspiration: "Los sabios llaman al Shabat un anticipo del Mundo Venidero — un ensayo semanal de un mundo en el que no te define lo que produces. Sea cual sea hoy tu relación con la observancia completa, incluso un solo acto pequeño — encender una vela, comer sin una pantalla cerca — es un sabor verdadero de eso."
});

OC("shabbat", {
  intro: "Hoy es Shabat, el séptimo día — apartado, enseña la tradición, desde el momento mismo de la creación, cuando Dios descansó no porque estuviera cansado, sino para tejer el descanso en la trama del tiempo.",
  halacha: [
    "Durante todo el día se evitan las 39 categorías de melajá (trabajo creativo), desde el encendido de velas del viernes hasta que termina el Shabat el sábado a la noche (cuando salen tres estrellas, o a una hora fija según el calendario local).",
    "Es costumbre hacer tres comidas festivas: el viernes a la noche, el día de Shabat y una tercera comida (Seudá Shelishit) a la tarde.",
    "Antes de las comidas del viernes a la noche y del día de Shabat se dice el Kidush (la santificación del día sobre el vino); la Havdalá marca el cierre del Shabat el sábado a la noche."
  ],
  customs: ["Muchos pasan más tiempo en la sinagoga, estudiando, en comidas sin apuro con la familia y los invitados, o simplemente descansando — los detalles varían mucho, pero el hilo común es estar presente sin producir."],
  beginnerNote: "No tienes que guardar el Shabat por completo, ni todo de una vez, para empezar a vivirlo. Muchos empiezan con una parte — una cena del viernes a la noche, encender las velas o simplemente guardar el celular un par de horas — y van sumando desde ahí.",
  inspiration: "Un día por semana, no se te pide construir, arreglar, producir ni optimizar nada — tampoco a ti mismo. No es un resquicio en una religión exigente, es el sentido de todo. Pase lo que haya pasado esta semana, el Shabat dice que alcanza, ahora mismo, simplemente con ser."
});

OC("rosh-chodesh", {
  intro: "Hoy es Rosh Jódesh, que marca el comienzo de un nuevo mes hebreo, ligado históricamente a la primera vista de la luna nueva.",
  halacha: ["Se dice medio Halel, se agrega un rezo de Musaf y se lee una porción de la Torá propia de Rosh Jódesh; no se dice Tajanún (el rezo de súplica)."],
  customs: ["Tradicionalmente se lo trata como un día un poco festivo, con un significado especial para las mujeres judías, a quienes se les dio este día como una pequeña fiesta por no haber participado del pecado del Becerro de Oro."],
  inspiration: "A diferencia del sol, la luna desaparece por completo y vuelve, de a una astilla, cada mes — una metáfora mensual incorporada de la renovación después del eclipse. Lo que sea que sentiste que «se apagó» este último mes, el calendario mismo insiste en que volver no solo es posible, es el ritmo normal de las cosas."
});

OC("generic-weekday", {
  intro: "Hoy no hay ninguna observancia importante ligada a la fecha — que es justamente donde sucede la mayor parte de la vida judía: en los días comunes entre las festividades.",
  halacha: [
    "La estructura diaria clásica incluye los tres rezos (Shajarit, Minjá, Arvit) y berajot repartidas a lo largo del día — antes y después de comer, al despertar y en muchos otros pequeños momentos.",
    "Un día tradicional incluye momentos fijos para estudiar Torá, aunque sean breves — incluso unos pocos minutos cuentan."
  ],
  customs: [],
  beginnerNote: "No hay ningún requisito previo para empezar. Una berajá antes de una comida, unos minutos de lectura sobre la porción semanal de la Torá o un acto de bondad hoy es una práctica judía verdadera y completa en sí misma — no necesitas «saber lo suficiente» primero.",
  inspiration: "El judaísmo no está hecho solo para sus días dramáticos — el Sinaí, la salida de Egipto, Yom Kipur. Está hecho, día a día, de actos pequeños, repetidos y poco glamorosos: una berajá antes de comer, unos minutos honestos de estudio, una bondad que no te cuesta nada dar. Hoy es un día perfecto para uno de esos."
});

// ==========================================================================================
// Notes by profile for each occasion (OCCASION_EXTRAS in personalize.js)
// ==========================================================================================
const ES_FAST_TAKING_ON = "Pregúntale a tu rabino cuándo empezar a guardar los ayunos menores. Muchos empiezan ayunando parte del día, o simplemente aprendiendo la historia detrás del ayuno y dando un poco más de tzedaká.";

/** The Torah-reading notes shared by the minor public fasts (like fastMinhagim()). */
function esFastMinhagim(extra) {
  const base = {
    ashkenazi: ["Se agregan Selijot y Avinu Malkenu a los rezos; en Shajarit y Minjá se lee Vaiejal de la Torá, con Haftará en Minjá."],
    sephardi: ["Las Selijot se dicen a la mañana; Vaiejal se lee en Shajarit y Minjá, pero la mayoría de las comunidades sefaradíes no leen Haftará en Minjá."],
    chabad: ["Se agregan Selijot, y Vaiejal se lee en Shajarit y Minjá, con Haftará en Minjá."],
    litvish: ["Se agregan Selijot y Avinu Malkenu; Vaiejal se lee en Shajarit y Minjá, con Haftará en Minjá, según la Mishná Berurá."]
  };
  const out = {};
  ["ashkenazi", "sefard", "sephardi", "chabad", "litvish"].forEach(k => { if (base[k]) out[k] = [...base[k], ...((extra && extra[k]) || [])]; });
  return out;
}

OCCASIONS_ES.__extras = {
  "elul-general": {
    why: "Elul es el último mes del año judío, el mes antes de Rosh Hashaná. El calendario hebreo sigue a la luna, y siete veces cada 19 años se agrega un mes bisiesto para mantenerlo a tono con las estaciones — por eso Elul siempre cae alrededor de agosto–septiembre, pero en fechas civiles distintas cada año.",
    takingOn: "Elige una pequeña práctica para el mes — escuchar el shofar en un rezo de la mañana de día de semana, o leer el Salmo 27 una vez por día, aunque sea en español. Si tienes un rabino que te acompaña, Elul es un momento natural para preguntarle en qué le gustaría que te concentres antes de las Altas Fiestas.",
    minhagim: {
      ashkenazi: [
        "El shofar se toca después de Shajarit cada día de semana desde Rosh Jódesh Elul hasta el día antes de Rosh Hashaná (no en Érev Rosh Hashaná mismo).",
        "El Salmo 27 (LeDavid Hashem Orí) se agrega después de Shajarit y otra vez en Minjá o en Arvit, según tu sidur.",
        "Las Selijot no empiezan hasta el Motzaé Shabat antes de Rosh Hashaná."
      ],
      sephardi: [
        "Las Selijot se dicen cada día de semana desde el comienzo de Elul hasta Yom Kipur — por lo general antes del alba, antes de Shajarit.",
        "El shofar en general se toca durante el rezo de Selijot mismo, y no como un toque aparte después de Shajarit."
      ],
      chabad: [
        "El shofar después de Shajarit y el Salmo 27 en Shajarit y Minjá, como en la práctica ashkenazí.",
        "Desde Jai Elul (el 18) se dicen cada día tres capítulos extra de Tehilim, terminando los 150 para Yom Kipur.",
        "Jai Elul es el cumpleaños del Baal Shem Tov y del Alter Rebe, y se celebra con un farbrenguen.",
        "Es costumbre hacer revisar los tefilín y las mezuzot por un sofer este mes."
      ],
      litvish: [
        "Elul se vive como un tiempo de estudio intenso y de revisión de uno mismo — en las ieshivot, el «zman de Elul» es el período más serio del año.",
        "Se pone el acento en el estudio del Musar, en la tradición de Rabí Israel Salanter.",
        "El shofar después de Shajarit y el Salmo 27 siguen la práctica ashkenazí habitual; las Selijot empiezan el Motzaé Shabat antes de Rosh Hashaná."
      ]
    }
  },
  "selichot-start": {
    why: "La costumbre ashkenazí quiere al menos cuatro días de Selijot antes de Rosh Hashaná, por eso empiezan el sábado a la noche anterior. Si Rosh Hashaná cae lunes o martes, no quedarían cuatro días, así que las Selijot empiezan una semana antes.",
    takingOn: "Ve a las Selijot de la primera noche en una sinagoga cercana. Suelen tener mucha gente y un clima especial, y nadie espera que sigas el hebreo — una traducción está bien.",
    minhagim: {
      ashkenazi: ["El primer rezo se hace después de la medianoche del Motzaé Shabat; después, las Selijot se dicen cada mañana de día de semana antes de Shajarit."],
      chabad: ["Las primeras Selijot se dicen después de la medianoche del Motzaé Shabat, y luego cada mañana antes de Shajarit, con el texto del Nusaj Arí."],
      litvish: ["Las primeras Selijot después de la medianoche del Motzaé Shabat son un encuentro central en muchas ieshivot; después se dicen cada mañana antes de Shajarit."],
      sephardi: ["Los sefaradíes ya vienen diciendo Selijot desde el comienzo de Elul."]
    }
  },
  "selichot-start-sephardi": {
    why: "La costumbre sefaradí empieza las Selijot apenas pasa Rosh Jódesh Elul. Los 40 días desde entonces hasta Yom Kipur reflejan los 40 días que Moshé pasó en el monte Sinaí antes de bajar las segundas tablas — un tiempo de perdón.",
    takingOn: "Prueba ir a Selijot una vez esta semana — muchas sinagogas sefaradíes cantan melodías conocidas, lo que hace fácil sumarse incluso antes de saber las palabras.",
    minhagim: {
      sephardi: ["Las Selijot se cantan con melodías muy queridas como «Adón Haselijot» y «Anshé Emuná», por lo general antes del alba."]
    }
  },
  "erev-rosh-hashana": {
    why: "Rosh Hashaná es el 1 de Tishrí. Como los días judíos empiezan a la puesta del sol, la fiesta empieza esta noche — «Érev» simplemente significa «víspera».",
    takingOn: "Ayuda a preparar un plato de simanim, o pregúntale a un amigo si puedes sumarte a su comida de la primera noche. Las berajot que dicen «que nos ordenó» son una pregunta para hacerle a tu rabino antes de la conversión.",
    minhagim: {
      ashkenazi: [
        "Hatarat nedarim (anulación de votos) después de Shajarit, ante tres hombres.",
        "Selijot largas temprano a la mañana («Zejor Brit»), pero hoy no se toca el shofar — para separar la costumbre de Elul del mandamiento de la fiesta."
      ],
      sephardi: [
        "La hatarat nedarim después de Shajarit está muy difundida.",
        "Las familias preparan las comidas del Séder Yehí Ratzón para las dos noches: dátiles, granada, porotos de ojo negro, puerro, remolacha o acelga, calabaza y una cabeza de pescado o de cordero."
      ],
      chabad: [
        "Hatarat nedarim después de Shajarit, y hoy no se toca el shofar.",
        "Muchos escriben un «pan» — una carta pidiendo una bendición — para que se lea en el Ohel antes del año nuevo."
      ],
      litvish: ["Hatarat nedarim después de Shajarit, Selijot de Zejor Brit, y hoy no se toca el shofar, según la Mishná Berurá."]
    }
  },
  "rosh-hashana": {
    why: "Rosh Hashaná es el 1 y el 2 de Tishrí. Dura dos días en todas partes, incluso en Israel: en la antigüedad, la luna nueva que da comienzo al mes no se podía confirmar a tiempo, así que se guardaban los dos días — y se los trata como un solo día santo largo.",
    takingOn: "Escucha el shofar en persona. Muchas sinagogas ofrecen lugares gratis o a bajo costo para quienes recién llegan — diles que estás explorando el judaísmo y por lo general te ayudarán a encontrar un lugar y un majzor con traducción.",
    minhagim: {
      ashkenazi: [
        "Manzana con miel después de Hamotzí la primera noche; muchos evitan las nueces, porque la palabra hebrea para nuez («egoz») tiene casi el mismo valor numérico que la palabra para pecado.",
        "Tashlij la primera tarde — o la segunda, si el primer día es Shabat.",
        "Desde ahora hasta Hoshaná Rabá la jalá se moja en miel en vez de sal."
      ],
      sephardi: [
        "El Séder Yehí Ratzón completo las dos noches, con un breve deseo sobre cada comida simbólica.",
        "Muchas congregaciones tocan el shofar también durante la Amidá silenciosa de Musaf, siguiendo al Arizal."
      ],
      chabad: [
        "Manzana con miel, granada y cabeza de pescado o de carnero la primera noche; se evitan las nueces.",
        "Muchos dicen el Libro de Tehilim completo en los dos días, tratan de no dormir de día y evitan la charla vana.",
        "El Tashlij se pasa al segundo día si el primero es Shabat."
      ],
      litvish: [
        "Manzana con miel y simanim la primera noche, sin nueces, y Tashlij la primera tarde — según la Mishná Berurá.",
        "Muchos evitan dormir durante el día y reducen la conversación al mínimo."
      ]
    }
  },
  "tzom-gedaliah": {
    why: "La tradición ubica el asesinato de Guedaliá cerca de Rosh Hashaná. Como no se puede ayunar en una festividad, el ayuno se hace el 3 de Tishrí — el primer día común después — y se pasa al domingo cuando esa fecha cae en Shabat.",
    takingOn: ES_FAST_TAKING_ON + " La historia está en Jeremías 40–41.",
    minhagim: esFastMinhagim()
  },
  "aseret-yemei-teshuva": {
    why: "Son los diez días que van de Rosh Hashaná (1 de Tishrí) a Yom Kipur (10 de Tishrí). La tradición describe el juicio del año como escrito en Rosh Hashaná y sellado en Yom Kipur, con estos días como la ventana entre los dos.",
    takingOn: "Elige a una persona a quien pedirle perdón o con quien reconciliarte esta semana. Ese es el corazón de estos días, y no necesita hebreo ni sinagoga.",
    minhagim: {
      ashkenazi: [
        "Avinu Malkenu después de la Amidá en Shajarit y Minjá la mayoría de los días de semana, y Selijot cada mañana.",
        "Muchos cuidan de comer solo pan pat Israel durante estos días."
      ],
      sephardi: [
        "Las Selijot siguen cada mañana hasta Yom Kipur, y se dice Avinu Malkenu.",
        "El Shulján Aruj registra la costumbre de comer solo pan pat Israel durante estos días."
      ],
      chabad: ["Selijot cada mañana, Avinu Malkenu, y asumir más cuidado en las mitzvot — como comer solo pat Israel — durante los diez días."],
      litvish: ["Avinu Malkenu y Selijot cada día; en las ieshivot estos días son la cima del período de estudio de Elul."]
    }
  },
  "erev-yom-kippur": {
    why: "Yom Kipur es el 10 de Tishrí. Como todo día judío empieza a la puesta del sol — por eso el ayuno empieza esta noche, un poco antes de la puesta del sol.",
    takingOn: "Come una buena comida antes del ayuno y, si puedes, ve a Kol Nidré esta noche. Pregúntale antes a tu rabino si deberías ayunar este año, y cómo.",
    minhagim: {
      ashkenazi: [
        "Kaparot — con una gallina o, muy a menudo, con dinero — temprano esta mañana o en los días anteriores.",
        "Muchos reciben malkot simbólicos antes de Minjá, y se agrega el Vidui a Minjá.",
        "Los kreplaj son tradicionales en la comida antes del ayuno."
      ],
      sephardi: [
        "Muchas comunidades hacen Kaparot siguiendo al Arizal, muchas veces con dinero — aunque el propio Shulján Aruj lo desaconsejaba, así que la práctica varía.",
        "En muchas congregaciones sefaradíes, la noche de Kol Nidré empieza con el piut «Lejá Elí»."
      ],
      chabad: [
        "Kaparot con una gallina antes del alba es una costumbre fuerte en Jabad.",
        "Es costumbre pedir y recibir lekaj (torta de miel), como señal de un año dulce.",
        "Los padres bendicen a sus hijos antes de salir para Kol Nidré."
      ],
      litvish: [
        "Kaparot (muchas veces con dinero), malkot antes de Minjá y Vidui en Minjá, según la Mishná Berurá.",
        "Muchos se ocupan de pedir perdón en persona a la familia y a los amigos antes del ayuno."
      ]
    }
  },
  "yom-kippur": {
    why: "El 10 de Tishrí, diez días después de Rosh Hashaná. Es el único ayuno que se guarda incluso en Shabat — cuando Yom Kipur cae un sábado, igual se ayuna.",
    takingOn: "Quédate a Neilá, el rezo de cierre, y escucha el último toque del shofar. Si no puedes ayunar todo el día, pregúntale antes a tu rabino qué es lo correcto para ti.",
    minhagim: {
      ashkenazi: [
        "Los hombres casados usan kitel, y el talit se pone antes de la puesta del sol para Kol Nidré.",
        "Después de la lectura de la Torá se dice Izkor."
      ],
      sephardi: [
        "Es común vestirse de blanco, aunque el kitel en sí es una costumbre ashkenazí.",
        "Neilá empieza con el piut «El Norá Alilá».",
        "Se dicen rezos de Hashkavá por los familiares fallecidos, en lugar del Izkor ashkenazí."
      ],
      chabad: [
        "Los hombres usan kitel; se dice Izkor.",
        "Neilá termina cantando la melodía de la «Marcha de Napoleón» antes del último toque del shofar."
      ],
      litvish: ["Kitel y talit para Kol Nidré, Izkor después de la lectura de la Torá, y muchos están de pie durante largos tramos de los rezos."]
    }
  },
  "erev-sukkot": {
    why: "Sucot empieza el 15 de Tishrí — con la luna llena, cinco días después de Yom Kipur — esta noche a la puesta del sol.",
    takingOn: "¿No tienes sucá propia? Pregunta en una sinagoga cercana o en una casa de Jabad — casi siempre tienen una y reciben invitados.",
    minhagim: {
      ashkenazi: ["Decorar la sucá — frutas, cadenas de papel, dibujos de los chicos — es una costumbre muy querida."],
      sephardi: ["Muchas casas decoran generosamente la sucá con frutas, plantas y colgantes."],
      chabad: ["La sucá se deja sin decorar — se considera que su belleza es la mitzvá misma."],
      litvish: ["La sucá se construye con mucho cuidado de sus medidas halájicas, y muchos la hacen revisar por alguien que sepa."]
    }
  },
  "sukkot": {
    why: "Sucot va del 15 al 21 de Tishrí. Fuera de Israel los dos primeros días son Yom Tov (en Israel, solo el primero), y el resto son Jol Hamoed.",
    takingOn: "Agita un lulav y un etrog al menos una vez — las sinagogas y las casas de Jabad muchas veces tienen un juego que puedes usar, y alguien te mostrará con gusto cómo hacerlo.",
    minhagim: {
      ashkenazi: [
        "El lulav se agita hacia el este, el sur, el oeste, el norte, arriba y abajo, como registra el Rema.",
        "Ponerse tefilín en Jol Hamoed depende de la costumbre familiar — muchos ashkenazíes fuera de Israel se los ponen, siguiendo al Rema; muchos no."
      ],
      sephardi: [
        "El lulav se agita hacia el sur, el norte, el este, arriba, abajo y el oeste — el orden del Arizal, registrado en el Shulján Aruj.",
        "En Jol Hamoed no se ponen tefilín."
      ],
      chabad: [
        "El lulav se agita en el orden del Arizal (sur, norte, este, arriba, abajo, oeste).",
        "En todo Sucot no se come ni se bebe nada fuera de la sucá — ni siquiera agua.",
        "Junto a los Ushpizín bíblicos, cada noche se recuerdan los «Ushpizín jasídicos» (el Baal Shem Tov, el Maguid y los Rebes de Jabad).",
        "En Jol Hamoed no se ponen tefilín."
      ],
      litvish: [
        "El lulav se agita hacia el este, el sur, el oeste, el norte, arriba y abajo, según la Mishná Berurá.",
        "En Israel no se ponen tefilín en Jol Hamoed; fuera de Israel varía según la familia y la ieshivá."
      ],
      sefard: [
        "El lulav se agita en el orden del Arizal (sur, norte, este, arriba, abajo, oeste).",
        "En Jol Hamoed no se ponen tefilín — los jasídicos siguen el Zóhar y al Arizal."
      ]
    }
  },
  "hoshana-rabbah": {
    why: "El 21 de Tishrí, el séptimo y último día de Sucot.",
    takingOn: "Pide un ramito de sauces (aravot) y súmate a golpearlos contra el suelo — algo sencillo y que se recuerda.",
    minhagim: {
      ashkenazi: [
        "Muchos se quedan despiertos la noche anterior leyendo Deuteronomio y Salmos (Tikún Leil Hoshaná Rabá).",
        "El jazán usa kitel, y algunos rezos toman melodías de las Altas Fiestas.",
        "Hoy son tradicionales los kreplaj."
      ],
      sephardi: ["Muchos se quedan despiertos toda la noche leyendo el Tikún — Deuteronomio, Salmos y más — antes de las siete vueltas con el lulav de la mañana."],
      chabad: [
        "La noche se pasa leyendo Deuteronomio y el Libro de Tehilim completo, y la gente se desea «a gut kvitl» — un buen sello final.",
        "La jalá se moja en miel por última vez en esta temporada."
      ],
      litvish: ["El Tikún Leil Hoshaná Rabá y la ceremonia de los sauces siguen la práctica ashkenazí habitual; muchas ieshivot viven el día con la seriedad de las Altas Fiestas."]
    }
  },
  "shmini-atzeret": {
    why: "El 22 de Tishrí, el día después de que terminan los siete días de Sucot. En Israel es también Simjat Torá; fuera de Israel, Simjat Torá es al día siguiente.",
    takingOn: "Estate presente para Guéshem, el rezo por la lluvia en Musaf — un momento corto y hermoso que marca el comienzo del invierno en el año judío.",
    minhagim: {
      ashkenazi: [
        "Fuera de Israel, muchos todavía comen hoy en la sucá, sin su berajá.",
        "Se dice Izkor, y el jazán usa kitel para Guéshem."
      ],
      sephardi: [
        "Fuera de Israel, las comidas se hacen en la sucá sin su berajá.",
        "En Israel, muchos se suman a las «hakafot sheniot» — una segunda ronda de bailes — la noche después de la fiesta."
      ],
      chabad: [
        "Fuera de Israel, hoy todas las comidas se hacen en la sucá, sin su berajá.",
        "Se hacen hakafot la noche de Sheminí Atzéret además de en Simjat Torá."
      ],
      litvish: ["Fuera de Israel, comidas en la sucá sin su berajá; Izkor; y Guéshem con el jazán de kitel."]
    }
  },
  "simchat-torah": {
    why: "Fuera de Israel es el 23 de Tishrí, el día después de Sheminí Atzéret; en Israel se celebra el mismo día que Sheminí Atzéret.",
    takingOn: "Ven a bailar, o solo a mirar — no hace falta saber nada. Es uno de los días más cálidos y acogedores para visitar una sinagoga.",
    minhagim: {
      ashkenazi: ["Siete hakafot a la noche y otra vez a la mañana; cada hombre es llamado a una aliá, y los chicos suben juntos bajo un talit («Kol Hanearim»)."],
      sephardi: ["Los rollos de la Torá, en sus estuches verticales (tikim), se llevan en las hakafot, con piutim especiales para cada vuelta."],
      chabad: ["Las hakafot se extienden hasta tarde en la noche con bailes intensos, y muchos caminan a otras sinagogas para sumar a su alegría («Tahalujá»)."],
      litvish: ["Hakafot y una aliá para cada hombre; en las ieshivot, el baile muchas veces dura horas."]
    }
  },
  "chanukah": {
    why: "Janucá empieza el 25 de Kislev y dura ocho días, hasta Tevet — por lo general en diciembre. Las luces se encienden después del anochecer, cuando ya empezó el día siguiente de Janucá.",
    takingOn: "Enciende una janukiá en casa cada noche — una de las mitzvot más fáciles para empezar. Pregúntale a tu rabino si ya decir las berajot.",
    minhagim: {
      ashkenazi: [
        "Cada miembro de la casa, incluidos los chicos, enciende su propia janukiá, siguiendo al Rema.",
        "Después de encender se canta Maoz Tzur."
      ],
      sephardi: [
        "Se enciende una sola janukiá para toda la casa, siguiendo el Shulján Aruj.",
        "Después de encender se dice el Salmo 30 («Mizmor Shir Janukat Habáit»)."
      ],
      chabad: [
        "La janukiá se pone en una puerta, frente a la mezuzá, para estar «rodeado de mitzvot».",
        "Cada chico y cada hombre enciende la suya; el shamash queda más alto que las demás luces.",
        "Los encendidos públicos de janukiá difunden el milagro lo más ampliamente posible."
      ],
      litvish: [
        "Cada miembro de la casa enciende, según el Rema y la Mishná Berurá — idealmente en una ventana que dé a la calle.",
        "Maoz Tzur después de encender."
      ]
    }
  },
  "tu-bishvat": {
    why: "El 15 de Shevat. El Talmud eligió esta fecha como año nuevo de los árboles porque a mitad del invierno, en Israel, ya cayó la mayor parte de la lluvia del año y empieza el nuevo crecimiento.",
    takingOn: "Come algunas de las Siete Especies y aprende qué berajá corresponde a cada una — una gran manera de practicar las berajot de los alimentos.",
    minhagim: {
      ashkenazi: ["Se comen frutos de la Tierra de Israel, sobre todo una fruta nueva con Shehejeyanu; algunos rezan hoy por un etrog hermoso para el próximo Sucot."],
      sephardi: ["Está muy difundido un séder de Tu Bishvat, del libro «Prí Etz Hadar» — con lecturas, canciones y berajot sobre muchas frutas."],
      chabad: ["Se comen frutos de las Siete Especies, poniendo el acento en sus berajot y su significado."],
      litvish: ["Se comen frutos de Israel; el día se marca sobre todo por no decir Tajanún, más que por ceremonias especiales."]
    }
  },
  "taanit-esther": {
    why: "El 13 de Adar, el día antes de Purim. Cuando Purim cae domingo, el ayuno se adelanta al jueves, porque no puede hacerse en Shabat.",
    takingOn: ES_FAST_TAKING_ON + " Dar el medio shékel es algo sencillo y concreto para hacer hoy.",
    minhagim: esFastMinhagim({
      ashkenazi: ["Majatzit Hashékel: antes de Minjá se dan a la caridad tres medias monedas (por ejemplo, de medio dólar)."],
      sephardi: ["Muchos dan a la caridad el valor de medio shékel de plata antes de Purim."],
      chabad: ["Se da el Majatzit Hashékel — tres monedas — por cada miembro de la familia, incluidos los chicos."],
      litvish: ["Majatzit Hashékel: tres medias monedas antes de Minjá."]
    })
  },
  "purim": {
    why: "El 14 de Adar — el día en que los judíos de Persia descansaron después de vencer a sus enemigos. Las ciudades amuralladas como Jerusalén lo celebran un día después, en «Shushán Purim». En un año bisiesto, Purim es en el segundo Adar.",
    takingOn: "Las cuatro mitzvot de Purim son muy posibles desde el primer día: escuchar la Meguilá, dar a dos personas que lo necesitan, mandar un regalo de comida a un amigo y disfrutar de una comida festiva.",
    minhagim: {
      ashkenazi: [
        "Hamantashen, y matracas («graggers») cada vez que se lee el nombre de Hamán.",
        "Se dice Shehejeyanu antes de la lectura de la Meguilá de la noche y también antes de la de la mañana."
      ],
      sephardi: [
        "Se dice Shehejeyanu solo antes de la lectura de la noche, no otra vez a la mañana.",
        "Muchas comunidades tienen sus propios dulces de Purim, como las «orejas de Hamán» fritas."
      ],
      chabad: [
        "Jabad sale a leer la Meguilá para quien no puede llegar a una sinagoga, y reparte Mishlóaj Manot a mucha gente.",
        "A la tarde se hace un farbrenguen de Purim."
      ],
      litvish: ["La Meguilá se lee dos veces, con Shehejeyanu cada vez, según la Mishná Berurá; las ieshivot son conocidas por la «Torá de Purim» — una erudición en broma, juguetona."]
    }
  },
  "erev-pesach": {
    why: "El 14 de Nisán. El jametz debe desaparecer a media mañana, y el horario límite exacto depende del lugar — revisa un calendario judío local.",
    takingOn: "Aunque todavía no hagas kasher la cocina, prueba pasar toda la semana sin jametz, y pregúntale a tu rabino con qué partes de la preparación de Pésaj empezar.",
    minhagim: {
      ashkenazi: [
        "Los primogénitos varones participan de un siyum después de Shajarit, para poder comer en vez de ayunar.",
        "El jametz se vende a través del rabino; la venta debe arreglarse con anticipación."
      ],
      sephardi: [
        "Los primogénitos también participan de un siyum. El Shulján Aruj menciona una opinión según la cual las hijas primogénitas también ayunan — pregúntale a tu rabino.",
        "Muchos revisan el arroz tres veces antes de Pésaj, buscando granos de trigo sueltos, si la familia come arroz."
      ],
      chabad: [
        "Solo se usa matzá shemurá hecha a mano, y se evita el guebrojts todo Pésaj salvo el último día.",
        "El jametz se vende a través de un rabino con una autorización firmada."
      ],
      litvish: ["El siyum de los primogénitos, el Biur Jametz y la venta del jametz siguen la Mishná Berurá; muchos usan solo matzá shemurá hecha a mano para el Séder."]
    }
  },
  "pesach-seder-nights": {
    why: "El 15 de Nisán, la luna llena de la primavera. Fuera de Israel hay dos Sedarim, el 15 y el 16; en Israel, uno.",
    takingOn: "Ve a un Séder — y si puedes, lee antes la Hagadá en español para saber lo que viene.",
    minhagim: {
      ashkenazi: [
        "No se comen kitniot (arroz, maíz, legumbres y similares) en todo Pésaj.",
        "Quien dirige el Séder muchas veces usa kitel; el maror suele ser lechuga romana y/o rábano picante."
      ],
      sephardi: [
        "En general se comen kitniot, aunque algunas familias — por ejemplo, muchos marroquíes — evitan el arroz. Sigue la costumbre de tu familia.",
        "En muchas casas, el plato del Séder se pasa por encima de la cabeza de cada uno mientras se canta «Bivhilú iatzanu miMitzráyim».",
        "El maror habitual es la lechuga romana."
      ],
      chabad: [
        "El plato del Séder se arma según el Arizal, con rábano picante y lechuga romana.",
        "Solo matzá shemurá hecha a mano; sin guebrojts; sin kitniot."
      ],
      litvish: [
        "Sin kitniot; las cantidades de matzá y de vino se miden con cuidado, muchas veces según las medidas más grandes del Jazón Ish.",
        "La matzá shemurá hecha a mano es común, y muchos sí comen guebrojts."
      ]
    }
  },
  "pesach-chol-hamoed": {
    why: "Los días intermedios de Pésaj: del 17 al 20 de Nisán fuera de Israel (del 16 al 20 en Israel).",
    takingOn: "Aprovecha estos días para un paseo en familia — los «paseos de Jol Hamoed» son una tradición muy querida — manteniendo la semana sin jametz.",
    minhagim: {
      ashkenazi: ["La práctica con los tefilín varía: muchos ashkenazíes fuera de Israel se los ponen en Jol Hamoed (siguiendo al Rema), muchos no — sigue a tu familia o a tu sinagoga."],
      sephardi: ["En Jol Hamoed no se ponen tefilín; los kitniot siguen, según la costumbre familiar."],
      chabad: ["En Jol Hamoed no se ponen tefilín, y sigue sin comerse guebrojts."],
      litvish: ["En Israel no se ponen tefilín; fuera de Israel varía según la ieshivá y la familia."],
      sefard: ["En Jol Hamoed no se ponen tefilín; muchos jasídicos también evitan el guebrojts (matzá que tocó un líquido)."]
    }
  },
  "pesach-last-days": {
    why: "El 21 de Nisán (y el 22 fuera de Israel). La tradición ubica la partición del mar en el séptimo día después de que los israelitas salieron de Egipto.",
    takingOn: "Súmate a la comida festiva y, si perdiste a un ser querido, piensa en ir a Izkor.",
    minhagim: {
      ashkenazi: ["Izkor el último día (el octavo, fuera de Israel)."],
      sephardi: ["Las comunidades marroquíes y de otras partes del Norte de África celebran la Mimuna la noche en que termina Pésaj, con casas abiertas y dulces como la mufleta."],
      chabad: ["El último día se come guebrojts, y el día termina con la Seudá del Mashíaj, con cuatro copas de vino."],
      litvish: ["Izkor el último día, fuera de Israel."]
    }
  },
  "sefirat-haomer": {
    why: "La cuenta empieza la segunda noche de Pésaj (16 de Nisán) y sigue 49 noches hasta Shavuot. Los días judíos empiezan al anochecer, así que la cuenta de cada noche corresponde a la fecha que recién empieza.",
    takingOn: "Pon un recordatorio cada noche en el celular para contar. Pregúntale a tu rabino si decir la berajá antes de tu conversión — contar sin ella igual tiene sentido.",
    minhagim: {
      ashkenazi: [
        "La cuenta se dice más comúnmente «baómer».",
        "Las costumbres de duelo (sin casamientos, cortes de pelo ni música en vivo) suelen guardarse desde Pésaj hasta Lag Baómer, aunque algunos guardan en cambio un período posterior."
      ],
      sephardi: [
        "La cuenta se dice «laómer».",
        "Las costumbres de duelo duran hasta la mañana del día 34, según el Shulján Aruj."
      ],
      chabad: [
        "La cuenta se dice «laómer», siguiendo al Arizal.",
        "Se evita cortarse el pelo hasta Érev Shavuot, aunque Lag Baómer mismo es un día de celebración."
      ],
      litvish: ["La cuenta se dice «baómer», con costumbres de duelo desde Pésaj hasta Lag Baómer."],
      sefard: [
        "La cuenta se dice «laómer», siguiendo al Arizal, como está impreso en los sidurim de Nusaj Sefard.",
        "Costumbres de duelo desde Pésaj hasta Lag Baómer, que los jasídicos celebran con fogatas y alegría."
      ]
    }
  },
  "lag-baomer": {
    why: "El 18 de Iyar — el día 33 del Ómer. «Lag» es como se escribe 33 con letras hebreas: lamed (30) + guímel (3).",
    takingOn: "Súmate a una fogata o a un picnic comunitario — un día alegre y fácil para participar.",
    minhagim: {
      ashkenazi: ["Vuelven los cortes de pelo y los casamientos para quienes guardan el período de duelo anterior; los chicos salen de paseo, tradicionalmente con arcos y flechas."],
      sephardi: ["Celebraciones (hilulot) por Rabí Shimón bar Iojai, con velas, comidas festivas y canciones como «Bar Iojai»; muchos nenes de tres años tienen su primer corte de pelo, sobre todo en Merón."],
      chabad: ["Desfiles infantiles de Lag Baómer, una tradición que empezó el Rebe, y upsherins para los nenes de tres años."],
      litvish: ["Vuelven los casamientos y los cortes de pelo; el día se marca de forma más tranquila que en las comunidades jasídicas o sefaradíes."]
    }
  },
  "erev-shavuot": {
    why: "Shavuot cae el 6 de Siván (6–7 fuera de Israel), el día después de que termina la cuenta de 49 días del Ómer — por eso en la Torá no tiene una fecha propia, solo una cuenta.",
    takingOn: "Súmate esta noche a una noche de estudio — muchas comunidades organizan clases toda la noche abiertas a todos, también a principiantes.",
    minhagim: {
      ashkenazi: ["Las casas y las sinagogas se decoran con flores y plantas."],
      sephardi: ["Muchos leen el Tikún Leil Shavuot — fragmentos de cada libro de la Torá y de la Mishná — durante toda la noche."],
      chabad: ["La noche se pasa leyendo juntos el Tikún Leil Shavuot."],
      litvish: ["Muchos siguen al Gaón de Vilna, que no decoraba con plantas; la noche se pasa estudiando en el beit midrash."]
    }
  },
  "shavuot": {
    why: "El 6 de Siván (6–7 fuera de Israel). La tradición ubica la entrega de la Torá en el Sinaí en este día, el quincuagésimo después de la salida de Egipto.",
    takingOn: "Lee el Libro de Rut — es corto, y habla directamente de la experiencia de elegir el judaísmo.",
    minhagim: {
      ashkenazi: [
        "Se canta Akdamut antes de la lectura de la Torá el primer día, y se dice Izkor el segundo (fuera de Israel).",
        "Comidas lácteas — los blintzes y el cheesecake son clásicos."
      ],
      sephardi: [
        "Antes de la lectura de la Torá, muchos leen una Ketubá poética entre Dios e Israel.",
        "Se recitan las Azharot, poemas que enumeran los 613 mandamientos."
      ],
      chabad: [
        "Es el iortzait del Baal Shem Tov.",
        "Hasta a los chicos pequeños se los lleva a la sinagoga a escuchar los Diez Mandamientos; a una comida láctea le sigue más tarde una comida de carne."
      ],
      litvish: ["Akdamut e Izkor como en la práctica ashkenazí; el estudio de toda la noche en las ieshivot es uno de los momentos más fuertes del año."]
    }
  },
  "shiva-asar-btammuz": {
    why: "El 17 de Tamuz. Cuando cae en Shabat, el ayuno se pasa al domingo.",
    takingOn: ES_FAST_TAKING_ON,
    minhagim: esFastMinhagim()
  },
  "three-weeks": {
    why: "Del 17 de Tamuz al 9 de Av — las tres semanas desde la brecha en las murallas de Jerusalén hasta la destrucción del Templo.",
    takingOn: "Dedica un poco de tiempo en estas semanas a aprender sobre el Templo o la historia de Jerusalén, y pregúntale a tu rabino qué costumbres de duelo asumir.",
    minhagim: {
      ashkenazi: [
        "Sin cortes de pelo, casamientos ni música durante las tres semanas.",
        "Desde Rosh Jódesh Av (los Nueve Días), sin carne ni vino salvo en Shabat, y sin lavar ropa ni estrenar ropa nueva."
      ],
      sephardi: [
        "Los cortes de pelo y el lavado de ropa se restringen sobre todo en la semana de Tishá BeAv misma, según el Shulján Aruj.",
        "Muchos evitan la carne y el vino desde Rosh Jódesh Av; algunos solo en la semana de Tishá BeAv."
      ],
      chabad: [
        "Las restricciones ashkenazíes, más estudio extra de Torá sobre el Beit Hamikdash y tzedaká extra.",
        "Se hace un siyum en cada uno de los Nueve Días, para poder comer carne en la celebración."
      ],
      litvish: [
        "Sin cortes de pelo ni música durante las tres semanas, y sin carne, vino ni lavado de ropa en los Nueve Días, según la Mishná Berurá.",
        "En las Tres Semanas no se dice Shehejeyanu sobre fruta o ropa nueva."
      ]
    }
  },
  "tisha-bav": {
    why: "El 9 de Av. Cuando cae en Shabat, el ayuno se pasa al domingo — el Shabat es un día de alegría que el duelo no puede desplazar.",
    takingOn: "Ve a la lectura de Eijá a la noche, y pregúntale a tu rabino cuánto del ayuno guardar.",
    minhagim: {
      ashkenazi: ["Se recitan Kinot durante buena parte de la mañana; el talit y los tefilín se ponen en Minjá en vez de en Shajarit."],
      sephardi: ["Se recitan las Kinot sefaradíes, muchos leen el Libro de Job, y la gente se sienta en el piso o en banquitos bajos, como los deudos."],
      chabad: ["Talit y tefilín en Minjá; después del mediodía, el foco empieza a girar hacia el consuelo y la redención."],
      litvish: ["Kinot hasta cerca del mediodía, muchas veces con las explicaciones del rabino; talit y tefilín en Minjá."]
    }
  },
  "asara-btevet": {
    why: "El 10 de Tevet. Es el único ayuno menor que se guarda incluso cuando cae en viernes.",
    takingOn: ES_FAST_TAKING_ON,
    minhagim: esFastMinhagim({
      ashkenazi: ["El Gran Rabinato de Israel fijó este día como día general de Kadish por las víctimas del Holocausto cuya fecha de muerte no se conoce."],
      litvish: ["Muchas comunidades litvish recuerdan hoy el Holocausto, dentro del calendario tradicional del duelo."]
    })
  },
  "pesach-sheni": {
    why: "El 14 de Iyar — exactamente un mes después de cuando se traía originalmente la ofrenda de Pésaj.",
    takingOn: "Come hoy un pedazo de matzá y piensa en algo para lo que te gustaría una segunda oportunidad.",
    minhagim: {
      ashkenazi: ["Muchos comen un pedazo de matzá; no se dice Tajanún."],
      sephardi: ["No se dice Tajanún."],
      chabad: ["Se come matzá, y la enseñanza del Rebe «nunca es demasiado tarde» es un tema muy querido."],
      litvish: ["No se dice Tajanún; algunos comen matzá."]
    }
  },
  "yom-hashoah": {
    why: "El 27 de Nisán, elegido por la Knéset de Israel en 1951 — entre el aniversario del levantamiento del Gueto de Varsovia y el Día de la Independencia de Israel.",
    takingOn: "Enciende una vela de recuerdo, o escucha el testimonio de un sobreviviente."
  },
  "yom-hazikaron": {
    why: "El 4 de Iyar, el día antes del Día de la Independencia (se mueve uno o dos días cuando chocaría con Shabat).",
    takingOn: "Detente durante la sirena (a las 20 h y a las 11 h, hora de Israel), o lee la historia de un soldado caído."
  },
  "yom-haatzmaut": {
    why: "El 5 de Iyar, la fecha hebrea de la declaración de la independencia de Israel en 1948 — se mueve uno o dos días cuando chocaría con Shabat.",
    takingOn: "Súmate a una celebración local, o aprende una cosa sobre la historia del Israel moderno.",
    minhagim: {
      ashkenazi: ["Las sinagogas sionistas religiosas hacen un Arvit festivo y dicen el Halel, muchas con berajá."],
      sephardi: ["Muchas sinagogas sefaradíes dicen el Halel sin berajá, siguiendo al Rav Ovadia Yosef."],
      chabad: ["Jabad no agrega el Halel ni rezos especiales para el día."],
      litvish: ["La mayoría de las comunidades litvish/jaredíes no marcan el día en sus rezos."]
    }
  },
  "yom-yerushalayim": {
    why: "El 28 de Iyar, la fecha hebrea de la reunificación de Jerusalén en 1967.",
    takingOn: "Aprende sobre un lugar de Jerusalén — el Muro Occidental, o la Ciudad de David.",
    minhagim: {
      ashkenazi: ["Las sinagogas sionistas religiosas dicen el Halel, muchas con berajá."],
      sephardi: ["Muchos dicen el Halel sin berajá."],
      chabad: ["No se agregan rezos especiales."],
      litvish: ["En general no se marca en los rezos."]
    }
  },
  "tu-bav": {
    why: "El 15 de Av, seis días después de Tishá BeAv, con la luna llena.",
    takingOn: "Haz hoy algo amable por alguien que quieres."
  },
  "erev-shabbat": {
    why: "El Shabat empieza el viernes a la puesta del sol. Las velas se encienden poco antes de la puesta del sol — comúnmente 18 minutos antes (40 en Jerusalén) — así que revisa los horarios de tu ciudad.",
    takingOn: "Enciende las velas de Shabat esta semana, aunque todavía no hagas nada más. Pregúntale a tu rabino si decir la berajá por ahora.",
    minhagim: {
      ashkenazi: ["Primero se encienden las velas, y luego se dice la berajá con los ojos cubiertos."],
      sephardi: [
        "Muchas dicen primero la berajá y luego encienden, siguiendo al Rav Ovadia Yosef.",
        "En muchas comunidades se lee el Cantar de los Cantares (Shir Hashirim) antes de Kabalat Shabat."
      ],
      chabad: [
        "Las niñas desde los tres años encienden su propia vela de Shabat, antes que su madre.",
        "Muchos hombres van a la mikve el viernes a la tarde."
      ],
      litvish: ["Las velas se encienden antes de la berajá, según la Mishná Berurá, y muchos terminan Shenáim Mikrá antes de Shabat."]
    }
  },
  "shabbat": {
    why: "El séptimo día — desde la puesta del sol del viernes hasta que aparecen tres estrellas el sábado a la noche.",
    takingOn: "Prueba una cena del viernes a la noche con Kidush y jalá, o pide sumarte a una familia para el almuerzo de Shabat — muchas comunidades tienen programas para recibir a quienes recién llegan.",
    minhagim: {
      ashkenazi: ["Shalom Aleijem y Éshet Jáyil antes del Kidush el viernes a la noche, y chólent en el almuerzo de Shabat."],
      sephardi: [
        "Jamín o dafina, cocinados lentamente toda la noche, en el almuerzo.",
        "Muchos huelen mirto aromático (hadasim), con su berajá, antes del Kidush del viernes a la noche."
      ],
      chabad: [
        "En Shabat Mevarjim se dice el Libro de Tehilim completo antes de Shajarit.",
        "En cada comida se cantan las canciones «Askinu Seudata» del Arizal."
      ],
      litvish: ["Chólent y kugel; la tarde de Shabat es un momento preferido para estudiar Torá."]
    }
  },
  "rosh-chodesh": {
    why: "El primero de cada mes hebreo, con la luna nueva. Cuando el mes anterior tuvo 30 días, Rosh Jódesh dura dos días: el 30 y el 1.",
    takingOn: "Las mujeres tienen un vínculo especial con este día — muchas aligeran sus tareas o se juntan a estudiar. Es un lindo momento mensual para ponerse una intención.",
    minhagim: {
      ashkenazi: ["Se dice medio Halel con berajá."],
      sephardi: ["Se dice medio Halel sin berajá, según el Shulján Aruj."],
      chabad: ["Medio Halel con berajá; el Shabat anterior se dice el Libro de Tehilim completo."],
      litvish: ["Medio Halel con berajá."]
    }
  },
  "generic-weekday": {
    why: "En la fecha hebrea de hoy no hay ninguna festividad. Las fechas hebreas se corren respecto del calendario civil cada año, por eso las fiestas parecen «moverse» — en realidad están fijadas a la luna.",
    takingOn: "Elige una berajá — como la de antes de comer pan — y dila todos los días esta semana. Lo pequeño y constante es la mejor manera de construir.",
    minhagim: {
      ashkenazi: ["Los rezos siguen el Nusaj Ashkenaz; en los días de semana comunes se dice Tajanún."],
      sephardi: ["Los rezos siguen Edot Hamizraj, muchas veces con las decisiones del Rav Ovadia Yosef o del Ben Ish Jai."],
      chabad: ["El Jitat diario — la porción del día de Jumash con Rashi, Tehilim y Tania — más el estudio del Rambam. Los rezos siguen el Nusaj Arí."],
      litvish: ["Nusaj Ashkenaz, muchas veces como lo practican los seguidores del Gaón de Vilna; muchos tienen un momento fijo de estudio diario, como el Daf Yomi."]
    }
  }
};

// ==========================================================================================
// "If you're converting" notes (CONVERT_NOTES in personalize.js)
// ==========================================================================================
OCCASIONS_ES.__convert = {
  "shabbat": "Muchos rabinos piden a quienes todavía no se convirtieron que guarden el Shabat con calidez pero no por completo — muchas veces haciendo un pequeño acto deliberado de «trabajo» — porque la observancia completa del Shabat se describe como una señal del pacto mismo, al que se entra con la conversión. Otros rabinos lo guían de otra manera. No es una prueba de compromiso; pregúntale a tu rabino qué le gustaría que hagas.",
  "erev-shabbat": "El encendido de velas suele ser una de las primeras prácticas que se asumen. Algunos rabinos sugieren encender sin la berajá, o decirla sin el nombre de Dios, hasta que te conviertas, porque la berajá dice que Dios «nos ordenó». Tu rabino te dirá cuál — en cualquier caso, la luz y la pausa son tuyas para disfrutar.",
  "rosh-hashana": "Eres bienvenido en los rezos de las Altas Fiestas, y muchas sinagogas reservan lugares para quienes están aprendiendo. Es muy normal sentirse de afuera la primera vez — el rezo es largo y desconocido. Muchos conversos recuerdan el sonido del shofar como el momento en que algo hizo clic. Solo escuchar es suficiente.",
  "yom-kippur": "Antes de la conversión no estás obligado a ayunar, aunque muchos eligen hacerlo como práctica — en parte o por completo, si la salud lo permite. Háblalo antes con tu rabino (y con tu médico, si hace falta). La teshuvá — volver y empezar de nuevo — está abierta a todo ser humano, y hoy también es tuya.",
  "sukkot": "Sucot tiene un lado universal: en tiempos del Templo, en Sucot se traían setenta ofrendas por las setenta naciones del mundo. Sentarse en una sucá como invitado — la tradición de los Ushpizín trata justamente de los invitados — es una manera hermosa de vivir la fiesta antes de la conversión. Te recibirán en casi cualquier sucá comunitaria.",
  "simchat-torah": "Simjat Torá celebra la Torá que estás eligiendo asumir. Súmate al baile — nadie revisa tu estatus en la puerta. Pregúntale a tu rabino por las costumbres de la comunidad sobre sostener un rollo de la Torá; de todos modos, ver los rollos llevados con alegría es una manera muy fuerte de sentirse parte.",
  "chanukah": "Janucá es una historia sobre elegir la identidad judía cuando la cultura de alrededor tiraba para otro lado — algo que muchos conversos sienten profundamente. Si tu familia celebra Navidad, puede ser una temporada sensible. Muchos conversos encuentran maneras cálidas de honrar a su familia manteniendo su propia práctica; es una buena conversación para tener con tu rabino.",
  "purim": "Purim es la historia de Ester, que mantuvo oculta su identidad judía hasta el momento en que eligió ponerse del lado de su pueblo. Las mitzvot del día — dar a los pobres, mandar comida a los amigos, escuchar la Meguilá — son fáciles de cumplir ya mismo, y una manera alegre de conectarse con una comunidad.",
  "pesach-seder-nights": "Eres muy bienvenido en un Séder. La Hagadá pide a cada uno verse como si hubiera salido de Egipto — y Maimónides le dijo a un converso que él también puede decir «que sacó a nuestros padres de Egipto», porque Abraham es el padre de todos los que se suman. Pregúntale a tu rabino cómo encarar el jametz en tu propia casa antes de la conversión.",
  "shavuot": "Shavuot pertenece a los conversos de un modo especial. El Libro de Rut, que se lee hoy, cuenta de una mujer que eligió al pueblo judío: «Tu pueblo será mi pueblo, y tu Dios mi Dios». El Talmud enseña que las almas de todos los futuros conversos estuvieron en el Sinaí — la tradición sostiene que tú ya estabas allí.",
  "tisha-bav": "Unirse al pueblo judío significa unirse a su memoria, al dolor además de a la alegría. El «tu pueblo será mi pueblo» de Rut incluye días como este. Antes de la conversión, ayunar es una elección personal — pregúntale a tu rabino. Quedarse con las lecturas, aunque sea un rato, es una manera significativa de participar.",
  "yom-hashoah": "Muchas personas en proceso de conversión se preguntan si este duelo es «suyo». Unirse al pueblo judío significa cargar con su memoria, y estar presente hoy importa. Algunos conversos también tienen historias familiares ligadas a la guerra de otras maneras, complicadas; eso puede ser difícil, y vale la pena hablarlo con tu rabino o con alguien de confianza.",
  "rosh-chodesh": "Vivir según el calendario hebreo es una parte silenciosa pero real de hacerse judío — notar la luna nueva, saber en qué mes estamos, sentir el ritmo del año. Muchos usan Rosh Jódesh como un repaso mensual: ¿qué aprendí, qué sigue? Es un momento natural para una conversación con tu rabino.",
  "sefirat-haomer": "El Ómer es un viaje de la libertad al Sinaí, contado de a un día — una imagen justa de la conversión misma. Muchos rabinos sugieren contar cada noche sin la berajá antes de la conversión. De cualquier modo, la cuenta diaria y constante es lo importante: el crecimiento sucede de a un día.",
  "generic-weekday": "Los días comunes son donde de verdad sucede la conversión. Un beit din (tribunal rabínico) por lo general se fija menos en cuánto sabes que en un compromiso constante y sincero: rezo regular, estudio, Shabat y pertenecer a una comunidad. Una pequeña práctica, mantenida con constancia, vale más que muchas probadas una sola vez."
};
