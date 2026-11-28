/**
 * glossary-es.js — the glossary in Spanish (loaded only in Spanish; see glossary.js).
 * Each entry: GE(id, "Palabra|otra forma", "cómo se dice", "qué es", "por qué importa", { costumbres }).
 * Spellings as Spanish-speaking communities write them (Shabat, Janucá, tefilín), the
 * same as the rest of the Spanish app, so the words are found and underlined.
 * "Cómo se dice": MAYÚSCULAS = sílaba acentuada; la «j» suena como en «jamón».
 * Like the English, the definitions should be reviewed by a rabbi.
 */
var GLOSSARY_ES = {}; // var: harmless if the file is loaded twice
function GE(id, t, say, def, why, cust) { GLOSSARY_ES[id] = { t, say, def, why, cust }; }

// --- Rezos y bendiciones -------------------------------------------------------
GE("tefillah", "tefilá|tefilot|tefilá", "te-fi-LÁ", "Rezo. El rezo judío tiene horarios y palabras fijas, y también lugar para tus propias palabras.", "Los sabios lo llamaron «el servicio del corazón»: una conversación diaria con Dios.");
GE("shacharit", "Shajarit", "sha-ja-RIT", "El rezo de la mañana, después de la salida del sol e idealmente antes de que termine el primer tercio del día.", "Empezar el día agradeciendo a Dios marca el tono de todo lo que sigue.");
GE("mincha", "Minjá", "min-JÁ", "El rezo corto de la tarde, desde poco después del mediodía hasta la puesta del sol.", "Es una pausa en medio de un día ocupado — el Talmud cuenta que el rezo de Eliahu fue respondido a la hora de Minjá.");
GE("maariv", "Arvit|Maariv", "ar-VIT", "El rezo de la noche, después de la salida de las estrellas. Los ashkenazíes lo llaman Maariv.", "Terminar el día con el Shemá pone sus preocupaciones en manos de Dios.");
GE("musaf", "Musaf", "mu-SAF", "El rezo «adicional» de Shabat, las festividades y Rosh Jódesh, después del rezo de la mañana.", "Ocupa el lugar de la ofrenda extra que se traía en el Templo en los días especiales.");
GE("neilah", "Neilá", "ne-i-LÁ", "«Cierre» — el último rezo de Yom Kipur, cuando se imagina que se cierran las puertas del cielo.", "La hora más intensa del día: una última oportunidad de pedir, antes del toque final del shofar.");
GE("amidah", "Amidá|Shemoné Esré", "a-mi-DÁ", "El «rezo de pie» — el corazón silencioso de cada rezo, dicho de pie, con los pies juntos, mirando hacia Jerusalén. En días de semana tiene 19 bendiciones.", "Es el momento más cercano del rezo — los sabios lo comparan con estar de pie ante un rey.");
GE("shema", "Shemá|Kriat Shemá", "she-MÁ", "«Escucha, Israel, el Señor es nuestro Dios, el Señor es Uno» — la declaración de la unicidad de Dios, dicha a la mañana y a la noche.", "Es el primer rezo que aprende un niño judío y, tradicionalmente, las últimas palabras que dice un judío.");
GE("bedtime-shema", "Shemá antes de dormir|Kriat Shemá al Hamitá", "kri-AT she-MÁ al ha-mi-TÁ", "El Shemá y unos rezos cortos que se dicen en la cama antes de dormir, terminando con Hamapil.", "Cierra el día con perdón y confianza — incluso perdonando a quien te lastimó ese día.");
GE("hamapil", "Hamapil", "ha-ma-PIL", "La bendición que se dice justo antes de dormirse, pidiendo una noche en paz.", "Trata el sueño como algo por lo que agradecer, no solo un momento de apagarse.");
GE("modeh-ani", "Modé Aní|Modá Aní", "mo-DÉ a-NÍ", "«Te agradezco» — las primeras palabras al despertar, agradeciendo a Dios por devolverte el alma. Las mujeres dicen Modá Aní.", "Antes que nada — incluso antes de lavarse — el día empieza con gratitud.");
GE("netilat-yadayim", "netilat yadáyim|lavado de manos", "ne-ti-LAT ya-DA-yim", "El lavado ritual de las manos con un vaso — al despertar, antes de comer pan y en otros momentos — volcando agua sobre cada mano.", "No se trata de suciedad: marca la entrada a algo sagrado, como un cohén antes del servicio en el Templo.");
GE("negel-vasser", "néguel vaser", "NE-guel VA-ser", "En ídish, «agua de las uñas» — lavarse las manos con un vaso, tres veces cada una, apenas te despiertas.", "Es el primer pequeño acto del día, antes de dar más que unos pocos pasos.");
GE("asher-yatzar", "Asher Yatzar", "a-SHER ya-TZAR", "La bendición que se dice después de ir al baño, agradeciendo a Dios por el diseño maravilloso del cuerpo.", "Hasta el momento más cotidiano se vuelve un motivo para agradecer la buena salud.");
GE("elokai-neshama", "Elokai Neshamá|Elohai Neshamá", "e-lo-JAI ne-sha-MÁ", "«Dios mío, el alma que me diste es pura» — una bendición de la mañana sobre el alma.", "Te recuerda cada mañana que empiezas el día puro, pase lo que haya pasado ayer.");
GE("birchot-hashachar", "Birjot Hashajar|bendiciones de la mañana", "bir-JOT ha-SHA-jar", "Las bendiciones de la mañana — pequeños agradecimientos por despertar, ver, ponerse de pie, vestirse y más.", "Cada una presta atención a un regalo que solemos dar por sentado.");
GE("birchot-hatorah", "Birjot Hatorá|Birkat Hatorá", "bir-JOT ha-to-RÁ", "Las bendiciones sobre el estudio de la Torá, que se dicen cada mañana antes de estudiar.", "Convierten todo el estudio del día en una sola gran mitzvá.");
GE("korbanot", "Korbanot", "kor-ba-NOT", "Textos sobre las ofrendas del Templo, que se leen temprano en el rezo de la mañana.", "Sin Templo, decir las palabras ocupa el lugar de las ofrendas.");
GE("pesukei-dzimra", "Pesukei Dezimrá", "pe-su-KEI de-zim-RÁ", "«Versículos de canto» — salmos y alabanzas que abren el rezo de la mañana, antes de Barjú.", "Primero la alabanza, después los pedidos — como un calentamiento antes del rezo principal.");
GE("baruch-sheamar", "Baruj Sheamar", "ba-RUJ she-a-MAR", "La bendición que abre Pesukei Dezimrá.", "Muchos toman sus tzitzit y los besan al final — marca el comienzo de la alabanza seria.");
GE("yishtabach", "Ishtabaj|Yishtabaj", "ish-ta-BAJ", "La bendición que cierra Pesukei Dezimrá.", "Sella las alabanzas antes de que empiecen el Shemá y sus bendiciones.");
GE("ashrei", "Ashrei", "ash-REI", "El Salmo 145, con unos versículos agregados — se dice tres veces por día.", "El Talmud dice que quien lo dice cada día tiene parte en el Mundo Venidero; sus líneas siguen el alfabeto hebreo.");
GE("barchu", "Barjú|Borjú", "bar-JÚ", "El llamado del jazán a bendecir a Dios, que todos responden — se dice con minián.", "Es el comienzo formal del rezo comunitario.");
GE("kedushah", "Kedushá", "ke-du-SHÁ", "«Santo, santo, santo» — se dice en voz alta con minián en la repetición de la Amidá.", "Repetimos las palabras que los profetas oyeron cantar a los ángeles.");
GE("kaddish", "Kadish|Kadish Iatom|Kadish de los deudos", "KA-dish", "Un rezo en arameo que alaba a Dios, dicho con minián — por los deudos, y para marcar el final de partes del rezo.", "Los deudos lo dicen para honrar a un padre o una madre: alabar a Dios en el momento más difícil trae mérito al alma.", { sephardi: "Los sefaradíes suelen pararse solo en algunas partes del Kadish y agregan algunas palabras; los deudos muchas veces lo dicen juntos." });
GE("tachanun", "Tajanún|Tajnún", "ta-ja-NÚN", "Un rezo corto y silencioso pidiendo perdón, después de la Amidá en las mañanas y tardes de los días de semana. Se omite en los días alegres.", "Es un momento de humildad — y lo omitimos en los días de fiesta porque no nos detenemos en la tristeza.", {
  ashkenazi: "Se dice sentado, apoyando la cabeza en el brazo (solo donde hay un Séfer Torá).",
  sefard: "Se dice sentado, con la cabeza en el brazo, con una confesión corta (Vidui) y los Trece Atributos antes.",
  sephardi: "Cada día de semana va precedido por el Vidui y los Trece Atributos; se dice sentado sin apoyar la cabeza.",
  chabad: "Con la cabeza en el brazo como los ashkenazíes; también se omite en días jasídicos como el 19 de Kislev." });
GE("nefilat-apayim", "Nefilat Apáyim", "ne-fi-LAT a-PA-yim", "«Caer sobre el rostro» — la parte del Tajanún que se dice con la cabeza apoyada en el brazo.", "Recuerda cómo Moshé y Aharón se echaban al suelo para rezar.");
GE("vhu-rachum", "Vehú Rajum", "ve-HÚ ra-JUM", "Un largo pedido de misericordia que se agrega al Tajanún los lunes y jueves a la mañana.", "Los lunes y jueves son días tradicionales de rezo, cuando se lee la Torá.");
GE("kel-erech-apayim", "Kel Érej Apáyim|El Érej Apáyim", "kel E-rej a-PA-yim", "«Dios, lento para la ira» — un pedido corto que se dice antes de la lectura de la Torá los lunes y jueves.", "Pide paciencia — la de Dios con nosotros, y nos recuerda tenerla con los demás.");
GE("yehi-ratzon", "Yehí Ratzón", "ye-HÍ ra-TZÓN", "«Sea Tu voluntad» — las primeras palabras de muchos rezos cortos, como los deseos sobre las comidas simbólicas de Rosh Hashaná.", "Así pide el rezo judío — con humildad, esperando que nuestro deseo coincida con el de Dios.");
GE("avinu-malkeinu", "Avinu Malkenu", "a-VI-nu mal-KE-nu", "«Padre nuestro, Rey nuestro» — una lista de pedidos que se dice en días de ayuno y desde Rosh Hashaná hasta Yom Kipur.", "Une cercanía (un padre) y reverencia (un rey) en un mismo aliento.", { chabad: "Jabad no lo dice en los ayunos comunes, solo en los Diez Días de Arrepentimiento." });
GE("selichot", "Selijot", "se-li-JOT", "«Perdones» — rezos pidiendo perdón que se dicen antes de las Altas Fiestas y en los días de ayuno.", "Despiertan el corazón antes de Rosh Hashaná, muchas veces en las horas tranquilas antes del amanecer.", {
  ashkenazi: "Empiezan el sábado por la noche antes de Rosh Hashaná (al menos cuatro días de Selijot).",
  sefard: "Como los ashkenazíes: empiezan el sábado por la noche antes de Rosh Hashaná.",
  sephardi: "Se dicen cada mañana desde el día después de Rosh Jódesh Elul.",
  chabad: "Empiezan el sábado por la noche antes de Rosh Hashaná, después de la medianoche." });
GE("vidui", "Vidui", "vi-DUI", "Confesión — una lista de faltas que se dice en voz alta, en plural, golpeándose el pecho.", "Decir «hemos pecado» juntos significa que nadie queda solo con sus errores.");
GE("thirteen-attributes", "Trece Atributos|Trece Atributos de Misericordia", "", "Los trece atributos de misericordia de Dios (Éxodo 34:6–7), el corazón de las Selijot.", "El Talmud dice que Dios prometió: cuando Israel los diga, no quedarán sin respuesta.");
GE("hallel", "Halel|medio Halel|Halel completo", "ha-LEL", "Los Salmos 113–118, cantados como alabanza en las festividades, Janucá y Rosh Jódesh. El «medio Halel» omite dos pasajes.", "Se dice en días de alegría y milagros — una canción de agradecimiento en voz alta.", {
  ashkenazi: "El medio Halel de Rosh Jódesh se dice con bendición.",
  sephardi: "El medio Halel de Rosh Jódesh se dice sin bendición.",
  chabad: "El medio Halel de Rosh Jódesh se dice con bendición." });
