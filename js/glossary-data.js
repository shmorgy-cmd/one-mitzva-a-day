/**
 * glossary-data.js — every Jewish word the app uses, in plain English.
 *
 * Each entry: G(id, "Term|other spelling|…", "Hebrew", "say-it", "category",
 *   "definition (1–2 sentences)", "why it matters (1 sentence)", "related ids", options)
 * options: { cs: true } matches only with the exact capitals (for short words
 *   like "Bo" or "Av"); { cust: { ashkenazi, sefard, sephardi, chabad } } — how
 *   communities differ (shown by nusach, like the rest of the app); { more: url }.
 *
 * "Say it": CAPITALS mark the stressed syllable; "ch" is the throaty sound in
 * "Bach" or "loch", never as in "church".
 *
 * The definitions should be reviewed by a rabbi, like the rest of the app's
 * halachic content.
 */

const GL_CATEGORIES = [
  { id: "prayer", label: "Prayers & blessings" },
  { id: "holiday", label: "Holidays & fasts" },
  { id: "shabbat", label: "Shabbat" },
  { id: "calendar", label: "Calendar & times" },
  { id: "practice", label: "Mitzvot & objects" },
  { id: "food", label: "Food & kashrut" },
  { id: "life", label: "Life & family" },
  { id: "ideas", label: "Ideas & values" },
  { id: "people", label: "People & communities" },
  { id: "books", label: "Books & sources" },
  { id: "parsha", label: "Torah portions" }
];

const GLOSSARY = [];
function G(id, terms, he, say, cat, def, why, rel, opts) {
  GLOSSARY.push(Object.assign({
    id, t: terms.split("|"), he: he || "", say: say || "", cat, def, why: why || "",
    rel: rel ? rel.split(" ") : []
  }, opts || {}));
}

// ---------------------------------------------------------------------
// Prayers & blessings
// ---------------------------------------------------------------------
G("tefillah", "tefillah|tefilla|t'filah|tefillot", "תפילה", "t'fee-LAH", "prayer",
  "Prayer. Jewish prayer has set times and words, and room for your own words too.",
  "The Sages called prayer ‘the service of the heart’ — a daily conversation with God.",
  "shacharit mincha maariv siddur");
G("shacharit", "Shacharit|Shacharis|Shacharit's", "שחרית", "sha-cha-REET", "prayer",
  "The morning prayer, said after sunrise and ideally before the first third of the day ends.",
  "Starting the day by thanking God sets the tone for everything after it.",
  "mincha maariv amidah shema sof-zman-tefillah");
G("mincha", "Mincha|Minchah|Minchas", "מנחה", "min-CHAH", "prayer",
  "The short afternoon prayer, said from just after midday until sunset.",
  "It's a pause in the middle of a busy day — the Talmud says Elijah's prayer was answered at Mincha time.",
  "shacharit maariv mincha-gedolah plag-hamincha");
G("maariv", "Maariv|Ma'ariv|Arvit", "מעריב", "ma-a-REEV", "prayer",
  "The evening prayer, said after nightfall. Sephardim call it Arvit.",
  "Ending the day with the Shema puts its worries in God's hands.",
  "shacharit mincha shema tzeit");
G("musaf", "Musaf|Mussaf", "מוסף", "moo-SAHF", "prayer",
  "The ‘additional’ prayer on Shabbat, festivals and Rosh Chodesh, after the morning service.",
  "It stands in for the extra offering brought in the Temple on special days.",
  "shacharit rosh-chodesh yom-tov");
G("neilah", "Ne'ilah|Neilah", "נעילה", "n'ee-LAH", "prayer",
  "‘Closing’ — the last prayer of Yom Kippur, as the gates of heaven are pictured closing.",
  "The day's most intense hour: one last chance to ask, before the final shofar blast.",
  "yom-kippur shofar");
G("amidah", "Amidah|Amidah's|Shemoneh Esrei|Shemonah Esrei|Amida", "עמידה", "ah-mee-DAH", "prayer",
  "The ‘standing prayer’ — the silent heart of every service, said standing, feet together, facing Jerusalem. On weekdays it has 19 blessings.",
  "It's the closest moment of the prayer — the Sages compare it to standing before a king.",
  "shacharit shema yaaleh-vyavo al-hanissim");
G("shema", "Shema|Sh'ma|Shma|Shema's|Kriat Shema", "שמע", "sh'MAH", "prayer",
  "‘Hear, O Israel, the Lord is our God, the Lord is One’ — the declaration of God's oneness, said morning and night.",
  "It's the first prayer a Jewish child learns and, traditionally, the last words a Jew says.",
  "bedtime-shema sof-zman-shema maariv shacharit");
G("bedtime-shema", "Bedtime Shema|Kriat Shema al HaMitah|Shema al HaMitah", "קריאת שמע על המיטה", "k'ree-AHT sh'MAH al ha-mee-TAH", "prayer",
  "The Shema and a few short prayers said in bed before sleep, ending with Hamapil.",
  "It closes the day with forgiveness and trust — including forgiving anyone who hurt you that day.",
  "shema hamapil");
G("hamapil", "Hamapil|HaMapil", "המפיל", "ha-ma-PEEL", "prayer",
  "The blessing said just before falling asleep, asking for a peaceful night.",
  "It treats sleep as something to thank God for, not just switch off into.",
  "bedtime-shema modeh-ani");
G("modeh-ani", "Modeh Ani|Modah Ani", "מודה אני", "mo-DEH ah-NEE", "prayer",
  "‘I thank You’ — the first words on waking, thanking God for returning your soul. Women say Modah Ani.",
  "Before anything else — even washing — the day begins with gratitude.",
  "negel-vasser netilat-yadayim");
G("netilat-yadayim", "Netilat Yadayim|N'tilat Yadayim|hand-washing", "נטילת ידיים", "n'tee-LAHT ya-DAH-yeem", "practice",
  "Ritual hand-washing with a cup — on waking, before eating bread, and at other times — pouring water over each hand.",
  "It's not about dirt: it marks the move into something holy, like a Kohen before Temple service.",
  "negel-vasser hamotzi asher-yatzar");
G("negel-vasser", "negel vasser|negel vaser", "", "NEG-el VAH-ser", "practice",
  "Yiddish for ‘nail water’ — washing hands from a cup, three times each, right after waking.",
  "It's the first small act of the day, done before walking more than a few steps.",
  "netilat-yadayim modeh-ani");
G("asher-yatzar", "Asher Yatzar", "אשר יצר", "ah-SHER yah-TZAR", "prayer",
  "The blessing said after using the bathroom, thanking God for the body's wondrous design.",
  "Even the most ordinary moment becomes a reason to be grateful for good health.",
  "birchot-hashachar");
G("elokai-neshama", "Elokai Neshama|Elokai Neshamah|Elohai Neshama", "אלהי נשמה", "eh-lo-HAI n'sha-MAH", "prayer",
  "‘My God, the soul You gave me is pure’ — a morning blessing about the soul.",
  "It reminds you each morning that you start the day pure, whatever happened yesterday.",
  "birchot-hashachar neshamah");
G("birchot-hashachar", "Birchot HaShachar|Birchot Hashachar|morning blessings", "ברכות השחר", "beer-CHOT ha-SHA-char", "prayer",
  "The morning blessings — short thank-yous for waking, seeing, standing, dressing and more.",
  "Each one notices a gift we usually take for granted.",
  "modeh-ani shacharit birchot-hatorah");
G("birchot-hatorah", "Birchot HaTorah|Birkat HaTorah", "ברכות התורה", "beer-CHOT ha-to-RAH", "prayer",
  "The blessings over Torah study, said each morning before learning.",
  "They turn the whole day's learning into one long mitzvah.",
  "torah birchot-hashachar");
G("korbanot", "Korbanot|Korbonos", "קרבנות", "kor-ba-NOT", "prayer",
  "Passages about the Temple offerings, read early in the morning service.",
  "Without a Temple, saying the words takes the place of the offerings themselves.",
  "beit-hamikdash shacharit");
G("pesukei-dzimra", "Pesukei D'Zimra|Pesukei DeZimra|Pesukei Dezimra", "פסוקי דזמרה", "p'soo-KAY d'zeem-RAH", "prayer",
  "‘Verses of song’ — psalms and praises that open the morning service, before Barchu.",
  "Praise comes first, then requests — like warming up before the main prayer.",
  "baruch-sheamar yishtabach ashrei shacharit");
G("baruch-sheamar", "Baruch She'amar|Baruch Sheamar", "ברוך שאמר", "ba-ROOCH sheh-ah-MAR", "prayer",
  "The blessing that opens Pesukei D'Zimra.",
  "Many hold their tzitzit and kiss them at its end — it marks the start of serious praise.",
  "pesukei-dzimra");
G("yishtabach", "Yishtabach", "ישתבח", "yeesh-ta-BACH", "prayer",
  "The blessing that closes Pesukei D'Zimra.",
  "It seals the praises before the Shema and its blessings begin.",
  "pesukei-dzimra barchu");
G("ashrei", "Ashrei", "אשרי", "ahsh-RAY", "prayer",
  "Psalm 145, with a few added verses — said three times a day.",
  "The Talmud says whoever says it daily has a share in the World to Come; its lines follow the Hebrew alphabet.",
  "pesukei-dzimra mincha tehillim");
G("barchu", "Barchu|Bar'chu|Borchu", "ברכו", "bar-CHOO", "prayer",
  "The prayer leader's call to bless God, answered by everyone — said with a minyan.",
  "It's the formal start of the communal service.",
  "minyan shema");
G("kedushah", "Kedushah|Kedusha", "קדושה", "k'doo-SHAH", "prayer",
  "‘Holy, holy, holy’ — said aloud with a minyan in the leader's repetition of the Amidah.",
  "We echo the words the prophets heard the angels sing.",
  "amidah minyan");
G("kaddish", "Kaddish|Kaddish Yatom|Mourner's Kaddish", "קדיש", "KAH-deesh", "prayer",
  "An Aramaic prayer praising God, said with a minyan — by mourners, and to mark the end of sections of the service.",
  "Mourners say it to honor a parent: praising God in the hardest moment brings merit to the soul.",
  "minyan yahrzeit shiva amen",
  { cust: { sephardi: "Sephardim usually stand only for parts of Kaddish and add some words; mourners often say it together." } });
G("tachanun", "Tachanun|Tachnun|Tahanun|Tachanun's", "תחנון", "ta-cha-NOON", "prayer",
  "A short, quiet prayer for forgiveness after the Amidah on weekday mornings and afternoons. It's left out on happy days.",
  "It's a moment of humility — and we skip it on festive days because we don't dwell on sadness then.",
  "nefilat-apayim vhu-rachum shacharit mincha",
  { cust: {
    ashkenazi: "Said seated, leaning your head on your arm (only where there's a Torah scroll).",
    sefard: "Said seated, head on the arm, with a short confession (Vidui) and the Thirteen Attributes first.",
    sephardi: "Preceded every weekday by Vidui and the Thirteen Attributes; said sitting without leaning the head.",
    chabad: "Head on the arm like Ashkenazim; also skipped on Chassidic days like 19 Kislev."
  } });
G("nefilat-apayim", "Nefilat Apayim|N'filat Apayim", "נפילת אפים", "n'fee-LAHT ah-PAH-yeem", "prayer",
  "‘Falling on the face’ — the part of Tachanun said with the head resting on the arm.",
  "It recalls how Moses and Aaron fell to the ground in prayer.",
  "tachanun");
G("vhu-rachum", "V'hu Rachum|Vehu Rachum|V'Hu Rachum", "והוא רחום", "v'HOO ra-CHOOM", "prayer",
  "A long plea for mercy added to Tachanun on Monday and Thursday mornings.",
  "Mondays and Thursdays are traditional days of prayer, when the Torah is read in the market towns.",
  "tachanun kel-erech-apayim");
G("kel-erech-apayim", "Kel Erech Apayim|El Erech Apayim|Erech Apayim", "אל ארך אפים", "kel EH-rech ah-PAH-yeem", "prayer",
  "‘God, slow to anger’ — a short plea said before the Torah reading on Mondays and Thursdays.",
  "It asks for patience — God's with us, and a reminder to have it with others.",
  "vhu-rachum torah-reading");
G("yehi-ratzon", "Yehi Ratzon", "יהי רצון", "y'HEE ra-TZON", "prayer",
  "‘May it be Your will’ — the opening words of many short prayers, like the Rosh Hashanah wishes over symbolic foods.",
  "It's how Jewish prayer asks — humbly, hoping our wish matches God's.",
  "simanim");
G("avinu-malkeinu", "Avinu Malkeinu", "אבינו מלכנו", "ah-VEE-noo mal-KAY-noo", "prayer",
  "‘Our Father, our King’ — a list of requests said on fast days and from Rosh Hashanah to Yom Kippur.",
  "It holds both closeness (a father) and awe (a king) in one breath.",
  "aseret-yemei-teshuvah rosh-hashanah",
  { cust: { chabad: "Chabad doesn't say it on ordinary fast days, only in the Ten Days of Repentance." } });
G("selichot", "Selichot|Slichot|Selichos|Selicha", "סליחות", "s'lee-CHOT", "prayer",
  "‘Forgivenesses’ — prayers for forgiveness said before the High Holidays and on fast days.",
  "They wake the heart up before Rosh Hashanah, often in the quiet hours before dawn.",
  "elul thirteen-attributes rosh-hashanah",
  { cust: {
    ashkenazi: "Begin on the Saturday night before Rosh Hashanah (at least four days of Selichot).",
    sefard: "Like Ashkenazim: begin the Saturday night before Rosh Hashanah.",
    sephardi: "Said every morning from the day after Rosh Chodesh Elul.",
    chabad: "Begin the Saturday night before Rosh Hashanah, after midnight."
  } });
G("vidui", "Vidui|Viduy", "וידוי", "vee-DOO-ee", "prayer",
  "Confession — a list of wrongs said aloud, in the plural, tapping the heart.",
  "Saying ‘we have sinned’ together means no one stands alone in their mistakes.",
  "yom-kippur selichot teshuvah tachanun");
G("thirteen-attributes", "Thirteen Attributes|Yud-Gimmel Middot|13 Attributes", "י״ג מדות", "", "prayer",
  "God's thirteen attributes of mercy (Exodus 34:6–7), the heart of Selichot.",
  "The Talmud says God promised: when Israel says them, they will not go unanswered.",
  "selichot tachanun", { cs: true });
G("hallel", "Hallel|Half-Hallel|Half Hallel|Full Hallel", "הלל", "ha-LEL", "prayer",
  "Psalms 113–118, sung as praise on festivals, Chanukah and Rosh Chodesh. ‘Half Hallel’ skips two passages.",
  "It's said on days of joy and miracles — a song of thanks out loud.",
  "rosh-chodesh chanukah pesach",
  { cust: {
    ashkenazi: "Half Hallel on Rosh Chodesh is said with a blessing.",
    sephardi: "Half Hallel on Rosh Chodesh is said without a blessing.",
    chabad: "Half Hallel on Rosh Chodesh is said with a blessing."
  } });
G("torah-reading", "Torah reading|Kriat HaTorah|Krias HaTorah|Kriat Torah", "קריאת התורה", "k'ree-AHT ha-to-RAH", "prayer",
  "The public reading from a Torah scroll — on Mondays, Thursdays, Shabbat, festivals and fast days.",
  "Ezra set it up so no one would go three days without Torah.",
  "aliyah sefer-torah haftarah parsha");
G("aliyah", "aliyah|aliyot|aliyah's", "עליה", "ah-lee-YAH", "prayer",
  "‘Going up’ — being called up to bless the Torah reading. It also means moving to Israel.",
  "Being called up is an honor, often given at a bar mitzvah, before a wedding or on a yahrzeit.",
  "torah-reading bimah");
G("hagbah", "Hagbah|Hagbaha", "הגבהה", "hahg-BAH", "prayer",
  "Lifting the open Torah scroll to show the congregation, after (Sephardim: before) the reading.",
  "Everyone sees the words and says ‘This is the Torah that Moses placed before Israel.’",
  "torah-reading sefer-torah");
G("haftarah", "Haftarah|Haftorah|Haftarah's", "הפטרה", "haf-ta-RAH", "prayer",
  "A reading from the Prophets after the Torah reading on Shabbat, festivals and fast days.",
  "Each one echoes a theme of that week's Torah portion.",
  "torah-reading neviim maftir");
G("maftir", "Maftir", "מפטיר", "maf-TEER", "prayer",
  "The last aliyah, given to the person who then reads the Haftarah.",
  "It's often given to a bar mitzvah boy.",
  "haftarah aliyah");
G("uva-ltziyon", "Uva L'Tziyon|Uva Letziyon", "ובא לציון", "oo-VAH l'tzee-YON", "prayer",
  "A prayer near the end of the morning service, with the Kedushah translated into Aramaic.",
  "It was added so even latecomers would learn some Torah every day.",
  "shacharit kedushah");
G("aleinu", "Aleinu", "עלינו", "ah-LAY-noo", "prayer",
  "‘It is our duty to praise’ — the closing prayer of every service.",
  "It looks forward to the day the whole world recognizes God.",
  "shacharit mincha maariv");
