/**
 * prayers-he.js — the blessings' and prayers' names, notes and labels for Hebrew
 * readers (daily-guide.js BLESSINGS, prayer-texts.js PRAYER_TEXTS). Loaded only in Hebrew.
 *
 * In Hebrew the words are shown in Hebrew only: no transliteration and no translation
 * (ui.js localPrayer drops them). So only the names, notes, labels and the
 * "couldn't load" messages need Hebrew here. The Hebrew of the prayers never changes.
 * Like everything here, it should be reviewed by a rabbi.
 */
var PRAYER_WORDS_HE = {
  // --- Blessings (BLESSINGS): their names ----------------------------------------------
  "Lighting the Chanukah lights": "הדלקת נרות חנוכה",
  "For the miracles": "שעשה ניסים",
  "Shehecheyanu": "שהחיינו",
  "Shabbat candles": "נרות שבת",
  "Yom Tov candles": "נרות יום טוב",
  "Shabbat and Yom Tov candles": "נרות שבת ויום טוב",
  "Yom Kippur candles": "נרות יום הכיפורים",
  "Shabbat and Yom Kippur candles": "נרות שבת ויום הכיפורים",
  "Sitting in the sukkah": "ישיבה בסוכה",
  "Taking the lulav": "נטילת לולב",
  "Hearing the shofar (said by the one blowing)": "שמיעת קול שופר (התוקע מברך)",
  "Reading the Megillah": "מקרא מגילה",
  "Searching for chametz": "בדיקת חמץ",
  "Eruv Tavshilin": "עירוב תבשילין",
  "Counting the Omer": "ספירת העומר",
  "Before Hallel": "לפני ההלל",
  "Washing the hands (al netilat yadayim)": "נטילת ידיים",
  "Putting on the tallit": "עטיפת טלית",
  "Putting on a tallit katan (small tallit)": "לבישת טלית קטן",
  "Hand tefillin": "תפילין של יד",
  "Head tefillin (Ashkenazi custom)": "תפילין של ראש (מנהג אשכנז)",
  "Putting up a mezuzah": "קביעת מזוזה",
  "Separating challah": "הפרשת חלה",
  "Immersing one new vessel": "טבילת כלי אחד",
  "Immersing several new vessels": "טבילת כמה כלים",
  "HaMotzi — over bread": "המוציא — על הלחם",
  "Mezonot — cake, crackers, pasta, cereal": "מזונות — עוגה, קרקרים, פסטה, דגני בוקר",
  "HaGafen — over wine or grape juice": "הגפן — על יין או מיץ ענבים",
  "HaEtz — fruit from a tree": "העץ — פירות האילן",
  "HaAdamah — vegetables and fruit from the ground": "האדמה — ירקות ופירות האדמה",
  "Shehakol — everything else (drinks, meat, eggs, sweets)": "שהכול — כל השאר (משקאות, בשר, ביצים, ממתקים)",
  "Borei Nefashot — after most foods and drinks": "בורא נפשות — אחרי רוב המאכלים והמשקאות",
  "Over spices (mixed, as at Havdalah)": "על בשמים (מעורבים, כמו בהבדלה)",
  "Over fragrant wood or bark (like cinnamon or cedar)": "על עצי בשמים (כמו קינמון או ארז)",
  "Over fragrant herbs and plants (like mint or rosemary)": "על עשבי בשמים (כמו נענע או רוזמרין)",
  "Over a fragrant fruit (like an etrog or a fresh lemon)": "על פרי ריחני (כמו אתרוג או לימון טרי)",
  "Over the flame": "על האש",
  "Good news shared with others": "בשורה טובה שמשותפת עם אחרים",
  "Painful news, or hearing of a death": "בשורה קשה, או שמועה על פטירה",
  "Lightning, great mountains, a vast desert, a sunrise over the sea": "ברקים, הרים גבוהים, מדבר גדול, זריחה מעל הים",
  "Thunder": "רעמים",
  "A rainbow": "קשת בענן",
  "Seeing the ocean (after 30 days or more)": "ראיית הים הגדול (אחרי שלושים יום ויותר)",
  "Fruit trees in bloom (once a year, in spring)": "ברכת האילנות (פעם בשנה, באביב)",

  // --- Prayer texts (PRAYER_TEXTS): names, notes, labels --------------------------------
  "HaNerot Halalu (after lighting)": "הנרות הללו (אחרי ההדלקה)",
  "Ma'oz Tzur (first verse)": "מעוז צור (הבית הראשון)",
  "The song has six verses — the siddur has the rest.": "בפיוט שישה בתים — את השאר תמצאו בסידור.",
  "Al HaNissim (Chanukah)": "על הניסים (חנוכה)",
  "Al HaNissim (Purim)": "על הניסים (פורים)",
  "Said in the Amidah, in Modim, and in Grace After Meals. Wording differs slightly between siddurim.": "נאמר בעמידה, בברכת מודים, ובברכת המזון. הנוסח שונה מעט בין הסידורים.",
  "Ya'aleh v'Yavo": "יעלה ויבוא",
  "The words in brackets name the day (Rosh Chodesh, or the festival).": "המילים שבסוגריים מזכירות את היום (ראש חודש, או החג).",
  "Today's wording: \"Rosh Chodesh hazeh\" — this Rosh Chodesh (New Month).": "הנוסח היום: ״ראש החודש הזה״.",
  "Today's wording: \"hazikaron hazeh\" — this Day of Remembrance.": "הנוסח היום: ״הזיכרון הזה״.",
  "Today's wording: \"Chag hamatzot hazeh\" — this Festival of Matzot.": "הנוסח היום: ״חג המצות הזה״.",
  "Today's wording: \"Chag hashavuot hazeh\" — this Festival of Shavuot.": "הנוסח היום: ״חג השבועות הזה״.",
  "Today's wording: \"Chag hasukkot hazeh\" — this Festival of Sukkot.": "הנוסח היום: ״חג הסוכות הזה״.",
  "Today's wording: \"hash'mini chag ha'atzeret hazeh\" — this Eighth Day, the Festival of Assembly.": "הנוסח היום: ״השמיני חג העצרת הזה״.",
  "Aneinu (fast days)": "עננו (ימי צום)",
  "On your own, it's said in the Amidah's blessing Shema Koleinu (Ashkenazim: only at Mincha). The prayer leader says it aloud as its own blessing.": "המתפלל ביחידות אומר אותו בברכת ״שמע קולנו״ שבעמידה (אשכנזים: רק במנחה). שליח הציבור אומר אותו בקול כברכה בפני עצמה.",
  "Atah Chonantanu (Saturday night)": "אתה חוננתנו (מוצאי שבת)",
  "Added to the 4th blessing of the Maariv Amidah, then the blessing continues as usual.": "מוסיפים אותו בברכה הרביעית של עמידת ערבית, ואחר כך הברכה ממשיכה כרגיל.",
  "Before doing any work after Shabbat": "לפני עשיית מלאכה במוצאי שבת",
  "The winter phrase (2nd blessing of the Amidah)": "תוספת החורף (הברכה השנייה של העמידה)",
  "The summer phrase (2nd blessing of the Amidah)": "תוספת הקיץ (הברכה השנייה של העמידה)",
  "Ashkenazim outside Israel say nothing here in the summer; Sephardim, Chabad and everyone in Israel say \"morid hatal\".": "אשכנזים בחוץ לארץ לא אומרים כאן דבר בקיץ; ספרדים, חב״ד וכל מי שבארץ ישראל אומרים ״מוריד הטל״.",
  "The winter request (9th blessing of the Amidah)": "בקשת החורף (הברכה התשיעית של העמידה)",
  "Sephardim say a longer winter version of the whole blessing (\"Bareich aleinu\") instead.": "הספרדים אומרים במקומה נוסח חורף ארוך יותר של כל הברכה (״ברך עלינו״).",
  "The summer request (9th blessing of the Amidah)": "בקשת הקיץ (הברכה התשיעית של העמידה)",
  "Sephardim say the summer version of the whole blessing (\"Bar'cheinu\") instead.": "הספרדים אומרים במקומה את נוסח הקיץ של כל הברכה (״ברכנו״).",
  "The Ten Days additions": "התוספות של עשרת ימי תשובה",
  "Blessing 1": "ברכה ראשונה",
  "Blessing 2": "ברכה שנייה",
  "Blessing 3 — ending": "ברכה שלישית — החתימה",
  "Blessing 11 — ending (weekdays)": "ברכה אחת עשרה — החתימה (בימי חול)",
  "Blessing 18": "ברכה שמונה עשרה",
  "Blessing 19": "ברכה תשע עשרה",
  "Shown with \"la'omer\" (לעמר); many Ashkenazim say \"ba'omer\" (בעמר). Follow your siddur.": "כאן מופיע הנוסח ״לעומר״; אשכנזים רבים אומרים ״בעומר״. נהגו לפי הסידור שלכם.",
  "First, the blessing": "קודם, הברכה",
  "Then the count": "ואחר כך, הספירה",
  "Lecha Dodi (the refrain)": "לכה דודי (הפזמון)",
  "Sung at Kabbalat Shabbat, between each of its nine verses. At the last verse everyone turns to face the door to welcome Shabbat.": "שרים אותו בקבלת שבת, בין כל אחד מתשעת הבתים. בבית האחרון כולם פונים אל הפתח לקבל את השבת.",
  "Shalom Aleichem": "שלום עליכם",
  "Sung at the table before Kiddush; many sing each verse three times.": "שרים אותו ליד השולחן לפני הקידוש; רבים שרים כל בית שלוש פעמים.",
  "Friday-night Kiddush": "קידוש לליל שבת",
  "Stand or sit according to your family's custom, holding a full cup of wine or grape juice. Wording differs slightly between siddurim.": "עומדים או יושבים לפי מנהג המשפחה, ומחזיקים כוס מלאה של יין או מיץ ענבים. הנוסח שונה מעט בין הסידורים.",
  "Genesis 2:1–3": "בראשית ב׳, א׳–ג׳",
  "Over the wine": "על היין",
  "The Kiddush blessing": "ברכת הקידוש",
  "Shabbat-morning Kiddush": "קידוש של שבת בבוקר",
  "Before lunch, over wine or grape juice. Many say more verses first — follow your siddur.": "לפני סעודת הצהריים, על יין או מיץ ענבים. רבים אומרים קודם פסוקים נוספים — נהגו לפי הסידור שלכם.",
  "Exodus 31:16–17": "שמות ל״א, ט״ז–י״ז",
  "Festival Kiddush": "קידוש ליום טוב",
  "Wording differs slightly between siddurim.": "הנוסח שונה מעט בין הסידורים.",
  "Tonight Shabbat ends as the festival begins, so Havdalah is woven in (\"YaKNeHaZ\"): after the Kiddush, the blessing over light (\"borei m'orei ha'eish\", over the existing candles) and Havdalah ending \"hamavdil bein kodesh l'kodesh\". Tonight is also Shabbat: the Kiddush starts with \"Vay'chulu\" and adds Shabbat words throughout — follow your siddur. Wording differs slightly between siddurim.": "הלילה השבת יוצאת והחג נכנס, ולכן ההבדלה משולבת בקידוש (יקנה״ז): אחרי הקידוש, ברכת ״בורא מאורי האש״ (על הנרות הדולקים) והבדלה שחותמת ״המבדיל בין קודש לקודש״. הלילה הוא גם שבת: הקידוש פותח ב״ויכולו״ ומוסיף את אזכורי השבת לאורכו — נהגו לפי הסידור שלכם. הנוסח שונה מעט בין הסידורים.",
  "Rosh Hashanah has its own Kiddush, ending \"m'kadeish Yisrael v'yom hazikaron\" — it's in the machzor. The blessing over wine and Shehecheyanu are the same.": "לראש השנה יש קידוש משלו, שחותם ״מקדש ישראל ויום הזיכרון״ — הוא נמצא במחזור. ברכת היין ושהחיינו זהות.",
  "Tonight Shabbat ends as the festival begins, so Havdalah is woven in (\"YaKNeHaZ\"): after the Kiddush, the blessing over light (\"borei m'orei ha'eish\", over the existing candles) and Havdalah ending \"hamavdil bein kodesh l'kodesh\". Tonight is also Shabbat: the Kiddush starts with \"Vay'chulu\" and adds Shabbat words throughout — follow your siddur. Rosh Hashanah has its own Kiddush, ending \"m'kadeish Yisrael v'yom hazikaron\" — it's in the machzor. The blessing over wine and Shehecheyanu are the same.": "הלילה השבת יוצאת והחג נכנס, ולכן ההבדלה משולבת בקידוש (יקנה״ז): אחרי הקידוש, ברכת ״בורא מאורי האש״ (על הנרות הדולקים) והבדלה שחותמת ״המבדיל בין קודש לקודש״. הלילה הוא גם שבת: הקידוש פותח ב״ויכולו״ ומוסיף את אזכורי השבת לאורכו — נהגו לפי הסידור שלכם. לראש השנה יש קידוש משלו, שחותם ״מקדש ישראל ויום הזיכרון״ — הוא נמצא במחזור. ברכת היין ושהחיינו זהות.",
  "In the sukkah": "בסוכה",
  "Havdalah after the festival": "הבדלה במוצאי החג",
  "After a festival that ends on a weekday: just the wine and the Havdalah blessing.": "במוצאי חג שיוצא לימות החול: רק ברכת היין וברכת ההבדלה.",
  "Havdalah": "הבדלה",
  "Hold the cup in your right hand. After the last blessing, drink the wine and put out the candle in a little spilled wine. Sephardim begin with different verses.": "מחזיקים את הכוס ביד ימין. אחרי הברכה האחרונה שותים את היין ומכבים את הנר במעט יין שנשפך. הספרדים פותחים בפסוקים אחרים.",
  "Opening verses": "פסוקי הפתיחה",
  "Over the spices — then smell them": "על הבשמים — ואז מריחים אותם",
  "Over the flame — then look at your fingernails in its light": "על האש — ואז מסתכלים בציפורניים לאורה",
  "The blessings when called up to the Torah (aliyah)": "ברכות העולה לתורה",
  "Said by the person called up for each aliyah, before and after the reader chants that section. Your community will guide you when you're called up.": "העולה לתורה אומר אותן בכל עלייה, לפני הקריאה ואחריה. הקהילה שלכם תדריך אתכם כשתעלו.",
  "The person called up": "העולה",
  "Everyone answers, then the person called up repeats": "הקהל עונה, והעולה חוזר",
  "Before the reading": "לפני הקריאה",
  "After the reading": "אחרי הקריאה",
  "Hallel (Psalms 113–118)": "הלל (תהלים קי״ג–קי״ח)",
  "Said standing, right after the Shacharit Amidah. Sephardim say the blessing as \"likro et haHallel\".": "אומרים אותו בעמידה, מיד אחרי עמידת שחרית. הספרדים מברכים ״לקרוא את ההלל״.",
  "The blessing before Hallel": "הברכה שלפני ההלל",
  "Half Hallel (Psalms 113–118, shortened)": "חצי הלל (תהלים קי״ג–קי״ח, בדילוג)",
  "In half Hallel, the first 11 verses of Psalms 115 and 116 are skipped. Ashkenazim and Chabad say the blessing before it; Sephardim say half Hallel without a blessing.": "בחצי הלל מדלגים על אחד עשר הפסוקים הראשונים של מזמורים קט״ו וקט״ז. אשכנזים וחב״ד מברכים לפניו; הספרדים אומרים חצי הלל בלי ברכה.",
  "Modeh Ani": "מודה אני",
  "Said lying in bed, as soon as you wake. A woman says \"modah\" (מוֹדָה). It has no name of God, so it's said even before washing.": "אומרים אותו במיטה, מיד כשמתעוררים. אישה אומרת ״מוֹדָה״. אין בו שם ה׳, ולכן אומרים אותו עוד לפני נטילת ידיים.",
  "Asher Yatzar (after using the bathroom)": "אשר יצר (אחרי היציאה מבית הכיסא)",
  "Said after using the bathroom and washing your hands — and each morning as part of the morning blessings. Sephardim add \"afilu sha'ah achat\" (even for one hour).": "אומרים אותו אחרי היציאה מבית הכיסא ונטילת הידיים — וגם בכל בוקר בברכות השחר. הספרדים מוסיפים ״אפילו שעה אחת״.",
  "Elohai Neshamah (the soul You gave me)": "אלוקי נשמה",
  "Said right after Asher Yatzar in the morning blessings.": "אומרים אותו מיד אחרי ״אשר יצר״ בברכות השחר.",
  "The Torah blessings (each morning)": "ברכות התורה (בכל בוקר)",
  "Said once each morning, before learning any Torah. Sephardim end the first one \"al divrei Torah\".": "אומרים אותן פעם אחת בכל בוקר, לפני כל לימוד תורה. הספרדים חותמים את הראשונה ״על דברי תורה״.",
  "1": "1",
  "2": "2",
  "3": "3",
  "Birchot HaShachar — the morning blessings": "ברכות השחר",
  "Short thank-yous for waking into a new day, said each morning. Most siddurim also have three blessings about who we are, right after the first one — their wording differs for men, women and converts, so learn those with your rabbi. The order varies a little between communities.": "תודות קצרות על ההתעוררות ליום חדש, שאומרים בכל בוקר. ברוב הסידורים יש גם שלוש ברכות על מי שאנחנו, מיד אחרי הראשונה — הנוסח שלהן שונה לגברים, לנשים ולגרים, ולכן כדאי ללמוד אותן עם הרב. הסדר משתנה מעט בין הקהילות.",
  "The blessings for tallit and tefillin": "ברכות הטלית והתפילין",
  "Ashkenazim say a second blessing on the head tefillin; Sephardim and Chabad say only the first. Don't talk between putting on the hand and the head tefillin. Wearing a tallit katan instead? Its blessing is \"al mitzvat tzitzit\".": "אשכנזים מברכים ברכה שנייה על תפילין של ראש; ספרדים וחב״ד מברכים רק את הראשונה. אין לדבר בין הנחת תפילין של יד לתפילין של ראש. לובשים טלית קטן במקום? ברכתו ״על מצוות ציצית״.",
  "Tallit — hold it, then say this before wrapping yourself in it": "טלית — אוחזים בה, ואומרים את זה לפני שמתעטפים",
  "Hand tefillin — once it's on the arm, before tightening": "תפילין של יד — כשהן על הזרוע, לפני ההידוק",
  "Head tefillin — before tightening (Ashkenazi custom)": "תפילין של ראש — לפני ההידוק (מנהג אשכנז)",
  "Then, quietly": "ואחר כך, בלחש",
  "Sephardim and Chabad say one blessing (\"l'hani'ach t'filin\") for both hand and head tefillin. Don't talk between putting on the hand and the head tefillin.": "ספרדים וחב״ד מברכים ברכה אחת (״להניח תפילין״) על תפילין של יד ושל ראש יחד. אין לדבר בין הנחת תפילין של יד לתפילין של ראש.",
  "The Shema": "קריאת שמע",
  "Cover your eyes with your right hand for the first line, then say the next line quietly. The three paragraphs that follow load from Sefaria.": "מכסים את העיניים ביד ימין בפסוק הראשון, ואומרים את השורה הבאה בלחש. שלוש הפרשיות שאחריו נטענות מספריא.",
  "Couldn't load the paragraphs right now — they're Deuteronomy 6:5–9, 11:13–21 and Numbers 15:37–41, in any siddur.": "לא הצלחנו לטעון את הפרשיות כרגע — הן דברים ו׳, ה׳–ט׳, דברים י״א, י״ג–כ״א ובמדבר ט״ו, ל״ז–מ״א, בכל סידור.",
  "V'ahavta — Deuteronomy 6:5–9": "ואהבת — דברים ו׳, ה׳–ט׳",
  "V'hayah — Deuteronomy 11:13–21": "והיה אם שמוע — דברים י״א, י״ג–כ״א",
  "Vayomer — Numbers 15:37–41": "ויאמר — במדבר ט״ו, ל״ז–מ״א",
  "Quietly": "בלחש",
  "The Shema before sleep": "קריאת שמע על המיטה",
  "Many first say a short prayer forgiving anyone who hurt them that day. Customs differ on whether Hamapil comes first or last, right before sleep. The siddur has the full bedtime Shema.": "רבים אומרים קודם תפילה קצרה שבה מוחלים לכל מי שפגע בהם באותו יום. המנהגים חלוקים אם ״המפיל״ בא בהתחלה או בסוף, ממש לפני השינה. בסידור תמצאו את קריאת שמע על המיטה במלואה.",
  "Hamapil": "המפיל",
  "Al HaMichyah (after cake, crackers or pasta)": "על המחיה (אחרי עוגה, קרקרים או פסטה)",
  "This is the version after grain foods. After wine, or after grapes, figs, pomegranates, olives or dates, a few words change — and on Shabbat, Rosh Chodesh and festivals a line is added. A siddur or bencher shows every version.": "זה הנוסח שאחרי מיני דגן. אחרי יין, או אחרי ענבים, תאנים, רימונים, זיתים או תמרים, משתנות כמה מילים — ובשבת, בראש חודש ובחגים מוסיפים שורה. בסידור או בברכון תמצאו כל נוסח.",
  "Birkat HaMazon (Grace After Meals)": "ברכת המזון",
  "Said after a meal with bread. With three or more adults, it opens with an invitation (zimun). The full text loads from Sefaria (Siddur Ashkenaz), with the extra lines for Shabbat and holidays marked.": "אומרים אותה אחרי סעודה עם לחם. כששלושה מבוגרים או יותר אכלו יחד, פותחים בזימון. הנוסח המלא נטען מספריא (סידור אשכנז), והתוספות לשבת ולחגים מסומנות.",
  "Couldn't load it right now — Birkat HaMazon is in any siddur or bencher (a small booklet many homes keep by the table).": "לא הצלחנו לטעון אותה כרגע — ברכת המזון נמצאת בכל סידור או ברכון.",
  "The apple in honey (Rosh Hashanah)": "תפוח בדבש (ראש השנה)",
  "After HaMotzi over the challah: say the blessing over the apple, then the short prayer, then eat.": "אחרי ״המוציא״ על החלה: מברכים על התפוח, אומרים את התפילה הקצרה, ואז אוכלים.",
  "Over the apple": "על התפוח",
  "Then": "ואחר כך",
  "Eishet Chayil — A woman of valor": "אשת חיל",
  "Sung on Friday night after Shalom Aleichem, before Kiddush — traditionally by the husband, honoring his wife (and, many say, the Shabbat and the Torah too). It's the closing poem of Proverbs, loaded from Sefaria.": "שרים אותו בליל שבת אחרי ״שלום עליכם״ ולפני הקידוש — במסורת, הבעל לכבוד אשתו (ורבים אומרים: גם לכבוד השבת והתורה). זה השיר שחותם את ספר משלי, והוא נטען מספריא.",
  "Couldn't load it right now — Eishet Chayil is Proverbs 31:10–31, printed in most benchers and siddurim before Kiddush.": "לא הצלחנו לטעון אותו כרגע — ״אשת חיל״ הוא משלי ל״א, י׳–ל״א, ומודפס ברוב הברכונים והסידורים לפני הקידוש.",
  "Proverbs 31:10–31": "משלי ל״א, י׳–ל״א",
  "Blessing the children (Friday night)": "ברכת הילדים (ליל שבת)",
  "Parents rest their hands on each child's head. Some add a few words of their own afterwards.": "ההורים מניחים את ידיהם על ראש כל ילד. יש מוסיפים אחר כך כמה מילים משלהם.",
  "For a boy": "לבן",
  "For a girl": "לבת",
  "Then, for every child — the Priestly Blessing": "ואחר כך, לכל ילד — ברכת כהנים",
  "Tefillat HaDerech (the traveler's prayer)": "תפילת הדרך",
  "Said once you're on your way, outside your city, on a trip of a few miles or more — once a day. The words in parentheses are said if you plan to be home the same day.": "אומרים אותה כשכבר יצאתם לדרך, מחוץ לעיר, בנסיעה של כמה קילומטרים או יותר — פעם אחת ביום. את המילים שבסוגריים אומרים אם מתכננים לחזור הביתה באותו יום.",
  "Kiddush Levana — the blessing over the new moon": "קידוש לבנה",
  "Said outdoors, looking at the moon, usually on a Saturday night between the 3rd (or 7th) and the 15th of the Hebrew month. The siddur has the verses said before and after.": "אומרים אותו בחוץ, כשמסתכלים על הירח, בדרך כלל במוצאי שבת בין ג׳ (או ז׳) לט״ו בחודש העברי. בסידור תמצאו את הפסוקים שאומרים לפני ואחרי."
};