GE("torah-reading", "lectura de la Torá|Kriat Hatorá", "kri-AT ha-to-RÁ", "La lectura pública de un Séfer Torá — los lunes, jueves, Shabat, festividades y días de ayuno.", "Ezrá la instituyó para que nadie pasara tres días sin Torá.");
GE("aliyah", "aliá|aliot", "a-li-Á", "«Subida» — ser llamado a bendecir la lectura de la Torá. También significa mudarse a Israel.", "Ser llamado es un honor, que muchas veces se da en un bar mitzvá, antes de una boda o en un iortzait.");
GE("hagbah", "Hagbahá", "hag-ba-HÁ", "Levantar el Séfer Torá abierto para mostrarlo a la congregación, después de la lectura (los sefaradíes: antes).", "Todos ven las palabras y dicen: «Esta es la Torá que Moshé puso ante Israel».");
GE("haftarah", "Haftará", "haf-ta-RÁ", "Una lectura de los Profetas después de la lectura de la Torá en Shabat, festividades y días de ayuno.", "Cada una hace eco de un tema de la porción de la Torá de esa semana.");
GE("maftir", "Maftir", "maf-TIR", "La última aliá, que se da a quien después lee la Haftará.", "Muchas veces se le da a un chico en su bar mitzvá.");
GE("uva-ltziyon", "Uvá Letzión", "u-VÁ le-tzi-ÓN", "Un rezo cerca del final del rezo de la mañana, con la Kedushá traducida al arameo.", "Se agregó para que hasta quien llega tarde aprenda algo de Torá cada día.");
GE("aleinu", "Alenu", "a-LE-nu", "«Es nuestro deber alabar» — el rezo con que se cierra cada servicio.", "Mira hacia el día en que todo el mundo reconozca a Dios.");
GE("ein-keloheinu", "Ein Kelohenu", "ein ke-lo-HE-nu", "«No hay nadie como nuestro Dios» — una canción corta cerca del final del rezo de la mañana.", "Su melodía sencilla es una de las primeras que aprenden muchos chicos.");
GE("adon-olam", "Adón Olam", "a-DÓN o-LAM", "«Señor del mundo» — un poema sobre la eternidad de Dios, que muchas veces se canta al final de los rezos.", "Termina con confianza: «Dios está conmigo, no temeré».");
GE("shir-shel-yom", "Salmo del día|Shir Shel Yom", "SHIR shel YOM", "El salmo de cada día de la semana, que cantaban los levitas en el Templo.", "Decirlo une cada día común con el servicio del Templo.");
GE("ldavid", "LeDavid|LeDavid Hashem Orí", "le-da-VID", "El Salmo 27, «El Señor es mi luz», que se dice desde Rosh Jódesh Elul hasta Hoshaná Rabá (para algunos, hasta Sheminí Atzéret).", "Su mensaje — «espera en Dios, sé fuerte» — nos acompaña en la temporada de teshuvá.");
GE("barchi-nafshi", "Barjí Nafshí|Borjí Nafshí", "bar-JÍ naf-SHÍ", "El Salmo 104, un canto de alabanza a la naturaleza, que se dice en Rosh Jódesh.", "Celebra la luna y las estaciones, que marcan el calendario judío.");
GE("lamnatzeach", "Lamenatzéaj|Lamnatzéaj", "la-me-na-TZÉ-aj", "El Salmo 20, que se dice después de Ashrei en el rezo de la mañana; se omite en los días alegres.", "Pide que Dios nos responda «en el día de angustia» — por eso se omite en los días sin angustia.");
GE("shir-hamaalot", "Shir Hamaalot", "SHIR ha-ma-a-LOT", "«Canción de las subidas» — el título de los Salmos 120–134. El Salmo 126 se canta antes de la Bendición de después de las comidas en Shabat y festividades.", "Los peregrinos los cantaban subiendo a Jerusalén.");
GE("kabbalat-shabbat", "Kabalat Shabat", "ka-ba-LAT sha-BAT", "«Recibir el Shabat» — salmos y canciones que se cantan el viernes al atardecer, antes de Arvit.", "Se recibe al Shabat como a una novia o a una reina que llega.");
GE("lecha-dodi", "Lejá Dodí", "le-JÁ do-DÍ", "«Ven, amado mío» — la canción que recibe a la novia Shabat, escrita en Tzfat en el siglo XVI.", "En la última estrofa todos se dan vuelta hacia la puerta para recibir al Shabat.");
GE("shalom-aleichem", "Shalom Aleijem", "sha-LOM a-lei-JEM", "«La paz sea con ustedes» — la canción que recibe a los ángeles de Shabat, cantada en casa antes del Kidush el viernes a la noche.", "La tradición cuenta que dos ángeles acompañan a cada persona de la sinagoga a su casa el viernes a la noche.");
GE("eishet-chayil", "Éshet Jáyil", "E-shet JA-yil", "«Mujer virtuosa» — Proverbios 31, que se canta el viernes a la noche para honrar a las mujeres de la casa.", "Un agradecimiento semanal, dicho en voz alta, delante de la familia.");
GE("kiddush", "Kidush|copa de Kidush", "ki-DUSH", "«Santificación» — la bendición sobre el vino (o jugo de uva) con que empiezan las comidas de Shabat y las festividades.", "Cumple el mandamiento de «recordar el día de Shabat» en voz alta.");
GE("havdalah", "Havdalá", "hav-da-LÁ", "«Separación» — la ceremonia con vino, especias aromáticas y una vela trenzada que cierra el Shabat el sábado a la noche.", "Las especias consuelan al alma cuando se va el «alma extra» de Shabat.");
GE("hamavdil", "Hamavdil|Baruj Hamavdil", "ha-mav-DIL", "«Que separa» — las palabras con que se termina el Shabat antes de la Havdalá, o una canción que se canta después.", "Decirlas permite hacer cosas de día de semana aunque todavía no hayas escuchado la Havdalá sobre el vino.");
GE("besamim", "besamim", "be-sa-MIM", "Especias aromáticas que se huelen durante la Havdalá, muchas veces clavo de olor o mirto.", "Su aroma reanima el alma cuando se va el Shabat.");
GE("yaaleh-vyavo", "Yaalé veYavó", "ya-a-LÉ ve-ya-VÓ", "Un párrafo que se agrega a la Amidá y a la Bendición de después de las comidas en Rosh Jódesh y las festividades.", "Pide que Dios nos recuerde para bien en estos días especiales.");
GE("al-hanissim", "Al Hanisim", "al ha-ni-SIM", "«Por los milagros» — un párrafo de agradecimiento que se agrega en Janucá y Purim a la Amidá y a la Bendición de después de las comidas.", "Cuenta la historia de cada milagro dentro del mismo rezo.");
GE("aneinu", "Anenu", "a-NE-nu", "«Respóndenos» — un rezo que se agrega en los días de ayuno.", "Un ayuno busca despertar el rezo, no solo el hambre.");
GE("mashiv-haruach", "Mashiv harúaj", "ma-SHIV ha-RÚ-aj", "«Que hace soplar el viento y caer la lluvia» — alabanza por la lluvia, que se dice en la Amidá desde Sheminí Atzéret hasta Pésaj.", "La lluvia de Israel cae en invierno, por eso alabamos a Dios por ella en su temporada.", { sephardi: "En verano, los sefaradíes (y los ashkenazíes en Israel) dicen en su lugar «Morid hatal»." });
GE("morid-hatal", "Morid hatal", "mo-RID ha-TAL", "«Que hace caer el rocío» — se dice en la Amidá de verano entre sefaradíes, jasídicos y en Israel.", "El rocío nunca se detiene — un recordatorio de que las bendiciones siguen llegando en silencio.");
GE("vten-tal-umatar", "Vetén tal umatar|Vetén tal", "ve-TÉN TAL u-ma-TAR", "«Danos rocío y lluvia» — el pedido de lluvia en la Amidá de los días de semana, desde principios de diciembre fuera de Israel (el 7 de Jeshván en Israel) hasta Pésaj.", "Pedir la lluvia nos recuerda que hasta la comida en la mesa depende de Dios.", { sephardi: "Los sefaradíes piden la lluvia con una bendición diferente, «Barej Alenu»." });
GE("vten-beracha", "Vetén berajá", "ve-TÉN be-ra-JÁ", "«Danos bendición» — la versión de verano de la bendición del año en la Amidá, cuando no se pide lluvia.", "Incluso en verano pedimos que nuestro trabajo sea bendecido.");
GE("atah-chonantanu", "Atá Jonantanu", "a-TÁ jo-nan-TA-nu", "Un párrafo que se agrega a la Amidá del sábado a la noche al terminar el Shabat, como una Havdalá corta.", "La sabiduría es lo primero que pedimos al empezar la semana — por eso la Havdalá va allí.");
GE("retzei", "Retzé", "re-TZÉ", "«Acepta» — una bendición de la Amidá, y un párrafo de Shabat que se agrega a la Bendición de después de las comidas.", "");
GE("modim", "Modim", "mo-DIM", "«Te agradecemos» — la bendición de agradecimiento de la Amidá; todos se inclinan.", "La única bendición que cada uno dice por sí mismo, incluso cuando el jazán repite la Amidá — nadie puede agradecer por ti.");
GE("birkat-kohanim", "Birkat Kohanim|bendición sacerdotal", "bir-KAT ko-ha-NIM", "La bendición sacerdotal — los cohanim bendicen a la congregación con palabras de Números 6, con las manos extendidas.", "Los cohanim son solo el canal; la bendición viene de Dios.", {
  ashkenazi: "Fuera de Israel, solo en las festividades; en Israel, cada día.",
  sefard: "Fuera de Israel, solo en las festividades; en Israel, cada día.",
  sephardi: "Cada día, en Israel y fuera de Israel.",
  chabad: "Fuera de Israel, solo en las festividades; en Israel, cada día." });
GE("yizkor", "Izkor", "IZ-kor", "«Que Dios recuerde» — un rezo en memoria de los padres y seres queridos, que se dice en Yom Kipur y en los últimos días de Pésaj, Shavuot y Sucot.", "Muchos dan tzedaká en memoria de la persona como parte del rezo.", { sephardi: "Los sefaradíes dicen en su lugar el rezo de Hashkavá, muchas veces al ser llamados a la Torá." });
GE("hashkavah", "Hashkavá", "hash-ka-VÁ", "«Descanso» — el rezo sefaradí en memoria de los fallecidos.", "Pide que el alma encuentre descanso bajo las alas de Dios.");
GE("kel-malei", "El Malé Rajamim|Kel Malé Rajamim", "el ma-LÉ ra-ja-MIM", "«Dios, lleno de misericordia» — el rezo ashkenazí en memoria que se dice en funerales, ante una tumba y en el Izkor.", "");
GE("kol-nidrei", "Kol Nidré", "kol ni-DRÉ", "La conmovedora apertura de la víspera de Yom Kipur, que anula los votos; se canta tres veces antes de la puesta del sol.", "Empieza la noche más santa del año con honestidad sobre las promesas que no pudimos cumplir.");
GE("kiddush-levana", "Kidush Levaná|Birkat Halevaná", "ki-DUSH le-va-NÁ", "La bendición de la luna nueva, que se dice al aire libre de noche cuando se ve la luna, al principio del mes hebreo.", "La luna crece y mengua como el pueblo judío — y siempre vuelve a crecer.", {
  ashkenazi: "Desde tres días después del molad (la luna nueva).",
  sephardi: "Desde siete días después del molad.",
  chabad: "Desde siete días después del molad, por lo general el sábado por la noche." });
GE("tefillat-haderech", "Tefilat Hadérej|rezo del viajero", "te-fi-LAT ha-DE-rej", "El rezo del viajero, que se dice al salir de viaje fuera de tu ciudad.", "Pide un viaje seguro — y una llegada en paz.");
GE("shehecheyanu", "Shehejeyanu", "she-he-je-YA-nu", "«Que nos dio vida» — la bendición por las estaciones nuevas, la fruta nueva, la ropa nueva y las mitzvot que se hacen por primera vez.", "Nos enseña a notar y celebrar las primeras veces.");
GE("berachah", "berajá|brajá|brajot", "be-ra-JÁ", "Una bendición — palabras que empiezan «Baruj Atá…» («Bendito eres Tú…»), dichas antes de las mitzvot, la comida y los momentos especiales.", "La tradición propone cien bendiciones por día — cien momentos de prestar atención.");
GE("amen", "Amén", "a-MÉN", "«Es verdad» — la respuesta a la bendición de otra persona.", "Responder Amén te une a su bendición como si la hubieras dicho tú.");
GE("hamotzi", "Hamotzí|Motzí", "ha-mo-TZÍ", "La bendición sobre el pan: «…que saca el pan de la tierra».", "El pan hace de algo una comida, por eso su bendición cubre toda la comida.");
GE("mezonot", "Mezonot", "me-zo-NOT", "La bendición sobre tortas, galletitas, pastas y otros alimentos de cereal que no son pan.", "");
GE("hagafen", "Haguefen|Boré prí haguefen", "ha-GUE-fen", "La bendición sobre el vino y el jugo de uva: «…que crea el fruto de la vid».", "El vino tiene su propia bendición porque marca la alegría y la santidad, como el Kidush.");
GE("haetz", "Haetz|Boré prí haetz", "ha-ETZ", "La bendición sobre la fruta que crece en los árboles.", "");
GE("haadamah", "Haadamá|Boré prí haadamá", "ha-a-da-MÁ", "La bendición sobre las verduras y lo que crece de la tierra.", "");
GE("shehakol", "Shehakol", "she-ha-KOL", "La bendición del «todo» — para bebidas, carne, pescado, huevos, golosinas y todo lo que no tiene una bendición más específica.", "En caso de duda, Shehakol lo cubre.");
GE("borei-nefashot", "Boré Nefashot", "bo-RÉ ne-fa-SHOT", "La bendición corta después de comer o beber la mayoría de los alimentos (no pan, cereales, vino ni los frutos especiales de Israel).", "Agradecer después es tan importante como bendecir antes.");
GE("al-hamichyah", "Al Hamijiá|Meén Shalosh", "al ha-mi-ji-Á", "La bendición «tres en una» después de tortas, vino o los frutos por los que se alaba a Israel (uvas, higos, granadas, aceitunas, dátiles).", "");
GE("birkat-hamazon", "Birkat Hamazón|Bendición de después de las comidas|bentchen", "bir-KAT ha-ma-ZÓN", "La Bendición de después de las comidas — las bendiciones que se dicen después de una comida con pan.", "Es una de las pocas bendiciones ordenadas en la propia Torá: «Comerás, te saciarás y bendecirás».");
GE("zimun", "zimún", "zi-MÚN", "El breve llamado y respuesta con que empieza la Bendición de después de las comidas cuando comieron juntos tres o más.", "Comer juntos se vuelve alabar juntos.");
GE("bencher", "bencher", "BEN-cher", "Un librito con la Bendición de después de las comidas y canciones de Shabat.", "");
GE("birkat-habanim", "Birkat Habanim|bendición de los hijos", "bir-KAT ha-ba-NIM", "Los padres bendicen a sus hijos el viernes a la noche, con las manos sobre sus cabezas, con la bendición sacerdotal.", "Un momento semanal de amor, dicho en voz alta.");
GE("birkat-hailanot", "Birkat Hailanot", "bir-KAT ha-i-la-NOT", "La bendición, una vez al año, al ver árboles frutales en flor, por lo general en Nisán.", "Presta atención a la renovación del mundo cada primavera.");
GE("birkat-hanehenin", "Birkat Hanehenín", "bir-KAT ha-ne-he-NÍN", "Las «bendiciones del disfrute» — sobre comidas, bebidas y aromas.", "");
GE("piyyut", "piut|piutim", "pi-UT", "Un poema litúrgico que se agrega a los rezos en los días especiales.", "Poetas de todos los siglos sumaron su propia voz a los rezos.");
GE("maoz-tzur", "Maoz Tzur", "ma-OZ TZUR", "«Roca de los siglos» — la canción que se canta después de encender las velas de Janucá.", "");
GE("haneirot-halalu", "Hanerot Halalu", "ha-ne-ROT ha-la-LU", "«Estas luces» — un texto corto que se canta después de las bendiciones de Janucá, diciendo que las luces son solo para mirarlas.", "");