G("ein-keloheinu", "Ein Keloheinu", "אין כאלהינו", "ayn kay-lo-HAY-noo", "prayer",
  "‘There is none like our God’ — a short song near the end of the morning service.",
  "Its simple tune is one of the first many children learn.",
  "musaf");
G("adon-olam", "Adon Olam", "אדון עולם", "ah-DON o-LAHM", "prayer",
  "‘Master of the world’ — a poem about God's eternity, often sung at the end of services.",
  "It ends with trust: ‘God is with me, I will not fear.’",
  "shacharit");
G("shir-shel-yom", "Song of the Day|Shir Shel Yom", "שיר של יום", "SHEER shel YOM", "prayer",
  "The psalm for each day of the week, sung by the Levites in the Temple.",
  "Saying it links each ordinary weekday to the Temple service.",
  "levi beit-hamikdash tehillim", { cs: true });
G("ldavid", "L'David|LeDavid|L'David Hashem Ori", "לדוד", "l'da-VEED", "prayer",
  "Psalm 27, ‘The Lord is my light’, said from Rosh Chodesh Elul through Hoshana Rabbah (Shmini Atzeret for some).",
  "Its message — ‘hope in God, be strong’ — carries us through the season of teshuvah.",
  "elul teshuvah");
G("barchi-nafshi", "Barchi Nafshi|Borchi Nafshi", "ברכי נפשי", "bar-CHEE naf-SHEE", "prayer",
  "Psalm 104, a song of praise for nature, said on Rosh Chodesh.",
  "It celebrates the moon and the seasons, which set the Jewish calendar.",
  "rosh-chodesh");
G("lamnatzeach", "Lamnatze'ach|Lamnatzeach|Lamenatze'ach|Lamnatze", "למנצח", "lahm-na-TZAY-ach", "prayer",
  "Psalm 20, said after Ashrei in the morning service; left out on happy days.",
  "It asks God to answer us ‘on the day of trouble’ — so it's skipped on days with no trouble in them.",
  "ashrei tachanun");
G("shir-hamaalot", "Shir HaMaalot|Shir Hama'alot", "שיר המעלות", "SHEER ha-ma-ah-LOT", "prayer",
  "‘A song of ascents’ — the title of Psalms 120–134. Psalm 126 is sung before Grace After Meals on Shabbat and festivals.",
  "Pilgrims sang these on the way up to Jerusalem.",
  "birkat-hamazon tehillim");
G("kabbalat-shabbat", "Kabbalat Shabbat", "קבלת שבת", "ka-ba-LAHT sha-BAHT", "shabbat",
  "‘Welcoming Shabbat’ — psalms and songs sung on Friday at sunset, before Maariv.",
  "Shabbat is greeted like a bride or a queen arriving.",
  "lecha-dodi shabbat maariv");
G("lecha-dodi", "Lecha Dodi", "לכה דודי", "l'CHA do-DEE", "shabbat",
  "‘Come, my beloved’ — the song welcoming the Shabbat bride, written in 16th-century Safed.",
  "At the last verse everyone turns to the door to greet Shabbat.",
  "kabbalat-shabbat");
G("shalom-aleichem", "Shalom Aleichem", "שלום עליכם", "sha-LOM ah-lay-CHEM", "shabbat",
  "‘Peace be upon you’ — the song welcoming the Shabbat angels, sung at home before Kiddush on Friday night.",
  "Tradition says two angels walk each person home from shul on Friday night.",
  "eishet-chayil kiddush");
G("eishet-chayil", "Eishet Chayil|Eshet Chayil", "אשת חיל", "AY-shet CHA-yeel", "shabbat",
  "‘A woman of valor’ — Proverbs 31, sung on Friday night to honor the women of the home.",
  "It's a weekly thank-you, said out loud, in front of the family.",
  "shalom-aleichem kiddush");
G("kiddush", "Kiddush|Kiddush cup", "קידוש", "kee-DOOSH", "shabbat",
  "‘Sanctification’ — the blessing over wine (or grape juice) that begins Shabbat and festival meals.",
  "It fulfills the commandment to ‘remember the Shabbat day’ out loud.",
  "shabbat havdalah hagafen yom-tov");
G("havdalah", "Havdalah", "הבדלה", "hahv-da-LAH", "shabbat",
  "‘Separation’ — the ceremony with wine, sweet spices and a braided candle that ends Shabbat on Saturday night.",
  "The spices comfort the soul as the ‘extra soul’ of Shabbat leaves.",
  "besamim hamavdil motzei-shabbat");
G("hamavdil", "Hamavdil|HaMavdil|Baruch HaMavdil", "המבדיל", "ha-mahv-DEEL", "shabbat",
  "‘Who separates’ — the words that end Shabbat before Havdalah, or a song sung after it.",
  "Saying them lets you do weekday things even before you've heard Havdalah over wine.",
  "havdalah atah-chonantanu");
G("besamim", "besamim|b'samim", "בשמים", "b'sa-MEEM", "shabbat",
  "Sweet-smelling spices smelled during Havdalah, often cloves or myrtle.",
  "Their scent revives the soul as Shabbat leaves.",
  "havdalah");
G("yaaleh-vyavo", "Ya'aleh v'Yavo|Yaaleh Veyavo|Ya'aleh V'yavo|Yaaleh", "יעלה ויבוא", "ya-ah-LEH v'ya-VO", "prayer",
  "A paragraph added to the Amidah and Grace After Meals on Rosh Chodesh and festivals.",
  "It asks God to remember us for good on these special days.",
  "rosh-chodesh amidah birkat-hamazon chol-hamoed");
G("al-hanissim", "Al HaNissim|Al Hanissim|Al HaNisim", "על הניסים", "al ha-nee-SEEM", "prayer",
  "‘For the miracles’ — a paragraph of thanks added on Chanukah and Purim to the Amidah and Grace After Meals.",
  "It tells the story of each miracle inside the prayer itself.",
  "chanukah purim modim");
G("aneinu", "Aneinu|Anenu", "עננו", "ah-NAY-noo", "prayer",
  "‘Answer us’ — a prayer added on fast days.",
  "A fast is meant to stir prayer, not just hunger.",
  "taanit amidah");
G("mashiv-haruach", "Mashiv HaRuach|Mashiv haruach|Mashiv Haruach", "משיב הרוח", "ma-SHEEV ha-ROO-ach", "prayer",
  "‘Who makes the wind blow and the rain fall’ — praise for rain, said in the Amidah from Shmini Atzeret until Pesach.",
  "Israel's rain falls in winter, so we praise God for it in season.",
  "morid-hatal vten-tal-umatar shmini-atzeret",
  { cust: { sephardi: "In summer, Sephardim (and Ashkenazim in Israel) say ‘Morid HaTal’ instead." } });
G("morid-hatal", "Morid HaTal|Morid hatal", "מוריד הטל", "mo-REED ha-TAHL", "prayer",
  "‘Who makes the dew fall’ — said in the summer Amidah by Sephardim, Chassidim and in Israel.",
  "Dew never stops — a reminder that blessings keep coming quietly.",
  "mashiv-haruach");
G("vten-tal-umatar", "V'ten Tal U'Matar|V'ten tal umatar|V'ten Tal Umatar|V'ten tal|tal umatar", "ותן טל ומטר", "v'TEN TAHL oo-ma-TAR", "prayer",
  "‘Give dew and rain’ — the request for rain in the weekday Amidah, from early December outside Israel (7 Cheshvan in Israel) until Pesach.",
  "Asking for rain reminds us that even food on the table depends on God.",
  "vten-beracha mashiv-haruach",
  { cust: { sephardi: "Sephardim ask for rain with a whole different blessing, ‘Barech Aleinu’." } });
G("vten-beracha", "V'ten Beracha|V'ten beracha|V'ten b'rachah|V'ten Bracha", "ותן ברכה", "v'TEN b'ra-CHAH", "prayer",
  "‘Give blessing’ — the summer wording of the Amidah's blessing for the year, when we don't ask for rain.",
  "Even in summer we ask that our work be blessed.",
  "vten-tal-umatar");
G("atah-chonantanu", "Atah Chonantanu|Ata Chonantanu", "אתה חוננתנו", "ah-TAH cho-nahn-TAH-noo", "prayer",
  "A paragraph added to the Saturday-night Amidah that ends Shabbat, like a short Havdalah.",
  "Wisdom is the first thing we ask for as the week begins — so Havdalah goes there.",
  "havdalah maariv");
G("retzei", "Retzei|R'tzei", "רצה", "r'TZAY", "prayer",
  "‘Be pleased’ — a blessing in the Amidah, and a Shabbat paragraph added to Grace After Meals.",
  "",
  "amidah birkat-hamazon");
G("modim", "Modim", "מודים", "mo-DEEM", "prayer",
  "‘We thank You’ — the thanksgiving blessing in the Amidah; everyone bows.",
  "The one blessing everyone says themselves, even when the leader repeats the Amidah — no one can thank for you.",
  "amidah al-hanissim");
G("birkat-kohanim", "Birkat Kohanim|Birkat HaKohanim|Priestly Blessing|duchenen", "ברכת כהנים", "beer-KAHT ko-ha-NEEM", "prayer",
  "The Priestly Blessing — Kohanim bless the congregation with words from Numbers 6, hands outstretched.",
  "The Kohanim are only the channel; the blessing comes from God.",
  "kohen amidah",
  { cust: {
    ashkenazi: "Outside Israel, only on festivals; in Israel, every day.",
    sefard: "Outside Israel, only on festivals; in Israel, every day.",
    sephardi: "Every day, in Israel and outside it.",
    chabad: "Outside Israel, only on festivals; in Israel, every day."
  } });
G("yizkor", "Yizkor", "יזכור", "YEEZ-kor", "prayer",
  "‘May God remember’ — a memorial prayer for parents and loved ones, said on Yom Kippur and the last days of Pesach, Shavuot and Sukkot.",
  "Many give tzedakah in the person's memory as part of it.",
  "hashkavah yahrzeit kel-malei",
  { cust: { sephardi: "Sephardim say a Hashkavah prayer instead, often when called to the Torah." } });
G("hashkavah", "Hashkavah|Hashkava", "השכבה", "hahsh-ka-VAH", "prayer",
  "‘Laying to rest’ — the Sephardi memorial prayer for the departed.",
  "It asks that the soul find rest under God's wings.",
  "yizkor yahrzeit");
G("kel-malei", "Kel Malei Rachamim|El Malei Rachamim|Kel Malei", "אל מלא רחמים", "kel ma-LAY ra-cha-MEEM", "prayer",
  "‘God, full of mercy’ — the Ashkenazi memorial prayer said at funerals, at a grave, and at Yizkor.",
  "",
  "yizkor hashkavah");
G("kol-nidrei", "Kol Nidrei|Kol Nidre", "כל נדרי", "kol need-RAY", "prayer",
  "The haunting opening of Yom Kippur eve, annulling vows, sung three times before sunset.",
  "It begins the holiest night of the year with honesty about the promises we couldn't keep.",
  "yom-kippur hatarat-nedarim");
G("kiddush-levana", "Kiddush Levana|Kiddush Levanah|Birkat HaLevana", "קידוש לבנה", "kee-DOOSH l'va-NAH", "prayer",
  "The blessing over the new moon, said outdoors at night when the moon is visible, early in the Hebrew month.",
  "The moon waxes and wanes like the Jewish people — and always grows again.",
  "molad rosh-chodesh",
  { cust: {
    ashkenazi: "From three days after the molad (new moon).",
    sephardi: "From seven days after the molad.",
    chabad: "From seven days after the molad, usually on Saturday night."
  } });
G("tefillat-haderech", "Tefillat HaDerech|Tefilat Haderech|Traveler's Prayer", "תפילת הדרך", "t'fee-LAHT ha-DEH-rech", "prayer",
  "The traveler's prayer, said when setting out on a journey outside your city.",
  "It asks for a safe trip — and a peaceful arrival.",
  "");
G("shehecheyanu", "Shehecheyanu|Shehechiyanu", "שהחיינו", "sheh-heh-cheh-YA-noo", "prayer",
  "‘Who has kept us alive’ — the blessing for new seasons, new fruit, new clothes and first-time mitzvot.",
  "It trains us to notice and celebrate firsts.",
  "berachah yom-tov");
G("berachah", "berachah|beracha|bracha|brachot|berachot|b'rachah", "ברכה", "b'ra-CHAH", "prayer",
  "A blessing — words that start ‘Baruch atah…’ (‘Blessed are You…’), said before mitzvot, food and special moments.",
  "Tradition encourages 100 blessings a day — 100 moments of noticing.",
  "amen hamotzi shehakol");
G("amen", "Amen", "אמן", "ah-MEN", "prayer",
  "‘It is true’ — the response to someone else's blessing.",
  "Answering Amen joins you to their blessing as if you'd said it yourself.",
  "berachah kaddish");
G("hamotzi", "HaMotzi|Hamotzi|Motzi", "המוציא", "ha-MO-tzee", "food",
  "The blessing over bread: ‘…who brings forth bread from the earth.’",
  "Bread makes a meal, so its blessing covers the whole meal.",
  "netilat-yadayim challah birkat-hamazon");
G("mezonot", "Mezonot|M'zonot", "מזונות", "m'zo-NOT", "food",
  "The blessing over cake, cookies, pasta and other grain foods that aren't bread.",
  "",
  "al-hamichyah hamotzi");
G("hagafen", "Hagafen|HaGafen|Borei Pri Hagafen", "הגפן", "ha-GA-fen", "food",
  "The blessing over wine and grape juice: ‘…who creates the fruit of the vine.’",
  "Wine has its own blessing because it marks joy and holiness, like Kiddush.",
  "kiddush");
G("haetz", "Ha'etz|Haetz|HaEtz|Borei Pri Ha'etz", "העץ", "ha-AYTZ", "food",
  "The blessing over fruit that grows on trees.",
  "",
  "haadamah shehakol");
G("haadamah", "Ha'adamah|Haadamah|HaAdamah|Borei Pri Ha'adamah", "האדמה", "ha-ah-da-MAH", "food",
  "The blessing over vegetables and things that grow from the ground.",
  "",
  "haetz shehakol");
G("shehakol", "Shehakol|Shehakol nihyah", "שהכל", "sheh-ha-KOL", "food",
  "The ‘everything’ blessing — for drinks, meat, fish, eggs, candy and anything without a more specific blessing.",
  "When in doubt, Shehakol covers it.",
  "haetz haadamah");
G("borei-nefashot", "Borei Nefashot", "בורא נפשות", "bo-RAY n'fa-SHOT", "food",
  "The short blessing after eating or drinking most foods (not bread, grain, wine or the special fruits of Israel).",
  "Thanking afterwards is as important as blessing before.",
  "al-hamichyah birkat-hamazon");
G("al-hamichyah", "Al HaMichyah|Al HaMichya|Al Hamichyah|Me'ein Shalosh", "על המחיה", "al ha-meech-YAH", "food",
  "The ‘three-in-one’ blessing after cake, wine, or the fruits Israel is praised for (grapes, figs, pomegranates, olives, dates).",
  "",
  "mezonot borei-nefashot birkat-hamazon");
G("birkat-hamazon", "Birkat HaMazon|Birkat Hamazon|Grace After Meals|bentching|benching", "ברכת המזון", "beer-KAHT ha-ma-ZON", "food",
  "Grace After Meals — the blessings said after a meal with bread.",
  "It's one of the few blessings commanded in the Torah itself: ‘You will eat, be satisfied, and bless.’",
  "zimun bencher hamotzi");
G("zimun", "zimun|zimmun|mezuman", "זימון", "zee-MOON", "food",
  "The short call-and-response that opens Grace After Meals when three or more ate together.",
  "Eating together becomes praising together.",
  "birkat-hamazon");
G("bencher", "bencher|benchers|bentcher", "", "BEN-cher", "food",
  "A small booklet with Grace After Meals and Shabbat songs.",
  "",
  "birkat-hamazon");
G("birkat-habanim", "Birkat Habanim|Birkat HaBanim|blessing the children", "ברכת הבנים", "beer-KAHT ha-ba-NEEM", "shabbat",
  "Parents blessing their children on Friday night, hands on their heads, with the Priestly Blessing.",
  "A weekly moment of love, said out loud.",
  "birkat-kohanim shabbat");
G("birkat-hailanot", "Birkat HaIlanot|Birkat Ha'ilanot", "ברכת האילנות", "beer-KAHT ha-ee-la-NOT", "prayer",
  "The once-a-year blessing on seeing fruit trees in bloom, usually in Nisan.",
  "It notices the renewal of the world each spring.",
  "nisan");
G("birkat-hanehenin", "Birkat HaNehenin", "ברכת הנהנין", "", "food",
  "The ‘blessings of enjoyment’ — over food, drink and fragrances.",
  "",
  "berachah");
G("piyyut", "piyyut|piyyutim|piyut", "פיוט", "pee-YOOT", "prayer",
  "A liturgical poem added to the prayers on special days.",
  "Poets across the centuries added their own voices to the prayers.",
  "machzor");
G("maoz-tzur", "Maoz Tzur|Ma'oz Tzur", "מעוז צור", "ma-OZ TZOOR", "holiday",
  "‘Rock of Ages’ — the song sung after lighting the Chanukah candles.",
  "",
  "chanukah haneirot-halalu");
