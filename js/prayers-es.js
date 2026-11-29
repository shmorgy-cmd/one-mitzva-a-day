/**
 * prayers-es.js — the blessings' and prayers' words for Spanish readers
 * (daily-guide.js BLESSINGS, prayer-texts.js PRAYER_TEXTS). Loaded only in Spanish.
 *
 *   • PRAYER_WORDS_ES: the English meaning, names, labels and notes → Spanish,
 *     by exact text. A full blessing is translated as its opening + its ending.
 *   • esTranslit(): the transliteration rewritten for Spanish readers — "j" for
 *     the throaty ch/kh, the short e (sheva) written out instead of an apostrophe.
 *   • The Omer count is built in Spanish, like the English.
 *
 * The Hebrew is never changed. Like everything here, the Spanish should be
 * reviewed by a rabbi before it's widely used.
 */
var PRAYER_WORDS_ES = {
  // --- The standard opening ---------------------------------------------------------------
  "Blessed are You, Lord our God, King of the universe,": "Bendito eres Tú, Señor nuestro Dios, Rey del universo,",
  "who has made us holy with His commandments and commanded us": "que nos santificó con Sus mandamientos y nos ordenó",

  // --- Blessings (BLESSINGS): name and ending ------------------------------------------
  "Lighting the Chanukah lights": "Encender las luces de Janucá",
  "to light the Chanukah light.": "encender la luz de Janucá.",
  "For the miracles": "Por los milagros",
  "who performed miracles for our ancestors in those days, at this season.": "que hizo milagros para nuestros antepasados en aquellos días, en esta época.",
  "Shehecheyanu": "Shehejeyanu",
  "who has kept us alive, sustained us, and brought us to this season.": "que nos dio vida, nos sostuvo y nos hizo llegar a este momento.",
  "Shabbat candles": "Velas de Shabat",
  "to light the Shabbat light.": "encender la luz de Shabat.",
  "Yom Tov candles": "Velas de Yom Tov",
  "to light the festival light.": "encender la luz de la fiesta.",
  "Shabbat and Yom Tov candles": "Velas de Shabat y de Yom Tov",
  "to light the Shabbat and festival light.": "encender la luz de Shabat y de la fiesta.",
  "Yom Kippur candles": "Velas de Yom Kipur",
  "to light the Yom Kippur light.": "encender la luz de Yom Kipur.",
  "Shabbat and Yom Kippur candles": "Velas de Shabat y de Yom Kipur",
  "to light the Shabbat and Yom Kippur light.": "encender la luz de Shabat y de Yom Kipur.",
  "Sitting in the sukkah": "Sentarse en la sucá",
  "to dwell in the sukkah.": "habitar en la sucá.",
  "Taking the lulav": "Tomar el lulav",
  "concerning taking the lulav.": "sobre tomar el lulav.",
  "Hearing the shofar (said by the one blowing)": "Escuchar el shofar (la dice quien toca)",
  "to hear the sound of the shofar.": "escuchar el sonido del shofar.",
  "Reading the Megillah": "Leer la Meguilá",
  "concerning reading the Megillah.": "sobre la lectura de la Meguilá.",
  "Searching for chametz": "Buscar el jametz",
  "concerning removing chametz.": "sobre quitar el jametz.",
  "Eruv Tavshilin": "Eruv Tavshilín",
  "concerning the mitzvah of eruv.": "sobre la mitzvá del eruv.",
  "Counting the Omer": "La cuenta del Ómer",
  "concerning counting the Omer.": "sobre la cuenta del Ómer.",
  "Before Hallel": "Antes del Halel",
  "to complete the Hallel.": "completar el Halel.",
  "Washing the hands (al netilat yadayim)": "Lavarse las manos (al netilat yadáyim)",
  "concerning washing the hands.": "sobre el lavado de las manos.",
  "Putting on the tallit": "Ponerse el talit",
  "to wrap ourselves in tzitzit.": "envolvernos en el tzitzit.",
  "Putting on a tallit katan (small tallit)": "Ponerse un talit katán (talit chico)",
  "concerning the mitzvah of tzitzit.": "sobre la mitzvá del tzitzit.",
  "Hand tefillin": "Tefilín del brazo",
  "to put on tefillin.": "ponerse tefilín.",
  "Head tefillin (Ashkenazi custom)": "Tefilín de la cabeza (costumbre ashkenazí)",
  "concerning the mitzvah of tefillin.": "sobre la mitzvá de los tefilín.",
  "Putting up a mezuzah": "Poner una mezuzá",
  "to affix a mezuzah.": "fijar una mezuzá.",
  "Separating challah": "Separar jalá",
  "to separate challah.": "separar jalá.",
  "Immersing one new vessel": "Sumergir un utensilio nuevo",
  "concerning immersing a vessel.": "sobre la inmersión de un utensilio.",
  "Immersing several new vessels": "Sumergir varios utensilios nuevos",
  "concerning immersing vessels.": "sobre la inmersión de utensilios.",
  "HaMotzi — over bread": "Hamotzí — sobre el pan",
  "who brings forth bread from the earth.": "que saca el pan de la tierra.",
  "Mezonot — cake, crackers, pasta, cereal": "Mezonot — tortas, galletitas, pastas, cereales",
  "who creates the different kinds of nourishment.": "que crea las distintas clases de alimento.",
  "HaGafen — over wine or grape juice": "Haguefen — sobre el vino o el jugo de uva",
  "who creates the fruit of the vine.": "que crea el fruto de la vid.",
  "HaEtz — fruit from a tree": "Haetz — fruta de árbol",
  "who creates the fruit of the tree.": "que crea el fruto del árbol.",
  "HaAdamah — vegetables and fruit from the ground": "Haadamá — verduras y frutos de la tierra",
  "who creates the fruit of the ground.": "que crea el fruto de la tierra.",
  "Shehakol — everything else (drinks, meat, eggs, sweets)": "Shehakol — todo lo demás (bebidas, carne, huevos, golosinas)",
  "by whose word everything came to be.": "por cuya palabra todo existe.",
  "Borei Nefashot — after most foods and drinks": "Boré Nefashot — después de la mayoría de las comidas y bebidas",
  "who creates many living beings and what they lack, for all that You created to keep every living thing alive. Blessed is the Life of the worlds.": "que crea muchos seres vivos y lo que les falta, por todo lo que creaste para mantener con vida a todo ser viviente. Bendito sea la Vida de los mundos.",
  "Over spices (mixed, as at Havdalah)": "Sobre especias (mezcladas, como en la Havdalá)",
  "who creates the different kinds of spices.": "que crea las distintas clases de especias.",
  "Over fragrant wood or bark (like cinnamon or cedar)": "Sobre maderas o cortezas aromáticas (como la canela o el cedro)",
  "who creates fragrant trees.": "que crea árboles aromáticos.",
  "Over fragrant herbs and plants (like mint or rosemary)": "Sobre hierbas y plantas aromáticas (como la menta o el romero)",
  "who creates fragrant herbs.": "que crea hierbas aromáticas.",
  "Over a fragrant fruit (like an etrog or a fresh lemon)": "Sobre una fruta aromática (como un etrog o un limón fresco)",
  "who gives a good fragrance to fruits.": "que da buen aroma a las frutas.",
  "Over the flame": "Sobre la llama",
  "who creates the lights of fire.": "que crea las luces del fuego.",
  "Good news shared with others": "Buenas noticias compartidas con otros",
  "who is good and does good.": "que es bueno y hace el bien.",
  "Painful news, or hearing of a death": "Noticias dolorosas, o al enterarse de una muerte",
  "the true Judge.": "el Juez verdadero.",
  "Lightning, great mountains, a vast desert, a sunrise over the sea": "Relámpagos, grandes montañas, un desierto inmenso, un amanecer sobre el mar",
  "who makes the work of creation.": "que hace la obra de la creación.",
  "Thunder": "Trueno",
  "whose strength and might fill the world.": "cuya fuerza y poder llenan el mundo.",
  "A rainbow": "Un arco iris",
  "who remembers the covenant, is faithful to His covenant and keeps His word.": "que recuerda el pacto, es fiel a Su pacto y cumple Su palabra.",
  "Seeing the ocean (after 30 days or more)": "Al ver el mar (después de 30 días o más)",
  "who made the great sea.": "que hizo el gran mar.",
  "Fruit trees in bloom (once a year, in spring)": "Árboles frutales en flor (una vez al año, en primavera)",
  "who left nothing lacking in His world, and created in it good creatures and good trees for people to enjoy.": "que no dejó que le faltara nada a Su mundo, y creó en él buenas criaturas y buenos árboles para que las personas los disfruten.",

  // --- Chanukah ------------------------------------------------------------------------------
  "HaNerot Halalu (after lighting)": "Hanerot Halalu (después de encender)",
  "We light these lights for the miracles and the wonders, for the rescues and the battles that You performed for our ancestors in those days at this season, through Your holy priests. Throughout the eight days of Chanukah these lights are holy. We may not use them for anything — only look at them — so that we give thanks and praise to Your great name for Your miracles, Your wonders and Your rescues.": "Encendemos estas luces por los milagros y las maravillas, por las salvaciones y las batallas que hiciste para nuestros antepasados en aquellos días, en esta época, por medio de Tus santos sacerdotes. Durante los ocho días de Janucá estas luces son sagradas. No podemos usarlas para nada — solo mirarlas — para agradecer y alabar Tu gran nombre por Tus milagros, Tus maravillas y Tus salvaciones.",
  "Ma'oz Tzur (first verse)": "Maoz Tzur (primera estrofa)",
  "The song has six verses — the siddur has the rest.": "La canción tiene seis estrofas — el resto está en el sidur.",
  "Mighty Rock of my salvation, it is right to praise You. Restore my house of prayer, and there we will bring an offering of thanks. When You have silenced the barking enemy, then I will finish, with song and psalm, the dedication of the altar.": "Roca poderosa de mi salvación, es justo alabarte. Restaura mi casa de oración, y allí traeremos una ofrenda de agradecimiento. Cuando hayas silenciado al enemigo que ladra, entonces terminaré, con canto y salmo, la inauguración del altar."
};