// --- Lugares, personas y libros del rezo --------------------------------------------
GE("siddur", "sidur|sidurim", "si-DUR", "El libro de rezos. Cada nusaj tiene su propio sidur.", "«Sidur» significa «orden» — contiene el orden de los rezos del día.");
GE("machzor", "majzor", "maj-ZOR", "El libro de rezos especial para las Altas Fiestas (y para las festividades).", "");
GE("nusach", "nusaj|nusajot", "NU-saj", "Una versión del texto de los rezos — Ashkenaz, Sefard (jasídico), Edot Hamizraj (sefaradí) o Arí (Jabad). La mayoría sigue el nusaj de su familia.", "Las palabras varían un poco, pero cada nusaj es un camino hacia el mismo rezo.");
GE("edot-hamizrach", "Edot Hamizraj", "e-DOT ha-miz-RAJ", "El rito de rezo de las comunidades sefaradíes y mizrajíes.", "");
GE("minyan", "minián|minianim", "min-IÁN", "Un quórum de rezo de diez hombres judíos adultos, necesario para el Kadish, la Kedushá y la lectura de la Torá.", "Algunos rezos solo se dicen en comunidad — diez personas hacen presente a la comunidad.");
GE("shul", "shul|sinagoga|Beit Knéset", "SHUL", "Sinagoga en ídish (en hebreo: Beit Knéset).", "Es casa de rezo, de estudio y de comunidad a la vez.");
GE("beit-midrash", "Beit Midrash", "BEIT mid-RASH", "Una sala de estudio, por lo general llena de gente estudiando de a dos.", "");
GE("bimah", "bimá", "bi-MÁ", "La plataforma elevada de la sinagoga donde se lee la Torá.", "");
GE("aron-kodesh", "Arón Hakódesh|Arón Kódesh", "a-RÓN KO-desh", "El arca — el mueble al frente de la sinagoga donde se guardan los rollos de la Torá, del lado que mira a Jerusalén.", "");
GE("sefer-torah", "Séfer Torá|rollo de la Torá|rollos de la Torá", "SE-fer to-RÁ", "Un rollo escrito a mano con los Cinco Libros de Moshé sobre pergamino, escrito por un sofer.", "Una sola letra equivocada hace que un rollo no sirva — así de cuidadosamente se lo protege.");
GE("mechitzah", "mejitzá", "me-ji-TZÁ", "La separación entre la sección de hombres y la de mujeres en una sinagoga ortodoxa.", "");
GE("chazzan", "jazán|jazanim", "ja-ZÁN", "El cantor o quien dirige el rezo.", "");
GE("gabbai", "gabai", "ga-BAI", "El encargado de la sinagoga que organiza el rezo y reparte las aliot.", "");

// --- Shabat --------------------------------------------------------------------
GE("shabbat", "Shabat|Shabes", "sha-BAT", "El día de descanso — desde el viernes a la puesta del sol hasta el sábado a la noche, cuando aparecen tres estrellas. Se deja de lado el trabajo creativo.", "Una isla semanal en el tiempo: nada de trabajo, más familia, más alma.");
GE("erev-shabbat", "Érev Shabat|Erev Shabat", "E-rev sha-BAT", "El viernes, antes de que empiece el Shabat — el momento de cocinar, limpiar y prepararse.", "Los sabios cuentan que hasta los grandes estudiosos preparaban el Shabat con sus propias manos.");
GE("motzei-shabbat", "Motzaé Shabat|Motzei Shabat", "mo-tza-É sha-BAT", "El sábado a la noche, cuando ya terminó el Shabat — al aparecer tres estrellas (la hora de la Havdalá), no a la puesta del sol.", "La fecha hebrea cambia a la puesta del sol, pero el Shabat se queda hasta la noche; lo despedimos con calma, con la Havdalá.");
GE("erev-yom-tov", "Érev Yom Tov|Érev Pésaj|Érev Sucot|Érev Shavuot|Érev Rosh Hashaná|Érev Yom Kipur|Érev Purim|Érev Tishá BeAv|Érev Jag", "E-rev YOM TOV", "La víspera de una festividad — Érev Pésaj es el día antes de Pésaj. Un día de preparativos; a la puesta del sol se encienden las velas y empieza la fiesta.", "Los días judíos empiezan a la noche, por eso la primera comida, los rezos (y en Pésaj, el Séder) son esa noche.");
GE("yom-tov-sheni", "Yom Tov Shení|segundo día de Yom Tov", "YOM TOV she-NÍ", "El segundo día de una festividad que se guarda fuera de Israel (Pésaj, Shavuot, Sucot, Sheminí Atzéret). En Israel estas fiestas duran un día; Rosh Hashaná dura dos en todas partes.", "Empezó cuando las comunidades lejanas no podían saber con certeza la fecha fijada en Jerusalén — y quedó como costumbre de toda comunidad fuera de Israel. Quien está de visita suele seguir la costumbre de su casa.");
GE("marit-ayin", "marit ayin", "mar-IT A-yin", "«Cómo se ve» — evitar algo permitido que otros podrían ver y pensar que está mal.", "Protege a los demás de confundirse — y muestra respeto por la práctica de la comunidad.");
GE("leil-shabbat", "Leil Shabat", "LEIL sha-BAT", "El viernes a la noche — la primera parte del Shabat, desde la puesta del sol (el encendido de velas) hasta la mañana.", "El día judío empieza a la noche, por eso el Shabat empieza con el Kidush y una comida festiva el viernes a la noche.");
GE("motzei-yom-tov", "Motzaé Yom Tov|Motzaé Yom Kipur|Motzaé Jag", "mo-tza-É YOM TOV", "La noche en que termina una festividad (o Yom Kipur), al aparecer tres estrellas — después de la Havdalá.", "Como en Motzaé Shabat: el día santo se queda hasta la noche, aunque la fecha hebrea ya cambió a la puesta del sol.");
GE("candle-lighting", "encendido de velas|velas de Shabat|hadlakat nerot", "had-la-KAT ne-ROT", "Encender velas antes de la puesta del sol para recibir el Shabat y las festividades — 18 minutos antes de la puesta del sol en la mayoría de los lugares.", "Trae paz a la casa; tradicionalmente encienden las mujeres y rezan por sus familias.", {
  ashkenazi: "Primero se enciende, se cubren los ojos y luego se dice la bendición.",
  sephardi: "Muchos dicen primero la bendición y luego encienden.",
  chabad: "Se enciende, se cubren los ojos y luego se bendice; las niñas desde los tres años encienden su propia vela." });
GE("shabbat-shalom", "Shabat Shalom|Gut Shabes", "sha-BAT sha-LOM", "«Un Shabat en paz» — el saludo de Shabat. En ídish: Gut Shabes.", "");
GE("shavua-tov", "Shavúa Tov|Shavua Tov|Gut Voj", "sha-VÚ-a TOV", "«Buena semana» — el saludo cuando termina el Shabat.", "");
GE("melacha", "melajá|melajot", "me-la-JÁ", "Trabajo creativo. Las 39 categorías de melajá — como cocinar, escribir y encender fuego — se dejan de lado en Shabat y Yom Tov.", "Son los tipos de trabajo con que se construyó el Mishkán; en Shabat dejamos de crear y simplemente disfrutamos de la creación.");
GE("muktzeh", "muktzé|muktze", "muk-TZÉ", "Cosas que no se mueven en Shabat, como dinero, lapiceras o herramientas, porque son de uso de días de semana.", "Mantiene el clima de día de semana fuera del Shabat.");
GE("eruv", "eruv", "e-RUV", "Un límite simbólico (muchas veces un cable sobre postes) que permite llevar cosas al aire libre en Shabat dentro de él.", "Convierte un barrio en una sola «casa» compartida para Shabat.");
GE("eruv-tavshilin", "Eruv Tavshilín", "e-RUV tav-shi-LÍN", "Apartar un poco de comida cocida y pan antes de una festividad que se une al Shabat, para poder cocinar en la festividad para el Shabat.", "");
GE("seudah-shlishit", "Seudá Shelishit|Shalosh Seudot", "se-u-DÁ she-li-SHIT", "La tercera comida de Shabat, el sábado a la tarde.", "Cuando el Shabat se va apagando, es momento de canciones tranquilas y charlas del alma.");
GE("melaveh-malkah", "Melavé Malká", "me-la-VÉ mal-KÁ", "«Acompañar a la Reina» — una comida el sábado a la noche, para despedir al Shabat.", "");
GE("hafrashat-challah", "hafrashat jalá|separar jalá", "haf-ra-SHAT ja-LÁ", "Separar un pedacito de masa al hornear pan con una gran cantidad de harina, con una bendición.", "Recuerda el regalo que se daba a los cohanim — y es un momento tradicional de rezo para las mujeres.");
GE("shabbat-mevarchim", "Shabat Mevarjim|Mevarjim", "sha-BAT me-var-JIM", "El Shabat antes de Rosh Jódesh, cuando se anuncia el mes nuevo en la sinagoga.", "", {
  chabad: "Jabad recita todo el Libro de los Salmos temprano esa mañana.",
  sefard: "Muchos jasídicos recitan todo el Libro de los Salmos esa mañana." });
GE("shabbat-shuva", "Shabat Shuvá", "sha-BAT shu-VÁ", "El Shabat entre Rosh Hashaná y Yom Kipur, llamado así por su Haftará: «Vuelve, Israel».", "");
GE("shabbat-hagadol", "Shabat Hagadol", "sha-BAT ha-ga-DOL", "«El Gran Shabat» — el Shabat antes de Pésaj.", "");
GE("shabbat-zachor", "Shabat Zajor|Zajor", "sha-BAT za-JOR", "El Shabat antes de Purim, cuando se lee el mandamiento de la Torá de recordar a Amalek.", "");
GE("shabbat-chazon", "Shabat Jazón", "sha-BAT ja-ZÓN", "El Shabat antes de Tishá BeAv, llamado así por la «visión» de destrucción de Isaías.", "");
GE("shabbat-nachamu", "Shabat Najamú", "sha-BAT na-ja-MÚ", "El Shabat después de Tishá BeAv: «Consuelen, consuelen a Mi pueblo».", "");
GE("shabbat-shirah", "Shabat Shirá", "sha-BAT shi-RÁ", "El Shabat del Cántico del Mar (en Beshalaj).", "");
GE("cholent", "chólent|jamín|dafina", "CHO-lent", "Un guiso que se pone antes de Shabat y se cocina lento toda la noche para el almuerzo de Shabat. Los sefaradíes lo llaman jamín o dafina.", "Una comida caliente en Shabat sin cocinar en el propio Shabat.");
GE("challah", "jalá|jalot", "ja-LÁ", "Pan trenzado para Shabat y las festividades — dos panes en cada comida. Redondo en Rosh Hashaná.", "Los dos panes recuerdan la doble porción de maná que caía antes de Shabat.");

// --- Calendario y horarios ----------------------------------------------------------
GE("rosh-chodesh", "Rosh Jódesh", "ROSH JO-desh", "La «cabeza del mes» — el primer día (a veces dos) de cada mes hebreo, con la luna nueva.", "Una pequeña fiesta mensual — tradicionalmente un día especial para las mujeres.");
GE("molad", "molad", "mo-LAD", "El momento de la luna nueva, que se anuncia en la sinagoga el Shabat anterior.", "");
GE("yom-kippur-katan", "Yom Kipur Katán", "YOM ki-PUR ka-TÁN", "«Pequeño Yom Kipur» — el día antes de Rosh Jódesh, que algunos guardan con ayuno o rezos extra.", "Un nuevo comienzo cada mes.");
GE("erev", "Érev", "E-rev", "«Víspera» — el día antes de una festividad. Los días judíos empiezan a la puesta del sol, así que la fiesta empieza esa noche.", "");
GE("yom-tov", "Yom Tov|Iamim Tovim", "YOM TOV", "Un día de fiesta de la Torá — como Shabat, pero se permite cocinar para ese día.", "Un día para alegrarse con la familia, la comida y la ropa de fiesta.");
GE("chag", "jag|jaguim", "JAG", "Una festividad.", "");
GE("chag-sameach", "Jag Saméaj|Gut Yom Tov", "JAG sa-MÉ-aj", "«Feliz fiesta» — el saludo de las festividades.", "");
GE("moadim-lsimcha", "Moadim Lesimjá", "mo-a-DIM le-sim-JÁ", "«Tiempos de alegría» — el saludo de Jol Hamoed.", "");
GE("chol-hamoed", "Jol Hamoed", "JOL ha-mo-ED", "Los días intermedios de Pésaj y Sucot — siguen siendo festivos, pero se permite algo de trabajo.", "Mitad fiesta, mitad día de semana: un tiempo para paseos en familia y alegría.", {
  ashkenazi: "Fuera de Israel muchos se ponen tefilín en Jol Hamoed (las costumbres varían); en Israel, nadie.",
  sephardi: "No se ponen tefilín en Jol Hamoed.",
  chabad: "No se ponen tefilín en Jol Hamoed." });