G("haneirot-halalu", "Haneirot Halalu|HaNeirot Halalu", "הנרות הללו", "ha-nay-ROT ha-la-LOO", "holiday",
  "‘These lights’ — a short text sung after the Chanukah blessings, saying the lights are only for looking at.",
  "",
  "chanukah maoz-tzur");

// ---------------------------------------------------------------------
// Prayer places, people and books
// ---------------------------------------------------------------------
G("siddur", "siddur|siddurim", "סידור", "see-DOOR", "books",
  "The prayer book. Each nusach has its own siddur.",
  "‘Siddur’ means ‘order’ — it holds the order of the day's prayers.",
  "nusach machzor");
G("machzor", "machzor|mahzor", "מחזור", "mach-ZOR", "books",
  "The special prayer book for the High Holidays (and for festivals).",
  "",
  "siddur rosh-hashanah");
G("nusach", "Nusach|nusachs|nusach's|nusachot", "נוסח", "NOO-sach", "people",
  "A version of the prayer text — Ashkenaz, Sefard (Chassidic), Edot HaMizrach (Sephardi) or Ari (Chabad). Most follow their family's nusach.",
  "The words differ a little, but every nusach is a path to the same prayer.",
  "siddur ashkenazi sephardi chabad");
G("edot-hamizrach", "Edot HaMizrach|Edot Hamizrach", "עדות המזרח", "ay-DOT ha-meez-RACH", "people",
  "The prayer rite of Sephardi and Mizrahi communities.",
  "",
  "nusach sephardi");
G("minyan", "minyan|minyanim", "מנין", "meen-YAHN", "prayer",
  "A prayer quorum of ten adult Jewish men, needed for Kaddish, Kedushah and the Torah reading.",
  "Some prayers are only said as a community — ten people make the community present.",
  "kaddish barchu shul");
G("shul", "shul|beit knesset", "בית כנסת", "SHOOL", "practice",
  "Yiddish for synagogue (Hebrew: beit knesset).",
  "It's a house of prayer, study and community all in one.",
  "minyan beit-midrash bimah");
G("beit-midrash", "beit midrash|bais medrash", "בית מדרש", "BAYT meed-RAHSH", "practice",
  "A study hall, usually full of people learning in pairs.",
  "",
  "chavruta yeshiva");
G("bimah", "bimah|bima", "בימה", "bee-MAH", "practice",
  "The raised platform in the synagogue where the Torah is read.",
  "",
  "torah-reading aron-kodesh");
G("aron-kodesh", "Aron Kodesh", "ארון קודש", "ah-RON KO-desh", "practice",
  "The ark — the cabinet at the front of the synagogue that holds the Torah scrolls, on the side facing Jerusalem.",
  "",
  "sefer-torah bimah");
G("sefer-torah", "Sefer Torah|Torah scroll|Torah scrolls", "ספר תורה", "SEH-fer to-RAH", "practice",
  "A handwritten scroll of the Five Books of Moses on parchment, written by a sofer.",
  "One mistaken letter makes a scroll unfit — that's how carefully it's guarded.",
  "sofer torah-reading aron-kodesh");
G("mechitzah", "mechitzah|mechitza", "מחיצה", "m'chee-TZAH", "practice",
  "The divider between the men's and women's sections in an Orthodox synagogue.",
  "",
  "shul");
G("chazzan", "chazzan|chazan|hazzan", "חזן", "cha-ZAHN", "people",
  "The cantor or prayer leader.",
  "",
  "minyan");
G("gabbai", "gabbai", "גבאי", "gah-BAI", "people",
  "The synagogue official who runs the service and hands out aliyot.",
  "",
  "aliyah");

// ---------------------------------------------------------------------
// Shabbat
// ---------------------------------------------------------------------
G("shabbat", "Shabbat|Shabbos|Shabbat's", "שבת", "sha-BAHT", "shabbat",
  "The day of rest — from Friday at sunset until Saturday night when three stars appear. Creative work is set aside.",
  "A weekly island in time: no work, more family, more soul.",
  "melacha kiddush havdalah candle-lighting erev-shabbat",
  { more: "https://www.chabad.org/library/article_cdo/aid/633659/jewish/Shabbat.htm" });
G("erev-shabbat", "Erev Shabbat|Erev Shabbos", "ערב שבת", "EH-rev sha-BAHT", "shabbat",
  "Friday, before Shabbat starts — the time for cooking, cleaning and getting ready.",
  "The Sages say even great scholars helped prepare for Shabbat with their own hands.",
  "shabbat candle-lighting");
G("motzei-shabbat", "Motzei Shabbat|Motzaei Shabbat|Motzei Shabbos", "מוצאי שבת", "mo-TZAY sha-BAHT", "shabbat",
  "Saturday night, once Shabbat has ended — when three stars appear (Havdalah time), not at sunset.",
  "The Hebrew date changes at sunset, but Shabbat lingers until nightfall; we end it gently, with Havdalah.",
  "havdalah melaveh-malkah leil-shabbat");
G("erev-yom-tov", "Erev Yom Tov|Erev Pesach|Erev Sukkot|Erev Shavuot|Erev Rosh Hashanah|Erev Rosh Hashana|Erev Yom Kippur|Erev Purim|Erev Tisha B'Av|Erev Chag", "ערב יום טוב", "EH-rev YOM TOV", "holiday",
  "The day before a festival — Erev Pesach is the day before Pesach. A day of getting ready; at sunset the candles are lit and the festival begins.",
  "Jewish days start in the evening, so the holiday's first meal, prayers (and on Pesach, the Seder) are that night.",
  "erev yom-tov candle-lighting eruv-tavshilin");
G("yom-tov-sheni", "Yom Tov Sheni|Yom Tov Sheni Shel Galuyot|second day of Yom Tov", "יום טוב שני", "YOM TOV shay-NEE", "holiday",
  "The second day of a festival kept outside Israel (Pesach, Shavuot, Sukkot, Shmini Atzeret). In Israel these festivals are one day; Rosh Hashanah is two days everywhere.",
  "It began when far-off communities couldn't be sure of the date set in Jerusalem — and became the custom of every community outside Israel. Visitors usually keep the custom of their home.",
  "yom-tov chol-hamoed marit-ayin");
G("marit-ayin", "marit ayin|mar'it ayin", "מראית עין", "mar-EET AH-yin", "ideas",
  "‘How it looks’ — avoiding something allowed that others might see and think is wrong.",
  "It protects others from being misled — and shows respect for the community's practice.",
  "yom-tov-sheni");
G("leil-shabbat", "Leil Shabbat|Leil Shabbos", "ליל שבת", "LAYL sha-BAHT", "shabbat",
  "Friday night — the first part of Shabbat, from sunset (candle lighting) until morning.",
  "The Jewish day starts at night, so Shabbat begins with Kiddush and a festive meal on Friday evening.",
  "shabbat kabbalat-shabbat kiddush");
G("motzei-yom-tov", "Motzei Yom Tov|Motzei Yom Kippur|Motzei Chag", "מוצאי יום טוב", "mo-TZAY YOM TOV", "holiday",
  "The night after a festival (or Yom Kippur) ends, once three stars appear — after Havdalah.",
  "Like Motzei Shabbat: the holy day lingers until nightfall, even though the Hebrew date already changed at sunset.",
  "yom-tov havdalah motzei-shabbat");
G("candle-lighting", "candle lighting|hadlakat nerot|Shabbat candles", "הדלקת נרות", "had-la-KAHT nay-ROT", "shabbat",
  "Lighting candles before sunset to welcome Shabbat and festivals — 18 minutes before sunset in most places.",
  "It brings peace into the home; traditionally, women light and pray for their families.",
  "shabbat erev-shabbat yom-tov",
  { cust: {
    ashkenazi: "Light first, cover your eyes, then say the blessing.",
    sephardi: "Many say the blessing first, then light.",
    chabad: "Light, cover your eyes, then bless; girls from age three light their own candle."
  } });
G("shabbat-shalom", "Shabbat Shalom|Gut Shabbos|Good Shabbos", "שבת שלום", "sha-BAHT sha-LOM", "shabbat",
  "‘A peaceful Shabbat’ — the Shabbat greeting. Yiddish: Gut Shabbos.",
  "",
  "shavua-tov");
G("shavua-tov", "Shavua Tov|Gut Voch", "שבוע טוב", "sha-VOO-a TOV", "shabbat",
  "‘A good week’ — the greeting after Shabbat ends.",
  "",
  "motzei-shabbat");
G("melacha", "melacha|melachah|melachot", "מלאכה", "m'la-CHAH", "shabbat",
  "Creative work. The 39 categories of melacha — like cooking, writing and lighting fires — are set aside on Shabbat and Yom Tov.",
  "They're the kinds of work used to build the Mishkan; on Shabbat we stop creating and simply enjoy creation.",
  "shabbat mishkan muktzeh");
G("muktzeh", "muktzeh|muktza|muktzah", "מוקצה", "mook-TZEH", "shabbat",
  "Things not to be moved on Shabbat, like money, pens or tools, because they're for weekday use.",
  "It keeps the weekday mood out of Shabbat.",
  "melacha");
G("eruv", "eruv|eiruv", "עירוב", "AY-roov", "shabbat",
  "A symbolic boundary (often a wire on poles) that lets people carry outdoors on Shabbat inside it.",
  "It turns a neighborhood into one shared ‘home’ for Shabbat.",
  "shabbat eruv-tavshilin");
G("eruv-tavshilin", "Eruv Tavshilin|Erev Tavshilin", "עירוב תבשילין", "AY-roov tahv-shee-LEEN", "shabbat",
  "Setting aside some cooked food and bread before a festival that runs into Shabbat, so you may cook on the festival for Shabbat.",
  "",
  "yom-tov eruv");
G("seudah-shlishit", "Seudah Shlishit|Seudat Shlishit|Shalosh Seudot|Shalosh Seudos", "סעודה שלישית", "s'oo-DAH sh'lee-SHEET", "shabbat",
  "The third Shabbat meal, on Saturday afternoon.",
  "As Shabbat fades, it's a time for quiet songs and soulful talk.",
  "shabbat");
G("melaveh-malkah", "Melaveh Malkah|Melave Malka", "מלוה מלכה", "m'la-VEH mal-KAH", "shabbat",
  "‘Escorting the Queen’ — a meal on Saturday night, saying goodbye to Shabbat.",
  "",
  "motzei-shabbat");
G("hafrashat-challah", "hafrashat challah|separating challah|separating-challah", "הפרשת חלה", "haf-ra-SHAHT cha-LAH", "practice",
  "Separating a small piece of dough when baking bread from a large batch, with a blessing.",
  "It recalls the gift given to the Kohanim — and is a traditional time for women's prayers.",
  "challah kohen");
G("shabbat-mevarchim", "Shabbat Mevarchim|Mevarchim", "שבת מברכים", "sha-BAHT m'var-CHEEM", "calendar",
  "The Shabbat before Rosh Chodesh, when the new month is announced in synagogue.",
  "",
  "rosh-chodesh molad",
  { cust: { chabad: "Chabad recites the whole Book of Psalms early that morning.", sefard: "Many Chassidim recite the whole Book of Psalms that morning." } });
G("shabbat-shuva", "Shabbat Shuva|Shabbat Shuvah", "שבת שובה", "sha-BAHT shoo-VAH", "calendar",
  "The Shabbat between Rosh Hashanah and Yom Kippur, named for its Haftarah: ‘Return, O Israel.’",
  "",
  "aseret-yemei-teshuvah");
G("shabbat-hagadol", "Shabbat HaGadol", "שבת הגדול", "sha-BAHT ha-ga-DOL", "calendar",
  "‘The Great Shabbat’ — the Shabbat before Pesach.",
  "",
  "pesach");
G("shabbat-zachor", "Shabbat Zachor|Zachor", "שבת זכור", "sha-BAHT za-CHOR", "calendar",
  "The Shabbat before Purim, when the Torah's command to remember Amalek is read.",
  "",
  "purim");
G("shabbat-chazon", "Shabbat Chazon", "שבת חזון", "sha-BAHT cha-ZON", "calendar",
  "The Shabbat before Tisha B'Av, named for Isaiah's ‘vision’ of destruction.",
  "",
  "tisha-bav shabbat-nachamu");
G("shabbat-nachamu", "Shabbat Nachamu", "שבת נחמו", "sha-BAHT na-cha-MOO", "calendar",
  "The Shabbat after Tisha B'Av: ‘Comfort, comfort My people.’",
  "",
  "tisha-bav");
G("shabbat-shirah", "Shabbat Shirah", "שבת שירה", "sha-BAHT shee-RAH", "calendar",
  "The Shabbat of the Song at the Sea (in Beshalach).",
  "",
  "beshalach");
G("cholent", "cholent|hamin|dafina|chamin", "", "CHUL-ent", "food",
  "A stew put on before Shabbat and slow-cooked overnight for Shabbat lunch. Sephardim call it hamin or dafina.",
  "A hot meal on Shabbat without cooking on Shabbat itself.",
  "shabbat melacha");
G("challah", "challah|challot|challahs|challos", "חלה", "CHA-lah", "food",
  "Braided bread for Shabbat and festivals — two loaves at each meal. Round on Rosh Hashanah.",
  "Two loaves recall the double portion of manna that fell before Shabbat.",
  "hamotzi hafrashat-challah shabbat");

// ---------------------------------------------------------------------
// Calendar & times
// ---------------------------------------------------------------------
G("rosh-chodesh", "Rosh Chodesh|Rosh Hodesh", "ראש חודש", "ROSH CHO-desh", "calendar",
  "The ‘head of the month’ — the first day (sometimes two) of each Hebrew month, at the new moon.",
  "A small monthly holiday — traditionally a special day for women.",
  "molad hallel musaf yaaleh-vyavo");
G("molad", "molad", "מולד", "mo-LAHD", "calendar",
  "The moment of the new moon, announced in synagogue the Shabbat before.",
  "",
  "rosh-chodesh shabbat-mevarchim");
G("yom-kippur-katan", "Yom Kippur Katan", "יום כפור קטן", "YOM kee-POOR ka-TAHN", "calendar",
  "‘Small Yom Kippur’ — the day before Rosh Chodesh, kept by some with fasting or extra prayers.",
  "A monthly fresh start.",
  "rosh-chodesh");
G("erev", "Erev", "ערב", "EH-rev", "calendar",
  "‘Eve’ — the day before a holiday. Jewish days begin at sunset, so the holiday starts that evening.",
  "",
  "erev-shabbat yom-tov");
G("yom-tov", "Yom Tov|Yom Tovim|Yamim Tovim", "יום טוב", "YOM TOV", "holiday",
  "A biblical festival day — like Shabbat, but cooking for that day is allowed.",
  "A day to rejoice with family, food and festive clothes.",
  "chol-hamoed chag eruv-tavshilin");
G("chag", "chag|chagim", "חג", "CHAHG", "holiday",
  "A holiday or festival.",
  "",
  "yom-tov chag-sameach");
G("chag-sameach", "Chag Sameach|Gut Yom Tov", "חג שמח", "CHAHG sa-MAY-ach", "holiday",
  "‘Happy holiday’ — the festival greeting.",
  "",
  "chag");
G("moadim-lsimcha", "Moadim L'Simcha|Moadim Lesimcha", "מועדים לשמחה", "mo-ah-DEEM l'seem-CHAH", "holiday",
  "‘Times of joy’ — the greeting on Chol HaMoed.",
  "",
  "chol-hamoed");
G("chol-hamoed", "Chol HaMoed|Chol Hamoed|Chol HaMo'ed", "חול המועד", "CHOL ha-mo-ED", "holiday",
  "The intermediate days of Pesach and Sukkot — still festive, with some work allowed.",
  "Half holiday, half weekday: a time for family outings and joy.",
  "yom-tov pesach sukkot",
  { cust: {
    ashkenazi: "Outside Israel many wear tefillin on Chol HaMoed (customs vary); in Israel, no one does.",
    sephardi: "No tefillin on Chol HaMoed.",
    chabad: "No tefillin on Chol HaMoed."
  } });
G("isru-chag", "Isru Chag", "אסרו חג", "EES-roo CHAHG", "holiday",
  "The day after Pesach, Shavuot and Sukkot — a little festive, without Tachanun.",
  "",
  "yom-tov");
G("zmanim", "zmanim|z'man|zman", "זמנים", "z'ma-NEEM", "calendar",
  "Halachic times of day, calculated from sunrise and sunset where you are.",
  "Jewish life follows the sun, so prayer times move with the seasons.",
  "alot-hashachar netz chatzot shkiah tzeit sof-zman-shema");
G("alot-hashachar", "alot hashachar|Alot HaShachar|alot", "עלות השחר", "ah-LOT ha-SHA-char", "calendar",
  "Dawn — the first light, well before sunrise.",
  "",
  "misheyakir netz");
G("misheyakir", "misheyakir|Misheyakir", "משיכיר", "mee-sheh-ya-KEER", "calendar",
  "The earliest time to put on tallit and tefillin — when there's enough light to recognize someone.",
  "",
  "tallit tefillin alot-hashachar");
G("netz", "netz|HaNetz|Netz HaChamah", "הנץ החמה", "NETZ", "calendar",
  "Sunrise — the ideal time to start the Amidah.",
  "",
  "shacharit amidah");