/** The transliteration rewritten for Spanish readers (the Hebrew stays as it is). */
function esTranslit(tr) {
  if (!tr) return tr;
  let s = String(tr);
  // The standard opening, the way the Spanish app writes it.
  s = s.replace(/Baruch atah Adonai, Eloheinu melech ha'olam/g, "Baruj Atá Adonai, Elohenu Mélej haolam");
  // ch / kh → j ("Baruch" → "Baruj", "chag" → "jag"); keep "sh".
  s = s.replace(/Ch/g, "J").replace(/ch/g, "j").replace(/Kh/g, "J").replace(/kh/g, "j");
  // An apostrophe between consonants is a short e (sheva): l'hadlik → lehadlik.
  s = s.replace(/([b-df-hj-np-tv-zB-DF-HJ-NP-TV-Z])['’](\w)/g, "$1e$2"); // l'olam → leolam too
  // Any other apostrophe just separates vowels: ha'olam → haolam.
  s = s.replace(/(\w)['’](\w)/g, "$1$2");
  return s;
}

Object.assign(PRAYER_WORDS_ES, {
  // --- Al Hanisim ------------------------------------------------------------------------------
  "Al HaNissim (Chanukah)": "Al Hanisim (Janucá)",
  "Said in the Amidah, in Modim, and in Grace After Meals. Wording differs slightly between siddurim.": "Se dice en la Amidá, en Modim, y en la Bendición de después de las comidas. Las palabras varían un poco entre sidurim.",
  "For the miracles, the redemption, the mighty acts, the rescues and the battles that You performed for our ancestors in those days, at this season.": "Por los milagros, la redención, los hechos poderosos, las salvaciones y las batallas que hiciste para nuestros antepasados en aquellos días, en esta época.",
  "In the days of Mattathias son of Yochanan, the High Priest, the Hasmonean, and his sons, the wicked Greek kingdom rose up against Your people Israel to make them forget Your Torah and turn them away from the laws You desire. But You, in Your great compassion, stood by them in their time of trouble. You took up their cause, judged their case and avenged them. You handed the strong to the weak, the many to the few, the impure to the pure, the wicked to the righteous, and the arrogant to those who study Your Torah. You made Your name great and holy in Your world, and for Your people Israel You brought a great rescue and redemption, as on this very day. Then Your children came into the inner room of Your House, cleared Your Temple, purified Your holy place, lit lights in Your holy courtyards, and set these eight days of Chanukah for giving thanks and praise to Your great name.": "En los días de Matitiahu hijo de Iojanán, el Sumo Sacerdote, el jashmonai, y de sus hijos, el malvado reino griego se levantó contra Tu pueblo Israel para hacerle olvidar Tu Torá y apartarlo de las leyes que Tú deseas. Pero Tú, en Tu gran misericordia, estuviste a su lado en su tiempo de angustia. Defendiste su causa, juzgaste su pleito y los vengaste. Entregaste a los fuertes en manos de los débiles, a los muchos en manos de los pocos, a los impuros en manos de los puros, a los malvados en manos de los justos, y a los arrogantes en manos de quienes estudian Tu Torá. Hiciste grande y santo Tu nombre en Tu mundo, y para Tu pueblo Israel trajiste una gran salvación y redención, como en este mismo día. Entonces Tus hijos entraron en el recinto interior de Tu Casa, despejaron Tu Templo, purificaron Tu santuario, encendieron luces en Tus atrios santos, y fijaron estos ocho días de Janucá para agradecer y alabar Tu gran nombre.",
  "Al HaNissim (Purim)": "Al Hanisim (Purim)",
  "In the days of Mordechai and Esther, in Shushan the capital, when the wicked Haman rose up against them, he tried to destroy, kill and wipe out all the Jews, young and old, children and women, on one day — the thirteenth of the twelfth month, the month of Adar — and to take their belongings as plunder. But You, in Your great compassion, ruined his plan, upset his scheme and turned his own deeds back on his head, and they hanged him and his sons on the gallows.": "En los días de Mordejai y Ester, en Shushán la capital, cuando el malvado Hamán se levantó contra ellos, quiso destruir, matar y exterminar a todos los judíos, jóvenes y viejos, niños y mujeres, en un solo día — el trece del mes doce, el mes de Adar — y saquear sus bienes. Pero Tú, en Tu gran misericordia, deshiciste su plan, frustraste su intención e hiciste caer sus propios actos sobre su cabeza, y lo colgaron a él y a sus hijos en la horca.",

  // --- Yaalé veYavó (the day's name is filled in by a pattern below) -----------------------------
  "Ya'aleh v'Yavo": "Yaalé veYavó",
  "The words in brackets name the day (Rosh Chodesh, or the festival).": "Las palabras entre corchetes nombran el día (Rosh Jódesh, o la fiesta).",

  // --- Anenu, Atá Jonantanu, Hamavdil -------------------------------------------------------------
  "Aneinu (fast days)": "Anenu (días de ayuno)",
  "On your own, it's said in the Amidah's blessing Shema Koleinu (Ashkenazim: only at Mincha). The prayer leader says it aloud as its own blessing.": "Cuando se reza solo, se dice en la berajá Shemá Kolenu de la Amidá (los ashkenazíes: solo en Minjá). El jazán la dice en voz alta como una berajá propia.",
  "Answer us, Lord, answer us on this day of our fast, for we are in great distress. Don't look at our wrongdoing, don't hide Your face from us, and don't ignore our plea. Please be close to our cry; let Your kindness comfort us. Answer us even before we call, as it is said: \"Before they call, I will answer; while they are still speaking, I will hear.\" For You, Lord, answer in times of trouble, and redeem and rescue in every time of trouble and distress.": "Respóndenos, Señor, respóndenos en este día de nuestro ayuno, porque estamos en gran angustia. No mires nuestra maldad, no escondas Tu rostro de nosotros y no ignores nuestra súplica. Por favor, está cerca de nuestro clamor; que Tu bondad nos consuele. Respóndenos aun antes de que llamemos, como está dicho: «Antes de que llamen, Yo responderé; mientras todavía estén hablando, Yo escucharé». Porque Tú, Señor, respondes en los tiempos de angustia, y redimes y salvas en todo tiempo de angustia y aflicción.",
  "Atah Chonantanu (Saturday night)": "Atá Jonantanu (sábado a la noche)",
  "Added to the 4th blessing of the Maariv Amidah, then the blessing continues as usual.": "Se agrega a la 4.ª berajá de la Amidá de Arvit, y luego la berajá sigue como siempre.",
  "You have graciously given us knowledge of Your Torah and taught us to keep the laws You desire. Lord our God, You have separated holy from everyday, light from darkness, Israel from the nations, and the seventh day from the six working days. Our Father, our King, let the days coming toward us begin in peace — kept from all sin, cleansed of all wrongdoing, and close to reverence for You.": "Nos diste con bondad el conocimiento de Tu Torá y nos enseñaste a cumplir las leyes que deseas. Señor nuestro Dios, separaste lo santo de lo cotidiano, la luz de la oscuridad, a Israel de los pueblos, y el séptimo día de los seis días de trabajo. Padre nuestro, Rey nuestro, que los días que vienen hacia nosotros empiecen en paz — libres de todo pecado, limpios de toda maldad, y cerca del temor a Ti.",
  "Before doing any work after Shabbat": "Antes de hacer cualquier trabajo después de Shabat",
  "Blessed is the One who separates the holy from the everyday.": "Bendito el que separa lo santo de lo cotidiano.",

  // --- Lluvia y rocío -------------------------------------------------------------------------------
  "The winter phrase (2nd blessing of the Amidah)": "La frase de invierno (2.ª berajá de la Amidá)",
  "Who makes the wind blow and the rain fall.": "Que hace soplar el viento y caer la lluvia.",
  "The summer phrase (2nd blessing of the Amidah)": "La frase de verano (2.ª berajá de la Amidá)",
  "Ashkenazim outside Israel say nothing here in the summer; Sephardim, Chabad and everyone in Israel say \"morid hatal\".": "Los ashkenazíes fuera de Israel no dicen nada aquí en verano; los sefaradíes, Jabad y todos en Israel dicen «morid hatal».",
  "Who brings down the dew.": "Que hace caer el rocío.",
  "The winter request (9th blessing of the Amidah)": "El pedido de invierno (9.ª berajá de la Amidá)",
  "Sephardim say a longer winter version of the whole blessing (\"Bareich aleinu\") instead.": "Los sefaradíes dicen en su lugar una versión de invierno más larga de toda la berajá («Barej alenu»).",
  "And give dew and rain for a blessing.": "Y da rocío y lluvia para bendición.",
  "The summer request (9th blessing of the Amidah)": "El pedido de verano (9.ª berajá de la Amidá)",
  "Sephardim say the summer version of the whole blessing (\"Bar'cheinu\") instead.": "Los sefaradíes dicen en su lugar la versión de verano de toda la berajá («Barejenu»).",
  "And give blessing.": "Y da bendición.",

  // --- Los Diez Días --------------------------------------------------------------------------------
  "The Ten Days additions": "Los agregados de los Diez Días",
  "Remember us for life, King who desires life, and write us in the book of life — for Your sake, living God.": "Recuérdanos para la vida, Rey que desea la vida, e inscríbenos en el libro de la vida — por Ti, Dios viviente.",
  "Blessing 1": "Berajá 1",
  "Who is like You, compassionate Father, who remembers His creatures for life, with compassion?": "¿Quién es como Tú, Padre misericordioso, que recuerda a Sus criaturas para la vida, con misericordia?",
  "Blessing 2": "Berajá 2",
  "Blessed are You, Lord, the holy King.": "Bendito eres Tú, Señor, el Rey santo.",
  "Blessing 3 — ending": "Berajá 3 — final",
  "Blessed are You, Lord, the King of justice.": "Bendito eres Tú, Señor, el Rey de la justicia.",
  "Blessing 11 — ending (weekdays)": "Berajá 11 — final (días de semana)",
  "And write all the children of Your covenant for a good life.": "E inscribe a todos los hijos de Tu pacto para una buena vida.",
  "Blessing 18": "Berajá 18",
  "In the book of life, blessing, peace and good livelihood, may we be remembered and written before You — we and all Your people, the House of Israel — for a good life and for peace.": "En el libro de la vida, la bendición, la paz y el buen sustento, que seamos recordados e inscriptos ante Ti — nosotros y todo Tu pueblo, la Casa de Israel — para una buena vida y para la paz.",
  "Blessing 19": "Berajá 19",

  // --- La cuenta del Ómer --------------------------------------------------------------------------
  "Shown with \"la'omer\" (לעמר); many Ashkenazim say \"ba'omer\" (בעמר). Follow your siddur.": "Se muestra con «laómer» (לעמר); muchos ashkenazíes dicen «baómer» (בעמר). Sigue tu sidur.",
  "First, the blessing": "Primero, la berajá",
  "Then the count": "Después, la cuenta",
  "Shown with \"ba'omer\" (בעמר), as in most Ashkenazi siddurim; others say \"la'omer\" (לעמר).": "Se muestra con «baómer» (בעמר), como en la mayoría de los sidurim ashkenazíes; otros dicen «laómer» (לעמר).",

  // --- Shabat ---------------------------------------------------------------------------------------
  "Lecha Dodi (the refrain)": "Lejá Dodí (el estribillo)",
  "Sung at Kabbalat Shabbat, between each of its nine verses. At the last verse everyone turns to face the door to welcome Shabbat.": "Se canta en Kabalat Shabat, entre cada una de sus nueve estrofas. En la última estrofa todos se dan vuelta hacia la puerta para recibir al Shabat.",
  "Come, my beloved, to meet the bride — let us welcome the Shabbat.": "Ven, amado mío, al encuentro de la novia — recibamos al Shabat.",
  "Shalom Aleichem": "Shalom Aleijem",
  "Sung at the table before Kiddush; many sing each verse three times.": "Se canta en la mesa antes del Kidush; muchos cantan cada estrofa tres veces.",
  "Peace be with you, ministering angels, angels of the Most High — from the King of kings, the Holy One, blessed be He.": "La paz sea con ustedes, ángeles servidores, ángeles del Altísimo — del Rey de reyes, el Santo, bendito sea.",
  "Come in peace, angels of peace…": "Vengan en paz, ángeles de paz…",
  "Bless me with peace, angels of peace…": "Bendíganme con paz, ángeles de paz…",
  "Go in peace, angels of peace…": "Váyanse en paz, ángeles de paz…",
  "Friday-night Kiddush": "Kidush del viernes a la noche",
  "Stand or sit according to your family's custom, holding a full cup of wine or grape juice. Wording differs slightly between siddurim.": "De pie o sentado según la costumbre de tu familia, sosteniendo una copa llena de vino o jugo de uva. Las palabras varían un poco entre sidurim.",
  "The sixth day. The heavens and the earth were finished, with everything in them. On the seventh day God finished the work He had done, and on the seventh day He rested from all the work He had done. God blessed the seventh day and made it holy, because on it He rested from all His work of creation.": "El sexto día. Fueron terminados los cielos y la tierra, con todo lo que hay en ellos. En el séptimo día Dios terminó la obra que había hecho, y en el séptimo día descansó de toda la obra que había hecho. Dios bendijo el séptimo día y lo santificó, porque en él descansó de toda Su obra de creación.",
  "Genesis 2:1–3": "Génesis 2:1–3",
  "With your permission: Blessed are You, Lord our God, King of the universe, who creates the fruit of the vine.": "Con su permiso: Bendito eres Tú, Señor nuestro Dios, Rey del universo, que crea el fruto de la vid.",
  "Over the wine": "Sobre el vino",
  "Blessed are You, Lord our God, King of the universe, who has made us holy with His commandments and delighted in us, and lovingly and willingly gave us His holy Shabbat as an inheritance — a reminder of the work of creation. It is the first of the holy days, a reminder of the Exodus from Egypt. For You chose us and made us holy among all peoples, and lovingly and willingly gave us Your holy Shabbat as an inheritance. Blessed are You, Lord, who makes Shabbat holy.": "Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con Sus mandamientos y se complació en nosotros, y con amor y voluntad nos dio Su santo Shabat como herencia — un recuerdo de la obra de la creación. Es el primero de los días santos, un recuerdo de la salida de Egipto. Porque Tú nos elegiste y nos santificaste entre todos los pueblos, y con amor y voluntad nos diste Tu santo Shabat como herencia. Bendito eres Tú, Señor, que santifica el Shabat.",
  "The Kiddush blessing": "La berajá del Kidush",
  "Shabbat-morning Kiddush": "Kidush de Shabat a la mañana"
});

Object.assign(PRAYER_WORDS_ES, {
  "Before lunch, over wine or grape juice. Many say more verses first — follow your siddur.": "Antes del almuerzo, sobre vino o jugo de uva. Muchos dicen antes más versículos — sigue tu sidur.",
  "The children of Israel shall keep Shabbat, making Shabbat throughout their generations an everlasting covenant. It is a sign between Me and the children of Israel forever, for in six days the Lord made the heavens and the earth, and on the seventh day He rested and was refreshed.": "Los hijos de Israel guardarán el Shabat, haciendo del Shabat un pacto eterno a través de sus generaciones. Es una señal entre Mí y los hijos de Israel para siempre, porque en seis días el Señor hizo los cielos y la tierra, y en el séptimo día descansó y reposó.",
  "Exodus 31:16–17": "Éxodo 31:16–17",
  "That is why the Lord blessed the Shabbat day and made it holy.": "Por eso el Señor bendijo el día de Shabat y lo santificó.",

  // --- Kidush de las fiestas (the festival's name is filled in by a pattern below) ----------------
  "Festival Kiddush": "Kidush de la fiesta",
  "Wording differs slightly between siddurim.": "Las palabras varían un poco entre sidurim.",
  "Tonight Shabbat ends as the festival begins, so Havdalah is woven in (\"YaKNeHaZ\"): after the Kiddush, the blessing over light (\"borei m'orei ha'eish\", over the existing candles) and Havdalah ending \"hamavdil bein kodesh l'kodesh\". Tonight is also Shabbat: the Kiddush starts with \"Vay'chulu\" and adds Shabbat words throughout — follow your siddur. Wording differs slightly between siddurim.": "Esta noche termina el Shabat cuando empieza la fiesta, así que se intercala la Havdalá («Iaknehaz»): después del Kidush, la berajá sobre la luz («boré meoré haesh», sobre las velas ya encendidas) y la Havdalá que termina «hamavdil bein kódesh lekódesh». Esta noche también es Shabat: el Kidush empieza con «Vaijulú» y agrega palabras de Shabat a lo largo del texto — sigue tu sidur. Las palabras varían un poco entre sidurim.",
  "Rosh Hashanah has its own Kiddush, ending \"m'kadeish Yisrael v'yom hazikaron\" — it's in the machzor. The blessing over wine and Shehecheyanu are the same.": "Rosh Hashaná tiene su propio Kidush, que termina «mekadesh Israel veiom hazikarón» — está en el majzor. La berajá sobre el vino y el Shehejeyanu son iguales.",
  "Tonight Shabbat ends as the festival begins, so Havdalah is woven in (\"YaKNeHaZ\"): after the Kiddush, the blessing over light (\"borei m'orei ha'eish\", over the existing candles) and Havdalah ending \"hamavdil bein kodesh l'kodesh\". Tonight is also Shabbat: the Kiddush starts with \"Vay'chulu\" and adds Shabbat words throughout — follow your siddur. Rosh Hashanah has its own Kiddush, ending \"m'kadeish Yisrael v'yom hazikaron\" — it's in the machzor. The blessing over wine and Shehecheyanu are the same.": "Esta noche termina el Shabat cuando empieza la fiesta, así que se intercala la Havdalá («Iaknehaz»): después del Kidush, la berajá sobre la luz («boré meoré haesh», sobre las velas ya encendidas) y la Havdalá que termina «hamavdil bein kódesh lekódesh». Esta noche también es Shabat: el Kidush empieza con «Vaijulú» y agrega palabras de Shabat a lo largo del texto — sigue tu sidur. Rosh Hashaná tiene su propio Kidush, que termina «mekadesh Israel veiom hazikarón» — está en el majzor. La berajá sobre el vino y el Shehejeyanu son iguales.",
  "In the sukkah": "En la sucá",

  // --- Havdalá --------------------------------------------------------------------------------------
  "Havdalah after the festival": "Havdalá después de la fiesta",
  "After a festival that ends on a weekday: just the wine and the Havdalah blessing.": "Después de una fiesta que termina en un día de semana: solo el vino y la berajá de la Havdalá.",
  "who separates holy from everyday, light from darkness, Israel from the nations, and the seventh day from the six working days. Blessed are You, Lord, who separates holy from everyday.": "que separa lo santo de lo cotidiano, la luz de la oscuridad, a Israel de los pueblos, y el séptimo día de los seis días de trabajo. Bendito eres Tú, Señor, que separa lo santo de lo cotidiano.",
  "Havdalah": "Havdalá",
  "Hold the cup in your right hand. After the last blessing, drink the wine and put out the candle in a little spilled wine. Sephardim begin with different verses.": "Sostén la copa con la mano derecha. Después de la última berajá, toma el vino y apaga la vela en un poco de vino derramado. Los sefaradíes empiezan con otros versículos.",
  "Here is God, my salvation; I will trust and not be afraid, for the Lord is my strength and my song, and He has become my salvation. With joy you will draw water from the wells of salvation. Salvation belongs to the Lord; may Your blessing be on Your people. The Lord of hosts is with us; the God of Jacob is our stronghold. Lord of hosts, happy is the one who trusts in You. Lord, save us; may the King answer us on the day we call. The Jews had light and gladness, joy and honor — so may it be for us. I will raise the cup of salvation and call on the name of the Lord.": "He aquí Dios, mi salvación; confiaré y no temeré, porque el Señor es mi fuerza y mi canto, y Él ha sido mi salvación. Con alegría sacarán agua de los manantiales de la salvación. La salvación es del Señor; que Tu bendición esté sobre Tu pueblo. El Señor de los ejércitos está con nosotros; el Dios de Iaakov es nuestro refugio. Señor de los ejércitos, feliz quien confía en Ti. Señor, sálvanos; que el Rey nos responda el día en que lo llamemos. Los judíos tuvieron luz y alegría, gozo y honra — que así sea para nosotros. Alzaré la copa de la salvación e invocaré el nombre del Señor.",
  "Opening verses": "Versículos de apertura",
  "Over the spices — then smell them": "Sobre las especias — luego huélelas",
  "Over the flame — then look at your fingernails in its light": "Sobre la llama — luego mira tus uñas a su luz",

  // --- Las berajot de la Torá ------------------------------------------------------------------------
  "The blessings when called up to the Torah (aliyah)": "Las berajot al subir a la Torá (aliá)",
  "Said by the person called up for each aliyah, before and after the reader chants that section. Your community will guide you when you're called up.": "Las dice la persona llamada en cada aliá, antes y después de que el lector cante esa sección. Tu comunidad te guiará cuando te llamen.",
  "Bless the Lord, the blessed One.": "Bendigan al Señor, el Bendito.",
  "The person called up": "La persona llamada",
  "Blessed is the Lord, the blessed One, forever and ever.": "Bendito el Señor, el Bendito, por siempre jamás.",
  "Everyone answers, then the person called up repeats": "Todos responden, y luego la persona llamada repite",
  "who chose us from all peoples and gave us His Torah. Blessed are You, Lord, who gives the Torah.": "que nos eligió de entre todos los pueblos y nos dio Su Torá. Bendito eres Tú, Señor, que da la Torá.",
  "Before the reading": "Antes de la lectura",
  "who gave us a Torah of truth and planted everlasting life within us. Blessed are You, Lord, who gives the Torah.": "que nos dio una Torá de verdad y plantó la vida eterna dentro de nosotros. Bendito eres Tú, Señor, que da la Torá.",
  "After the reading": "Después de la lectura",

  // --- Halel ------------------------------------------------------------------------------------------
  "Hallel (Psalms 113–118)": "Halel (Salmos 113–118)",
  "Said standing, right after the Shacharit Amidah. Sephardim say the blessing as \"likro et haHallel\".": "Se dice de pie, justo después de la Amidá de Shajarit. Los sefaradíes dicen la berajá como «likró et hahalel».",
  "The blessing before Hallel": "La berajá antes del Halel",
  "Half Hallel (Psalms 113–118, shortened)": "Medio Halel (Salmos 113–118, abreviado)",
  "In half Hallel, the first 11 verses of Psalms 115 and 116 are skipped. Ashkenazim and Chabad say the blessing before it; Sephardim say half Hallel without a blessing.": "En el medio Halel se saltean los primeros 11 versículos de los Salmos 115 y 116. Los ashkenazíes y Jabad dicen la berajá antes; los sefaradíes dicen el medio Halel sin berajá.",

  // --- La mañana -------------------------------------------------------------------------------------
  "Modeh Ani": "Modé Aní",
  "Said lying in bed, as soon as you wake. A woman says \"modah\" (מוֹדָה). It has no name of God, so it's said even before washing.": "Se dice acostado en la cama, apenas te despiertas. Una mujer dice «modá» (מוֹדָה). No tiene el nombre de Dios, por eso se dice incluso antes de lavarse.",
  "I thank You, living and eternal King, for You have returned my soul to me with compassion. Great is Your faithfulness.": "Te agradezco, Rey vivo y eterno, porque me devolviste el alma con misericordia. Grande es Tu fidelidad.",
  "Asher Yatzar (after using the bathroom)": "Asher Yatzar (después de ir al baño)",
  "Said after using the bathroom and washing your hands — and each morning as part of the morning blessings. Sephardim add \"afilu sha'ah achat\" (even for one hour).": "Se dice después de ir al baño y lavarse las manos — y cada mañana como parte de las berajot de la mañana. Los sefaradíes agregan «afilu shaá ajat» (aunque sea por una hora).",
  "who formed the human body with wisdom, and created in it many openings and many hollows. It is clear and known before Your throne of glory that if one of them were opened, or one of them were blocked, it would be impossible to survive and stand before You. Blessed are You, Lord, who heals all flesh and does wonders.": "que formó el cuerpo humano con sabiduría, y creó en él muchas aberturas y muchas cavidades. Es claro y sabido ante Tu trono de gloria que si una de ellas se abriera, o una de ellas se cerrara, sería imposible sobrevivir y estar de pie ante Ti. Bendito eres Tú, Señor, que sana a toda criatura y hace maravillas.",
  "Elohai Neshamah (the soul You gave me)": "Elohai Neshamá (el alma que me diste)",
  "Said right after Asher Yatzar in the morning blessings.": "Se dice justo después de Asher Yatzar en las berajot de la mañana.",
  "My God, the soul You placed in me is pure. You created it, You formed it, You breathed it into me, and You guard it within me. One day You will take it from me, and return it to me in the time to come. As long as the soul is within me, I thank You, Lord my God and God of my ancestors, Master of all creation, Lord of all souls. Blessed are You, Lord, who restores souls to lifeless bodies.": "Dios mío, el alma que pusiste en mí es pura. Tú la creaste, Tú la formaste, Tú la soplaste en mí, y Tú la cuidas dentro de mí. Un día me la quitarás, y me la devolverás en el tiempo por venir. Mientras el alma esté dentro de mí, te agradezco, Señor mi Dios y Dios de mis antepasados, Soberano de toda la creación, Señor de todas las almas. Bendito eres Tú, Señor, que devuelve las almas a los cuerpos sin vida.",
  "The Torah blessings (each morning)": "Las berajot de la Torá (cada mañana)",
  "Said once each morning, before learning any Torah. Sephardim end the first one \"al divrei Torah\".": "Se dicen una vez cada mañana, antes de estudiar Torá. Los sefaradíes terminan la primera con «al divré Torá».",
  "who has made us holy with His commandments and commanded us to engage in the words of Torah.": "que nos santificó con Sus mandamientos y nos ordenó ocuparnos de las palabras de la Torá.",
  "1": "1", "2": "2", "3": "3",
  "Lord our God, make the words of Your Torah sweet in our mouths and in the mouths of Your people, the House of Israel, so that we, our children and the children of Your people may all know Your name and learn Your Torah for its own sake. Blessed are You, Lord, who teaches Torah to His people Israel.": "Señor nuestro Dios, haz dulces las palabras de Tu Torá en nuestra boca y en la boca de Tu pueblo, la Casa de Israel, para que nosotros, nuestros hijos y los hijos de Tu pueblo conozcamos todos Tu nombre y estudiemos Tu Torá por sí misma. Bendito eres Tú, Señor, que enseña Torá a Su pueblo Israel.",
  "Birchot HaShachar — the morning blessings": "Birjot Hashajar — las berajot de la mañana",
  "Short thank-yous for waking into a new day, said each morning. Most siddurim also have three blessings about who we are, right after the first one — their wording differs for men, women and converts, so learn those with your rabbi. The order varies a little between communities.": "Agradecimientos cortos por despertar a un nuevo día, que se dicen cada mañana. La mayoría de los sidurim tienen además tres berajot sobre quiénes somos, justo después de la primera — sus palabras varían para hombres, mujeres y conversos, así que apréndelas con tu rabino. El orden varía un poco entre comunidades.",
  "who gave the rooster understanding to tell day from night.": "que le dio al gallo entendimiento para distinguir el día de la noche.",
  "who opens the eyes of the blind.": "que abre los ojos de los ciegos.",
  "who clothes the naked.": "que viste a los desnudos.",
  "who frees the bound.": "que libera a los cautivos.",
  "who raises up those bent low.": "que levanta a los encorvados.",
  "who spreads the earth over the waters.": "que extiende la tierra sobre las aguas.",
  "who has provided for all my needs.": "que me proveyó de todo lo que necesito.",
  "who makes a person's steps firm.": "que afirma los pasos de la persona.",
  "who girds Israel with strength.": "que ciñe a Israel de fuerza.",
  "who crowns Israel with glory.": "que corona a Israel de gloria.",
  "who gives strength to the weary.": "que da fuerza al cansado.",
  "who removes sleep from my eyes and slumber from my eyelids. May it be Your will, Lord our God and God of our ancestors, to make us at home in Your Torah and attach us to Your commandments. Don't bring us to sin or wrongdoing, to temptation or to shame; don't let our bad inclination rule us; keep us far from bad people and bad company. Attach us to our good inclination and to good deeds, and bend our will to serve You. Today and every day, let us find grace, kindness and compassion in Your eyes and in the eyes of all who see us, and repay us with loving kindness. Blessed are You, Lord, who gives loving kindness to His people Israel.": "que quita el sueño de mis ojos y la somnolencia de mis párpados. Sea Tu voluntad, Señor nuestro Dios y Dios de nuestros antepasados, que nos sintamos en casa en Tu Torá y nos apeguemos a Tus mandamientos. No nos lleves al pecado ni a la falta, a la tentación ni a la vergüenza; no dejes que nos domine nuestra mala inclinación; aléjanos de las malas personas y de las malas compañías. Únenos a nuestra buena inclinación y a las buenas acciones, e inclina nuestra voluntad a servirte. Hoy y cada día, que encontremos gracia, bondad y misericordia ante Tus ojos y ante los ojos de todos los que nos ven, y recompénsanos con bondad. Bendito eres Tú, Señor, que da bondad a Su pueblo Israel.",
  "The blessings for tallit and tefillin": "Las berajot del talit y los tefilín",
  "Ashkenazim say a second blessing on the head tefillin; Sephardim and Chabad say only the first. Don't talk between putting on the hand and the head tefillin. Wearing a tallit katan instead? Its blessing is \"al mitzvat tzitzit\".": "Los ashkenazíes dicen una segunda berajá sobre el tefilín de la cabeza; los sefaradíes y Jabad dicen solo la primera. No se habla entre el tefilín del brazo y el de la cabeza. ¿Usas en cambio un talit katán? Su berajá es «al mitzvat tzitzit»."
});

Object.assign(PRAYER_WORDS_ES, {
  // --- Talit y tefilín --------------------------------------------------------------------------
  "Tallit — hold it, then say this before wrapping yourself in it": "Talit — sostenlo, y di esto antes de envolverte en él",
  "Hand tefillin — once it's on the arm, before tightening": "Tefilín del brazo — una vez puesto en el brazo, antes de ajustarlo",
  "Head tefillin — before tightening (Ashkenazi custom)": "Tefilín de la cabeza — antes de ajustarlo (costumbre ashkenazí)",
  "Blessed be the name of His glorious kingdom forever and ever.": "Bendito sea el nombre de Su glorioso reino por siempre jamás.",
  "Then, quietly": "Después, en voz baja",
  "Sephardim and Chabad say one blessing (\"l'hani'ach t'filin\") for both hand and head tefillin. Don't talk between putting on the hand and the head tefillin.": "Los sefaradíes y Jabad dicen una sola berajá («lehaníaj tefilín») para el tefilín del brazo y el de la cabeza. No se habla entre el tefilín del brazo y el de la cabeza.",

  // --- El Shemá ------------------------------------------------------------------------------------
  "The Shema": "El Shemá",
  "Cover your eyes with your right hand for the first line, then say the next line quietly. The three paragraphs that follow load from Sefaria.": "Cúbrete los ojos con la mano derecha para la primera línea, y luego di la línea siguiente en voz baja. Los tres párrafos que siguen se cargan desde Sefaria.",
  "Couldn't load the paragraphs right now — they're Deuteronomy 6:5–9, 11:13–21 and Numbers 15:37–41, in any siddur.": "No se pudieron cargar los párrafos ahora — son Deuteronomio 6:5–9, 11:13–21 y Números 15:37–41, en cualquier sidur.",
  "V'ahavta — Deuteronomy 6:5–9": "Veahavtá — Deuteronomio 6:5–9",
  "V'hayah — Deuteronomy 11:13–21": "Vehayá — Deuteronomio 11:13–21",
  "Vayomer — Numbers 15:37–41": "Vaiómer — Números 15:37–41",
  "Hear, Israel: the Lord is our God, the Lord is One.": "Escucha, Israel: el Señor es nuestro Dios, el Señor es Uno.",
  "Quietly": "En voz baja",
  "The Shema before sleep": "El Shemá antes de dormir",
  "Many first say a short prayer forgiving anyone who hurt them that day. Customs differ on whether Hamapil comes first or last, right before sleep. The siddur has the full bedtime Shema.": "Muchos dicen primero un rezo corto perdonando a quien los lastimó ese día. Las costumbres varían sobre si Hamapil va primero o al final, justo antes de dormir. El sidur tiene el Shemá completo de antes de dormir.",
  "who lays the bonds of sleep on my eyes and slumber on my eyelids. May it be Your will, Lord my God and God of my ancestors, to let me lie down in peace and rise up in peace. Let no troubling thoughts, bad dreams or bad imaginings disturb me; may my bed be whole before You. Give light to my eyes, so I don't sleep the sleep of death, for You give light to the pupil of the eye. Blessed are You, Lord, who gives light to the whole world in His glory.": "que hace caer las ataduras del sueño sobre mis ojos y la somnolencia sobre mis párpados. Sea Tu voluntad, Señor mi Dios y Dios de mis antepasados, que me acueste en paz y me levante en paz. Que no me perturben pensamientos inquietantes, malos sueños ni malas imaginaciones; que mi lecho sea íntegro ante Ti. Ilumina mis ojos, para que no duerma el sueño de la muerte, porque Tú das luz a la pupila del ojo. Bendito eres Tú, Señor, que ilumina al mundo entero con Su gloria.",
  "Hamapil": "Hamapil",

  // --- Después de comer -------------------------------------------------------------------------------
  "Al HaMichyah (after cake, crackers or pasta)": "Al Hamijiá (después de tortas, galletitas o pastas)",
  "This is the version after grain foods. After wine, or after grapes, figs, pomegranates, olives or dates, a few words change — and on Shabbat, Rosh Chodesh and festivals a line is added. A siddur or bencher shows every version.": "Esta es la versión después de los alimentos de cereal. Después del vino, o de las uvas, higos, granadas, aceitunas o dátiles, cambian algunas palabras — y en Shabat, Rosh Jódesh y las fiestas se agrega una línea. Un sidur o un bencher muestra todas las versiones.",
  "for the nourishment and the sustenance, for the produce of the field, and for the lovely, good and spacious land that You gave our ancestors as a heritage, to eat of its fruit and be satisfied with its goodness. Have compassion, Lord our God, on Israel Your people, on Jerusalem Your city, on Zion where Your glory dwells, on Your altar and on Your Temple. Rebuild Jerusalem, the holy city, soon in our days; bring us up into it and let us rejoice in its rebuilding, eat of its fruit and be satisfied with its goodness, and bless You for it in holiness and purity. For You, Lord, are good and do good to all, and we thank You for the land and for the nourishment. Blessed are You, Lord, for the land and for the nourishment.": "por el alimento y el sustento, por el producto del campo, y por la tierra deseable, buena y amplia que diste como herencia a nuestros antepasados, para comer de su fruto y saciarnos de su bien. Ten misericordia, Señor nuestro Dios, de Israel Tu pueblo, de Jerusalén Tu ciudad, de Sión donde habita Tu gloria, de Tu altar y de Tu Templo. Reconstruye Jerusalén, la ciudad santa, pronto en nuestros días; haznos subir a ella y alegrarnos con su reconstrucción, comer de su fruto y saciarnos de su bien, y bendecirte por ella en santidad y pureza. Porque Tú, Señor, eres bueno y haces el bien a todos, y te agradecemos por la tierra y por el alimento. Bendito eres Tú, Señor, por la tierra y por el alimento.",
  "Birkat HaMazon (Grace After Meals)": "Birkat Hamazón (Bendición de después de las comidas)",
  "Said after a meal with bread. With three or more adults, it opens with an invitation (zimun). The full text loads from Sefaria (Siddur Ashkenaz), with the extra lines for Shabbat and holidays marked.": "Se dice después de una comida con pan. Si comieron juntos tres adultos o más, empieza con una invitación (zimún). El texto completo se carga desde Sefaria (Sidur Ashkenaz), en hebreo, con las líneas extra de Shabat y de las fiestas marcadas.",
  "Couldn't load it right now — Birkat HaMazon is in any siddur or bencher (a small booklet many homes keep by the table).": "No se pudo cargar ahora — Birkat Hamazón está en cualquier sidur o bencher (un librito que muchas casas tienen junto a la mesa).",

  // --- Rosh Hashaná, Shabat y la familia -----------------------------------------------------------------
  "The apple in honey (Rosh Hashanah)": "La manzana con miel (Rosh Hashaná)",
  "After HaMotzi over the challah: say the blessing over the apple, then the short prayer, then eat.": "Después de Hamotzí sobre la jalá: di la berajá sobre la manzana, luego el rezo corto, y después come.",
  "Over the apple": "Sobre la manzana",
  "May it be Your will, Lord our God and God of our ancestors, to renew for us a good and sweet year.": "Sea Tu voluntad, Señor nuestro Dios y Dios de nuestros antepasados, renovar para nosotros un año bueno y dulce.",
  "Then": "Después",
  "Eishet Chayil — A woman of valor": "Éshet Jáyil — Mujer virtuosa",
  "Sung on Friday night after Shalom Aleichem, before Kiddush — traditionally by the husband, honoring his wife (and, many say, the Shabbat and the Torah too). It's the closing poem of Proverbs, loaded from Sefaria.": "Se canta el viernes a la noche después de Shalom Aleijem, antes del Kidush — tradicionalmente el esposo, honrando a su esposa (y, dicen muchos, también al Shabat y a la Torá). Es el poema final de Proverbios, cargado desde Sefaria.",
  "Couldn't load it right now — Eishet Chayil is Proverbs 31:10–31, printed in most benchers and siddurim before Kiddush.": "No se pudo cargar ahora — Éshet Jáyil es Proverbios 31:10–31, impreso en la mayoría de los benchers y sidurim antes del Kidush.",
  "Proverbs 31:10–31": "Proverbios 31:10–31",
  "Blessing the children (Friday night)": "Bendecir a los hijos (viernes a la noche)",
  "Parents rest their hands on each child's head. Some add a few words of their own afterwards.": "Los padres apoyan las manos sobre la cabeza de cada hijo. Algunos agregan después unas palabras propias.",
  "May God make you like Ephraim and Menashe.": "Que Dios te haga como Efraim y Menashé.",
  "For a boy": "Para un hijo",
  "May God make you like Sarah, Rebecca, Rachel and Leah.": "Que Dios te haga como Sará, Rivká, Rajel y Leá.",
  "For a girl": "Para una hija",
  "May the Lord bless you and keep you. May the Lord shine His face on you and be gracious to you. May the Lord turn His face toward you and give you peace.": "Que el Señor te bendiga y te guarde. Que el Señor haga brillar Su rostro sobre ti y te dé Su gracia. Que el Señor vuelva Su rostro hacia ti y te dé paz.",
  "Then, for every child — the Priestly Blessing": "Después, para cada hijo — la bendición sacerdotal",

  // --- De viaje y la luna -------------------------------------------------------------------------------
  "Tefillat HaDerech (the traveler's prayer)": "Tefilat Hadérej (el rezo del viajero)",
  "Said once you're on your way, outside your city, on a trip of a few miles or more — once a day. The words in parentheses are said if you plan to be home the same day.": "Se dice una vez que estás en camino, fuera de tu ciudad, en un viaje de unos kilómetros o más — una vez por día. Las palabras entre paréntesis se dicen si piensas volver a casa el mismo día.",
  "May it be Your will, Lord our God and God of our ancestors, to lead us in peace, guide our steps in peace and direct us in peace; to bring us to our destination in life, joy and peace (and to bring us home in peace). Save us from every enemy and ambush, from robbers and wild animals on the way, and from every kind of trouble that comes into the world. Send blessing on the work of our hands, and let us find grace, kindness and compassion in Your eyes and in the eyes of all who see us. Hear our pleading, for You are God who hears prayer and pleading. Blessed are You, Lord, who hears prayer.": "Sea Tu voluntad, Señor nuestro Dios y Dios de nuestros antepasados, llevarnos en paz, guiar nuestros pasos en paz y dirigirnos en paz; hacernos llegar a nuestro destino con vida, alegría y paz (y hacernos volver a casa en paz). Sálvanos de todo enemigo y emboscada, de ladrones y animales salvajes en el camino, y de toda clase de desgracia que llega al mundo. Envía bendición sobre la obra de nuestras manos, y que encontremos gracia, bondad y misericordia ante Tus ojos y ante los ojos de todos los que nos ven. Escucha nuestra súplica, porque Tú eres Dios que escucha el rezo y la súplica. Bendito eres Tú, Señor, que escucha el rezo.",
  "Kiddush Levana — the blessing over the new moon": "Kidush Levaná — la berajá de la luna nueva",
  "Said outdoors, looking at the moon, usually on a Saturday night between the 3rd (or 7th) and the 15th of the Hebrew month. The siddur has the verses said before and after.": "Se dice al aire libre, mirando la luna, por lo general un sábado a la noche entre el 3 (o el 7) y el 15 del mes hebreo. El sidur tiene los versículos que se dicen antes y después.",
  "who created the heavens with His word, and all their hosts with the breath of His mouth. He gave them a law and a time, so they would not change their roles. They are glad and joyful to do the will of their Owner, the true Maker whose work is true. To the moon He said to renew itself — a crown of beauty for those He carried from birth, who will one day be renewed like it and praise their Creator for the glory of His kingdom. Blessed are You, Lord, who renews the months.": "que creó los cielos con Su palabra, y todas sus huestes con el aliento de Su boca. Les dio una ley y un tiempo, para que no cambiaran sus funciones. Se alegran y se gozan de hacer la voluntad de su Dueño, el Hacedor verdadero cuya obra es verdad. A la luna le dijo que se renovara — una corona de belleza para quienes Él llevó desde el vientre, que un día serán renovados como ella y alabarán a su Creador por la gloria de Su reino. Bendito eres Tú, Señor, que renueva los meses."
});

// --- The day's name inside Yaalé veYavó and the festival Kidush ------------------------------------
const ES_FESTIVAL_DAY = {
  "[name of the day]": "[el nombre del día]",
  "this Rosh Chodesh (New Month)": "este Rosh Jódesh (mes nuevo)",
  "this Day of Remembrance": "este Día del Recuerdo",
  "this Festival of Matzot": "esta Fiesta de las Matzot",
  "this Festival of Shavuot": "esta Fiesta de Shavuot",
  "this Festival of Sukkot": "esta Fiesta de Sucot",
  "this Eighth Day, the Festival of Assembly": "este Octavo Día, la Fiesta de la Asamblea"
};
const ES_FESTIVAL_SEASON = {
  "the season of our freedom": "el tiempo de nuestra libertad",
  "the season of the giving of our Torah": "el tiempo de la entrega de nuestra Torá",
  "the season of our joy": "el tiempo de nuestra alegría"
};

/** Spanish numbers for the Omer count (1–49). */
const ES_NUM = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce",
  "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós",
  "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve", "treinta",
  "treinta y uno", "treinta y dos", "treinta y tres", "treinta y cuatro", "treinta y cinco", "treinta y seis",
  "treinta y siete", "treinta y ocho", "treinta y nueve", "cuarenta", "cuarenta y uno", "cuarenta y dos",
  "cuarenta y tres", "cuarenta y cuatro", "cuarenta y cinco", "cuarenta y seis", "cuarenta y siete",
  "cuarenta y ocho", "cuarenta y nueve"];

function esOmerCount(n) {
  const w = Math.floor(n / 7), d = n % 7;
  const days = n === 1 ? "un día" : `${ES_NUM[n]} días`;
  if (n < 7) return `Hoy es ${days} del Ómer.`;
  const weeks = w === 1 ? "una semana" : `${ES_NUM[w]} semanas`;
  const rest = d === 0 ? "" : d === 1 ? " y un día" : ` y ${ES_NUM[d]} días`;
  return `Hoy son ${days}, que son ${weeks}${rest}, del Ómer.`;
}

/** Patterns for the texts built from parts (the festival's name, the Omer day, the nusach). */
const PRAYER_PATTERNS_ES = [
  // Yaalé veYavó, with the day's name filled in
  [/^Our God and God of our ancestors, may the remembrance of us rise, come, reach You, be seen, accepted, heard and recalled before You — with the remembrance of our ancestors, of the Messiah son of David Your servant, of Jerusalem Your holy city, and of all Your people, the House of Israel — for rescue and goodness, for grace, kindness and compassion, for life and for peace, on (.+)\. Remember us on it, Lord our God, for good; recall us on it for blessing; save us on it for life\. With words of rescue and compassion, spare us and be gracious to us, have compassion on us and save us — our eyes look to You, for You are God, a gracious and compassionate King\.$/,
    m => `Dios nuestro y Dios de nuestros antepasados, que nuestro recuerdo suba, llegue, Te alcance, sea visto, aceptado, escuchado y recordado ante Ti — junto con el recuerdo de nuestros antepasados, del Mashíaj hijo de David Tu siervo, de Jerusalén Tu ciudad santa, y de todo Tu pueblo, la Casa de Israel — para salvación y bien, para gracia, bondad y misericordia, para vida y para paz, en ${ES_FESTIVAL_DAY[m[1]] || m[1]}. Recuérdanos en él, Señor nuestro Dios, para bien; tennos presentes en él para bendición; sálvanos en él para la vida. Con palabras de salvación y misericordia, apiádate de nosotros y concédenos gracia, ten misericordia de nosotros y sálvanos — nuestros ojos se dirigen a Ti, porque Tú eres Dios, Rey clemente y misericordioso.`],
  [/^Today's wording: "(.+)" — (.+)\.$/, m => `Las palabras de hoy: «${esTranslit(m[1])}» — ${ES_FESTIVAL_DAY[m[2]] || m[2]}.`],
  // The festival Kidush
  [/^who chose us from every people, raised us above every language, and made us holy with His commandments\. Lovingly, Lord our God, You gave us times for gladness, festivals and seasons for joy — (.+), (the season of [^,]+), a holy gathering, a reminder of the Exodus from Egypt\. For You chose us and made us holy among all peoples, and gave us Your holy festivals as an inheritance, with gladness and joy\. Blessed are You, Lord, who makes Israel and the seasons holy\.$/,
    m => `que nos eligió de entre todos los pueblos, nos elevó por encima de todas las lenguas y nos santificó con Sus mandamientos. Con amor, Señor nuestro Dios, nos diste tiempos para la alegría, fiestas y épocas para el gozo — ${ES_FESTIVAL_DAY[m[1]] || m[1]}, ${ES_FESTIVAL_SEASON[m[2]] || m[2]}, una convocación santa, un recuerdo de la salida de Egipto. Porque Tú nos elegiste y nos santificaste entre todos los pueblos, y nos diste Tus santas fiestas como herencia, con alegría y gozo. Bendito eres Tú, Señor, que santifica a Israel y a las épocas.`],
  // The Omer count
  [/^Today is (\d+) days?(, which (is|are) .*)? of the Omer\.$/, m => esOmerCount(Number(m[1]))],
  [/^Counting the Omer — day (\d+)$/, m => `La cuenta del Ómer — día ${m[1]}`],
  [/^Counting the Omer — night (\d+)$/, m => `La cuenta del Ómer — noche ${m[1]}`],
  // Birkat Hamazón in another nusach
  [/^Said after a meal with bread\. With three or more adults, it opens with an invitation \(zimun\)\. The full text loads from Sefaria \((.+)\), with the extra lines for Shabbat and holidays marked\.( Chabad's own bencher \(from Siddur Tehillat Hashem\) differs from it in a few words\.)?$/,
    m => `Se dice después de una comida con pan. Si comieron juntos tres adultos o más, empieza con una invitación (zimún). El texto completo se carga desde Sefaria (${m[1].replace(/^Siddur/, "Sidur")}), en hebreo, con las líneas extra de Shabat y de las fiestas marcadas.${m[2] ? " El bencher propio de Jabad (del Sidur Tehilat Hashem) difiere en algunas palabras." : ""}`]
];

/** The Spanish for an English piece of a prayer text (null if there's none). */
function esPrayerText(s) {
  if (s == null || s === "") return s;
  if (PRAYER_WORDS_ES[s] != null) return PRAYER_WORDS_ES[s];
  for (const [re, f] of PRAYER_PATTERNS_ES) {
    if (!f) continue;
    const m = re.exec(s);
    if (m) return f(m);
  }
  // A whole blessing: its opening (and "who commanded us"), then its ending.
  const open = "Blessed are You, Lord our God, King of the universe, ";
  if (s.startsWith(open)) {
    let rest = s.slice(open.length);
    let out = PRAYER_WORDS_ES[open.trim()] + " ";
    const mitz = "who has made us holy with His commandments and commanded us ";
    if (rest.startsWith(mitz) && esPrayerText(rest) == null) {
      out += PRAYER_WORDS_ES[mitz.trim()] + " ";
      rest = rest.slice(mitz.length);
    }
    const end = esPrayerText(rest);
    return end == null ? null : out + end;
  }
  if (s.startsWith("With your permission: ")) {
    const r = esPrayerText(s.slice("With your permission: ".length));
    return r == null ? null : "Con su permiso: " + r;
  }
  return null;
}