GE("isru-chag", "Isrú Jag", "is-RÚ JAG", "El día después de Pésaj, Shavuot y Sucot — un poco festivo, sin Tajanún.", "");
GE("zmanim", "zmanim|horarios halájicos", "zma-NIM", "Los horarios halájicos del día, calculados según la salida y la puesta del sol donde estás.", "La vida judía sigue al sol, por eso los horarios de los rezos cambian con las estaciones.");
GE("alot-hashachar", "Alot Hashajar", "a-LOT ha-SHA-jar", "El alba — la primera luz, bastante antes de la salida del sol.", "");
GE("misheyakir", "Misheyakir", "mi-she-ya-KIR", "La hora más temprana para ponerse el talit y los tefilín — cuando hay suficiente luz para reconocer a alguien.", "");
GE("netz", "Netz|Hanetz|Netz Hajamá", "NETZ", "La salida del sol — el momento ideal para empezar la Amidá.", "");
GE("sof-zman-shema", "Sof Zman Shemá|último horario del Shemá", "SOF ZMAN she-MÁ", "La hora límite para decir el Shemá de la mañana — a un cuarto del día.", "");
GE("sof-zman-tefillah", "Sof Zman Tefilá|último horario de la tefilá", "SOF ZMAN te-fi-LÁ", "La hora límite para la Amidá de la mañana — a un tercio del día.", "");
GE("chatzot", "Jatzot", "ja-TZOT", "El mediodía (o la medianoche) halájico — justo a mitad de camino entre la salida y la puesta del sol.", "");
GE("mincha-gedolah", "Minjá Guedolá", "min-JÁ gue-do-LÁ", "La hora más temprana para Minjá — media hora halájica después del mediodía.", "");
GE("plag-hamincha", "Plag Haminjá|Plag", "PLAG ha-min-JÁ", "Una hora y cuarto (halájicas) antes de la puesta del sol — para algunos, lo más temprano para encender las velas de Shabat y empezar Arvit.", "");
GE("shkiah", "Shekiá|Shkiá", "she-ki-Á", "La puesta del sol — el final del día halájico.", "");
GE("bein-hashmashot", "Bein Hashmashot", "BEIN hash-ma-SHOT", "El crepúsculo — el tiempo dudoso entre la puesta del sol y la salida de las estrellas.", "");
GE("tzeit", "Tzet Hakojavim|Tzet", "TZET ha-ko-ja-VIM", "La salida de las estrellas — cuando se ven tres estrellas medianas y seguro ya empezó el nuevo día judío.", "");
GE("shaah-zmanit", "shaá zmanit|hora halájica|horas halájicas", "sha-Á zma-NIT", "Una «hora halájica» — la duodécima parte de la luz del día, por eso es más larga en verano y más corta en invierno.", "");
GE("shmitah", "Shemitá|Shmitá", "she-mi-TÁ", "El año sabático — cada siete años, los campos de Israel descansan y se perdonan las deudas.", "");
GE("yovel", "Iovel|Jubileo", "io-VEL", "El Jubileo — cada cincuenta años en tiempos del Templo, cuando la tierra volvía a sus dueños y los esclavos quedaban libres.", "");

// Meses
GE("tishrei", "Tishrí", "tish-RÍ", "El séptimo mes hebreo (septiembre–octubre) — el de Rosh Hashaná, Yom Kipur y Sucot.", "");
GE("cheshvan", "Jeshván|Marjeshván", "jesh-VÁN", "El octavo mes hebreo (octubre–noviembre), el único mes sin festividades.", "");
GE("kislev", "Kislev", "KIS-lev", "El noveno mes hebreo (noviembre–diciembre), cuando empieza Janucá.", "");
GE("tevet", "Tevet", "TE-vet", "El décimo mes hebreo (diciembre–enero).", "");
GE("shevat", "Shevat", "she-VAT", "El undécimo mes hebreo (enero–febrero), con Tu Bishvat.", "");
GE("adar", "Adar|Adar I|Adar II", "a-DAR", "El duodécimo mes hebreo (febrero–marzo), cuando cae Purim. Los años bisiestos agregan un segundo Adar.", "«Cuando empieza Adar, aumenta la alegría».");
GE("nisan", "Nisán", "ni-SÁN", "El primer mes del año hebreo (marzo–abril), cuando cae Pésaj. No se dice Tajanún en todo el mes.", "");
GE("iyar", "Iyar", "i-YAR", "El segundo mes hebreo (abril–mayo), que se cuenta entero con el Ómer.", "");
GE("sivan", "Siván", "si-VÁN", "El tercer mes hebreo (mayo–junio), cuando cae Shavuot.", "");
GE("tammuz", "Tamuz", "ta-MUZ", "El cuarto mes hebreo (junio–julio). Las Tres Semanas de duelo empiezan el 17.", "");
GE("av", "Av|Menajem Av", "AV", "El quinto mes hebreo (julio–agosto), con Tishá BeAv y Tu BeAv.", "");
GE("elul", "Elul", "e-LUL", "El sexto mes hebreo (agosto–septiembre) — un mes de reflexión y de shofar antes de Rosh Hashaná.", "La enseñanza jasídica dice que en Elul «el Rey está en el campo» — Dios está especialmente cerca y es fácil acercarse.");

// --- Festividades y ayunos ---------------------------------------------------------
GE("rosh-hashanah", "Rosh Hashaná", "ROSH ha-sha-NÁ", "El Año Nuevo judío (1–2 de Tishrí): un día de juicio, de shofar y de coronar a Dios como Rey.", "Más que una fiesta es un nuevo comienzo: ¿quién quiero ser este año?");
GE("yom-hadin", "Yom Hadín", "YOM ha-DÍN", "«El Día del Juicio» — otro nombre de Rosh Hashaná.", "");
GE("yamim-noraim", "Iamim Noraim|Altas Fiestas", "ia-MIM no-ra-IM", "«Días Temibles» — Rosh Hashaná, Yom Kipur y los días entre ellos.", "");
GE("aseret-yemei-teshuvah", "Aseret Iemé Teshuvá|Diez Días de Arrepentimiento|Diez Días de Teshuvá", "a-SE-ret ie-MÉ te-shu-VÁ", "Los diez días de Rosh Hashaná a Yom Kipur, cuando cambian algunas palabras de los rezos.", "El juicio está escrito pero todavía no sellado — cada buena acción cuenta doble.");
GE("shofar", "shofar|shofarot", "sho-FAR", "Un cuerno de carnero que se toca en Rosh Hashaná y cada mañana de día de semana en Elul.", "Su llanto es como un despertador para el alma.");
GE("tekiah", "tekiá|shevarim|teruá|tekiá guedolá", "te-ki-Á", "Los sonidos del shofar: tekiá (un toque largo), shevarim (tres sonidos quebrados), teruá (nueve cortos), tekiá guedolá (uno muy largo).", "Se dice que los sonidos quebrados son como un llanto — un corazón quebrado.");
GE("tashlich", "Tashlij", "tash-LIJ", "Un rezo de Rosh Hashaná que se dice junto a agua que corre, «arrojando» simbólicamente nuestros pecados.", "", {
  chabad: "Jabad lo dice el segundo día cuando el primero es Shabat — y no sacude los bolsillos." });
GE("simanim", "simanim|comidas simbólicas", "si-ma-NIM", "Comidas simbólicas en la noche de Rosh Hashaná — manzana con miel, granada, una cabeza de pescado — cada una con un deseo de «Yehí Ratzón».", "Cada comida es un rezo sabroso por el año que viene.", {
  ashkenazi: "Sobre todo manzana con miel; muchos agregan algunas más.",
  sephardi: "Un «séder» completo de muchos simanim, cada uno con su propio Yehí Ratzón.",
  chabad: "Manzana con miel, granada y cabeza de pescado o de carnero." });
GE("tzom-gedaliah", "Tzom Guedaliá|Ayuno de Guedaliá", "TZOM gue-da-li-Á", "El ayuno justo después de Rosh Hashaná, por el asesinato de Guedaliá, el último gobernador judío después del Primer Templo.", "");
GE("yom-kippur", "Yom Kipur|Yom Hakipurim", "YOM ki-PUR", "El Día del Perdón (10 de Tishrí): un ayuno de 25 horas de rezo, perdón y nuevos comienzos.", "Es el día más santo del año — y, sorprendentemente, un día alegre: salimos perdonados.");
GE("kapparot", "Kaparot", "ka-pa-ROT", "Una costumbre antes de Yom Kipur: se gira dinero (o una gallina) sobre la cabeza y luego se da a la caridad.", "Es una manera fuerte de imaginar lo que merecemos — y convertirlo en tzedaká.", {
  sephardi: "Algunos sefaradíes no lo hacen; muchos de los que lo hacen usan dinero.",
  chabad: "Se hace con una gallina cuando es posible." });
GE("malkot", "malkot", "mal-KOT", "Latigazos simbólicos y suaves antes de Yom Kipur, como llamado al arrepentimiento.", "");
GE("hatarat-nedarim", "Hatarat Nedarim", "ha-ta-RAT ne-da-RIM", "La anulación de votos antes de Rosh Hashaná, dicha ante tres hombres que actúan como tribunal.", "");
GE("sukkot", "Sucot", "su-KOT", "La fiesta otoñal de las Cabañas (desde el 15 de Tishrí), con comidas en la sucá y las Cuatro Especies.", "Después de la seriedad de Yom Kipur, es «el tiempo de nuestra alegría».");
GE("sukkah", "sucá", "su-KÁ", "Una cabaña temporaria con techo de ramas, donde se come (y algunos duermen) durante Sucot.", "Dejar tu casa sólida muestra confianza en la protección de Dios.");
GE("schach", "sejaj|sjaj", "se-JAJ", "El techo de hojas de la sucá — plantas cortadas como ramas, bambú o palma.", "");
GE("four-species", "Cuatro Especies|arbá minim", "", "El lulav (palma), el etrog (cidra), los hadasim (mirto) y las aravot (sauce), que se toman y se agitan en Sucot.", "El Midrash dice que representan cuatro tipos de judíos — todos juntos.");
GE("lulav", "lulav", "lu-LAV", "Una rama de palma — la más grande de las Cuatro Especies, y muchas veces el nombre de todo el ramo.", "");
GE("etrog", "etrog|etroguim", "et-ROG", "Una cidra — un cítrico perfumado, una de las Cuatro Especies.", "");
GE("hadassim", "hadasim|hadas", "ha-da-SIM", "Ramas de mirto — se atan tres al lulav.", "");
GE("aravot", "aravot|aravá", "a-ra-VOT", "Ramas de sauce — se atan dos al lulav; otras se golpean en Hoshaná Rabá.", "");
GE("ushpizin", "Ushpizín", "ush-pi-ZÍN", "«Invitados» — siete figuras bíblicas (de Abraham a David) que se reciben simbólicamente en la sucá, una cada noche.", "Recibirlos es un empujón para recibir también a invitados de verdad.", {
  chabad: "Jabad recibe también a siete «invitados» jasídicos — el Baal Shem Tov y los Rebes." });
GE("hoshanot", "Hoshanot", "ho-sha-NOT", "Rezos de salvación que se dicen dando vueltas por la sinagoga con las Cuatro Especies en Sucot.", "");
GE("hoshana-rabbah", "Hoshaná Rabá", "ho-sha-NÁ ra-BÁ", "El séptimo día de Sucot — considerado el sello final del juicio del año, con siete vueltas y ramas de sauce.", "");
GE("shmini-atzeret", "Sheminí Atzéret", "she-mi-NÍ a-TZE-ret", "«El Octavo Día de Asamblea» — una festividad justo después de Sucot. En Israel es el mismo día que Simjat Torá.", "Dios nos pide «quedarnos un día más» — como un anfitrión que no quiere que se vayan sus invitados.");
GE("simchat-torah", "Simjat Torá", "sim-JAT to-RÁ", "«Alegría de la Torá» — termina la lectura anual de la Torá y vuelve a empezar, con bailes.", "Todos bailan con la Torá — incluso quienes no saben leerla.");
GE("hakafot", "Hakafot", "ha-ka-FOT", "Vueltas alegres alrededor de la sinagoga — con los rollos de la Torá en Simjat Torá.", "");
GE("geshem", "Guéshem|Tefilat Guéshem", "GUE-shem", "El rezo por la lluvia, que se dice en Sheminí Atzéret.", "");
GE("chanukah", "Janucá", "ja-nu-KÁ", "La Fiesta de las Luces, de ocho días, desde el 25 de Kislev, que recuerda a los macabeos y al aceite que duró ocho días.", "Cada noche se agrega una luz — un recordatorio de que un poco de luz aleja mucha oscuridad.");
GE("chanukiah", "janukiá|menorá", "ja-nu-ki-Á", "La lámpara de Janucá — ocho luces más una luz ayudante. (La menorá, estrictamente, es la lámpara de siete brazos del Templo.)", "");
GE("shamash", "shamash", "sha-MASH", "La vela «ayudante» con la que se encienden las demás luces de Janucá. (También: el encargado de una sinagoga.)", "");
GE("sufganiyot", "sufganiot|sufganiá", "suf-ga-ni-OT", "Donas rellenas de mermelada, que se comen en Janucá por su aceite.", "");
GE("latkes", "latkes|latke", "LAT-kes", "Tortitas de papa fritas, que se comen en Janucá.", "");
GE("dreidel", "dreidel|sevivón", "DREI-del", "Un trompo de cuatro caras para Janucá, con las letras נ ג ה ש — «un gran milagro ocurrió allí» (en Israel: פ, «aquí»).", "");
GE("gelt", "guelt|Janucá guelt", "GUELT", "Dinero en ídish — monedas (o monedas de chocolate) que se dan a los chicos en Janucá.", "");
GE("asara-btevet", "Asará BeTevet|Diez de Tevet", "a-sa-RÁ be-TE-vet", "El ayuno del 10 de Tevet, cuando Babilonia empezó el sitio de Jerusalén.", "");
GE("tu-bishvat", "Tu Bishvat", "TU bish-VAT", "El Año Nuevo de los Árboles (15 de Shevat), que se celebra con frutos de la Tierra de Israel.", "Un día para prestar atención a la fruta — y a sus bendiciones.");
GE("purim", "Purim", "pu-RIM", "La fiesta del Libro de Ester (14 de Adar), que celebra que los judíos se salvaron del plan de Hamán.", "El nombre de Dios nunca aparece en la Meguilá — un recordatorio de ver los milagros escondidos en lo cotidiano.");
GE("taanit-esther", "Taanit Ester|Ayuno de Ester", "ta-a-NIT es-TER", "El ayuno del día antes de Purim, que recuerda el ayuno de Ester antes de ir a ver al rey.", "");
GE("shushan-purim", "Shushán Purim", "shu-SHÁN pu-RIM", "Purim en las ciudades amuralladas como Jerusalén, un día después (15 de Adar).", "");
GE("purim-katan", "Purim Katán", "pu-RIM ka-TÁN", "«Pequeño Purim» — el 14 de Adar I en un año bisiesto, un pequeño día festivo.", "");
GE("megillah", "Meguilá|Meguilat|Meguilat Ester", "me-gui-LÁ", "Un rollo — por lo general el Libro de Ester, que se lee en voz alta en Purim a la noche y a la mañana.", "Hay que escuchar cada palabra; tapamos el nombre de Hamán con ruido.");
GE("mishloach-manot", "Mishlóaj Manot|Shalaj Mones", "mish-LÓ-aj ma-NOT", "Un regalo de al menos dos comidas listas para comer que se manda a un amigo el día de Purim.", "Construye amistad y unidad.");
GE("matanot-laevyonim", "Matanot Laevionim", "ma-ta-NOT la-ev-io-NIM", "Regalos a al menos dos personas pobres el día de Purim.", "Maimónides dice que no hay alegría más grande que alegrar el corazón de los pobres.");
GE("seudat-purim", "Seudat Purim", "se-u-DAT pu-RIM", "La comida festiva de Purim, a la tarde.", "");
GE("machatzit-hashekel", "Majatzit Hashékel|medio shékel", "ma-ja-TZIT ha-SHE-kel", "Una donación antes de Purim que recuerda el medio shékel que cada israelita daba al Templo.", "");
GE("hamantaschen", "hamantashen|orejas de Hamán|oznei Hamán", "HA-man-ta-shen", "Galletitas triangulares rellenas que se comen en Purim.", "");
GE("pesach", "Pésaj", "PE-saj", "La fiesta de primavera de la salida de Egipto, desde el 15 de Nisán, con matzá y el Séder.", "Es el cumpleaños del pueblo judío — la noche en que pasamos de esclavos a libres.");
GE("chametz", "jametz", "ja-METZ", "Cereal leudado — pan, pastas, cerveza y similares — que no se come ni se tiene en Pésaj.", "La enseñanza jasídica ve en la masa inflada una imagen del ego.");
GE("bedikat-chametz", "Bedikat Jametz", "be-di-KAT ja-METZ", "La búsqueda de jametz a la luz de una vela la noche antes de Pésaj.", "");
GE("biur-chametz", "Biur Jametz", "bi-UR ja-METZ", "Quemar el último jametz en la mañana antes de Pésaj.", "");
GE("mechirat-chametz", "mejirat jametz|venta del jametz", "me-ji-RAT ja-METZ", "Vender tu jametz a un no judío, a través de un rabino, durante todo Pésaj.", "");
GE("taanit-bechorot", "Taanit Bejorot|Ayuno de los Primogénitos", "ta-a-NIT be-jo-ROT", "El ayuno de los primogénitos varones el día antes de Pésaj — que por lo general se termina participando de un siyum.", "");
GE("siyum", "siyum", "si-IUM", "Una celebración al terminar un tratado del Talmud u otro texto importante.", "");
GE("seder", "Séder|Sedarim", "SE-der", "«Orden» — la comida de la noche de Pésaj con matzá, vino y la Hagadá, contando la salida de Egipto.", "Está armado alrededor de las preguntas de los chicos — aprender preguntando.");
GE("haggadah", "Hagadá", "ha-ga-DÁ", "«Relato» — el libro que guía el Séder de Pésaj.", "");
GE("matzah", "matzá|matzot|matzá shemurá", "ma-TZÁ", "Pan sin levadura, que se come en Pésaj. La matzá shemurá está «cuidada» del agua desde la cosecha.", "El «pan de la aflicción» y también el pan de la libertad — no hubo tiempo de dejarlo leudar.");
GE("maror", "maror", "ma-ROR", "Hierbas amargas en el Séder, que recuerdan la amargura de la esclavitud.", "");
GE("charoset", "jaróset|jarose", "ja-RO-set", "Una pasta dulce de frutas, nueces y vino en el Séder, que recuerda la mezcla de barro de la esclavitud.", "");
GE("karpas", "karpás", "kar-PÁS", "Una verdura que se moja en agua salada al principio del Séder.", "");
GE("afikoman", "afikomán", "a-fi-ko-MÁN", "La media matzá que se esconde en el Séder y se come al final.", "");
GE("mah-nishtanah", "Ma Nishtaná", "MA nish-ta-NÁ", "«¿Por qué es diferente esta noche?» — las Cuatro Preguntas que hace el más chico en el Séder.", "");
GE("kitniyot", "kitniot", "kit-ni-OT", "Arroz, maíz, legumbres y alimentos parecidos.", "", {
  ashkenazi: "No se comen en Pésaj.",
  sefard: "No se comen en Pésaj.",
  sephardi: "La mayoría de los sefaradíes comen kitniot en Pésaj (algunas familias evitan el arroz).",
  chabad: "No se comen en Pésaj." });