G("sof-zman-shema", "sof zman Shema|Sof Zman Shema|latest Shema", "סוף זמן קריאת שמע", "SOF z'MAN sh'MAH", "calendar",
  "The latest time to say the morning Shema — a quarter of the way through the day.",
  "",
  "shema zmanim");
G("sof-zman-tefillah", "sof zman tefillah|Sof Zman Tefillah|sof zman tfilla", "סוף זמן תפילה", "SOF z'MAN t'fee-LAH", "calendar",
  "The latest time for the morning Amidah — a third of the way through the day.",
  "",
  "shacharit zmanim");
G("chatzot", "chatzot|Chatzot", "חצות", "cha-TZOT", "calendar",
  "Halachic midday (or midnight) — exactly halfway between sunrise and sunset.",
  "",
  "zmanim mincha-gedolah");
G("mincha-gedolah", "Mincha Gedolah|mincha gedolah", "מנחה גדולה", "meen-CHAH g'do-LAH", "calendar",
  "The earliest time for Mincha — half an halachic hour after midday.",
  "",
  "mincha chatzot");
G("plag-hamincha", "Plag HaMincha|plag hamincha|plag", "פלג המנחה", "PLAHG ha-meen-CHAH", "calendar",
  "About an hour and a quarter (halachic) before sunset — the earliest time to light Shabbat candles and start Maariv for some.",
  "",
  "mincha candle-lighting");
G("shkiah", "shkiah|Shkiah|shkia", "שקיעה", "sh'kee-AH", "calendar",
  "Sunset — the end of the halachic day.",
  "",
  "tzeit bein-hashmashot");
G("bein-hashmashot", "bein hashmashot|Bein Hashmashot", "בין השמשות", "BAYN ha-sh'ma-SHOT", "calendar",
  "Twilight — the uncertain time between sunset and nightfall.",
  "",
  "shkiah tzeit");
G("tzeit", "tzeit hakochavim|Tzeit HaKochavim|tzeit|Tzeit", "צאת הכוכבים", "TZAYT ha-ko-cha-VEEM", "calendar",
  "Nightfall — when three medium stars are visible, and the new Jewish day has surely begun.",
  "",
  "shkiah maariv havdalah");
G("shaah-zmanit", "sha'ah zmanit|halachic hour", "שעה זמנית", "sha-AH z'ma-NEET", "calendar",
  "An ‘halachic hour’ — a twelfth of the daylight, so longer in summer and shorter in winter.",
  "",
  "zmanim");
G("shmitah", "Shmitah|Shemitah|Shmita|Shemita", "שמיטה", "sh'mee-TAH", "calendar",
  "The Sabbatical year — every seventh year, the fields in Israel rest and debts are released.",
  "",
  "yovel");
G("yovel", "Yovel", "יובל", "yo-VEL", "calendar",
  "The Jubilee — every fiftieth year in Temple times, when land returned to its owners and slaves went free.",
  "",
  "shmitah");

// Months
G("tishrei", "Tishrei|Tishri", "תשרי", "teesh-RAY", "calendar",
  "The seventh Hebrew month (September–October) — home to Rosh Hashanah, Yom Kippur and Sukkot.", "", "rosh-hashanah");
G("cheshvan", "Cheshvan|Heshvan|Marcheshvan|Mar Cheshvan", "חשון", "CHESH-vahn", "calendar",
  "The eighth Hebrew month (October–November), the only month with no holidays.", "", "");
G("kislev", "Kislev", "כסלו", "KEES-lev", "calendar",
  "The ninth Hebrew month (November–December), when Chanukah begins.", "", "chanukah");
G("tevet", "Tevet|Teves", "טבת", "TAY-vet", "calendar",
  "The tenth Hebrew month (December–January).", "", "asara-btevet");
G("shevat", "Shevat|Sh'vat|Shvat", "שבט", "sh'VAHT", "calendar",
  "The eleventh Hebrew month (January–February), with Tu BiShvat.", "", "tu-bishvat");
G("adar", "Adar|Adar I|Adar II|Adars", "אדר", "ah-DAR", "calendar",
  "The twelfth Hebrew month (February–March), when Purim falls. Leap years add a second Adar.",
  "‘When Adar begins, joy increases.’", "purim");
G("nisan", "Nisan|Nissan", "ניסן", "nee-SAHN", "calendar",
  "The first month of the Hebrew year (March–April), when Pesach falls. No Tachanun all month.", "", "pesach");
G("iyar", "Iyar|Iyyar", "אייר", "ee-YAR", "calendar",
  "The second Hebrew month (April–May), counted through with the Omer.", "", "omer");
G("sivan", "Sivan", "סיון", "see-VAHN", "calendar",
  "The third Hebrew month (May–June), when Shavuot falls.", "", "shavuot");
G("tammuz", "Tammuz|Tamuz", "תמוז", "ta-MOOZ", "calendar",
  "The fourth Hebrew month (June–July). The Three Weeks of mourning start on the 17th.", "", "three-weeks");
G("av", "Av|Menachem Av", "אב", "AHV", "calendar",
  "The fifth Hebrew month (July–August), with Tisha B'Av and Tu B'Av.", "", "tisha-bav", { cs: true });
G("elul", "Elul|Elul's", "אלול", "eh-LOOL", "calendar",
  "The sixth Hebrew month (August–September) — a month of reflection and shofar before Rosh Hashanah.",
  "Chassidic teaching says in Elul ‘the King is in the field’ — God is especially close and easy to approach.",
  "selichot shofar ldavid teshuvah");

// ---------------------------------------------------------------------
// Holidays & fasts
// ---------------------------------------------------------------------
G("rosh-hashanah", "Rosh Hashanah|Rosh Hashana|Rosh HaShanah", "ראש השנה", "ROSH ha-sha-NAH", "holiday",
  "The Jewish New Year (1–2 Tishrei): a day of judgment, shofar and crowning God as King.",
  "It's less a party than a reset: who do I want to be this year?",
  "shofar tashlich simanim yom-kippur aseret-yemei-teshuvah");
G("yom-hadin", "Yom HaDin", "יום הדין", "YOM ha-DEEN", "holiday",
  "‘The Day of Judgment’ — another name for Rosh Hashanah.", "", "rosh-hashanah");
G("yamim-noraim", "Yamim Noraim|High Holidays|High Holy Days", "ימים נוראים", "ya-MEEM no-ra-EEM", "holiday",
  "‘Days of Awe’ — Rosh Hashanah, Yom Kippur and the days between.", "", "rosh-hashanah yom-kippur");
G("aseret-yemei-teshuvah", "Aseret Yemei Teshuva|Aseret Yemei Teshuvah|Ten Days of Repentance", "עשרת ימי תשובה", "ah-SEH-ret y'MAY t'shoo-VAH", "holiday",
  "The ten days from Rosh Hashanah to Yom Kippur, when a few words in the prayers change.",
  "The judgment is written but not yet sealed — every good deed counts double.",
  "rosh-hashanah yom-kippur teshuvah avinu-malkeinu");
G("shofar", "shofar|shofars", "שופר", "sho-FAR", "holiday",
  "A ram's horn, blown on Rosh Hashanah and every weekday morning in Elul.",
  "Its cry is like an alarm clock for the soul.",
  "rosh-hashanah elul tekiah");
G("tekiah", "tekiah|shevarim|teruah|tekiah gedolah", "תקיעה", "t'kee-AH", "holiday",
  "The shofar notes: tekiah (one long blast), shevarim (three broken sounds), teruah (nine short ones), tekiah gedolah (a very long one).",
  "The broken sounds are said to echo crying — a broken heart.",
  "shofar");
G("tashlich", "Tashlich", "תשליך", "tahsh-LEECH", "holiday",
  "A Rosh Hashanah prayer said by flowing water, symbolically ‘casting away’ our sins.",
  "",
  "rosh-hashanah",
  { cust: { chabad: "Chabad says it on the second day when the first is Shabbat — and doesn't shake out pockets." } });
G("simanim", "simanim|symbolic foods", "סימנים", "see-ma-NEEM", "holiday",
  "Symbolic foods on Rosh Hashanah night — apple in honey, pomegranate, a fish head — each with a ‘Yehi Ratzon’ wish.",
  "Each food is a tasty prayer for the year ahead.",
  "rosh-hashanah yehi-ratzon",
  { cust: {
    ashkenazi: "Mainly apple in honey; many add a few more.",
    sephardi: "A full ‘seder’ of many simanim, each with its own Yehi Ratzon.",
    chabad: "Apple in honey, pomegranate, and a head of a fish or ram."
  } });
G("tzom-gedaliah", "Tzom Gedaliah|Fast of Gedaliah", "צום גדליה", "TZOM g'dal-YAH", "holiday",
  "The fast day right after Rosh Hashanah, mourning the murder of Gedaliah, the last Jewish governor after the First Temple.",
  "",
  "taanit");
G("yom-kippur", "Yom Kippur|Yom HaKippurim", "יום כפור", "YOM kee-POOR", "holiday",
  "The Day of Atonement (10 Tishrei): a 25-hour fast of prayer, forgiveness and new beginnings.",
  "It's the holiest day of the year — and, surprisingly, a joyful one: we leave it forgiven.",
  "kol-nidrei neilah vidui kapparot kittel");
G("kapparot", "Kapparot|Kaparot|Kapparos", "כפרות", "ka-pa-ROT", "holiday",
  "A pre-Yom Kippur custom: money (or a chicken) is circled overhead and then given to charity.",
  "It's a dramatic way to picture what we deserve — and to turn it into tzedakah.",
  "yom-kippur tzedakah",
  { cust: { sephardi: "Some Sephardim don't do it at all; many who do use money.", chabad: "Done with a chicken where possible." } });
G("malkot", "malkot|malkos", "מלקות", "mal-KOT", "holiday",
  "Symbolic light lashes given before Yom Kippur, as a prompt to repent.", "", "yom-kippur");
G("hatarat-nedarim", "hatarat nedarim|Hatarat Nedarim", "התרת נדרים", "ha-ta-RAHT n'da-REEM", "holiday",
  "Annulment of vows before Rosh Hashanah, said before three men acting as a court.", "", "kol-nidrei");
G("sukkot", "Sukkot|Succot|Sukkos|Sukkot's", "סוכות", "soo-KOT", "holiday",
  "The autumn Festival of Booths (from 15 Tishrei), with meals in a sukkah and the Four Species.",
  "After the seriousness of Yom Kippur, it's ‘the season of our joy’.",
  "sukkah four-species ushpizin hoshana-rabbah");
G("sukkah", "sukkah|succah|sukkah's|sukkahs", "סוכה", "soo-KAH", "holiday",
  "A temporary hut with a roof of branches, where meals are eaten (and some sleep) during Sukkot.",
  "Leaving your solid house shows trust in God's protection.",
  "sukkot schach ushpizin");
G("schach", "schach|s'chach|sechach", "סכך", "s'CHACH", "holiday",
  "The leafy roof of a sukkah — cut plants like branches, bamboo or palm.", "", "sukkah");
G("four-species", "Four Species|arba minim|daled minim", "ארבעה מינים", "", "holiday",
  "The lulav (palm), etrog (citron), hadassim (myrtle) and aravot (willow), held and waved on Sukkot.",
  "The Midrash says they stand for four kinds of Jews — all held together.",
  "lulav etrog hadassim aravot sukkot", { cs: true });
G("lulav", "lulav", "לולב", "loo-LAHV", "holiday",
  "A palm branch — the largest of the Four Species, and often the name for the whole bundle.", "", "four-species");
G("etrog", "etrog|esrog|etrogim", "אתרוג", "et-ROG", "holiday",
  "A citron — a fragrant citrus fruit, one of the Four Species.", "", "four-species");
G("hadassim", "hadassim|hadas", "הדסים", "ha-da-SEEM", "holiday",
  "Myrtle branches — three are bound with the lulav.", "", "four-species");
G("aravot", "aravot|aravah", "ערבות", "ah-ra-VOT", "holiday",
  "Willow branches — two are bound with the lulav; more are beaten on Hoshana Rabbah.", "", "four-species hoshana-rabbah");
G("ushpizin", "Ushpizin", "אושפיזין", "oosh-pee-ZEEN", "holiday",
  "‘Guests’ — seven biblical figures (Abraham to David) symbolically welcomed into the sukkah, one each night.",
  "Welcoming them is a nudge to welcome real guests too.",
  "sukkah hachnasat-orchim",
  { cust: { chabad: "Chabad also welcomes seven Chassidic ‘guests’ — the Baal Shem Tov and the Rebbes." } });
G("hoshanot", "Hoshanot|Hoshanos", "הושענות", "ho-sha-NOT", "holiday",
  "Prayers for salvation said while circling the synagogue with the Four Species on Sukkot.", "", "hoshana-rabbah");
G("hoshana-rabbah", "Hoshana Rabbah|Hoshana Rabba|Hoshana Raba", "הושענא רבה", "ho-sha-NAH ra-BAH", "holiday",
  "The seventh day of Sukkot — seen as the final sealing of the year's judgment, with seven circuits and willow branches.",
  "",
  "sukkot hoshanot aravot");
G("shmini-atzeret", "Shmini Atzeret|Shemini Atzeret", "שמיני עצרת", "sh'mee-NEE ah-TZEH-ret", "holiday",
  "‘The Eighth Day of Assembly’ — a holiday right after Sukkot. In Israel it's the same day as Simchat Torah.",
  "God asks us to ‘stay one more day’ — like a host who doesn't want guests to leave.",
  "simchat-torah geshem");
G("simchat-torah", "Simchat Torah", "שמחת תורה", "seem-CHAHT to-RAH", "holiday",
  "‘Rejoicing of the Torah’ — the yearly Torah reading ends and starts again, with dancing.",
  "Everyone dances with the Torah — even those who can't read it.",
  "hakafot shmini-atzeret");
G("hakafot", "Hakafot|Hakafos", "הקפות", "ha-ka-FOT", "holiday",
  "Joyful circuits around the synagogue — with the Torah scrolls on Simchat Torah.", "", "simchat-torah");
G("geshem", "Geshem|Tefillat Geshem", "גשם", "GEH-shem", "holiday",
  "The prayer for rain, said on Shmini Atzeret.", "", "mashiv-haruach shmini-atzeret");
G("chanukah", "Chanukah|Hanukkah|Hanukah|Chanukah's", "חנוכה", "CHA-noo-kah", "holiday",
  "The eight-day Festival of Lights, from 25 Kislev, recalling the Maccabees and the oil that lasted eight days.",
  "Each night adds a light — a reminder that a little light pushes away a lot of darkness.",
  "chanukiah shamash al-hanissim hallel sufganiyot");
G("chanukiah", "chanukiah|chanukiyah|menorah", "חנוכיה", "cha-noo-kee-YAH", "holiday",
  "The Chanukah lamp — eight lights plus a helper light. (A menorah, strictly, is the Temple's seven-branched lamp.)", "", "chanukah shamash");
G("shamash", "shamash", "שמש", "sha-MAHSH", "holiday",
  "The ‘helper’ candle used to light the other Chanukah lights. (Also: a synagogue caretaker.)", "", "chanukiah");
G("sufganiyot", "sufganiyot|sufganiyah", "סופגניות", "soof-ga-nee-YOT", "food",
  "Jelly doughnuts, eaten on Chanukah for their oil.", "", "chanukah latkes");
G("latkes", "latkes|latke", "", "LAHT-kes", "food",
  "Fried potato pancakes, eaten on Chanukah.", "", "chanukah");
G("dreidel", "dreidel|sevivon", "סביבון", "DRAY-del", "holiday",
  "A four-sided spinning top for Chanukah, marked נ ג ה ש — ‘a great miracle happened there’ (in Israel: פ, ‘here’).", "", "chanukah");
G("gelt", "gelt|Chanukah gelt", "", "GELT", "holiday",
  "Yiddish for money — coins (or chocolate coins) given to children on Chanukah.", "", "chanukah");
G("asara-btevet", "Asara B'Tevet|Asarah B'Tevet|Tenth of Tevet", "עשרה בטבת", "ah-sa-RAH b'TAY-vet", "holiday",
  "The fast of 10 Tevet, when Babylon began the siege of Jerusalem.", "", "taanit tevet");
G("tu-bishvat", "Tu BiShvat|Tu B'Shvat|Tu Bishvat|Tu B'Shevat", "ט״ו בשבט", "TOO bee-sh'VAHT", "holiday",
  "The New Year for Trees (15 Shevat), celebrated with fruits of the Land of Israel.",
  "A day to notice fruit — and the blessings over it.",
  "shevat haetz");
G("purim", "Purim|Purim's", "פורים", "poo-REEM", "holiday",
  "The festival of the Book of Esther (14 Adar), celebrating the Jews' rescue from Haman's plot.",
  "God's name never appears in the Megillah — a reminder to see miracles hidden in everyday events.",
  "megillah mishloach-manot matanot-laevyonim seudat-purim");
G("taanit-esther", "Ta'anit Esther|Taanit Esther|Fast of Esther", "תענית אסתר", "ta-ah-NEET es-TER", "holiday",
  "The fast the day before Purim, recalling Esther's fast before she went to the king.", "", "purim taanit");