// "Counting the Omer — day N" → "ספירת העומר — יום N".
const PRAYER_PATTERNS_HE = [
  [/^Counting the Omer — day (\d+)$/, (m) => `ספירת העומר — יום ${m[1]}`],
  // Birkat HaMazon in the visitor's nusach (prayer-texts.js ptBirkatHamazonFor).
  [/^Said after a meal with bread\. With three or more adults, it opens with an invitation \(zimun\)\. The full text loads from Sefaria \((Siddur Ashkenaz|Siddur Sefard|Siddur Edot HaMizrach)\), with the extra lines for Shabbat and holidays marked\.( Chabad's own bencher \(from Siddur Tehillat Hashem\) differs from it in a few words\.)?$/,
    (m) => `אומרים אותה אחרי סעודה עם לחם. כששלושה מבוגרים או יותר אכלו יחד, פותחים בזימון. הנוסח המלא נטען מספריא (${{ "Siddur Ashkenaz": "סידור אשכנז", "Siddur Sefard": "סידור ספרד", "Siddur Edot HaMizrach": "סידור עדות המזרח" }[m[1]]}), והתוספות לשבת ולחגים מסומנות.${m[2] ? " הברכון של חב״ד (מתוך סידור תהלת ה׳) שונה ממנו בכמה מילים." : ""}`]
];

// The festival Kiddush note is put together from up to three sentences (prayer-texts.js):
// "Tonight Shabbat ends…" + "Tonight is also Shabbat…" + the festival's own note.
const PRAYER_NOTE_PARTS_HE = [
  "Tonight Shabbat ends as the festival begins, so Havdalah is woven in (\"YaKNeHaZ\"): after the Kiddush, the blessing over light (\"borei m'orei ha'eish\", over the existing candles) and Havdalah ending \"hamavdil bein kodesh l'kodesh\". ",
  "Tonight is also Shabbat: the Kiddush starts with \"Vay'chulu\" and adds Shabbat words throughout — follow your siddur. "
];
const PRAYER_NOTE_PARTS_HE_TEXT = [
  "הלילה השבת יוצאת והחג נכנס, ולכן ההבדלה משולבת בקידוש (יקנה״ז): אחרי הקידוש, ברכת ״בורא מאורי האש״ (על הנרות הדולקים) והבדלה שחותמת ״המבדיל בין קודש לקודש״. ",
  "הלילה הוא גם שבת: הקידוש פותח ב״ויכולו״ ומוסיף את אזכורי השבת לאורכו — נהגו לפי הסידור שלכם. "
];

/** A blessing's or prayer's name, note or label in Hebrew, or null. */
function hePrayerText(s) {
  if (s == null || s === "") return s;
  if (PRAYER_WORDS_HE[s] != null) return PRAYER_WORDS_HE[s];
  for (const [re, f] of PRAYER_PATTERNS_HE) {
    const m = re.exec(s);
    if (m) return f(m);
  }
  for (let i = 0; i < PRAYER_NOTE_PARTS_HE.length; i++) {
    if (s.startsWith(PRAYER_NOTE_PARTS_HE[i])) {
      const rest = hePrayerText(s.slice(PRAYER_NOTE_PARTS_HE[i].length));
      return rest == null ? null : PRAYER_NOTE_PARTS_HE_TEXT[i] + rest;
    }
  }
  return null;
}