GE("gebrochts", "guebrojts|sheruyá", "gue-BROJTS", "Matzá que tocó un líquido (como las bolitas de matzá).", "", {
  ashkenazi: "La mayoría de los ashkenazíes comen guebrojts.",
  sefard: "Muchos jasídicos evitan el guebrojts salvo el último día de Pésaj.",
  sephardi: "Se come guebrojts.",
  chabad: "Se evita todo Pésaj salvo el último día (fuera de Israel)." });
GE("mimouna", "Mimuna", "mi-MU-na", "Una celebración marroquí la noche en que termina Pésaj — casas abiertas, mufletas y bendiciones de éxito.", "");
GE("pesach-sheni", "Pésaj Shení", "PE-saj she-NÍ", "«Segundo Pésaj» (14 de Iyar) — una segunda oportunidad para quien no pudo traer la ofrenda de Pésaj.", "Su lección: nunca es demasiado tarde.");
GE("omer", "Ómer|Sefirat Haómer|cuenta del Ómer", "O-mer", "La cuenta de 49 días desde la segunda noche de Pésaj hasta Shavuot, día por día, cada noche con una bendición.", "Contar cada día convierte la espera en crecimiento — una cualidad a la vez.", {
  ashkenazi: "La cuenta termina «baómer» («en el Ómer»).",
  sefard: "La cuenta termina «laómer» («del Ómer»).",
  sephardi: "La cuenta termina «laómer».",
  chabad: "La cuenta termina «laómer»." });
GE("lag-baomer", "Lag Baómer", "LAG ba-O-mer", "El día 33 del Ómer — un respiro de su duelo, con fogatas, cortes de pelo y casamientos.", "Es el iortzait de Rabí Shimón bar Iojai, que pidió que fuera un día de alegría.");
GE("upsherin", "upsherin|jalaká", "UP-she-rin", "El primer corte de pelo de un nene de tres años, un hito festivo; empieza a usar kipá y tzitzit.", "Como un árbol joven cuyos frutos no se cosechan durante tres años, el pelo del chico crece hasta los tres.", {
  sephardi: "Se llama jalaká; muchos lo hacen en Merón en Lag Baómer.",
  chabad: "Se hace a los tres años, muchas veces con la primera lección del alef-bet." });
GE("shavuot", "Shavuot", "sha-vu-OT", "La fiesta de la entrega de la Torá en el Sinaí (6 de Siván), siete semanas después de Pésaj.", "Es el día de la boda entre Dios y el pueblo judío.");
GE("tikkun-leil-shavuot", "Tikún Leil Shavuot", "ti-KÚN LEIL sha-vu-OT", "Estudio de Torá toda la noche, la primera noche de Shavuot.", "Nos quedamos despiertos para mostrar nuestras ganas, no como los israelitas que se quedaron dormidos en el Sinaí.");
GE("akdamut", "Akdamut", "ak-da-MUT", "Un poema en arameo que alaba a Dios y la Torá, que se canta en Shavuot en las sinagogas ashkenazíes.", "");
GE("azharot", "Azharot", "az-ha-ROT", "Poemas que enumeran los 613 mandamientos, que los sefaradíes leen en Shavuot.", "");
GE("bikkurim", "Bikurim", "bi-ku-RIM", "Los primeros frutos que se llevaban al Templo, desde Shavuot.", "");
GE("yom-hashoah", "Yom Hashoá", "YOM ha-sho-Á", "El Día del Recuerdo del Holocausto (alrededor del 27 de Nisán).", "");
GE("shoah", "Shoá|Holocausto", "sho-Á", "El Holocausto.", "");
GE("yom-hazikaron", "Yom Hazikarón", "YOM ha-zi-ka-RÓN", "El Día del Recuerdo de Israel por los soldados caídos y las víctimas del terrorismo, el día antes de Yom Haatzmaut.", "");
GE("yom-haatzmaut", "Yom Haatzmaut", "YOM ha-atz-ma-UT", "El Día de la Independencia de Israel (alrededor del 5 de Iyar).", "");
GE("yom-yerushalayim", "Yom Yerushalayim", "YOM ie-ru-sha-LA-im", "El Día de Jerusalén (28 de Iyar), que recuerda la reunificación de la ciudad en 1967.", "");
GE("tzom-tammuz", "Shivá Asar BeTamuz|Tzom Tamuz|17 de Tamuz", "shi-VÁ a-SAR be-ta-MUZ", "El ayuno del 17 de Tamuz, cuando se abrieron brechas en las murallas de Jerusalén. Empiezan las Tres Semanas.", "");
GE("three-weeks", "Tres Semanas|Bein Hametzarim", "", "El período de duelo del 17 de Tamuz a Tishá BeAv — sin casamientos, música ni cortes de pelo.", "Recordamos lo que se perdió para poder anhelar que se reconstruya.", {
  ashkenazi: "Sin cortes de pelo ni música durante las tres semanas.",
  sephardi: "La mayoría de las restricciones empiezan recién en la semana de Tishá BeAv; muchos sefaradíes evitan la música las tres semanas." });
GE("nine-days", "Nueve Días", "", "Los primeros nueve días de Av — la parte más intensa del duelo: sin carne ni vino, salvo en Shabat.", "", {
  ashkenazi: "Sin carne ni vino desde Rosh Jódesh Av.",
  sephardi: "Muchos evitan la carne desde Rosh Jódesh Av; según la costumbre sefaradí estricta, solo en la semana de Tishá BeAv.",
  chabad: "Sin carne ni vino desde Rosh Jódesh Av, y un siyum cada día." });
GE("tisha-bav", "Tishá BeAv|Nueve de Av", "ti-SHÁ be-AV", "El 9 de Av — el ayuno de duelo por la destrucción de los dos Templos y otras tragedias.", "El día más triste del año — y sin embargo los sabios dicen que en él nacerá el Mashíaj.");
GE("eichah", "Eijá", "ei-JÁ", "El Libro de las Lamentaciones, que se lee la noche de Tishá BeAv.", "");
GE("kinot", "Kinot", "ki-NOT", "Elegías que se dicen la mañana de Tishá BeAv, sentados en el piso.", "");
GE("tu-bav", "Tu BeAv", "TU be-AV", "El 15 de Av — un día de alegría, de amor y de encuentros para formar pareja.", "");
GE("behab", "Behab", "be-HAB", "Lunes, jueves y lunes después de Pésaj y Sucot, que algunos guardan con ayuno o Selijot.", "");
GE("taanit", "Taanit|día de ayuno|tzom", "ta-a-NIT", "Un día de ayuno. Los ayunos menores van del alba a la salida de las estrellas; Yom Kipur y Tishá BeAv duran un día entero. (También es un tratado del Talmud.)", "El ayuno busca mover el corazón, no solo vaciar el estómago.");
GE("hillula", "Hilulá|hilulot", "hi-lu-LÁ", "El aniversario del fallecimiento de un tzadik, que se celebra con alegría y reuniones.", "");
GE("yud-tes-kislev", "Iud Tet Kislev|19 de Kislev", "IUD TET KIS-lev", "El 19 de Kislev — la liberación del Alter Rebe de la cárcel en 1798, el «Rosh Hashaná del jasidismo».", "");
GE("yud-shevat", "Iud Shevat|10 de Shevat", "IUD she-VAT", "El 10 de Shevat — el iortzait del Rebe anterior (1950) y el día en que el Rebe de Lubavitch asumió el liderazgo.", "");
GE("yud-beis-tammuz", "Iud Beit Tamuz|12 de Tamuz", "IUD BEIT ta-MUZ", "El 12–13 de Tamuz — la liberación del Rebe anterior de Lubavitch de la cárcel soviética en 1927.", "");
GE("gimmel-tammuz", "Guímel Tamuz|3 de Tamuz", "GUI-mel ta-MUZ", "El 3 de Tamuz — el iortzait del Rebe de Lubavitch (1994).", "");
GE("chai-elul", "Jai Elul|18 de Elul", "JAI e-LUL", "El 18 de Elul — el cumpleaños del Baal Shem Tov y del Alter Rebe.", "");

// --- Mitzvot y objetos ---------------------------------------------------------------
GE("mitzvah", "mitzvá|mitzvot", "mitz-VÁ", "Un mandamiento — y, en sentido amplio, cualquier buena acción. La tradición cuenta 613 en la Torá.", "«Mitzvá» se relaciona con «conexión»: cada una nos une a Dios.");
GE("tefillin", "tefilín", "te-fi-LÍN", "Cajitas de cuero negro con pasajes de la Torá escritos a mano, que se atan al brazo y a la cabeza en el rezo de la mañana de los días de semana.", "Atan la mente, el corazón y la mano al servicio de Dios — un compromiso físico de cada día.", {
  ashkenazi: "La correa se enrolla en el brazo en sentido contrario a las agujas del reloj (hacia afuera).",
  sephardi: "La correa se enrolla en el brazo en el sentido de las agujas del reloj (hacia adentro).",
  chabad: "Se enrolla hacia afuera; muchos se ponen también los tefilín de «Rabenu Tam» después del rezo." });
GE("rabbeinu-tam", "Rabenu Tam", "ra-BE-nu TAM", "Un sabio francés del siglo XII, nieto de Rashi. Los «tefilín de Rabenu Tam» tienen los mismos pasajes en otro orden.", "");
GE("tallit", "talit|talitot", "ta-LIT", "Un manto de rezo con tzitzit en sus cuatro esquinas, que se usa en el rezo de la mañana.", "Envolverse en él es como envolverse en los mandamientos de Dios.", {
  ashkenazi: "Muchos ashkenazíes usan talit solo después de casarse.",
  sephardi: "Se usa desde el bar mitzvá.",
  chabad: "Se usa después de casarse." });