G("shushan-purim", "Shushan Purim", "שושן פורים", "shoo-SHAHN poo-REEM", "holiday",
  "Purim in walled cities like Jerusalem, a day later (15 Adar).", "", "purim");
G("purim-katan", "Purim Katan", "פורים קטן", "poo-REEM ka-TAHN", "holiday",
  "‘Little Purim’ — 14 Adar I in a leap year, a small festive day.", "", "purim adar");
G("megillah", "Megillah|Megillat|Megillat Esther", "מגילה", "m'gee-LAH", "holiday",
  "A scroll — usually the Book of Esther, read aloud on Purim night and morning.",
  "Every word must be heard; we drown out Haman's name with noise.",
  "purim");
G("mishloach-manot", "Mishloach Manot|Shalach Manos", "משלוח מנות", "meesh-LO-ach ma-NOT", "holiday",
  "Gifts of at least two ready-to-eat foods sent to a friend on Purim day.", "It builds friendship and unity.", "purim");
G("matanot-laevyonim", "Matanot La'evyonim|Matanot Laevyonim", "מתנות לאביונים", "ma-ta-NOT la-ev-yo-NEEM", "holiday",
  "Gifts to at least two poor people on Purim day.",
  "Maimonides says no joy is greater than gladdening the hearts of the poor.", "purim tzedakah");
G("seudat-purim", "Seudat Purim|Purim seudah", "סעודת פורים", "s'oo-DAHT poo-REEM", "holiday",
  "The festive Purim afternoon meal.", "", "purim");
G("machatzit-hashekel", "Machatzit HaShekel|Half-Shekel|half-shekel", "מחצית השקל", "ma-cha-TZEET ha-SHEH-kel", "holiday",
  "A donation before Purim recalling the half-shekel each Israelite gave to the Temple.", "", "purim");
G("hamantaschen", "hamantaschen|oznei Haman", "", "HA-man-tah-shen", "food",
  "Triangular filled cookies eaten on Purim.", "", "purim");
G("pesach", "Pesach|Pesach's", "פסח", "PEH-sach", "holiday",
  "Passover — the spring festival of the Exodus from Egypt, from 15 Nisan, with matzah and the Seder.",
  "It's the birthday of the Jewish people — the night we went from slaves to free.",
  "seder matzah chametz haggadah omer");
G("chametz", "chametz|chometz|hametz", "חמץ", "cha-METZ", "food",
  "Leavened grain — bread, pasta, beer and the like — not eaten or owned on Pesach.",
  "Chassidic teaching sees puffed-up dough as a picture of ego.",
  "pesach bedikat-chametz mechirat-chametz kitniyot");
G("bedikat-chametz", "Bedikat Chametz|Bedikas Chametz", "בדיקת חמץ", "b'dee-KAHT cha-METZ", "holiday",
  "The search for chametz by candlelight on the night before Pesach.", "", "chametz biur-chametz");
G("biur-chametz", "Biur Chametz|bi'ur chametz", "ביעור חמץ", "bee-OOR cha-METZ", "holiday",
  "Burning the last chametz on the morning before Pesach.", "", "chametz");
G("mechirat-chametz", "mechirat chametz|Mechirat Chametz|selling chametz", "מכירת חמץ", "m'chee-RAHT cha-METZ", "holiday",
  "Selling your chametz to a non-Jew, through a rabbi, for the length of Pesach.", "", "chametz");
G("taanit-bechorot", "Ta'anit Bechorot|Fast of the Firstborn", "תענית בכורות", "ta-ah-NEET b'cho-ROT", "holiday",
  "The fast of firstborn sons on the day before Pesach — usually ended by joining a siyum.", "", "siyum pesach");
G("siyum", "siyum", "סיום", "see-YOOM", "practice",
  "A celebration on finishing a tractate of Talmud or another major text.", "", "talmud taanit-bechorot");
G("seder", "Seder|Seders|Seder's", "סדר", "SEH-der", "holiday",
  "‘Order’ — the Pesach night meal with matzah, wine and the Haggadah, retelling the Exodus.",
  "It's built around children's questions — learning by asking.",
  "haggadah matzah maror charoset karpas afikoman");
G("haggadah", "Haggadah|Haggadahs|Hagaddah", "הגדה", "ha-ga-DAH", "holiday",
  "‘Telling’ — the book that guides the Pesach Seder.", "", "seder");
G("matzah", "matzah|matzo|matzot|matzos|shmurah matzah|shmura matzah", "מצה", "ma-TZAH", "food",
  "Unleavened bread, eaten on Pesach. Shmurah matzah is ‘guarded’ from water from harvest on.",
  "The ‘bread of affliction’ and also the bread of freedom — there was no time to let it rise.",
  "pesach seder chametz");
G("maror", "maror", "מרור", "ma-ROR", "food",
  "Bitter herbs at the Seder, recalling the bitterness of slavery.", "", "seder");
G("charoset", "charoset|charoses", "חרוסת", "cha-RO-set", "food",
  "A sweet paste of fruit, nuts and wine at the Seder, recalling the mortar of slavery.", "", "seder");
G("karpas", "karpas", "כרפס", "kar-PAHS", "food",
  "A vegetable dipped in salt water near the start of the Seder.", "", "seder");
G("afikoman", "afikoman", "אפיקומן", "ah-fee-ko-MAHN", "holiday",
  "The half-matzah hidden at the Seder and eaten at the end.", "", "seder");
G("mah-nishtanah", "Mah Nishtanah|Ma Nishtana", "מה נשתנה", "MAH neesh-ta-NAH", "holiday",
  "‘Why is this night different?’ — the Four Questions asked by the youngest at the Seder.", "", "seder");
G("kitniyot", "kitniyot|kitniyos", "קטניות", "keet-nee-YOT", "food",
  "Rice, corn, beans and similar foods.", "",
  "pesach chametz",
  { cust: {
    ashkenazi: "Not eaten on Pesach.",
    sefard: "Not eaten on Pesach.",
    sephardi: "Most Sephardim eat kitniyot on Pesach (some families avoid rice).",
    chabad: "Not eaten on Pesach."
  } });
G("gebrochts", "gebrochts|gebroktz|sheruya", "", "geh-BROCHTS", "food",
  "Matzah that has touched liquid (like matzah balls).", "",
  "matzah pesach",
  { cust: {
    ashkenazi: "Most Ashkenazim eat gebrochts.",
    sefard: "Many Chassidim avoid gebrochts except on the last day of Pesach.",
    sephardi: "Gebrochts is eaten.",
    chabad: "Avoided all Pesach except on the last day (outside Israel)."
  } });
G("mimouna", "Mimouna", "מימונה", "mee-MOO-nah", "holiday",
  "A Moroccan celebration the night Pesach ends — open houses, mufleta pancakes and blessings for success.", "", "pesach");
G("pesach-sheni", "Pesach Sheni", "פסח שני", "PEH-sach shay-NEE", "holiday",
  "‘Second Pesach’ (14 Iyar) — a second chance for those who missed the Pesach offering.",
  "Its lesson: it's never too late.", "pesach");
G("omer", "Omer|Sefirat HaOmer|Sefirat Haomer|Counting the Omer|Omer's", "עומר", "OH-mer", "holiday",
  "The 49-day count from the second night of Pesach to Shavuot, one day at a time, each night with a blessing.",
  "Counting each day turns waiting into growing — one trait at a time.",
  "pesach shavuot lag-baomer",
  { cust: {
    ashkenazi: "The count ends ‘ba'omer’ (‘in the Omer’).",
    sefard: "The count ends ‘la'omer’ (‘of the Omer’).",
    sephardi: "The count ends ‘la'omer’.",
    chabad: "The count ends ‘la'omer’."
  } });
G("lag-baomer", "Lag BaOmer|Lag B'Omer|Lag Baomer", "ל״ג בעומר", "LAHG ba-OH-mer", "holiday",
  "The 33rd day of the Omer — a break from its mourning, with bonfires, haircuts and weddings.",
  "It's the yahrzeit of Rabbi Shimon bar Yochai, who asked that it be a day of joy.",
  "omer rashbi upsherin");
G("upsherin", "upsherin|upsherins|chalakah|halakeh", "", "OOP-sheh-reen", "life",
  "A three-year-old boy's first haircut, a festive milestone; he starts wearing a kippah and tzitzit.",
  "Like a young tree whose fruit isn't picked for three years, the child's hair grows until three.",
  "lag-baomer kippah",
  { cust: { sephardi: "Called chalakah; many do it at Meron on Lag BaOmer.", chabad: "Done at three, often with the child's first aleph-bet lesson." } });
G("shavuot", "Shavuot|Shavuos|Shavuot's", "שבועות", "sha-voo-OT", "holiday",
  "The festival of the giving of the Torah at Sinai (6 Sivan), seven weeks after Pesach.",
  "It's the wedding day of God and the Jewish people.",
  "omer tikkun-leil-shavuot akdamut");
G("tikkun-leil-shavuot", "Tikkun Leil Shavuot", "תיקון ליל שבועות", "tee-KOON LAYL sha-voo-OT", "holiday",
  "All-night Torah study on the first night of Shavuot.", "We stay up to show we're eager, unlike the Israelites who overslept at Sinai.", "shavuot");
G("akdamut", "Akdamut|Akdamus", "אקדמות", "ak-da-MOOT", "holiday",
  "An Aramaic poem praising God and the Torah, sung on Shavuot in Ashkenazi synagogues.", "", "shavuot");
G("azharot", "Azharot", "אזהרות", "az-ha-ROT", "holiday",
  "Poems listing the 613 commandments, read by Sephardim on Shavuot.", "", "shavuot");
G("bikkurim", "Bikkurim", "ביכורים", "bee-koo-REEM", "holiday",
  "The first fruits brought to the Temple, from Shavuot on.", "", "shavuot");
G("yom-hashoah", "Yom HaShoah|Yom Hashoah", "יום השואה", "YOM ha-sho-AH", "holiday",
  "Holocaust Remembrance Day (around 27 Nisan).", "", "shoah");
G("shoah", "Shoah", "שואה", "sho-AH", "ideas",
  "The Holocaust.", "", "yom-hashoah");
G("yom-hazikaron", "Yom HaZikaron|Yom Hazikaron", "יום הזכרון", "YOM ha-zee-ka-RON", "holiday",
  "Israel's Memorial Day for fallen soldiers and victims of terror, the day before Yom HaAtzma'ut.", "", "yom-haatzmaut");
G("yom-haatzmaut", "Yom HaAtzma'ut|Yom HaAtzmaut|Yom Ha'atzmaut|Yom HaAtzma", "יום העצמאות", "YOM ha-atz-ma-OOT", "holiday",
  "Israel's Independence Day (around 5 Iyar).", "", "yom-hazikaron yom-yerushalayim");
G("yom-yerushalayim", "Yom Yerushalayim", "יום ירושלים", "YOM y'roo-sha-LA-yeem", "holiday",
  "Jerusalem Day (28 Iyar), marking the city's reunification in 1967.", "", "yerushalayim");
G("tzom-tammuz", "Shiva Asar B'Tammuz|Tzom Tammuz|17 Tammuz|Seventeenth of Tammuz", "שבעה עשר בתמוז", "shee-VAH ah-SAR b'ta-MOOZ", "holiday",
  "The fast of 17 Tammuz, when Jerusalem's walls were breached. It begins the Three Weeks.", "", "three-weeks taanit");
G("three-weeks", "Three Weeks|Bein HaMetzarim|Bein Hametzarim", "בין המצרים", "", "holiday",
  "The mourning period from 17 Tammuz to Tisha B'Av — no weddings, music or haircuts.",
  "We remember what was lost so we can long for it to be rebuilt.",
  "nine-days tisha-bav",
  { cs: true, cust: {
    ashkenazi: "No haircuts or music for all three weeks.",
    sephardi: "Most restrictions start only in the week of Tisha B'Av; many Sephardim avoid music for all three weeks."
  } });
G("nine-days", "Nine Days", "תשעת הימים", "", "holiday",
  "The first nine days of Av — the most intense part of the mourning: no meat or wine except on Shabbat.", "",
  "three-weeks tisha-bav",
  { cs: true, cust: {
    ashkenazi: "No meat or wine from Rosh Chodesh Av.",
    sephardi: "Many avoid meat from Rosh Chodesh Av; by strict Sephardi custom, only in the week of Tisha B'Av.",
    chabad: "No meat or wine from Rosh Chodesh Av, and a siyum each day."
  } });
G("tisha-bav", "Tisha B'Av|Tisha BAv|Tisha B'Av's|Ninth of Av", "תשעה באב", "TEESH-ah b'AHV", "holiday",
  "The 9th of Av — the fast mourning the destruction of both Temples and other tragedies.",
  "The saddest day of the year — yet the Sages say Mashiach will be born on it.",
  "eichah kinot three-weeks");
G("eichah", "Eichah|Eicha", "איכה", "ay-CHAH", "books",
  "The Book of Lamentations, read on Tisha B'Av night.", "", "tisha-bav kinot");
G("kinot", "Kinot|Kinnot", "קינות", "kee-NOT", "holiday",
  "Elegies said on the morning of Tisha B'Av, sitting on the floor.", "", "tisha-bav");
G("tu-bav", "Tu B'Av|Tu BeAv", "ט״ו באב", "TOO b'AHV", "holiday",
  "The 15th of Av — a day of joy, love and matchmaking.", "", "av");
G("behab", "BeHaB|Behab|BaHaB", "בה״ב", "beh-HAHV", "holiday",
  "Monday–Thursday–Monday after Pesach and Sukkot, kept by some with fasting or Selichot.", "", "selichot");
G("taanit", "Ta'anit|Taanit|fast day|tzom", "תענית", "ta-ah-NEET", "holiday",
  "A fast day. The minor fasts go from dawn to nightfall; Yom Kippur and Tisha B'Av last a full day. (Also a tractate of the Talmud.)",
  "Fasting is meant to turn the heart, not just empty the stomach.",
  "aneinu tzom-gedaliah asara-btevet tzom-tammuz");
G("hillula", "Hillula|hillulot", "הילולא", "hee-loo-LAH", "holiday",
  "The anniversary of a tzaddik's passing, celebrated with joy and gatherings.", "", "yahrzeit tzaddik");
G("yud-tes-kislev", "Yud-Tes Kislev|19 Kislev", "י״ט כסלו", "YOOD-tes KEES-lev", "holiday",
  "19 Kislev — the Alter Rebbe's release from prison in 1798, the ‘Rosh Hashanah of Chassidism’.", "", "alter-rebbe chabad");
G("yud-shevat", "Yud Shevat|10 Shevat", "י׳ שבט", "YOOD sh'VAHT", "holiday",
  "10 Shevat — the yahrzeit of the Previous Rebbe (1950) and the day the Lubavitcher Rebbe took up leadership.", "", "rebbe chabad");
G("yud-beis-tammuz", "Yud-Beis Tammuz|12 Tammuz", "י״ב תמוז", "YOOD-bays ta-MOOZ", "holiday",
  "12–13 Tammuz — the Previous Lubavitcher Rebbe's release from Soviet prison in 1927.", "", "chabad");
G("gimmel-tammuz", "Gimmel Tammuz|3 Tammuz", "ג׳ תמוז", "GEE-mel ta-MOOZ", "holiday",
  "3 Tammuz — the yahrzeit of the Lubavitcher Rebbe (1994).", "", "rebbe ohel");
G("chai-elul", "Chai Elul|18 Elul", "ח״י אלול", "CHAI eh-LOOL", "holiday",
  "18 Elul — the birthday of the Baal Shem Tov and the Alter Rebbe.", "", "baal-shem-tov alter-rebbe");

// ---------------------------------------------------------------------
// Mitzvot & objects
// ---------------------------------------------------------------------
G("mitzvah", "mitzvah|mitzvot|mitzva|mitzvos|mitzvah's", "מצוה", "meetz-VAH", "practice",
  "A commandment — and, more loosely, any good deed. Tradition counts 613 in the Torah.",
  "‘Mitzvah’ is related to ‘connection’: each one links us to God.",
  "halacha torah");
G("tefillin", "tefillin|t'filin|tfillin|tefilin", "תפילין", "t'fee-LEEN", "practice",
  "Black leather boxes holding handwritten Torah passages, strapped to the arm and head during weekday morning prayers.",
  "They bind mind, heart and hand to God's service — a daily physical commitment.",
  "tallit shacharit misheyakir bar-mitzvah",
  { cust: {
    ashkenazi: "Wound on the arm counter-clockwise (outward).",
    sephardi: "Wound on the arm clockwise (inward).",
    chabad: "Wound outward; many also put on ‘Rabbeinu Tam’ tefillin after prayers."
  } });
G("rabbeinu-tam", "Rabbeinu Tam", "רבינו תם", "ra-BAY-noo TAHM", "people",
  "A 12th-century French scholar, Rashi's grandson. ‘Rabbeinu Tam tefillin’ hold the same passages in a different order.", "", "tefillin");
G("tallit", "tallit|tallis|talit|tallitot", "טלית", "ta-LEET", "practice",
  "A prayer shawl with tzitzit on its four corners, worn during morning prayers.",
  "Wrapping yourself in it is like being wrapped in God's commandments.",
  "tzitzit tefillin tallit-katan",
  { cust: {
    ashkenazi: "Many Ashkenazim wear a tallit only after marriage.",
    sephardi: "Worn from bar mitzvah on.",
    chabad: "Worn after marriage."
  } });