GE("tallit-katan", "talit katán|arbá kanfot", "ta-LIT ka-TÁN", "Una prenda chica de cuatro esquinas con tzitzit, que se usa todo el día debajo (o encima) de la camisa.", "");
GE("tzitzit", "tzitzit", "tzi-TZIT", "Flecos anudados en las esquinas de una prenda de cuatro esquinas.", "«Los verán y recordarán todos los mandamientos» — un recordatorio que se lleva puesto.");
GE("kippah", "kipá|kipot|yarmulke", "ki-PÁ", "Un solideo. En ídish: yarmulke.", "Una señal de respeto — siempre hay Alguien por encima de nosotros.");
GE("mezuzah", "mezuzá|mezuzot", "me-zu-ZÁ", "Un pergamino escrito a mano con el Shemá, que se fija en el marco derecho de las puertas de una casa judía.", "Marca la casa como un hogar judío y es una señal de la protección de Dios.");
GE("sofer", "sofer|soferim", "so-FER", "Un escriba preparado para escribir a mano rollos de la Torá, tefilín y mezuzot.", "");
GE("tzedakah", "tzedaká", "tze-da-KÁ", "Dar a quien lo necesita. La palabra viene de «tzédek» — justicia.", "En el pensamiento judío, dar no es caridad sino hacer lo correcto.");
GE("pushke", "pushke|alcancía de tzedaká", "PUSH-ke", "En ídish, una alcancía de tzedaká que se tiene en casa.", "Poner una moneda antes de encender las velas es una costumbre muy querida.");
GE("maaser", "maaser", "ma-a-SER", "Un diezmo — dar el diez por ciento de tus ingresos a tzedaká.", "");
GE("gemach", "guemaj|guemajim", "gue-MAJ", "Un fondo de préstamos sin interés o un lugar que presta de todo — dinero, vajilla, vestidos de novia.", "");
GE("kittel", "kitel", "KI-tel", "Una túnica blanca simple que se usa en Yom Kipur, en el Séder (algunos) y en la boda, el novio.", "");
GE("tzniut", "tzniut", "tz-ni-UT", "Recato — en la ropa, en el habla y en la conducta.", "Se trata de dignidad: quién eres importa más que cómo te ves.");
GE("sheitel", "sheitel|tijel", "SHEI-tel", "El sheitel es una peluca; el tijel, un pañuelo — que usan muchas mujeres casadas para cubrir su pelo.", "");
GE("peyot", "peot|peyot", "pe-OT", "Patillas — el pelo de las sienes que no se corta.", "");
GE("shaatnez", "shaatnez|shatnez", "shaat-NEZ", "Una mezcla de lana y lino en una misma prenda, que la Torá prohíbe.", "");
GE("mikveh", "mikve|mikvá|mikvaot", "mik-VÉ", "Una pileta de agua natural para la inmersión ritual — para las mujeres casadas cada mes, para la conversión y para la vajilla nueva.", "El agua marca un nuevo comienzo — una especie de renacer.");
GE("tevilah", "tevilá", "te-vi-LÁ", "Inmersión en una mikve.", "");
GE("tevilat-kelim", "tevilat kelim", "te-vi-LAT ke-LIM", "Sumergir la vajilla nueva de metal o vidrio en una mikve antes de usarla por primera vez.", "");
GE("genizah", "guenizá", "gue-ni-ZÁ", "Un lugar donde se guardan los libros y objetos sagrados gastados hasta que se entierran.", "");
GE("hechsher", "hejsher|hashgajá", "hej-SHER", "Un sello de certificación kasher en el envase de los alimentos.", "");

// --- Comida y kashrut ---------------------------------------------------------------
GE("kashrut", "kashrut|kasher|kosher", "kash-RUT", "Las leyes judías de la alimentación. «Kasher» significa apto — para la comida y también para los objetos rituales.", "Hasta comer se vuelve un acto consciente y santo.");
GE("fleishig", "fleishig|basarí", "FLEI-shig", "«De carne» en ídish — la comida de carne y la vajilla que se usa para ella.", "");
GE("milchig", "miljig|jalaví", "MIL-jig", "«De leche» en ídish — la comida láctea y su vajilla, separadas de la carne.", "");
GE("pareve", "parve", "PAR-ve", "Ni de carne ni de leche — como el pescado, los huevos, las frutas y las verduras.", "");
GE("shochet", "shojet|shejitá", "SHO-jet", "Un matarife ritual, preparado para hacer kasher la carne (shejitá).", "");
GE("pat-yisrael", "pat Israel|pat Yisrael", "PAT is-ra-EL", "Pan horneado con participación de un judío; algunos comen solo este, sobre todo en los Diez Días de Arrepentimiento.", "");
GE("kugel", "kugel", "KU-guel", "Un budín horneado de fideos o papas, un clásico de Shabat.", "");
GE("kreplach", "kreplaj", "KREP-laj", "Empanaditas rellenas de carne, que se comen antes de Yom Kipur, en Hoshaná Rabá y en Purim.", "");
GE("lekach", "lekaj", "LE-kaj", "Torta de miel en ídish — pedirla (y darla) antes de Yom Kipur es una costumbre de Jabad.", "");
GE("tzimmes", "tzimes", "TZI-mes", "Un guiso dulce de zanahorias para Rosh Hashaná.", "");
GE("maamoul", "maamul", "ma-a-MUL", "Galletitas de sémola rellenas de dátiles o nueces, un clásico sefaradí de las festividades.", "");
GE("mufleta", "mufleta", "muf-LE-ta", "Una tortita fina marroquí con miel, la estrella de la Mimuna.", "");

// --- Vida y familia ------------------------------------------------------------------
GE("brit-milah", "Brit Milá|brit", "BRIT mi-LÁ", "El pacto de la circuncisión, al octavo día de un bebé varón.", "Es el ritual judío más antiguo, desde Abraham.");
GE("mohel", "mohel", "mo-HEL", "La persona preparada para hacer un brit milá.", "");
GE("pidyon-haben", "Pidión Habén", "pid-IÓN ha-BÉN", "«Rescate del primogénito» — una ceremonia para un hijo primogénito a los 31 días, con un cohén.", "");
GE("bar-mitzvah", "Bar Mitzvá|Bat Mitzvá", "BAR mitz-VÁ", "La mayoría de edad — 13 años para los varones, 12 para las mujeres — cuando el chico se vuelve responsable de las mitzvot.", "No es la fiesta lo que la hace realidad; sucede en el cumpleaños mismo.");
GE("chatan", "jatán", "ja-TÁN", "El novio.", "");
GE("kallah", "kalá", "ka-LÁ", "La novia.", "");
GE("chuppah", "jupá", "ju-PÁ", "El palio nupcial — un símbolo del nuevo hogar de la pareja.", "");
GE("ketubah", "Ketubá", "ke-tu-BÁ", "El contrato matrimonial judío, que protege a la esposa.", "");
GE("sheva-brachot", "Shevá Berajot", "she-VÁ be-ra-JOT", "Las siete bendiciones de la boda — y la semana de comidas festivas después de la boda.", "");
GE("shalom-bayit", "shalom bait", "sha-LOM BA-it", "Paz en el hogar — armonía entre los esposos y en la familia.", "Los sabios la ponen por encima de casi todo.");
GE("taharat-hamishpacha", "taharat hamishpajá|pureza familiar", "ta-ha-RAT ha-mish-pa-JÁ", "Las leyes de la pureza familiar — los esposos se separan durante y después de la menstruación, hasta que la esposa se sumerge en la mikve.", "");
GE("chinuch", "jinuj", "ji-NUJ", "Educación judía — enseñar a los chicos las mitzvot paso a paso, haciéndolas.", "");
GE("shiva", "shivá", "shi-VÁ", "Los siete días de duelo después del entierro de un familiar cercano, en casa, cuando los amigos vienen a consolar.", "Quien visita no necesita palabras ingeniosas — estar presente es el consuelo.");
GE("shloshim", "sheloshim", "she-lo-SHIM", "Los primeros treinta días de duelo.", "");
GE("yahrzeit", "iortzait|azkará", "IOR-tzait", "El aniversario anual de un fallecimiento según el calendario hebreo, que se recuerda con una vela de 24 horas, el Kadish y buenas acciones.", "");
GE("levayah", "levaiá", "le-va-IÁ", "Un funeral — «acompañar» a la persona en su último viaje.", "");
GE("mazal-tov", "Mazal Tov|Mazel Tov", "MA-zal TOV", "«¡Felicitaciones!»", "");
GE("lchaim", "Lejaim|Le Jaim", "le-JA-im", "«¡A la vida!» — el brindis judío.", "");
GE("simcha", "simjá|simjot", "sim-JÁ", "Alegría — y también un acontecimiento feliz, como una boda.", "«Es una gran mitzvá estar siempre alegre».");
GE("giyur", "guiur|guer|guerim|guioret", "gui-UR", "La conversión al judaísmo — estudiar, aceptar las mitzvot y sumergirse en una mikve ante un beit din (y la circuncisión para los hombres). Quien se convierte es un guer.", "La Torá nos ordena 36 veces amar y proteger al converso.");
GE("beit-din", "beit din", "BEIT DIN", "Un tribunal rabínico de tres jueces — para conversiones, divorcios, disputas y más.", "");
GE("kabbalat-mitzvot", "kabalat mitzvot|kabalat ol mitzvot", "ka-ba-LAT mitz-VOT", "Aceptar las mitzvot — el corazón de la conversión.", "");

// --- Ideas y valores -------------------------------------------------------------------
GE("halacha", "halajá|halájico|halájica|halájicos|halájicas|halajot", "ha-la-JÁ", "La ley judía — el «camino» práctico para andar por la vida.", "Convierte los grandes valores en pasos de cada día.");
GE("minhag", "minhag|minhaguim", "min-HAG", "Una costumbre que una comunidad guarda por generaciones — no es estrictamente ley, pero se toma en serio.", "«La costumbre de Israel es Torá» — así las familias llevan adelante su tradición.");
GE("torah", "Torá", "to-RÁ", "En sentido estricto, los Cinco Libros de Moshé; en sentido amplio, toda la enseñanza judía construida sobre ellos.", "«Torá» significa enseñanza — una guía para vivir.");
GE("oral-torah", "Torá Oral|Torá Shebealpé", "to-RÁ o-RAL", "Las enseñanzas transmitidas junto con la Torá escrita, recogidas después en la Mishná y el Talmud.", "");
GE("hashem", "Hashem", "ha-SHEM", "«El Nombre» — así se refieren los judíos a Dios al hablar cotidianamente, por respeto.", "");
GE("adonai", "Adonai|Elohim|Elokim|Adoshem|Elokenu|Elohenu", "a-do-NAI", "Nombres de Dios que se usan en el rezo. Fuera del rezo se dice «Hashem», o se cambia una letra (Elokim, Adoshem) por respeto.", "");
GE("hakadosh-baruch-hu", "Hakadosh Baruj Hu", "ha-ka-DOSH ba-RUJ HU", "«El Santo, bendito sea» — una manera de hablar de Dios.", "");
GE("shechinah", "Shejiná", "she-ji-NÁ", "La Presencia de Dios que habita en el mundo.", "");
GE("baruch-hashem", "Baruj Hashem|Beezrat Hashem|Im irtzé Hashem", "ba-RUJ ha-SHEM", "«Gracias a Dios» (Baruj Hashem), «con la ayuda de Dios» (Beezrat Hashem), «si Dios quiere» (Im irtzé Hashem).", "");
GE("teshuvah", "teshuvá", "te-shu-VÁ", "«Regreso» — el arrepentimiento: reconocer un error, lamentarlo y elegir distinto.", "Nunca es tarde; los sabios dicen que incluso convierte los errores en méritos.");
GE("chesed", "jésed|guemilut jasadim", "JE-sed", "Bondad amorosa — hacer el bien más allá de lo que se exige. Guemilut jasadim: actos de bondad.", "El mundo, dice Pirkei Avot, se sostiene sobre la Torá, el rezo y la bondad.");
GE("emunah", "emuná|bitajón", "e-mu-NÁ", "Fe en Dios; el bitajón es la confianza en que Dios nos cuida.", "");
GE("kavanah", "kavaná|kavanot", "ka-va-NÁ", "Intención — sentir lo que dices y haces en el rezo y en las mitzvot.", "Unas pocas palabras con el corazón valen más que muchas sin él.");
GE("kiddush-hashem", "Kidush Hashem|Jilul Hashem", "ki-DUSH ha-SHEM", "Kidush Hashem: comportarse de una manera que honra el nombre de Dios. Jilul Hashem: lo contrario.", "");
GE("tikkun-olam", "tikún olam", "ti-KÚN o-LAM", "«Reparar el mundo» — hacer el mundo mejor, a imagen de Dios.", "");
GE("ahavat-yisrael", "Ahavat Israel", "a-ha-VAT is-ra-EL", "Amor por cada judío.", "«Ama a tu prójimo como a ti mismo» — Rabí Akiva lo llamó una gran regla de la Torá.");
GE("derech-eretz", "dérej éretz", "DE-rej E-retz", "Buenos modales y decencia.", "«El dérej éretz viene antes que la Torá».");
GE("lashon-hara", "lashón hará|lashon hara", "la-SHÓN ha-RÁ", "«Habla mala» — decir cosas negativas sobre otros, aunque sean verdad.", "Las palabras construyen o destruyen; cuidarlas es una mitzvá de cada día.");
GE("onaat-devarim", "onaat devarim", "o-na-AT de-va-RIM", "Lastimar a alguien con palabras — burlarse, avergonzar o recordarle su pasado.", "");
GE("hachnasat-orchim", "hajnasat orjim", "haj-na-SAT or-JIM", "Recibir invitados — la mitzvá característica de Abraham.", "");
GE("bikur-cholim", "bikur jolim", "bi-KUR jo-LIM", "Visitar a los enfermos.", "El Talmud dice que cada visita quita un poco de la enfermedad.");
GE("nichum-aveilim", "nijum avelim|consolar a los deudos", "ni-JUM a-ve-LIM", "Consolar a los deudos, por lo general durante la shivá.", "");
GE("pikuach-nefesh", "pikúaj néfesh", "pi-KÚ-aj NE-fesh", "Salvar una vida — que está por encima de casi todas las demás mitzvot, incluso Shabat y Yom Kipur.", "");
GE("bal-tashchit", "bal tashjit", "BAL tash-JIT", "«No destruyas» — la mitzvá de no desperdiciar ni arruinar cosas útiles.", "");
GE("tzaar-baalei-chayim", "tzaar baalé jaim", "tza-AR ba-a-LÉ JA-im", "No causar dolor a los animales — y cuidarlos.", "");
GE("hashavat-aveidah", "hashavat avedá", "ha-sha-VAT a-ve-DÁ", "Devolver un objeto perdido a su dueño.", "");
GE("kibbud-av-vaem", "kibud av vaem", "ki-BUD AV va-EM", "Honrar a tu padre y a tu madre — uno de los Diez Mandamientos.", "");
GE("hakarat-hatov", "hakarat hatov", "ha-ka-RAT ha-TOV", "Reconocer el bien — la gratitud.", "");
GE("yirat-shamayim", "irat shamáyim|irá", "i-RAT sha-MA-yim", "Temor del cielo — vivir con la sensación de que Dios está presente.", "");
GE("yetzer-hara", "iétzer hará|iétzer hatov", "IE-tzer ha-RÁ", "La inclinación interior hacia el egoísmo (iétzer hará) y hacia el bien (iétzer hatov).", "");
GE("neshamah", "neshamá|neshamot", "ne-sha-MÁ", "El alma.", "");
GE("mussar", "Musar", "mu-SAR", "El estudio y la práctica de la ética judía y del crecimiento del carácter.", "");
GE("chassidut", "Jasidut|jasidismo", "ja-si-DUT", "La enseñanza jasídica — el camino alegre y místico fundado por el Baal Shem Tov.", "");
GE("kabbalah", "Cabalá|Kabalá|cabalista|cabalistas|cabalístico", "ka-ba-LÁ", "La mística judía — enseñanzas sobre el funcionamiento interior de Dios y el alma.", "");
GE("sefirot", "sefirot", "se-fi-ROT", "En la Cabalá, los diez atributos de Dios, como la bondad y la disciplina — que también se cuentan en el Ómer.", "");
GE("mashiach", "Mashíaj", "ma-SHÍ-aj", "El Mesías — un futuro rey de la descendencia de David que traerá la paz y reconstruirá el Templo.", "");
GE("geulah", "gueulá", "gue-u-LÁ", "La redención — la era final de paz.", "");
GE("olam-haba", "Olam Habá|Mundo Venidero", "o-LAM ha-BÁ", "El Mundo Venidero — la vida eterna del alma.", "");
GE("gan-eden", "Gan Eden|Jardín del Edén", "GAN E-den", "El Jardín del Edén — también el nombre del paraíso del alma.", "");
GE("tzaddik", "tzadik|tzadikim", "tza-DIK", "Una persona justa.", "");
GE("tumah", "tumá|tahará", "tu-MÁ", "La impureza ritual (tumá) y la pureza (tahará) — estados espirituales, no de higiene.", "");
GE("tzaraat", "tzaráat", "tza-RA-at", "Una afección bíblica de la piel, vista tradicionalmente como señal de lashón hará.", "");
GE("korban", "korbán", "kor-BÁN", "Una ofrenda en el Templo. La palabra significa «acercarse».", "");