G("tallit-katan", "tallit katan|arba kanfot", "טלית קטן", "ta-LEET ka-TAHN", "practice",
  "A small four-cornered garment with tzitzit, worn under (or over) a shirt all day.", "", "tzitzit");
G("tzitzit", "tzitzit|tzitzis|tzitzit's", "ציצית", "tzee-TZEET", "practice",
  "Knotted fringes on the corners of a four-cornered garment.",
  "‘You will see them and remember all the commandments’ — a reminder you wear.",
  "tallit tallit-katan");
G("kippah", "kippah|kippot|kipa|yarmulke", "כיפה", "kee-PAH", "practice",
  "A skullcap. Yiddish: yarmulke.",
  "A sign of awe — there's always Someone above us.",
  "upsherin");
G("mezuzah", "mezuzah|mezuzot|m'zuzah|mezuzah's", "מזוזה", "m'zoo-ZAH", "practice",
  "A handwritten parchment with the Shema, fixed to the right doorpost of a Jewish home's doors.",
  "It marks the home as a Jewish home and is a sign of God's protection.",
  "shema sofer");
G("sofer", "sofer|soferim", "סופר", "so-FER", "people",
  "A scribe trained to write Torah scrolls, tefillin and mezuzot by hand.", "", "sefer-torah tefillin mezuzah");
G("tzedakah", "tzedakah|tzedaka|tzedakah's", "צדקה", "tz'da-KAH", "practice",
  "Giving to those in need. The word comes from ‘tzedek’ — justice.",
  "In Jewish thought, giving isn't charity but doing what's right.",
  "pushke gemach maaser");
G("pushke", "pushke|pushka", "", "POOSH-keh", "practice",
  "Yiddish for a tzedakah box kept at home.", "Dropping in a coin before candle lighting is a beloved habit.", "tzedakah");
G("maaser", "ma'aser|maaser", "מעשר", "ma-ah-SER", "practice",
  "A tenth — giving ten percent of your income to tzedakah.", "", "tzedakah");
G("gemach", "gemach|gemachs", "גמ״ח", "g'MAHCH", "practice",
  "A free-loan fund or lending library of anything — money, dishes, wedding dresses.", "", "chesed tzedakah");
G("kittel", "kittel", "", "KEE-tel", "practice",
  "A plain white robe worn on Yom Kippur, at the Seder (by some), and by a groom.", "", "yom-kippur");
G("tzniut", "tzniut|tznius", "צניעות", "tz'nee-OOT", "practice",
  "Modesty — in dress, speech and behavior.",
  "It's about dignity: who you are matters more than how you look.",
  "");
G("sheitel", "sheitel|tichel", "", "SHAY-tel", "practice",
  "A sheitel is a wig; a tichel a headscarf — worn by many married women to cover their hair.", "", "tzniut");
G("peyot", "peyot|payot|peyos", "פאות", "pay-OT", "practice",
  "Sidelocks — the hair at the temples, left uncut.", "", "upsherin");
G("shaatnez", "shaatnez|shatnez", "שעטנז", "shah-AHT-nez", "practice",
  "A mix of wool and linen in one garment, which the Torah forbids.", "", "");
G("mikveh", "mikveh|mikvah|mikvaot|mikva", "מקוה", "meek-VEH", "practice",
  "A pool of natural water for ritual immersion — for married women monthly, for conversion, and for new dishes.",
  "Water marks a new beginning — a kind of rebirth.",
  "tevilah tevilat-kelim giyur");
G("tevilah", "tevilah|tevila", "טבילה", "t'vee-LAH", "practice",
  "Immersion in a mikveh.", "", "mikveh");
G("tevilat-kelim", "tevilat kelim|Tevilat Kelim|t'vilat kelim", "טבילת כלים", "t'vee-LAHT kay-LEEM", "food",
  "Immersing new metal or glass dishes in a mikveh before first use.", "", "mikveh kashrut");
G("genizah", "genizah|geniza", "גניזה", "g'nee-ZAH", "practice",
  "A storage place for worn-out holy books and objects until they're buried.", "", "");
G("hechsher", "hechsher|hashgacha", "הכשר", "hech-SHER", "food",
  "A kosher certification symbol on food packaging.", "", "kashrut");

// ---------------------------------------------------------------------
// Food & kashrut
// ---------------------------------------------------------------------
G("kashrut", "kashrut|kosher|kashrus", "כשרות", "kahsh-ROOT", "food",
  "The Jewish dietary laws. ‘Kosher’ means fit — for food, and also for ritual objects.",
  "Even eating becomes a mindful, holy act.",
  "fleishig milchig pareve hechsher");
G("fleishig", "fleishig|fleishigs|basari", "", "FLAY-shig", "food",
  "Yiddish for ‘meaty’ — meat food and the dishes used for it.", "", "milchig pareve kashrut");
G("milchig", "milchig|milchigs|chalavi", "", "MEEL-chig", "food",
  "Yiddish for ‘dairy’ — dairy food and its dishes, kept separate from meat.", "", "fleishig pareve");
G("pareve", "pareve|parve", "", "PAR-veh", "food",
  "Neither meat nor dairy — like fish, eggs, fruit and vegetables.", "", "fleishig milchig");
G("shochet", "shochet|shechita", "שוחט", "sho-CHET", "food",
  "A ritual slaughterer, trained to make meat kosher (shechita).", "", "kashrut");
G("pat-yisrael", "pat Yisrael|pas Yisroel", "פת ישראל", "PAHT yees-ra-EL", "food",
  "Bread baked with a Jew's involvement; some eat only this, especially in the Ten Days of Repentance.", "", "aseret-yemei-teshuvah");
G("kugel", "kugel", "", "KOO-gel", "food",
  "A baked pudding of noodles or potatoes, a Shabbat favorite.", "", "shabbat");
G("kreplach", "kreplach", "", "KREP-lach", "food",
  "Meat-filled dumplings, eaten before Yom Kippur, on Hoshana Rabbah and Purim.", "", "");
G("lekach", "lekach", "", "LEH-kach", "food",
  "Yiddish for honey cake — asking for (and giving) it before Yom Kippur is a Chabad custom.", "", "");
G("tzimmes", "tzimmes|tzimmis", "", "TZEE-mes", "food",
  "A sweet carrot stew for Rosh Hashanah.", "", "simanim");
G("maamoul", "ma'amoul|maamoul", "", "ma-MOOL", "food",
  "Date- or nut-filled semolina cookies, a Sephardi favorite for festivals.", "", "");
G("mufleta", "mufleta", "", "moof-LEH-tah", "food",
  "A thin Moroccan pancake with honey, the star of Mimouna.", "", "mimouna");

// ---------------------------------------------------------------------
// Life & family
// ---------------------------------------------------------------------
G("brit-milah", "Brit Milah|bris|brit", "ברית מילה", "B'REET mee-LAH", "life",
  "The covenant of circumcision, on a baby boy's eighth day.", "It's the oldest Jewish ritual, from Abraham.", "mohel");
G("mohel", "mohel", "מוהל", "mo-HEL", "life", "The person trained to perform a brit milah.", "", "brit-milah");
G("pidyon-haben", "Pidyon HaBen", "פדיון הבן", "peed-YON ha-BEN", "life",
  "‘Redeeming the firstborn’ — a ceremony for a firstborn son at 31 days, with a Kohen.", "", "kohen");
G("bar-mitzvah", "Bar Mitzvah|Bat Mitzvah|Bas Mitzvah|bar mitzva|bat mitzva", "בר מצוה", "BAR meetz-VAH", "life",
  "Coming of age — 13 for boys, 12 for girls — when a child becomes responsible for the mitzvot.",
  "It's not the party that makes it happen; it happens on the birthday itself.",
  "tefillin aliyah");
G("chatan", "chatan|chosson", "חתן", "cha-TAHN", "life", "A groom.", "", "kallah chuppah");
G("kallah", "kallah|kalla", "כלה", "ka-LAH", "life", "A bride.", "", "chatan chuppah");
G("chuppah", "chuppah|chupah|huppah", "חופה", "choo-PAH", "life",
  "The wedding canopy — a symbol of the couple's new home.", "", "ketubah sheva-brachot");
G("ketubah", "Ketubah", "כתובה", "k'too-BAH", "life",
  "The Jewish marriage contract, protecting the wife.", "", "chuppah");
G("sheva-brachot", "Sheva Brachot|Sheva Berachot", "שבע ברכות", "SHEH-vah b'ra-CHOT", "life",
  "The seven wedding blessings — and the week of festive meals after a wedding.", "", "chuppah");
G("shalom-bayit", "shalom bayit|shalom bayis", "שלום בית", "sha-LOM BA-yeet", "life",
  "Peace in the home — harmony between spouses and family.", "The Sages put it above almost everything.", "");
G("taharat-hamishpacha", "taharat hamishpacha|family purity", "טהרת המשפחה", "ta-ha-RAHT ha-meesh-pa-CHAH", "life",
  "The laws of family purity — married couples separate during and after menstruation, until the wife immerses in a mikveh.", "", "mikveh");
G("chinuch", "chinuch", "חינוך", "chee-NOOCH", "life",
  "Jewish education — teaching children mitzvot step by step, by doing them.", "", "");
G("shiva", "shiva|shivah|sitting shiva", "שבעה", "shee-VAH", "life",
  "The seven days of mourning after a close relative's funeral, at home, when friends come to comfort.",
  "Visitors don't need clever words — being there is the comfort.",
  "shloshim nichum-aveilim kaddish");
G("shloshim", "shloshim|sh'loshim", "שלושים", "sh'lo-SHEEM", "life",
  "The first thirty days of mourning.", "", "shiva yahrzeit");
G("yahrzeit", "yahrzeit|yahrtzeit|yortzeit|azkarah", "יארצייט", "YAHR-tzite", "life",
  "The yearly anniversary of a death on the Hebrew calendar, marked with a 24-hour candle, Kaddish and good deeds.", "", "kaddish yizkor hashkavah");
G("levayah", "levayah|levaya", "לויה", "l'va-YAH", "life", "A funeral — ‘accompanying’ the person on their last journey.", "", "shiva");
G("mazal-tov", "Mazal Tov|Mazel Tov", "מזל טוב", "MA-zahl TOV", "life", "‘Congratulations!’", "", "");
G("lchaim", "l'chaim|l'chayim|L'Chaim", "לחיים", "l'CHA-yeem", "life", "‘To life!’ — the Jewish toast.", "", "");
G("simcha", "simcha|simchah|simchas", "שמחה", "seem-CHAH", "life",
  "Joy — and a happy occasion, like a wedding.", "‘It's a great mitzvah to always be joyful.’", "");
G("giyur", "giyur|ger|gerim|giyoret", "גיור", "gee-YOOR", "life",
  "Conversion to Judaism — learning, accepting the mitzvot, and immersion in a mikveh before a beit din (and circumcision for men). A convert is a ger.",
  "The Torah commands us 36 times to love and protect the convert.",
  "beit-din mikveh kabbalat-mitzvot");
G("beit-din", "beit din|beis din", "בית דין", "BAYT DEEN", "people",
  "A rabbinical court of three judges — for conversions, divorces, disputes and more.", "", "giyur");
G("kabbalat-mitzvot", "kabbalat mitzvot|kabbalat ol mitzvot", "קבלת מצוות", "ka-ba-LAHT meetz-VOT", "life",
  "Accepting the mitzvot — the heart of conversion.", "", "giyur");

// ---------------------------------------------------------------------
// Ideas & values
// ---------------------------------------------------------------------
G("halacha", "halacha|halachah|halakha|halachic|halachically|halachot", "הלכה", "ha-la-CHAH", "ideas",
  "Jewish law — the practical ‘way to walk’ through life.", "It turns big values into daily steps.", "minhag mitzvah shulchan-aruch");
G("minhag", "minhag|minhagim", "מנהג", "meen-HAHG", "ideas",
  "A custom kept by a community for generations — not strictly law, but taken seriously.",
  "‘A custom of Israel is Torah’ — it's how families carry their tradition.",
  "halacha nusach");
G("torah", "Torah|Torah's", "תורה", "to-RAH", "books",
  "Narrowly, the Five Books of Moses; more broadly, all Jewish teaching built on them.",
  "‘Torah’ means teaching — a guide for living.",
  "tanach chumash talmud oral-torah");
G("oral-torah", "Oral Torah|Torah She'Ba'al Peh", "תורה שבעל פה", "", "books",
  "The teachings passed down alongside the written Torah, later recorded in the Mishnah and Talmud.", "", "mishnah talmud");
G("hashem", "Hashem|Hashem's|HaShem", "השם", "ha-SHEM", "ideas",
  "‘The Name’ — how Jews refer to God in everyday speech, out of respect.", "", "adonai");
G("adonai", "Adonai|Elohim|Elokim|Adoshem|Elokeinu|Eloheinu", "", "ah-do-NAI", "ideas",
  "Names of God used in prayer. Outside prayer people say ‘Hashem’, or change a letter (Elokim, Adoshem) out of respect.", "", "hashem");
G("hakadosh-baruch-hu", "Hakadosh Baruch Hu", "הקב״ה", "ha-ka-DOSH ba-ROOCH HOO", "ideas",
  "‘The Holy One, blessed be He’ — a way of speaking about God.", "", "hashem");
G("shechinah", "Shechinah|Shechina", "שכינה", "sh'chee-NAH", "ideas",
  "God's indwelling Presence in the world.", "", "");
G("baruch-hashem", "Baruch Hashem|B'ezrat Hashem|Im yirtzeh Hashem", "ברוך השם", "ba-ROOCH ha-SHEM", "ideas",
  "‘Thank God’ (Baruch Hashem), ‘with God's help’ (B'ezrat Hashem), ‘God willing’ (Im yirtzeh Hashem).", "", "hashem");
G("teshuvah", "teshuvah|teshuva|t'shuvah", "תשובה", "t'shoo-VAH", "ideas",
  "‘Return’ — repentance: admitting a mistake, regretting it, and choosing differently.",
  "It's never too late; the Sages say it even turns mistakes into merits.",
  "elul aseret-yemei-teshuvah vidui");
G("chesed", "chesed|gemilut chasadim", "חסד", "CHEH-sed", "ideas",
  "Loving-kindness — doing good beyond what's required. Gemilut chasadim: acts of kindness.",
  "The world, says Pirkei Avot, stands on Torah, prayer and kindness.",
  "tzedakah bikur-cholim hachnasat-orchim");
G("emunah", "emunah|emuna|bitachon", "אמונה", "eh-moo-NAH", "ideas",
  "Faith in God; bitachon is trust that God cares for us.", "", "");
G("kavanah", "kavanah|kavana|kavanot", "כוונה", "ka-va-NAH", "ideas",
  "Intention — meaning what you say and do in prayer and mitzvot.", "Even a few words with heart beat many without.", "tefillah");
G("kiddush-hashem", "Kiddush Hashem|Chillul Hashem", "קידוש השם", "kee-DOOSH ha-SHEM", "ideas",
  "Kiddush Hashem: behaving in a way that brings honor to God's name. Chillul Hashem: the opposite.", "", "");
G("tikkun-olam", "tikkun olam", "תיקון עולם", "tee-KOON o-LAHM", "ideas",
  "‘Repairing the world’ — making the world better, in God's image.", "", "");
G("ahavat-yisrael", "Ahavat Yisrael|ahavas Yisroel", "אהבת ישראל", "ah-ha-VAHT yees-ra-EL", "ideas",
  "Love for every Jew.", "‘Love your fellow as yourself’ — Rabbi Akiva called it a great rule of the Torah.", "");
G("derech-eretz", "derech eretz", "דרך ארץ", "DEH-rech EH-retz", "ideas",
  "Good manners and decency.", "‘Derech eretz comes before Torah.’", "");
G("lashon-hara", "lashon hara|lashon harah|lashon-hara", "לשון הרע", "la-SHON ha-RAH", "ideas",
  "‘Evil speech’ — saying negative things about others, even if true.",
  "Words can build or destroy; guarding them is a daily mitzvah.",
  "chafetz-chaim");
G("onaat-devarim", "ona'at devarim|onaat devarim", "אונאת דברים", "o-na-AHT d'va-REEM", "ideas",
  "Hurting someone with words — teasing, shaming or reminding them of their past.", "", "lashon-hara");
G("hachnasat-orchim", "hachnasat orchim|hachnosas orchim", "הכנסת אורחים", "hach-na-SAHT or-CHEEM", "ideas",
  "Welcoming guests — Abraham's signature mitzvah.", "", "ushpizin");
G("bikur-cholim", "bikur cholim|bikkur cholim", "ביקור חולים", "bee-KOOR cho-LEEM", "ideas",
  "Visiting the sick.", "The Talmud says each visit takes away a little of the illness.", "chesed");
G("nichum-aveilim", "nichum aveilim|comforting mourners|aveilim", "ניחום אבלים", "nee-CHOOM ah-vay-LEEM", "ideas",
  "Comforting mourners, usually during shiva.", "", "shiva");