// --- Lugares --------------------------------------------------------------------------
GE("beit-hamikdash", "Beit Hamikdash", "BEIT ha-mik-DASH", "El Templo Sagrado de Jerusalén. El Primero fue destruido en el 586 a. e. c., el Segundo en el 70 e. c.", "");
GE("mishkan", "Mishkán|Tabernáculo", "mish-KÁN", "El Santuario portátil que los israelitas construyeron en el desierto.", "");
GE("kotel", "Kotel|Muro de los Lamentos|Muro Occidental", "KO-tel", "El Muro Occidental, el muro de contención que queda del Monte del Templo.", "");
GE("yerushalayim", "Yerushalayim|Ierushaláim", "ie-ru-sha-LA-im", "Jerusalén.", "");
GE("eretz-yisrael", "Éretz Israel", "E-retz is-ra-EL", "La Tierra de Israel.", "");
GE("am-yisrael", "Am Israel|Klal Israel", "AM is-ra-EL", "El pueblo judío.", "");
GE("meron", "Merón", "me-RÓN", "El pueblo de la Galilea donde está enterrado Rabí Shimón bar Iojai, repleto en Lag Baómer.", "");
GE("ohel", "Ohel", "O-hel", "El lugar de descanso del Rebe de Lubavitch en Queens, Nueva York, que visitan miles de personas.", "");

// --- Personas y comunidades ------------------------------------------------------------
GE("ashkenazi", "ashkenazí|ashkenazíes|Ashkenaz", "ash-ke-NA-zí", "Judíos cuyas familias vienen de Europa Central y del Este — y sus costumbres y su nusaj.", "");
GE("sephardi", "sefaradí|sefaradíes|sefardí|sefardíes|mizrají|mizrajíes", "se-fa-ra-DÍ", "Judíos de origen español o portugués (sefaradíes) y de Medio Oriente y el Norte de África (mizrajíes), que comparten la mayoría de las costumbres.", "");
GE("sefard", "Sefard|Nusaj Sefard", "se-FARD", "El nusaj jasídico — costumbres ashkenazíes con un texto de rezo basado en el Arizal.", "");
GE("chassid", "jasid|jasídico|jasídica|jasídicos|jasídicas|jasidim", "ja-SID", "Seguidor del jasidismo, que por lo general pertenece a un grupo guiado por un Rebe.", "");
GE("chabad", "Jabad|Lubavitch", "ja-BAD", "Un movimiento jasídico conocido por acercarse a todos los judíos. Su nombre significa sabiduría, entendimiento y conocimiento.", "Las casas de Jabad en todo el mundo reciben a cada judío.");
GE("litvish", "litvish|ieshivish", "LIT-vish", "El mundo de las ieshivot no jasídicas, que sigue la tradición del Gaón de Vilna.", "");
GE("haredi", "jaredí|jaredíes", "ja-re-DÍ", "Ortodoxo estricto (jasídico o litvish).", "");
GE("rebbe", "Rebe|Rebes", "RE-be", "Un líder jasídico. En Jabad, «el Rebe» es el Rabino Menajem Mendel Schneerson (1902–1994).", "");
GE("rabbi", "rabino|rabinos|rabanit|rebetzin", "ra-BI-no", "Un maestro de Torá y guía en la ley judía. La rabanit (rebetzin) es la esposa del rabino — muchas veces también maestra.", "«Hazte de un rabino» — todos deberían tener a alguien a quien preguntar.");
GE("kohen", "cohén|cohanim|Kohen|Kohanim", "ko-HÉN", "Un sacerdote — descendiente de Aharón. Los cohanim dan la bendición sacerdotal y reciben la primera aliá.", "");
GE("levi", "Leví|levita|levitas|leviim", "le-VÍ", "Descendiente de la tribu de Leví, que servía en el Templo; los levitas reciben la segunda aliá.", "");
GE("yisrael", "Yisrael", "is-ra-EL", "Israel — el otro nombre de Iaakov, el pueblo judío y la tierra.", "");
GE("yeshiva", "ieshivá|ieshivot|kolel", "ie-shi-VÁ", "Una escuela de estudio de Torá; el kolel es una para hombres casados.", "");
GE("chavruta", "javruta", "jav-RU-ta", "Un compañero de estudio — estudiar Torá de a dos.", "");
GE("shiur", "shiur|shiurim", "shi-UR", "Una clase de Torá.", "");
GE("farbrengen", "farbrenguen", "far-BREN-guen", "Una reunión jasídica de historias, canciones, enseñanzas y lejaim.", "");
GE("baal-shem-tov", "Baal Shem Tov|Besht", "BA-al SHEM TOV", "Rabí Israel ben Eliézer (1698–1760), fundador del jasidismo, que enseñó que a Dios se lo sirve con alegría.", "");
GE("alter-rebbe", "Alter Rebe|Rabí Shneur Zalman|Baal Hatania", "AL-ter RE-be", "Rabí Shneur Zalman de Liadi (1745–1812), fundador de Jabad, autor del Tania y del Shulján Aruj Harav.", "");
GE("arizal", "Arizal|Arí|Rabí Itzjak Luria", "a-ri-ZAL", "Rabí Itzjak Luria (1534–1572), el gran cabalista de Tzfat, cuyas costumbres dan forma a la práctica sefaradí y jasídica.", "");
GE("rashi", "Rashi", "RA-shi", "Rabí Shlomó Itzjakí (1040–1105), el comentarista clásico de la Torá y el Talmud.", "La mayoría estudia la Torá con Rashi al lado.");
GE("rambam", "Rambam|Maimónides", "ram-BAM", "Rabí Moshé ben Maimón (1138–1204), filósofo, médico y autor del Mishné Torá.", "");
GE("ramban", "Ramban|Najmánides", "ram-BAN", "Rabí Moshé ben Najmán (1194–1270), comentarista de la Torá y cabalista.", "");
GE("rema", "Rema|Ramá", "re-MÁ", "Rabí Moshé Isserles (1530–1572), cuyas notas al Shulján Aruj registran la práctica ashkenazí.", "");
GE("vilna-gaon", "Gaón de Vilna|Gra|Rabí Eliahu de Vilna", "ga-ÓN de VIL-na", "Rabí Eliahu de Vilna (1720–1797), el enorme sabio lituano.", "");
GE("chafetz-chaim", "Jafetz Jaim|Jofetz Jaim", "ja-FETZ JA-im", "Rabí Israel Meir Kagan (1838–1933), autor de la Mishná Berurá y de libros sobre cuidar el habla.", "");
GE("ben-ish-chai", "Ben Ish Jai", "BEN ISH JAI", "Rabí Yosef Jaim de Bagdad (1835–1909), cuya guía de leyes y costumbres es muy querida por los sefaradíes.", "");
GE("rabbi-ovadia-yosef", "Rav Ovadia Yosef|Ovadia Yosef", "o-VAD-ia IO-sef", "Gran Rabino sefaradí de Israel (1920–2013), cuyas decisiones guían gran parte de la práctica sefaradí de hoy.", "");
GE("baba-sali", "Baba Salí", "BA-ba sa-LÍ", "Rabí Israel Abujatzeira (1889–1984), el querido tzadik marroquí.", "");
GE("rabbi-yisrael-salanter", "Rabí Israel Salanter", "is-ra-EL sa-LAN-ter", "Rabí Israel Lipkin (1810–1883), fundador del movimiento del Musar.", "");
GE("rashbi", "Rabí Shimón bar Iojai|Rashbi|bar Iojai", "RASH-bi", "Un sabio del siglo II, tradicionalmente el autor del Zóhar; su iortzait es Lag Baómer.", "");
GE("rabbi-akiva", "Rabí Akiva", "ra-BÍ a-KI-va", "Un sabio del siglo II que empezó a estudiar a los cuarenta años; 24.000 de sus alumnos murieron en el período del Ómer.", "");
GE("hillel", "Hilel", "hi-LEL", "Un sabio del siglo I conocido por su paciencia: «Lo que es odioso para ti, no se lo hagas a tu prójimo».", "");
GE("sages", "los sabios|sabios|Jazal", "ja-ZAL", "Los rabinos de la época de la Mishná y el Talmud, cuyas enseñanzas dan forma a la ley y el pensamiento judíos.", "");
GE("gaon", "Gaón|Gueonim", "ga-ÓN", "«Genio» — el título de los directores de las grandes academias de Babilonia, y de un gran sabio.", "");
GE("tish", "Tish|tish", "TISH", "«Mesa» en ídish — una reunión jasídica en la mesa del Rebe, con canciones y enseñanzas.", "");
GE("tahalucha", "Tahalujá|tahalujá", "ta-ha-lu-JÁ", "Una costumbre de Jabad de caminar a otras sinagogas en las festividades para compartir alegría y Torá.", "");
GE("shabbaton", "Shabatón|Shabatones", "sha-ba-TÓN", "Un Shabat que se pasa en grupo, con comidas, estudio y canciones.", "");
GE("yiddish", "ídish|yidish", "Í-dish", "El idioma cotidiano de los judíos ashkenazíes durante mil años — basado en el alemán, escrito con letras hebreas.", "");
GE("shalom", "shalom", "sha-LOM", "Paz — y también «hola» y «adiós».", "La paz es uno de los nombres de Dios.");
GE("chazak", "Jazak|Jazak jazak venitjazek", "ja-ZAK", "«¡Sé fuerte!» — se dice al terminar un libro de la Torá: «Sé fuerte, sé fuerte, y fortalezcámonos».", "");
GE("hatikvah", "Hatikva", "ha-tik-VÁ", "«La Esperanza» — el himno nacional de Israel.", "");
GE("machpelah", "Majpelá|Cueva de Majpelá|Mearat Hamajpelá", "maj-pe-LÁ", "La Cueva de los Patriarcas en Jevrón, donde están enterrados Abraham, Itzjak, Iaakov, Sará, Rivká y Leá.", "");
GE("avodah", "Avodá", "a-vo-DÁ", "«Servicio» — el relato del servicio del Sumo Sacerdote en el Templo en Yom Kipur, dentro del rezo de Musaf. (También: el culto en general.)", "");
GE("kriat-yam-suf", "Kriat Iam Suf|cruce del Mar Rojo", "kri-AT IAM SUF", "La partición del Mar Rojo, el séptimo día de Pésaj.", "");
GE("vayechal", "Vaiejal", "va-ie-JAL", "La lectura de la Torá de los ayunos públicos (Éxodo 32 y 34), con los Trece Atributos.", "");
GE("maggid", "Maguid", "ma-GUID", "«Relato» — la parte principal del Séder, donde se cuenta la historia. (También: un predicador itinerante.)", "");
GE("nirtzah", "Nirtzá", "nir-TZÁ", "«Aceptado» — la parte final del Séder: «¡El año que viene en Jerusalén!».", "");
GE("kol-chamira", "Kol Jamirá", "KOL ja-mi-RÁ", "La declaración en arameo que anula todo jametz que no encontraste, que se dice después de la búsqueda y después de quemarlo.", "");
GE("chof-av", "Jaf Av|20 de Av", "JAF AV", "El 20 de Av — el iortzait de Rabí Leví Itzjak Schneerson, el padre del Rebe de Lubavitch.", "");
GE("yud-alef-nissan", "Iud Alef Nisán|11 de Nisán", "IUD A-lef ni-SÁN", "El 11 de Nisán — el cumpleaños del Rebe de Lubavitch; Jabad empieza a decir su nuevo capítulo de Salmos.", "");