G("pikuach-nefesh", "pikuach nefesh", "פיקוח נפש", "pee-KOO-ach NEH-fesh", "ideas",
  "Saving a life — which overrides almost every other mitzvah, including Shabbat and Yom Kippur.", "", "");
G("bal-tashchit", "bal tashchit", "בל תשחית", "BAHL tahsh-CHEET", "ideas",
  "‘Do not destroy’ — the mitzvah not to waste or ruin useful things.", "", "");
G("tzaar-baalei-chayim", "tza'ar ba'alei chayim|tzaar baalei chaim", "צער בעלי חיים", "TZA-ar ba-ah-LAY CHA-yeem", "ideas",
  "Not causing animals pain — and caring for them.", "", "");
G("hashavat-aveidah", "hashavat aveidah|hashavas aveida", "השבת אבידה", "ha-sha-VAHT ah-vay-DAH", "ideas",
  "Returning lost property to its owner.", "", "");
G("kibbud-av-vaem", "kibbud av va'em", "כיבוד אב ואם", "kee-BOOD AHV va-AYM", "ideas",
  "Honoring your father and mother — one of the Ten Commandments.", "", "");
G("hakarat-hatov", "hakarat hatov", "הכרת הטוב", "ha-ka-RAHT ha-TOV", "ideas",
  "Recognizing the good — gratitude.", "", "modeh-ani");
G("yirat-shamayim", "yirat shamayim|yirah", "יראת שמים", "yeer-AHT sha-MA-yeem", "ideas",
  "Awe of heaven — living with the sense that God is present.", "", "");
G("yetzer-hara", "yetzer hara|yetzer hatov", "יצר הרע", "YAY-tzer ha-RAH", "ideas",
  "The inner pull toward selfishness (yetzer hara) and toward good (yetzer hatov).", "", "");
G("neshamah", "neshamah|neshama|neshamot", "נשמה", "n'sha-MAH", "ideas",
  "The soul.", "", "elokai-neshama");
G("mussar", "Mussar", "מוסר", "moo-SAR", "ideas",
  "The study and practice of Jewish ethics and character growth.", "", "rabbi-yisrael-salanter");
G("chassidut", "Chassidut|Chassidus|Chassidism", "חסידות", "cha-see-DOOT", "ideas",
  "Chassidic teaching — the joyful, mystical way founded by the Baal Shem Tov.", "", "baal-shem-tov chabad tanya");
G("kabbalah", "Kabbalah|Kabbalistic|Kabbalists|Kabbalist", "קבלה", "ka-ba-LAH", "ideas",
  "Jewish mysticism — teachings about God's inner workings and the soul.", "", "zohar arizal sefirot");
G("sefirot", "sefirot|sefiros", "ספירות", "s'fee-ROT", "ideas",
  "In Kabbalah, God's ten attributes, like kindness and discipline — also counted in the Omer.", "", "kabbalah omer");
G("mashiach", "Mashiach|Moshiach|Moshiach's", "משיח", "ma-SHEE-ach", "ideas",
  "The Messiah — a future king from David's line who will bring peace and rebuild the Temple.", "", "geulah");
G("geulah", "geulah", "גאולה", "g'oo-LAH", "ideas",
  "Redemption — the final era of peace.", "", "mashiach");
G("olam-haba", "Olam Haba|World to Come", "עולם הבא", "o-LAHM ha-BAH", "ideas",
  "The World to Come — the eternal life of the soul.", "", "gan-eden");
G("gan-eden", "Gan Eden", "גן עדן", "GAHN AY-den", "ideas",
  "The Garden of Eden — also the name for paradise for the soul.", "", "olam-haba");
G("tzaddik", "tzaddik|tzadik|tzadikim|tzaddikim", "צדיק", "tza-DEEK", "people",
  "A righteous person.", "", "hillula");
G("tumah", "tumah|taharah|tahara", "טומאה", "too-MAH", "ideas",
  "Ritual impurity (tumah) and purity (taharah) — spiritual states, not hygiene.", "", "mikveh");
G("tzaraat", "tzara'at|tzaraat", "צרעת", "tza-RA-aht", "ideas",
  "A biblical skin affliction, traditionally seen as a sign of lashon hara.", "", "lashon-hara metzora");
G("korban", "korban|korbanos", "קרבן", "kor-BAHN", "ideas",
  "An offering in the Temple. The word means ‘coming close’.", "", "korbanot beit-hamikdash");

// ---------------------------------------------------------------------
// Places
// ---------------------------------------------------------------------
G("beit-hamikdash", "Beit HaMikdash|Beis HaMikdash", "בית המקדש", "BAYT ha-meek-DAHSH", "ideas",
  "The Holy Temple in Jerusalem. The First was destroyed in 586 BCE, the Second in 70 CE.", "", "kotel tisha-bav");
G("mishkan", "Mishkan|Mishkan's", "משכן", "meesh-KAHN", "ideas",
  "The portable Sanctuary the Israelites built in the desert.", "", "beit-hamikdash melacha");
G("kotel", "Kotel", "כותל", "KO-tel", "ideas",
  "The Western Wall, the remaining retaining wall of the Temple Mount.", "", "beit-hamikdash");
G("yerushalayim", "Yerushalayim", "ירושלים", "y'roo-sha-LA-yeem", "ideas", "Jerusalem.", "", "yom-yerushalayim");
G("eretz-yisrael", "Eretz Yisrael|Eretz Israel", "ארץ ישראל", "EH-retz yees-ra-EL", "ideas", "The Land of Israel.", "", "");
G("am-yisrael", "Am Yisrael|Klal Yisrael", "עם ישראל", "AHM yees-ra-EL", "ideas", "The Jewish people.", "", "");
G("meron", "Meron", "מירון", "may-RON", "people",
  "The village in the Galilee where Rabbi Shimon bar Yochai is buried, packed on Lag BaOmer.", "", "lag-baomer rashbi");
G("ohel", "Ohel", "אוהל", "OH-hel", "people",
  "The Lubavitcher Rebbe's resting place in Queens, New York, visited by thousands.", "", "rebbe");

// ---------------------------------------------------------------------
// People & communities
// ---------------------------------------------------------------------
G("ashkenazi", "Ashkenazi|Ashkenazim|Ashkenaz", "אשכנזי", "ahsh-k'na-ZEE", "people",
  "Jews whose families come from Central and Eastern Europe — and their customs and nusach.", "", "sephardi nusach");
G("sephardi", "Sephardi|Sephardim|Sephardic|Mizrahi|Mizrachi", "ספרדי", "s'far-DEE", "people",
  "Jews of Spanish/Portuguese origin (Sephardi) and of the Middle East and North Africa (Mizrahi), who share most customs.", "", "ashkenazi edot-hamizrach");
G("sefard", "Sefard|Nusach Sefard", "ספרד", "s'FARD", "people",
  "The Chassidic nusach — Ashkenazi customs with prayer wording based on the Arizal.", "", "nusach chassid");
G("chassid", "Chassid|Chassidic|Chassidim|Hasidic", "חסיד", "cha-SEED", "people",
  "A follower of Chassidism, usually belonging to a group led by a Rebbe.", "", "chassidut rebbe");
G("chabad", "Chabad|Lubavitch|Chabad's|Lubavitcher", "חב״ד", "cha-BAHD", "people",
  "A Chassidic movement known for outreach. Its name stands for wisdom, understanding and knowledge.",
  "Chabad houses around the world welcome every Jew.",
  "rebbe chassidut tanya");
G("litvish", "Litvish|Yeshivish", "", "LIT-vish", "people",
  "The non-Chassidic yeshiva world, following the Vilna Gaon's tradition.", "", "vilna-gaon yeshiva");
G("haredi", "Haredi|Charedi", "חרדי", "cha-ray-DEE", "people", "Strictly Orthodox (Chassidic or Litvish).", "", "");
G("rebbe", "Rebbe|Rebbe's|Rebbes", "רבי", "REB-beh", "people",
  "A Chassidic leader. In Chabad, ‘the Rebbe’ means Rabbi Menachem Mendel Schneerson (1902–1994).", "", "chabad ohel gimmel-tammuz");
G("rabbi", "Rabbi|Rabbis|Rebbetzin", "רב", "RAB-bai", "people",
  "A teacher of Torah and guide in Jewish law. A rebbetzin is a rabbi's wife — often a teacher too.",
  "‘Make yourself a rabbi’ — everyone should have someone to ask.", "");
G("kohen", "Kohen|Kohanim", "כהן", "ko-HEN", "people",
  "A priest — a descendant of Aaron. Kohanim give the Priestly Blessing and get the first aliyah.", "", "birkat-kohanim levi");
G("levi", "Levi|Levite|Levites|Leviim", "לוי", "lay-VEE", "people",
  "A descendant of the tribe of Levi, who served in the Temple; Levites get the second aliyah.", "", "kohen");
G("yisrael", "Yisrael", "ישראל", "yees-ra-EL", "people",
  "Israel — Jacob's other name, the Jewish people, and the land.", "", "");
G("yeshiva", "yeshiva|yeshivah|yeshivos|yeshivot|kollel", "ישיבה", "y'shee-VAH", "people",
  "A school for Torah study; a kollel is one for married men.", "", "beit-midrash chavruta");
G("chavruta", "chavruta|chavrusa", "חברותא", "chahv-ROO-tah", "practice",
  "A study partner — learning Torah in pairs.", "", "beit-midrash");
G("shiur", "shiur|shiurim", "שיעור", "shee-OOR", "practice",
  "A Torah class.", "", "");
G("farbrengen", "farbrengen", "", "far-BRENG-en", "people",
  "A Chassidic gathering of stories, songs, teachings and l'chaim.", "", "chabad");
G("baal-shem-tov", "Baal Shem Tov|Besht|Ba'al Shem Tov", "בעל שם טוב", "BAAL SHEM TOV", "people",
  "Rabbi Israel ben Eliezer (1698–1760), founder of Chassidism, who taught that God can be served with joy.", "", "chassidut chai-elul");
G("alter-rebbe", "Alter Rebbe|Rabbi Schneur Zalman|Baal HaTanya", "", "AHL-ter REB-beh", "people",
  "Rabbi Schneur Zalman of Liadi (1745–1812), founder of Chabad, author of the Tanya and the Shulchan Aruch HaRav.", "", "chabad tanya yud-tes-kislev");
G("arizal", "Arizal|Ari|Arizal's|Rabbi Isaac Luria", "האר״י", "AH-ree-zahl", "people",
  "Rabbi Isaac Luria (1534–1572), the great Kabbalist of Safed, whose customs shape Sephardi and Chassidic practice.", "", "kabbalah", { cs: true });
G("rashi", "Rashi", "רש״י", "RAH-shee", "people",
  "Rabbi Shlomo Yitzchaki (1040–1105), the classic commentator on the Torah and Talmud.", "Most people learn the Torah with Rashi at their side.", "chumash");
G("rambam", "Rambam|Maimonides", "רמב״ם", "rahm-BAHM", "people",
  "Rabbi Moses ben Maimon (1138–1204), philosopher, doctor and author of the Mishneh Torah.", "", "mishneh-torah");
G("ramban", "Ramban|Nachmanides", "רמב״ן", "rahm-BAHN", "people",
  "Rabbi Moses ben Nachman (1194–1270), Torah commentator and Kabbalist.", "", "");
G("rema", "Rema|Rama", "רמ״א", "rah-MAH", "people",
  "Rabbi Moshe Isserles (1530–1572), whose notes on the Shulchan Aruch record Ashkenazi practice.", "", "shulchan-aruch ashkenazi", { cs: true });
G("vilna-gaon", "Vilna Gaon|Gra|Rabbi Eliyahu of Vilna", "הגר״א", "VEEL-nah gah-ON", "people",
  "Rabbi Eliyahu of Vilna (1720–1797), the towering Lithuanian scholar.", "", "litvish", { cs: true });
G("chafetz-chaim", "Chafetz Chaim|Chofetz Chaim", "חפץ חיים", "CHA-fetz CHA-yeem", "people",
  "Rabbi Yisrael Meir Kagan (1838–1933), author of the Mishnah Berurah and books on guarding your speech.", "", "lashon-hara mishnah-berurah");
G("ben-ish-chai", "Ben Ish Chai", "בן איש חי", "BEN EESH CHAI", "people",
  "Rabbi Yosef Chaim of Baghdad (1835–1909), whose guide to law and custom is beloved by Sephardim.", "", "sephardi");
G("rabbi-ovadia-yosef", "Rabbi Ovadia Yosef|Ovadia Yosef", "", "", "people",
  "Sephardi Chief Rabbi of Israel (1920–2013), whose rulings guide much of Sephardi practice today.", "", "sephardi");
G("baba-sali", "Baba Sali", "באבא סאלי", "BAH-bah sah-LEE", "people",
  "Rabbi Yisrael Abuhatzeira (1889–1984), the beloved Moroccan tzaddik.", "", "hillula");
G("rabbi-yisrael-salanter", "Rabbi Yisrael Salanter", "", "", "people",
  "Rabbi Yisrael Lipkin (1810–1883), founder of the Mussar movement.", "", "mussar");
G("rashbi", "Rabbi Shimon bar Yochai|Rashbi|bar Yochai", "רשב״י", "", "people",
  "A 2nd-century sage, traditionally the author of the Zohar; his yahrzeit is Lag BaOmer.", "", "zohar lag-baomer meron");
G("rabbi-akiva", "Rabbi Akiva", "רבי עקיבא", "", "people",
  "A 2nd-century sage who began learning at forty; 24,000 of his students died in the Omer period.", "", "omer");
G("hillel", "Hillel", "הלל", "hee-LEL", "people",
  "A 1st-century sage known for patience: ‘What is hateful to you, do not do to your fellow.’", "", "", { cs: true });
G("sages", "the Sages|Sages|Chazal", "חז״ל", "", "people",
  "The rabbis of the Mishnah and Talmud era, whose teachings shape Jewish law and thought.", "", "talmud mishnah");
G("gaon", "Gaon|Geonim", "גאון", "gah-ON", "people",
  "‘Genius’ — the title of the heads of the great Babylonian academies, and of a great scholar.", "", "vilna-gaon");
G("tish", "Tish|tish", "", "TISH", "people",
  "Yiddish for ‘table’ — a Chassidic gathering at the Rebbe's table, with songs and teachings.", "", "rebbe farbrengen", { cs: true });
G("tahalucha", "Tahalucha|tahalucha", "תהלוכה", "ta-ha-loo-CHAH", "people",
  "A Chabad custom of walking to other synagogues on festivals to share joy and Torah.", "", "chabad");
G("shabbaton", "Shabbaton|Shabbatons", "שבתון", "sha-ba-TON", "shabbat",
  "A Shabbat spent together as a group, with meals, learning and singing.", "", "shabbat");
G("yiddish", "Yiddish", "", "YID-ish", "people",
  "The everyday language of Ashkenazi Jews for a thousand years — German-based, written in Hebrew letters.", "", "ashkenazi");
G("shalom", "shalom", "שלום", "sha-LOM", "ideas",
  "Peace — and also ‘hello’ and ‘goodbye’.", "Peace is one of God's names.", "shabbat-shalom shalom-bayit");
G("chazak", "Chazak|Chazak chazak v'nitchazek", "חזק", "cha-ZAHK", "prayer",
  "‘Be strong!’ — called out when a book of the Torah is finished: ‘Be strong, be strong, and let us be strengthened.’", "", "torah-reading");
G("hatikvah", "Hatikvah|HaTikvah", "התקוה", "ha-teek-VAH", "people",
  "‘The Hope’ — Israel's national anthem.", "", "yom-haatzmaut");
G("machpelah", "Machpelah|Me'arat HaMachpelah", "מערת המכפלה", "mach-p'LAH", "people",
  "The Cave of the Patriarchs in Hebron, where Abraham, Isaac, Jacob, Sarah, Rebecca and Leah are buried.", "", "");
G("avodah", "Avodah", "עבודה", "ah-vo-DAH", "prayer",
  "‘Service’ — the retelling of the High Priest's Yom Kippur Temple service in the Musaf prayer. (Also: worship in general.)", "", "yom-kippur musaf");
G("kriat-yam-suf", "Kriat Yam Suf", "קריעת ים סוף", "k'ree-AHT YAHM SOOF", "holiday",
  "The splitting of the Sea of Reeds, on the seventh day of Pesach.", "", "pesach shabbat-shirah");
G("vayechal", "Vayechal", "ויחל", "vai-CHAL", "prayer",
  "The Torah reading for public fast days (Exodus 32 and 34), with the Thirteen Attributes.", "", "taanit thirteen-attributes");
G("maggid", "Maggid", "מגיד", "ma-GEED", "holiday",
  "‘Telling’ — the main storytelling part of the Seder. (Also: a traveling preacher.)", "", "seder haggadah", { cs: true });
G("nirtzah", "Nirtzah", "נרצה", "neer-TZAH", "holiday",
  "‘Accepted’ — the closing part of the Seder: ‘Next year in Jerusalem!’", "", "seder");
G("kol-chamira", "Kol Chamira|Kol Chamirah", "כל חמירא", "KOL cha-mee-RAH", "holiday",
  "The Aramaic declaration nullifying any chametz you didn't find, said after the search and after burning it.", "", "bedikat-chametz biur-chametz");