// --- Libros y fuentes ---------------------------------------------------------------------
GE("tanach", "Tanaj", "ta-NAJ", "La Biblia hebrea: Torá (enseñanza), Neviím (Profetas) y Ketuvim (Escritos).", "");
GE("neviim", "Neviím", "ne-vi-ÍM", "Los Profetas — la segunda parte del Tanaj.", "");
GE("ketuvim", "Ketuvim", "ke-tu-VIM", "Los Escritos — Salmos, Proverbios, las Meguilot y más.", "");
GE("chumash", "Jumash|Jumashim", "ju-MASH", "Una Torá impresa (los Cinco Libros de Moshé), por lo general con Rashi y las Haftarot.", "");
GE("tehillim", "Tehilim", "te-hi-LIM", "El Libro de los Salmos, del rey David. Decir Tehilim es el rezo al que todos recurren cuando alguien lo necesita.", "");
GE("shir-hashirim", "Shir Hashirim|Cantar de los Cantares", "SHIR ha-shi-RIM", "El Cantar de los Cantares, que se lee en Pésaj y, muchos, los viernes a la tarde.", "");
GE("kohelet", "Kohélet", "ko-HE-let", "El Eclesiastés, que se lee en Sucot.", "");
GE("mishnah", "Mishná|Mishnaiot", "mish-NÁ", "El primer código escrito de la Torá Oral, compilado alrededor del año 200 e. c. por Rabí Iehudá Hanasí.", "");
GE("talmud", "Talmud|Guemará|talmúdico", "tal-MUD", "La gran recopilación de debates rabínicos sobre la ley y las enseñanzas judías, construida alrededor de la Mishná y terminada alrededor del 500 e. c.", "");
GE("midrash", "Midrash|Midrashim", "mid-RASH", "Relatos e interpretaciones rabínicas que completan y explican la Biblia.", "");
GE("zohar", "Zóhar", "ZO-har", "El libro central de la Cabalá.", "");
GE("tanya", "Tania", "TAN-ia", "El libro fundamental del pensamiento de Jabad, del Alter Rebe, sobre las luchas diarias del alma.", "");
GE("chitas", "Jitat", "ji-TAT", "El estudio diario de Jabad de Jumash, Tehilim y Tania.", "");
GE("daf-yomi", "Daf Yomi", "DAF IO-mi", "Estudiar una página de Talmud por día, terminándolo todo en unos siete años y medio.", "");
GE("mishneh-torah", "Mishné Torá", "mish-NÉ to-RÁ", "El código completo de la ley judía de Maimónides.", "");
GE("shulchan-aruch", "Shulján Aruj|Shulján Aruj Harav", "shul-JÁN a-RUJ", "El código clásico de la ley judía del Rabí Yosef Karo (1565) — con las notas del Rema para los ashkenazíes.", "");
GE("orach-chaim", "Óraj Jaim", "O-raj JA-im", "La sección del Shulján Aruj sobre la vida diaria, el rezo, Shabat y las festividades.", "");
GE("yoreh-deah", "Ioré Deá", "io-RÉ de-Á", "La sección del Shulján Aruj sobre kashrut, duelo, tzedaká y más.", "");
GE("even-haezer", "Even Haézer", "E-ven ha-E-zer", "La sección del Shulján Aruj sobre el matrimonio.", "");
GE("choshen-mishpat", "Jóshen Mishpat", "JO-shen mish-PAT", "La sección del Shulján Aruj sobre el dinero y la justicia.", "");
GE("mishnah-berurah", "Mishná Berurá", "mish-NÁ be-ru-RÁ", "El comentario del Jafetz Jaim sobre Óraj Jaim — la guía principal de la práctica ashkenazí diaria.", "");
GE("kitzur", "Kitzur Shulján Aruj|Kitzur", "KI-tzur", "Un resumen corto y popular de la ley judía diaria.", "");
GE("pirkei-avot", "Pirkei Avot|Avot|Ética de los Padres", "pir-KEI a-VOT", "«Ética de los Padres» — el libro de sabiduría de la Mishná, que se estudia los sábados a la tarde en verano.", "");
GE("hilchot", "Hiljot", "hil-JOT", "«Leyes de…» — así se titulan las secciones de los libros de leyes.", "");
GE("sefer", "séfer|sefarim", "SE-fer", "Un libro, sobre todo un libro sagrado.", "");
GE("parsha", "parashá|parashat|parashiot|perashá", "pa-ra-SHÁ", "La porción semanal de la Torá — la Torá está dividida en 54, y se lee una (a veces dos) cada Shabat.", "");
GE("shnayim-mikra", "Shenáim Mikrá|Shenáim Mikrá Veejad Targum", "she-NA-im mik-RÁ", "Leer la porción de la semana dos veces en hebreo y una en traducción antes de Shabat.", "");
GE("targum", "Targum|Onkelos", "tar-GUM", "La antigua traducción aramea de la Torá.", "");

// Tratados del Talmud que se citan en las fuentes
[
  ["berakhot", "Berajot", "las bendiciones y el rezo"],
  ["eruvin", "Eruvín", "el eruv y los límites de Shabat"],
  ["pesachim", "Pesajim", "Pésaj"],
  ["yoma", "Yomá", "Yom Kipur"],
  ["chagigah", "Jaguigá", "la peregrinación de las festividades"],
  ["yevamot", "Yevamot", "el matrimonio levirático"],
  ["ketubot", "Ketubot", "los contratos matrimoniales"],
  ["nedarim", "Nedarim", "los votos"],
  ["sotah", "Sotá", "la esposa sospechada, y mucho más"],
  ["gittin", "Guitín", "el divorcio"],
  ["kiddushin", "Kidushín", "el compromiso matrimonial"],
  ["bava-kamma", "Babá Kamá|Bava Kamá", "los daños"],
  ["bava-metzia", "Babá Metziá|Bava Metziá", "los objetos perdidos, los préstamos y el trabajo"],
  ["bava-batra", "Babá Batrá|Bava Batrá", "la propiedad y los vecinos"],
  ["sanhedrin", "Sanhedrín", "los tribunales — lleva el nombre de la antigua corte suprema"],
  ["makkot", "Makot", "los castigos"],
  ["avodah-zarah", "Avodá Zará", "la idolatría"],
  ["horayot", "Horaiot", "las decisiones equivocadas"],
  ["menachot", "Menajot", "las ofrendas de harina — y el tzitzit y los tefilín"],
  ["chullin", "Julín", "la faena kasher y la carne con leche"],
  ["arakhin", "Arajín", "las promesas al Templo"]
].forEach(([id, t, about]) => GE(id, t, "", `Un tratado (volumen) del Talmud sobre ${about}.`, ""));

// Parashiot — solo con las mayúsculas exactas, como en inglés
[
  ["bereshit", "Bereshit", "«En el principio» — la Creación, Adán y Eva, Caín y Abel (Génesis 1–6:8). También es el nombre hebreo del Génesis."],
  ["noach", "Noaj", "«Noé» — el Diluvio, el arco iris y la Torre de Babel (Génesis 6:9–11)."],
  ["lech-lecha", "Lej Lejá", "«Vete» — Abraham deja su casa hacia la Tierra Prometida (Génesis 12–17)."],
  ["vayera", "Vaierá", "«Y se apareció» — los invitados de Abraham, Sodoma, el nacimiento de Itzjak y la Akedá (Génesis 18–22)."],
  ["chayei-sarah", "Jaiei Sará", "«La vida de Sará» — el entierro de Sará, y Rivká elegida para Itzjak (Génesis 23–25:18)."],
  ["toldot", "Toldot", "«Generaciones» — Iaakov y Esav, y la bendición robada (Génesis 25:19–28:9)."],
  ["vayetzei", "Vaietzé", "«Y salió» — la escalera de Iaakov, Rajel y Leá (Génesis 28:10–32:3)."],
  ["vayishlach", "Vaishlaj", "«Y envió» — Iaakov lucha con el ángel y se encuentra con Esav (Génesis 32:4–36)."],
  ["vayeshev", "Vaieshev", "«Y se estableció» — los sueños de Yosef y su venta a Egipto (Génesis 37–40)."],
  ["miketz", "Miketz", "«Al final» — los sueños del Faraón y el ascenso de Yosef (Génesis 41–44:17)."],
  ["vayigash", "Vaigash", "«Y se acercó» — Yosef se revela a sus hermanos (Génesis 44:18–47:27)."],
  ["vayechi", "Vaiejí", "«Y vivió» — Iaakov bendice a sus hijos y fallece (Génesis 47:28–50)."],
  ["shemot", "Shemot", "«Nombres» — la esclavitud en Egipto, Moshé y la zarza ardiente (Éxodo 1–6:1). También es el nombre hebreo del Éxodo."],
  ["vaera", "Vaerá", "«Y me aparecí» — las primeras siete plagas (Éxodo 6:2–9)."],
  ["bo", "Bo", "«Ven» — las últimas plagas y el primer Pésaj (Éxodo 10–13:16)."],
  ["beshalach", "Beshalaj", "«Cuando envió» — la partición del Mar y el Cántico del Mar (Éxodo 13:17–17)."],
  ["yitro", "Itró", "«Itró» — los Diez Mandamientos en el Sinaí (Éxodo 18–20)."],
  ["mishpatim", "Mishpatim", "«Leyes» — las leyes civiles y la justicia (Éxodo 21–24)."],
  ["terumah", "Terumá", "«Ofrenda» — las instrucciones para construir el Mishkán (Éxodo 25–27:19)."],
  ["tetzaveh", "Tetzavé", "«Ordenarás» — las vestimentas de los sacerdotes (Éxodo 27:20–30:10)."],
  ["ki-tisa", "Ki Tisá", "«Cuando hagas el censo» — el Becerro de Oro (Éxodo 30:11–34)."],
  ["vayakhel", "Vaiakhel", "«Y reunió» — la construcción del Mishkán (Éxodo 35–38:20)."],
  ["pekudei", "Pekudei", "«Cuentas» — se termina el Mishkán (Éxodo 38:21–40)."],
  ["vayikra", "Vaikrá", "«Y llamó» — las ofrendas (Levítico 1–5). También es el nombre hebreo del Levítico."],
  ["tzav", "Tzav", "«Ordena» — el servicio de los sacerdotes (Levítico 6–8)."],
  ["shmini", "Sheminí", "«Octavo» — la inauguración del Mishkán y los animales kasher (Levítico 9–11)."],
  ["tazria", "Tazría", "«Cuando conciba» — el nacimiento y la tzaráat (Levítico 12–13)."],
  ["metzora", "Metzorá", "«La persona con tzaráat» — la purificación (Levítico 14–15)."],
  ["achrei-mot", "Ajarei Mot", "«Después de la muerte» — el servicio de Yom Kipur (Levítico 16–18)."],
  ["kedoshim", "Kedoshim", "«Santos» — «ama a tu prójimo como a ti mismo» (Levítico 19–20)."],
  ["emor", "Emor", "«Di» — los sacerdotes y las festividades (Levítico 21–24)."],
  ["behar", "Behar", "«En el monte» — la Shemitá y el Iovel (Levítico 25–26:2)."],
  ["bechukotai", "Bejukotai", "«En Mis leyes» — bendiciones y advertencias (Levítico 26:3–27)."],
  ["bamidbar", "Bamidbar", "«En el desierto» — el censo de las tribus (Números 1–4:20). También es el nombre hebreo de Números."],
  ["nasso", "Nasó", "«Levanta» — la bendición sacerdotal (Números 4:21–7)."],
  ["behaalotcha", "Behaalotejá", "«Cuando enciendas» — la menorá, el maná y las quejas (Números 8–12)."],
  ["shelach", "Shelaj", "«Envía» — los espías, y el tzitzit (Números 13–15)."],
  ["korach", "Kóraj", "«Kóraj» — la rebelión de un levita contra Moshé (Números 16–18)."],
  ["chukat", "Jukat", "«Ley» — la vaca roja, el pozo de Miriam, el fallecimiento de Aharón (Números 19–22:1)."],
  ["balak", "Balak", "«Balak» — el profeta Bilam, enviado a maldecir a Israel, termina bendiciéndolo (Números 22:2–25:9)."],
  ["pinchas", "Pinjás", "«Pinjás» — las hijas de Tzelofjad y las ofrendas de las festividades (Números 25:10–30:1)."],
  ["matot", "Matot", "«Tribus» — los votos, y las tribus al este del Jordán (Números 30:2–32)."],
  ["masei", "Masei", "«Viajes» — las 42 paradas en el desierto (Números 33–36)."],
  ["devarim", "Devarim", "«Palabras» — empiezan los discursos de despedida de Moshé (Deuteronomio 1–3:22). También es el nombre hebreo del Deuteronomio."],
  ["vaetchanan", "Vaetjanán", "«Y supliqué» — el Shemá y otra vez los Diez Mandamientos (Deuteronomio 3:23–7:11)."],
  ["eikev", "Ekev", "«Porque» — el segundo párrafo del Shemá, y la Bendición de después de las comidas (Deuteronomio 7:12–11:25)."],
  ["reeh", "Reé", "«Mira» — la bendición y la maldición, la kashrut y las festividades (Deuteronomio 11:26–16:17)."],
  ["shoftim", "Shoftim", "«Jueces» — la justicia, los reyes y los profetas (Deuteronomio 16:18–21:9)."],
  ["ki-teitzei", "Ki Tetzé", "«Cuando salgas» — 74 mandamientos de la vida diaria (Deuteronomio 21:10–25)."],
  ["ki-tavo", "Ki Tavó", "«Cuando entres» — los primeros frutos y las bendiciones (Deuteronomio 26–29:8)."],
  ["nitzavim", "Nitzavim", "«De pie» — todos están de pie en el pacto; «elige la vida» (Deuteronomio 29:9–30)."],
  ["vayeilech", "Vaielej", "«Y fue» — el último día de Moshé, y la Torá puesta por escrito (Deuteronomio 31)."],
  ["haazinu", "Haazinu", "«Escuchen» — el cántico de Moshé (Deuteronomio 32)."],
  ["vezot-haberakhah", "Vezot Haberajá", "«Y esta es la bendición» — Moshé bendice a las tribus; se lee en Simjat Torá (Deuteronomio 33–34)."]
].forEach(([id, t, def]) => GE(id, t, "", def, ""));