G("chof-av", "Chof Av|20 Av", "כ׳ אב", "CHOF AHV", "holiday",
  "20 Av — the yahrzeit of Rabbi Levi Yitzchak Schneerson, the Lubavitcher Rebbe's father.", "", "chabad");
G("yud-alef-nissan", "Yud-Alef Nissan|Yud-Alef Nisan|11 Nissan", "י״א ניסן", "YOOD-ah-lef nee-SAHN", "holiday",
  "11 Nisan — the Lubavitcher Rebbe's birthday; Chabad starts saying his new chapter of Psalms.", "", "rebbe");

// ---------------------------------------------------------------------
// Books & sources
// ---------------------------------------------------------------------
G("tanach", "Tanach|Tanakh", "תנ״ך", "ta-NAHCH", "books",
  "The Hebrew Bible: Torah (teaching), Nevi'im (Prophets) and Ketuvim (Writings).", "", "torah neviim ketuvim");
G("neviim", "Nevi'im|Neviim", "נביאים", "n'vee-EEM", "books", "The Prophets — the second part of the Tanach.", "", "tanach haftarah");
G("ketuvim", "Ketuvim", "כתובים", "k'too-VEEM", "books", "The Writings — Psalms, Proverbs, the Megillot and more.", "", "tanach");
G("chumash", "Chumash|Chumashim", "חומש", "choo-MAHSH", "books",
  "A printed Torah (the Five Books of Moses), usually with Rashi and the Haftarot.", "", "torah rashi");
G("tehillim", "Tehillim", "תהילים", "t'hee-LEEM", "books",
  "The Book of Psalms, by King David. Saying Tehillim is a go-to prayer for anyone in need.", "", "ashrei");
G("shir-hashirim", "Shir HaShirim|Song of Songs", "שיר השירים", "SHEER ha-shee-REEM", "books",
  "The Song of Songs, read on Pesach and by many on Friday afternoons.", "", "pesach");
G("kohelet", "Kohelet", "קהלת", "ko-HEH-let", "books", "Ecclesiastes, read on Sukkot.", "", "sukkot");
G("mishnah", "Mishnah|Mishna|Mishnayot", "משנה", "meesh-NAH", "books",
  "The first written code of the Oral Torah, compiled around 200 CE by Rabbi Judah the Prince.", "", "talmud oral-torah");
G("talmud", "Talmud|Gemara|Talmud's|Talmudic", "תלמוד", "tal-MOOD", "books",
  "The great collection of rabbinic debate on Jewish law and lore, built around the Mishnah, completed around 500 CE.", "", "mishnah daf-yomi");
G("midrash", "Midrash|Midrashim", "מדרש", "meed-RAHSH", "books",
  "Rabbinic stories and interpretations that fill in and explain the Bible.", "", "");
G("zohar", "Zohar", "זוהר", "ZO-har", "books", "The central book of Kabbalah.", "", "kabbalah rashbi");
G("tanya", "Tanya", "תניא", "TAHN-yah", "books",
  "The foundational book of Chabad thought, by the Alter Rebbe, about the soul's daily struggles.", "", "alter-rebbe chitas");
G("chitas", "Chitas", "חת״ת", "CHEE-tahs", "books", "Chabad's daily study of Chumash, Tehillim and Tanya.", "", "tanya");
G("daf-yomi", "Daf Yomi", "דף יומי", "DAHF YO-mee", "books",
  "Learning one page of Talmud a day, finishing it all in about seven and a half years.", "", "talmud");
G("mishneh-torah", "Mishneh Torah", "משנה תורה", "meesh-NEH to-RAH", "books",
  "Maimonides' complete code of Jewish law.", "", "rambam");
G("shulchan-aruch", "Shulchan Aruch|Shulchan Aruch HaRav", "שולחן ערוך", "shool-CHAN ah-ROOCH", "books",
  "The classic code of Jewish law by Rabbi Yosef Karo (1565) — with the Rema's notes for Ashkenazim.", "", "rema mishnah-berurah orach-chaim");
G("orach-chaim", "Orach Chaim", "אורח חיים", "OH-rach CHA-yeem", "books",
  "The section of the Shulchan Aruch on daily life, prayer, Shabbat and holidays.", "", "shulchan-aruch");
G("yoreh-deah", "Yoreh De'ah|Yoreh Deah", "יורה דעה", "yo-REH day-AH", "books",
  "The section of the Shulchan Aruch on kashrut, mourning, tzedakah and more.", "", "shulchan-aruch");
G("even-haezer", "Even HaEzer", "אבן העזר", "EH-ven ha-EH-zer", "books", "The section of the Shulchan Aruch on marriage.", "", "shulchan-aruch");
G("choshen-mishpat", "Choshen Mishpat", "חושן משפט", "CHO-shen meesh-PAHT", "books", "The section of the Shulchan Aruch on money and justice.", "", "shulchan-aruch");
G("mishnah-berurah", "Mishnah Berurah", "משנה ברורה", "meesh-NAH b'roo-RAH", "books",
  "The Chafetz Chaim's commentary on Orach Chaim — the main guide to daily Ashkenazi practice.", "", "chafetz-chaim");
G("kitzur", "Kitzur Shulchan Aruch|Kitzur", "קיצור שולחן ערוך", "KEE-tzoor", "books", "A short, popular summary of daily Jewish law.", "", "shulchan-aruch");
G("pirkei-avot", "Pirkei Avot|Avot|Ethics of the Fathers", "פרקי אבות", "peer-KAY ah-VOT", "books",
  "‘Ethics of the Fathers’ — the Mishnah's book of wisdom, studied on summer Shabbat afternoons.", "", "mishnah");
G("hilchot", "Hilchot|Hilchos", "הלכות", "heel-CHOT", "books", "‘Laws of…’ — how sections of law books are titled.", "", "halacha");
G("sefer", "sefer|sefarim|seforim", "ספר", "SEH-fer", "books", "A book, especially a holy book.", "", "");
G("parsha", "parsha|parshah|parashah|parashat|parshat|sedra|parsha's", "פרשה", "PAR-shah", "books",
  "The weekly Torah portion — the Torah is divided into 54, read one (sometimes two) each Shabbat.", "", "torah-reading shnayim-mikra");
G("shnayim-mikra", "Shnayim Mikra|Shnayim Mikra V'Echad Targum", "שנים מקרא", "sh'NA-yeem meek-RAH", "practice",
  "Reading the week's portion twice in Hebrew and once in translation before Shabbat.", "", "parsha");
G("targum", "Targum|Onkelos", "תרגום", "tar-GOOM", "books", "The ancient Aramaic translation of the Torah.", "", "");

// Talmud tractates mentioned in sources
[
  ["berakhot", "Berakhot", "ברכות", "blessings and prayer"],
  ["eruvin", "Eruvin", "עירובין", "the eruv and Shabbat boundaries"],
  ["pesachim", "Pesachim", "פסחים", "Pesach"],
  ["yoma", "Yoma", "יומא", "Yom Kippur"],
  ["chagigah", "Chagigah", "חגיגה", "the festival pilgrimage"],
  ["yevamot", "Yevamot", "יבמות", "levirate marriage"],
  ["ketubot", "Ketubot", "כתובות", "marriage contracts"],
  ["nedarim", "Nedarim", "נדרים", "vows"],
  ["sotah", "Sotah", "סוטה", "a suspected wife, and much else"],
  ["gittin", "Gittin", "גיטין", "divorce"],
  ["kiddushin", "Kiddushin", "קידושין", "betrothal"],
  ["bava-kamma", "Bava Kamma|Baba Kamma", "בבא קמא", "damages"],
  ["bava-metzia", "Bava Metzia|Baba Metzia", "בבא מציעא", "lost property, loans and work"],
  ["bava-batra", "Bava Batra|Baba Batra", "בבא בתרא", "property and neighbors"],
  ["sanhedrin", "Sanhedrin", "סנהדרין", "courts — named for the ancient high court"],
  ["makkot", "Makkot", "מכות", "punishments"],
  ["avodah-zarah", "Avodah Zarah", "עבודה זרה", "idolatry"],
  ["horayot", "Horayot", "הוריות", "mistaken rulings"],
  ["menachot", "Menachot", "מנחות", "meal offerings — and tzitzit and tefillin"],
  ["chullin", "Chullin", "חולין", "kosher slaughter and meat and milk"],
  ["arakhin", "Arakhin", "ערכין", "pledges to the Temple"]
].forEach(([id, t, he, about]) => G(id, t, he, "", "books", `A tractate (volume) of the Talmud about ${about}.`, "", "talmud"));

// ---------------------------------------------------------------------
// Torah portions (parshiot) — exact capitals only
// ---------------------------------------------------------------------
[
  ["bereshit", "Bereshit|Bereishit|Bereshis", "בראשית", "‘In the beginning’ — Creation, Adam and Eve, Cain and Abel (Genesis 1–6:8). Also the Hebrew name of Genesis."],
  ["noach", "Noach", "נח", "‘Noah’ — the Flood, the rainbow and the Tower of Babel (Genesis 6:9–11)."],
  ["lech-lecha", "Lech-Lecha|Lech Lecha", "לך לך", "‘Go forth’ — Abraham leaves home for the Promised Land (Genesis 12–17)."],
  ["vayera", "Vayera|Vayeira", "וירא", "‘And He appeared’ — Abraham's guests, Sodom, Isaac's birth and binding (Genesis 18–22)."],
  ["chayei-sarah", "Chayei Sarah|Chayei Sara", "חיי שרה", "‘Sarah's life’ — Sarah's burial, and Rebecca chosen for Isaac (Genesis 23–25:18)."],
  ["toldot", "Toldot|Toldos", "תולדות", "‘Generations’ — Jacob and Esau, and the stolen blessing (Genesis 25:19–28:9)."],
  ["vayetzei", "Vayetzei|Vayeitzei", "ויצא", "‘And he went out’ — Jacob's ladder, Rachel and Leah (Genesis 28:10–32:3)."],
  ["vayishlach", "Vayishlach", "וישלח", "‘And he sent’ — Jacob wrestles the angel and meets Esau (Genesis 32:4–36)."],
  ["vayeshev", "Vayeshev|Vayeishev", "וישב", "‘And he settled’ — Joseph's dreams and sale into Egypt (Genesis 37–40)."],
  ["miketz", "Miketz|Mikeitz", "מקץ", "‘At the end’ — Pharaoh's dreams and Joseph's rise (Genesis 41–44:17)."],
  ["vayigash", "Vayigash", "ויגש", "‘And he approached’ — Joseph reveals himself to his brothers (Genesis 44:18–47:27)."],
  ["vayechi", "Vayechi", "ויחי", "‘And he lived’ — Jacob blesses his sons and passes away (Genesis 47:28–50)."],
  ["shemot", "Shemot|Shemos", "שמות", "‘Names’ — slavery in Egypt, Moses and the burning bush (Exodus 1–6:1). Also the Hebrew name of Exodus."],
  ["vaera", "Vaera|Va'eira|Va'era", "וארא", "‘And I appeared’ — the first seven plagues (Exodus 6:2–9)."],
  ["bo", "Bo", "בא", "‘Come’ — the last plagues and the first Pesach (Exodus 10–13:16)."],
  ["beshalach", "Beshalach|Beshalach's", "בשלח", "‘When he sent’ — the splitting of the Sea and the Song at the Sea (Exodus 13:17–17)."],
  ["yitro", "Yitro|Yisro", "יתרו", "‘Jethro’ — the Ten Commandments at Sinai (Exodus 18–20)."],
  ["mishpatim", "Mishpatim", "משפטים", "‘Laws’ — civil laws and justice (Exodus 21–24)."],
  ["terumah", "Terumah", "תרומה", "‘Offering’ — instructions for building the Mishkan (Exodus 25–27:19)."],
  ["tetzaveh", "Tetzaveh", "תצוה", "‘You shall command’ — the priests' garments (Exodus 27:20–30:10)."],
  ["ki-tisa", "Ki Tisa|Ki Sisa", "כי תשא", "‘When you take a census’ — the Golden Calf (Exodus 30:11–34)."],
  ["vayakhel", "Vayakhel", "ויקהל", "‘And he assembled’ — building the Mishkan (Exodus 35–38:20)."],
  ["pekudei", "Pekudei", "פקודי", "‘Accounts’ — the Mishkan is finished (Exodus 38:21–40)."],
  ["vayikra", "Vayikra", "ויקרא", "‘And He called’ — the offerings (Leviticus 1–5). Also the Hebrew name of Leviticus."],
  ["tzav", "Tzav", "צו", "‘Command’ — the priests' service (Leviticus 6–8)."],
  ["shmini", "Shmini|Shemini", "שמיני", "‘Eighth’ — the Mishkan's dedication and the kosher animals (Leviticus 9–11)."],
  ["tazria", "Tazria", "תזריע", "‘She conceives’ — birth and tzara'at (Leviticus 12–13)."],
  ["metzora", "Metzora", "מצורע", "‘The person with tzara'at’ — purification (Leviticus 14–15)."],
  ["achrei-mot", "Achrei Mot|Acharei Mot", "אחרי מות", "‘After the death’ — the Yom Kippur service (Leviticus 16–18)."],
  ["kedoshim", "Kedoshim", "קדושים", "‘Holy’ — ‘love your fellow as yourself’ (Leviticus 19–20)."],
  ["emor", "Emor", "אמור", "‘Say’ — the priests and the festivals (Leviticus 21–24)."],
  ["behar", "Behar", "בהר", "‘On the mountain’ — Shmitah and Yovel (Leviticus 25–26:2)."],
  ["bechukotai", "Bechukotai|Bechukosai", "בחקתי", "‘In My statutes’ — blessings and warnings (Leviticus 26:3–27)."],
  ["bamidbar", "Bamidbar", "במדבר", "‘In the wilderness’ — the census of the tribes (Numbers 1–4:20). Also the Hebrew name of Numbers."],
  ["nasso", "Nasso|Naso", "נשא", "‘Lift up’ — the Priestly Blessing (Numbers 4:21–7)."],
  ["behaalotcha", "Beha'alotcha|Behaalotcha|Behaalotecha", "בהעלתך", "‘When you light’ — the menorah, manna and complaints (Numbers 8–12)."],
  ["shelach", "Sh'lach|Shelach|Shlach", "שלח", "‘Send’ — the spies, and tzitzit (Numbers 13–15)."],
  ["korach", "Korach|Korach's", "קרח", "‘Korach’ — a Levite's rebellion against Moses (Numbers 16–18)."],
  ["chukat", "Chukat|Chukas", "חקת", "‘Statute’ — the red heifer, Miriam's well, Aaron's passing (Numbers 19–22:1)."],
  ["balak", "Balak", "בלק", "‘Balak’ — the prophet Balaam sent to curse Israel ends up blessing it (Numbers 22:2–25:9)."],
  ["pinchas", "Pinchas", "פינחס", "‘Pinchas’ — Tzelofchad's daughters and the festival offerings (Numbers 25:10–30:1)."],
  ["matot", "Matot", "מטות", "‘Tribes’ — vows, and the tribes east of the Jordan (Numbers 30:2–32)."],
  ["masei", "Masei|Massei", "מסעי", "‘Journeys’ — the 42 stops in the desert (Numbers 33–36)."],
  ["devarim", "Devarim", "דברים", "‘Words’ — Moses' farewell speeches begin (Deuteronomy 1–3:22). Also the Hebrew name of Deuteronomy."],
  ["vaetchanan", "Vaetchanan|Va'etchanan", "ואתחנן", "‘And I pleaded’ — the Shema and the Ten Commandments again (Deuteronomy 3:23–7:11)."],
  ["eikev", "Eikev|Ekev", "עקב", "‘Because’ — the second paragraph of the Shema, and Grace After Meals (Deuteronomy 7:12–11:25)."],
  ["reeh", "Re'eh|Reeh", "ראה", "‘See’ — blessing and curse, kashrut and the festivals (Deuteronomy 11:26–16:17)."],
  ["shoftim", "Shoftim", "שופטים", "‘Judges’ — justice, kings and prophets (Deuteronomy 16:18–21:9)."],
  ["ki-teitzei", "Ki Teitzei|Ki Seitzei|Ki Tetzei", "כי תצא", "‘When you go out’ — 74 commandments of daily life (Deuteronomy 21:10–25)."],
  ["ki-tavo", "Ki Tavo|Ki Savo", "כי תבוא", "‘When you come in’ — first fruits and blessings (Deuteronomy 26–29:8)."],
  ["nitzavim", "Nitzavim", "נצבים", "‘Standing’ — everyone stands in covenant; ‘choose life’ (Deuteronomy 29:9–30)."],
  ["vayeilech", "Vayeilech|Vayelech", "וילך", "‘And he went’ — Moses' last day, and the Torah written down (Deuteronomy 31)."],
  ["haazinu", "Ha'azinu|Haazinu", "האזינו", "‘Listen’ — Moses' song (Deuteronomy 32)."],
  ["vezot-haberakhah", "Vezot Haberakhah|V'Zot HaBerachah|Vezot Haberachah", "וזאת הברכה", "‘And this is the blessing’ — Moses blesses the tribes; read on Simchat Torah (Deuteronomy 33–34)."]
].forEach(([id, t, he, def]) => G(id, t, he, "", "parsha", def, "", "parsha", { cs: true }));
