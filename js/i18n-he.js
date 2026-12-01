/**
 * i18n-he.js — the interface in Hebrew (in preview: "?lang=he"). Loaded only in Hebrew.
 *
 *  Keys are the exact English text; values are the Hebrew.
 *  __sections  content that exists in Hebrew (anything else is hidden)
 *  __names     Jewish names, months, Bible books and parashiot inside longer text
 *  __same      words that are fine as they are (brand names)
 *  __patterns  text built around times, numbers and names
 *
 *  The page is right-to-left (dir="rtl", set in i18n.js). Hebrew uses no
 *  transliteration: where English writes "Shabbat", Hebrew writes שבת.
 *  Text built from parts uses t() with {placeholders}, since Hebrew word order
 *  (and gender) differ from English.
 */

// --- Helpers ----------------------------------------------------------------------

/** A number in Hebrew letters (gematria), with geresh / gershayim: 5 → ה׳, 15 → ט״ו, 787 → תשפ״ז. */
function heNum(n) {
  n = Number(n) % 1000;
  const ones = ["", "א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט"];
  const tens = ["", "י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ"];
  const hundreds = ["", "ק", "ר", "ש", "ת", "תק", "תר", "תש", "תת", "תתק"];
  let s = hundreds[Math.floor(n / 100)];
  const r = n % 100;
  if (r === 15) s += "טו";
  else if (r === 16) s += "טז";
  else s += tens[Math.floor(r / 10)] + ones[r % 10];
  return s.length === 1 ? s + "׳" : s.slice(0, -1) + "״" + s.slice(-1);
}

// Hebrew months as Hebcal writes them in English → Hebrew.
const HE_MONTHS = {
  "Tishrei": "תשרי", "Tishri": "תשרי", "Cheshvan": "חשוון", "Heshvan": "חשוון", "Kislev": "כסלו", "Tevet": "טבת",
  "Sh'vat": "שבט", "Sh’vat": "שבט", "Shevat": "שבט", "Adar": "אדר", "Adar I": "אדר א׳", "Adar II": "אדר ב׳",
  "Nisan": "ניסן", "Nissan": "ניסן", "Iyyar": "אייר", "Iyar": "אייר", "Sivan": "סיוון", "Tamuz": "תמוז",
  "Tammuz": "תמוז", "Av": "אב", "Elul": "אלול"
};
const HE_MONTH_RE = "(Tishrei|Tishri|Cheshvan|Heshvan|Kislev|Tevet|Sh['’]vat|Shevat|Adar II|Adar I|Adar|Nisan|Nissan|Iyyar|Iyar|Sivan|Tamuz|Tammuz|Av|Elul)";

/** "5 Sh'vat" → "ה׳ בשבט"; with a year, "5 Sh'vat 5787" → "ה׳ בשבט תשפ״ז". */
function heHebDate(day, month, year) {
  return `${heNum(day)} ב${HE_MONTHS[month] || HE_MONTHS[month.replace("’", "'")] || month}${year ? " " + heNum(year) : ""}`;
}

/** Hebcal's Roman numerals ("Pesach III", "Adar I") → a number, then written in Hebrew letters (פסח ג׳). */
function heRoman(r) {
  const v = { I: 1, V: 5, X: 10 };
  let n = 0;
  for (let i = 0; i < r.length; i++) n += v[r[i]] < (v[r[i + 1]] || 0) ? -v[r[i]] : v[r[i]];
  return n;
}

/** English ordinal ("3rd") → Hebrew ordinal word, for aliyot (1–7) and other small counts. */
function heOrd(n) {
  return ["", "ראשונה", "שנייה", "שלישית", "רביעית", "חמישית", "שישית", "שביעית", "שמינית"][Number(n)] || String(n);
}

/** A list joined by " · ", each item translated. */
const HE_LIST = (s, part) => s.split(" · ").map(x => part(x)).join(" · ");

const HE_DAYS = { Sunday: "יום ראשון", Monday: "יום שני", Tuesday: "יום שלישי", Wednesday: "יום רביעי",
  Thursday: "יום חמישי", Friday: "יום שישי", Saturday: "שבת" };

// Books and works cited in sources and readings → Hebrew.
const HE_BOOKS = {
  "Genesis": "בראשית", "Exodus": "שמות", "Leviticus": "ויקרא", "Numbers": "במדבר", "Deuteronomy": "דברים",
  "Joshua": "יהושע", "Judges": "שופטים", "I Samuel": "שמואל א", "II Samuel": "שמואל ב", "Samuel": "שמואל",
  "I Kings": "מלכים א", "II Kings": "מלכים ב", "1 Kings": "מלכים א", "2 Kings": "מלכים ב", "Kings": "מלכים",
  "Isaiah": "ישעיהו", "Jeremiah": "ירמיהו", "Ezekiel": "יחזקאל", "Hosea": "הושע", "Joel": "יואל", "Amos": "עמוס",
  "Obadiah": "עובדיה", "Jonah": "יונה", "Micah": "מיכה", "Nahum": "נחום", "Habakkuk": "חבקוק", "Zephaniah": "צפניה",
  "Haggai": "חגי", "Zechariah": "זכריה", "Malachi": "מלאכי", "Psalms": "תהלים", "Psalm": "תהלים", "Proverbs": "משלי",
  "Job": "איוב", "Song of Songs": "שיר השירים", "Ruth": "רות", "Lamentations": "איכה", "Ecclesiastes": "קהלת",
  "Esther": "אסתר", "Daniel": "דניאל", "Ezra": "עזרא", "Nehemiah": "נחמיה", "I Chronicles": "דברי הימים א",
  "II Chronicles": "דברי הימים ב",
  // Talmud and Mishnah tractates
  "Berakhot": "ברכות", "Shabbat": "שבת", "Eruvin": "עירובין", "Pesachim": "פסחים", "Yoma": "יומא", "Sukkah": "סוכה",
  "Beitzah": "ביצה", "Rosh Hashanah": "ראש השנה", "Ta'anit": "תענית", "Megillah": "מגילה", "Moed Katan": "מועד קטן",
  "Chagigah": "חגיגה", "Yevamot": "יבמות", "Ketubot": "כתובות", "Nedarim": "נדרים", "Sotah": "סוטה", "Gittin": "גיטין",
  "Kiddushin": "קידושין", "Bava Kamma": "בבא קמא", "Bava Metzia": "בבא מציעא", "Bava Batra": "בבא בתרא",
  "Sanhedrin": "סנהדרין", "Makkot": "מכות", "Avodah Zarah": "עבודה זרה", "Horayot": "הוריות", "Menachot": "מנחות",
  "Chullin": "חולין", "Arakhin": "ערכין", "Niddah": "נדה", "Peah": "פאה", "Challah": "חלה", "Kilayim": "כלאיים",
  "Avot": "אבות", "Pirkei Avot": "פרקי אבות", "Mikvaot": "מקוואות", "Tamid": "תמיד", "Shekalim": "שקלים",
  // Codes and other works
  "Orach Chaim": "אורח חיים", "Yoreh De'ah": "יורה דעה", "Choshen Mishpat": "חושן משפט", "Even HaEzer": "אבן העזר",
  "Mishnah Berurah": "משנה ברורה", "Magen Avraham": "מגן אברהם", "Pirkei de-Rabbi Eliezer": "פרקי דרבי אליעזר",
  "Sifrei Devarim": "ספרי דברים", "Avot de-Rabbi Natan": "אבות דרבי נתן", "Shir HaShirim Rabbah": "שיר השירים רבה",
  "Bereishit Rabbah": "בראשית רבה", "Tractate Soferim": "מסכת סופרים", "Kitzur Shulchan Aruch": "קיצור שולחן ערוך"
};
const HE_BOOK_RE = Object.keys(HE_BOOKS).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\']/g, "\\$&")).join("|");
// Compiled once (they're tried on every short text with a number in it).
const HE_SRC_TALMUD = new RegExp(`^(Talmud|Jerusalem Talmud|Mishnah|Tosefta),? (${HE_BOOK_RE}) ([\\d:–\\-ab, ]+)$`);
const HE_SRC_CODES = new RegExp(`^(Shulchan Aruch|Kitzur Shulchan Aruch|Rema on|Mishnah Berurah on|Magen Avraham on),? (Orach Chaim|Yoreh De'ah|Choshen Mishpat|Even HaEzer)? ?([\\d:–\\-, ]+)(?: \\(with Rema\\))?$`);
const HE_SRC_BOOK = new RegExp(`^(${HE_BOOK_RE}) ([\\d:–\\-ab, ]+)$`);

/** "3:1–17" → "ג, א–יז"; "60b" → "ס ע״ב"; "25–27" → "כה–כז"; "489, 493" → "תפט, תצג". */
function heNums(s) {
  return s.replace(/(\d+)([ab])\b/g, (m, n, side) => `${heNum(n)} ע״${side === "a" ? "א" : "ב"}`)
    .replace(/(\d+):(\d+)/g, (m, a, b) => `${heNum(a)}, ${heNum(b)}`)
    .replace(/\d+/g, n => heNum(n));
}

/** A source or reading in English → Hebrew, or null if it isn't one.
 *  "Leviticus 3:1–17", "Talmud, Berakhot 60b", "Shulchan Aruch, Orach Chaim 25–27",
 *  "Mishnah Berurah 1:8", "Rema on Orach Chaim 694:1", "Mishnah Rosh Hashanah 1:1". */
function heSource(s) {
  if (!/\d/.test(s) || s.length > 120) return null; // sources are short and have numbers
  let m = HE_SRC_TALMUD.exec(s);
  if (m) {
    const pre = { "Talmud": "תלמוד בבלי", "Jerusalem Talmud": "תלמוד ירושלמי", "Mishnah": "משנה", "Tosefta": "תוספתא" }[m[1]];
    return `${pre}, ${HE_BOOKS[m[2]]} ${heNums(m[3])}`;
  }
  m = HE_SRC_CODES.exec(s);
  if (m && /^(Shulchan Aruch|Kitzur Shulchan Aruch|Rema on|Mishnah Berurah on|Magen Avraham on)$/.test(m[1])) {
    const pre = { "Shulchan Aruch": "שולחן ערוך", "Kitzur Shulchan Aruch": "קיצור שולחן ערוך", "Rema on": "רמ״א,",
      "Mishnah Berurah on": "משנה ברורה,", "Magen Avraham on": "מגן אברהם," }[m[1]];
    const rema = / \(with Rema\)$/.test(s) ? " (וברמ״א)" : "";
    return `${pre}${m[2] ? (m[1] === "Shulchan Aruch" ? ", " : " ") + HE_BOOKS[m[2]] : ""} ${heNums(m[3].trim())}${rema}`;
  }
  m = HE_SRC_BOOK.exec(s);
  if (m) return `${HE_BOOKS[m[1]]} ${heNums(m[2])}`;
  return null;
}

I18N.he = {
  __sections: ["glossary", "mitzvot", "mitzvah-of-day", "today-more", "next-step", "family", "prep", "quiz", "prayers"],

  __html: {},

  __same: ["Hebcal", "Sefaria"],

  __names: {
    // Places
    "Tel Aviv": "תל אביב", "Jerusalem": "ירושלים", "Israel": "ישראל", "the Land of Israel": "ארץ ישראל",
    // Shabbat and the festivals
    "Shabbat": "שבת", "Shabbos": "שבת", "Erev Shabbat": "ערב שבת", "Leil Shabbat": "ליל שבת",
    "Motzei Shabbat": "מוצאי שבת", "Motzei Yom Tov": "מוצאי יום טוב", "Motzei Yom Kippur": "מוצאי יום כיפור",
    "Shabbat Shuva": "שבת שובה", "Shabbat HaGadol": "שבת הגדול", "Shabbat Zachor": "שבת זכור",
    "Shabbat Parah": "שבת פרה", "Shabbat Shekalim": "שבת שקלים", "Shabbat HaChodesh": "שבת החודש",
    "Shabbat Nachamu": "שבת נחמו", "Shabbat Shirah": "שבת שירה", "Shabbat Chazon": "שבת חזון",
    "Shabbat Mevarchim": "שבת מברכים", "Shabbat Machar Chodesh": "שבת מחר חודש", "Shabbat Rosh Chodesh": "שבת ראש חודש",
    "Chanukah": "חנוכה", "Hanukkah": "חנוכה", "Pesach": "פסח", "Passover": "פסח", "Sukkot": "סוכות",
    "Shavuot": "שבועות", "Purim": "פורים",
    "Rosh Hashanah": "ראש השנה", "Rosh Hashana": "ראש השנה", "Rosh Hashana LaBehemot": "ראש השנה לבהמות",
    "Yom Kippur": "יום כיפור", "Yom Kippur Katan": "יום כיפור קטן", "Rosh Chodesh": "ראש חודש",
    "Chol HaMoed": "חול המועד", "Shmini Atzeret": "שמיני עצרת", "Simchat Torah": "שמחת תורה",
    "Hoshana Rabbah": "הושענא רבה", "Hoshana Raba": "הושענא רבה", "Lag BaOmer": "ל״ג בעומר",
    "Pesach Sheni": "פסח שני", "Shushan Purim": "שושן פורים", "Purim Katan": "פורים קטן",
    "Shushan Purim Katan": "שושן פורים קטן", "Erev Purim": "ערב פורים",
    "Ta’anit Esther": "תענית אסתר", "Ta'anit Esther": "תענית אסתר", "Ta’anit Bechorot": "תענית בכורות",
    "Asara B’Tevet": "עשרה בטבת", "Asara B'Tevet": "עשרה בטבת", "Tzom Gedaliah": "צום גדליה",
    "Tish’a B’Av": "תשעה באב", "Tisha B'Av": "תשעה באב", "Erev Tish’a B’Av": "ערב תשעה באב",
    "Erev Tisha B'Av": "ערב תשעה באב", "17 Tammuz": "י״ז בתמוז", "Tzom Tammuz": "צום תמוז",
    "Tu B’Av": "ט״ו באב", "Tu B'Av": "ט״ו באב", "Tu BiShvat": "ט״ו בשבט", "Erev Pesach": "ערב פסח",
    "Erev Sukkot": "ערב סוכות", "Erev Shavuot": "ערב שבועות", "Erev Rosh Hashanah": "ערב ראש השנה",
    "Erev Yom Kippur": "ערב יום כיפור", "Erev Yom Tov": "ערב יום טוב", "Erev": "ערב", "Yom Tov": "יום טוב",
    "Yom Tov Sheni": "יום טוב שני", "Isru Chag": "אסרו חג",
    "Yom HaShoah": "יום השואה", "Yom HaZikaron": "יום הזיכרון", "Yom HaAtzma’ut": "יום העצמאות",
    "Yom HaAtzma'ut": "יום העצמאות", "Yom Yerushalayim": "יום ירושלים", "Yom HaAliyah": "יום העלייה",
    "Yom HaAliyah School Observance": "יום העלייה (במוסדות החינוך)", "Chag HaBanot": "חג הבנות",
    "Hebrew Language Day": "יום השפה העברית", "Herzl Day": "יום הרצל", "Jabotinsky Day": "יום ז׳בוטינסקי",
    "Ben-Gurion Day": "יום בן־גוריון", "Yitzhak Rabin Memorial Day": "יום הזיכרון ליצחק רבין",
    "Swords of Iron War Memorial Day": "יום הזיכרון לחללי מלחמת חרבות ברזל",
    "Family Day": "יום המשפחה", "Sigd": "סיגד", "Mimouna": "מימונה",
    "BeHaB Monday": "בה״ב (יום שני)", "BeHaB Thursday": "בה״ב (יום חמישי)", "BeHaB": "בה״ב", "Behab": "בה״ב",
    "Yahrzeit": "יארצייט", "Yud-Tes Kislev": "י״ט כסלו", "Yud Shevat": "י׳ שבט", "Yud-Alef Nissan": "י״א ניסן",
    "Yud-Beis Tammuz": "י״ב תמוז", "Yud-Gimmel Tammuz": "י״ג תמוז", "Gimmel Tammuz": "ג׳ תמוז",
    "Chof Av": "כ׳ אב", "Chai Elul": "ח״י אלול",
    "the Vilna Gaon": "הגר״א", "Vilna Gaon": "הגר״א", "the Baba Sali": "הבבא סאלי", "Baba Sali": "הבבא סאלי",
    "the Ramchal": "הרמח״ל", "the Rambam": "הרמב״ם", "Rabbi Shimon bar Yochai": "רבי שמעון בר יוחאי",
    "the Ben Ish Chai": "הבן איש חי", "Rav Ovadia Yosef": "הרב עובדיה יוסף",
    "the Alter Rebbe": "אדמו״ר הזקן", "the Baal Shem Tov": "הבעל שם טוב", "the Rebbe": "הרבי",
    "the Chafetz Chaim": "החפץ חיים", "the Arizal": "האריז״ל", "the Maggid of Mezeritch": "המגיד ממזריטש",
    "Sephardim": "ספרדים", "Ashkenazim": "אשכנזים",
    "Chabad": "חב״ד", "Ashkenaz": "אשכנז", "Ashkenazi": "אשכנזי", "Sephardi": "ספרדי", "Sefard": "ספרד",
    "Edot HaMizrach": "עדות המזרח", "Nusach Ari": "נוסח האר״י", "Chassidic": "חסידי",
    // Prayers and practices that appear inside longer text
    "Shacharit": "שחרית", "Mincha": "מנחה", "Maariv": "ערבית", "Ma'ariv": "ערבית", "Musaf": "מוסף",
    "Amidah": "עמידה", "Shema": "קריאת שמע", "Tachanun": "תחנון", "Hallel": "הלל", "Kiddush": "קידוש",
    "Havdalah": "הבדלה", "Eichah": "איכה", "Megillah": "מגילה", "Kinot": "קינות", "Yizkor": "יזכור",
    "tefillin": "תפילין", "Tefillin": "תפילין", "tallit": "טלית", "Tallit": "טלית", "Torah": "תורה",
    "Parshat": "פרשת", "Parashat": "פרשת", "aliyah": "עלייה", "Seder": "סדר", "Siddur": "סידור",
    "Selichot": "סליחות", "Avinu Malkeinu": "אבינו מלכנו", "Omer": "עומר",
    // Months
    "Tishri": "תשרי", "Tishrei": "תשרי", "Cheshvan": "חשוון", "Heshvan": "חשוון", "Kislev": "כסלו",
    "Tevet": "טבת", "Sh’vat": "שבט", "Sh'vat": "שבט", "Shevat": "שבט", "Adar": "אדר", "Adar I": "אדר א׳",
    "Adar II": "אדר ב׳", "Nisan": "ניסן", "Nissan": "ניסן", "Iyar": "אייר", "Iyyar": "אייר",
    "Sivan": "סיוון", "Tammuz": "תמוז", "Tamuz": "תמוז", "Av": "אב", "Elul": "אלול",
    // Bible
    "Genesis": "בראשית", "Exodus": "שמות", "Leviticus": "ויקרא", "Numbers": "במדבר",
    "Deuteronomy": "דברים", "Lamentations": "איכה", "Ecclesiastes": "קהלת",
    "the Book of Esther": "מגילת אסתר", "the Book of Ruth": "מגילת רות", "Song of Songs": "שיר השירים",
    "Joshua": "יהושע", "Judges": "שופטים", "Samuel": "שמואל", "Kings": "מלכים", "Isaiah": "ישעיהו",
    "Jeremiah": "ירמיהו", "Ezekiel": "יחזקאל", "Hosea": "הושע", "Joel": "יואל", "Amos": "עמוס",
    "Obadiah": "עובדיה", "Jonah": "יונה", "Micah": "מיכה", "Nahum": "נחום", "Habakkuk": "חבקוק",
    "Zephaniah": "צפניה", "Haggai": "חגי", "Zechariah": "זכריה", "Malachi": "מלאכי",
    "Psalms": "תהלים", "Psalm": "תהלים", "Proverbs": "משלי", "Esther": "אסתר", "Ruth": "רות",
    "I Kings": "מלכים א", "II Kings": "מלכים ב", "1 Kings": "מלכים א", "2 Kings": "מלכים ב",
    "I Samuel": "שמואל א", "II Samuel": "שמואל ב",
    // Parashiot
    "Bereshit": "בראשית", "Noach": "נח", "Lech-Lecha": "לך לך", "Vayera": "וירא", "Chayei Sara": "חיי שרה",
    "Toldot": "תולדות", "Vayetzei": "ויצא", "Vayishlach": "וישלח", "Vayeshev": "וישב", "Miketz": "מקץ",
    "Vayigash": "ויגש", "Vayechi": "ויחי", "Shemot": "שמות", "Vaera": "וארא", "Bo": "בא",
    "Beshalach": "בשלח", "Yitro": "יתרו", "Mishpatim": "משפטים", "Terumah": "תרומה", "Tetzaveh": "תצוה",
    "Ki Tisa": "כי תשא", "Vayakhel": "ויקהל", "Pekudei": "פקודי", "Vayakhel-Pekudei": "ויקהל־פקודי",
    "Vayikra": "ויקרא", "Tzav": "צו", "Shmini": "שמיני", "Tazria": "תזריע", "Metzora": "מצורע",
    "Tazria-Metzora": "תזריע־מצורע", "Achrei Mot": "אחרי מות", "Kedoshim": "קדושים",
    "Achrei Mot-Kedoshim": "אחרי מות־קדושים", "Emor": "אמור", "Behar": "בהר", "Bechukotai": "בחוקותי",
    "Behar-Bechukotai": "בהר־בחוקותי", "Bamidbar": "במדבר", "Nasso": "נשא", "Beha’alotcha": "בהעלותך",
    "Sh’lach": "שלח", "Korach": "קרח", "Chukat": "חוקת", "Balak": "בלק", "Chukat-Balak": "חוקת־בלק",
    "Pinchas": "פינחס", "Matot": "מטות", "Masei": "מסעי", "Matot-Masei": "מטות־מסעי", "Devarim": "דברים",
    "Vaetchanan": "ואתחנן", "Eikev": "עקב", "Re’eh": "ראה", "Shoftim": "שופטים", "Ki Teitzei": "כי תצא",
    "Ki Tavo": "כי תבוא", "Nitzavim": "נצבים", "Vayeilech": "וילך", "Nitzavim-Vayeilech": "נצבים־וילך",
    "Ha’azinu": "האזינו", "Vezot Haberakhah": "וזאת הברכה"
  },

  __patterns: [
    // Sources and Bible references ("Leviticus 3:1–17", "Talmud, Berakhot 60b")
    [/^.+\d.*$/, (m) => heSource(m[0])],
    // Several readings in one line: "Exodus 13:17-15:26; Numbers 28:19-25"
    [/^[^;]+\d[^;]*(?:; [^;]+\d[^;]*)+$/, (m) => { const parts = m[0].split("; ").map(heSource); return parts.every(Boolean) ? parts.join("; ") : null; }],
    // Hebrew dates: "19 Kislev", "19 Kislev 5787"
    [new RegExp(`^(\\d{1,2}) ${HE_MONTH_RE}(?: (\\d{4}))?$`), (m) => heHebDate(m[1], m[2], m[3])],
    // Text the browser already wrote in Hebrew (dates) with an English frame
    [/^From ([^A-Za-z]+)$/, "מ־$1"],
    // The date card
    [new RegExp(`^🌇 The Hebrew date changes at sunset(?: \\((\\S+)\\))?: (\\d+ ${HE_MONTH_RE}) ends and (\\d+ ${HE_MONTH_RE}) begins\\. Tonight's prayers already belong to (\\d+ ${HE_MONTH_RE})\\.$`),
      (m, p) => `🌇 התאריך העברי מתחלף בשקיעה${m[1] ? ` (${m[1]})` : ""}: ${p(m[2])} מסתיים ו${p(m[4])} מתחיל. התפילות של הלילה כבר שייכות ל${p(m[6])}.`],
    [/^🌇 Until sunset(?: \((\S+)\))? · then (.+)$/, (m, p) => `🌇 עד השקיעה${m[1] ? ` (${m[1]})` : ""} · ואחר כך ${p(m[2])}`],
    [/^🌇 (.+) begins at sunset · (\S+)( \(in (.+)\))?$/, (m, p) => `🌇 ${p(m[1])} מתחיל בשקיעה · ${m[2]}${m[3] ? ` (בעוד ${p(m[4])})` : ""}`],
    [/^🌙 New Hebrew day since sunset · (.+) ends (\S+)$/, (m, p) => `🌙 יום עברי חדש מאז השקיעה · ${p(m[1])} יוצא ב־${m[2]}`],
    [/^🌙 New Hebrew day since sunset · fast ends (\S+)$/, "🌙 יום עברי חדש מאז השקיעה · הצום מסתיים ב־$1"],
    [/^🌙 New Hebrew day since sunset · (\S+)$/, (m, p) => `🌙 יום עברי חדש מאז השקיעה · ${p(m[1])}`],
    [/^🕯️ Candle lighting (\S+) · sunset (\S+)$/, "🕯️ הדלקת נרות $1 · שקיעה $2"],
    [/^🕯️ Candle lighting (\S+) \(after nightfall\)$/, "🕯️ הדלקת נרות $1 (אחרי צאת הכוכבים)"],
    [/^🍽️ Fast began (\S+) · ends (\S+)$/, "🍽️ הצום התחיל ב־$1 · מסתיים ב־$2"],
    [/^🍽️ Fast begins (\S+) · ends (\S+)$/, "🍽️ הצום מתחיל ב־$1 · מסתיים ב־$2"],
    [/^🍽️ Fast begins (\S+)$/, "🍽️ הצום מתחיל ב־$1"],
    [/^🍽️ Fast ends (\S+)$/, "🍽️ הצום מסתיים ב־$1"],
    [/^(.+) ends (\d\S*) \(Havdalah\)$/, (m, p) => `${p(m[1])} יוצא ב־${m[2]} (הבדלה)`],
    [/^Continues tonight · 🕯️ candle lighting (\S+)$/, "ממשיך הלילה · 🕯️ הדלקת נרות $1"],
    [/^Shabbat begins tonight · 🕯️ candle lighting (\S+)$/, "השבת נכנסת הלילה · 🕯️ הדלקת נרות $1"],
    [/^Still open · (\d+) of (\d+) done$/, "עדיין פתוח · $1 מתוך $2 בוצעו"],
    [/^Still (.+)$/, (m, p) => `עדיין ${p(m[1])}`],
    [/^Settings — (.+)$/, (m, p) => `הגדרות — ${HE_LIST(m[1], p)}`],
    [/^Print for (.+)$/, (m, p) => `הדפסה ל${p(m[1])}`],
    // Times and countdowns
    [/^in 1 day$/, "מחר"], [/^in 2 days$/, "בעוד יומיים"],
    [/^in (\d+) days$/, "בעוד $1 ימים"],
    [/^in (\d+)h (\d+)m$/, "בעוד $1 ש׳ $2 ד׳"],
    [/^(\d+)h (\d+)m left$/, "נותרו $1 ש׳ $2 ד׳"],
    [/^(\d+)m left$/, "נותרו $1 דק׳"],
    [/^(\d+) min left$/, "נותרו $1 דק׳"],
    [/^(\d+) h (\d+) min left$/, "נותרו $1 ש׳ $2 דק׳"],
    [/^(\d+) h (\d+) min$/, "$1 ש׳ $2 דק׳"], [/^(\d+) h$/, "$1 ש׳"], [/^(\d+) min$/, "$1 דק׳"],
    [/^Until (\d\S*)$/, "עד $1"], [/^until (\d\S*)$/, "עד $1"], [/^· Until (\d\S*)$/, "· עד $1"],
    [/^from (\d\S*) until (\d\S*)$/, "מ־$1 עד $2"],
    [/^from (\d\S*)$/, "מ־$1"], [/^From (\d\S*)$/, "מ־$1"],
    [/^After (\d\S*)$/, "אחרי $1"], [/^after (\d\S*)$/, "אחרי $1"],
    [/^By (\d\S*)$/, "עד $1"], [/^by (\d\S*)$/, "עד $1"],
    [/^Available from (\S+)$/, "זמין מ־$1"],
    [/^At nightfall — about (\S+)$/, "בצאת הכוכבים — בערך ב־$1"],
    [/^After Shabbat ends \((\S+)\) — never before$/, "אחרי צאת השבת ($1) — לא לפני"],
    [/^After nightfall \(from (\S+)\)$/, "אחרי צאת הכוכבים (מ־$1)"],
    [/^The fast begins at (\S+)$/, "הצום מתחיל ב־$1"],
    [/^ends (\d\S*)$/, "מסתיים ב־$1"],
    [/^Fast day from (\S+) until (\S+)$/, "יום צום מ־$1 עד $2"],
    [/^Fast day from (\S+)$/, "יום צום מ־$1"],
    [/^Before the Shabbat candles — by (\S+)$/, "לפני הדלקת נרות שבת — עד $1"],
    [/^At (\S+) · in (.+)$/, (m, p) => `ב־${m[1]} · בעוד ${p(m[2])}`],
    [/^Until (\S+) · (.+)$/, (m, p) => `עד ${m[1]} · ${p(m[2])}`],
    [/^Then: (.+) · (\S+)$/, (m, p) => `אחר כך: ${p(m[1])} · ${m[2]}`],
    [/^Then: (.+)$/, (m, p) => `אחר כך: ${p(m[1])}`],
    [/^Next: (.+)$/, (m, p) => `הבא: ${p(m[1])}`],
    [/^Also now: (.+) · until (\S+)$/, (m, p) => `גם עכשיו: ${p(m[1])} · עד ${m[2]}`],
    // Timeline: the zmanim notes
    [/^Best by (\S+) — the time for the mitzvah of the Shema \(stricter opinion: (\S+)\)\.$/, "עדיף עד $1 — זמן מצוות קריאת שמע (לדעה המחמירה: $2)."],
    [/^Best by (\S+)$/, "עדיף עד $1"],
    [/^Best: finish the Amidah by (\S+)\.$/, "עדיף: לסיים את העמידה עד $1."],
    [/^Ideally from sunrise \((\S+)\)\.$/, "לכתחילה מהנץ החמה ($1)."],
    [/^Best before halachic midnight \((\S+)\)\.$/, "עדיף לפני חצות הלילה ($1)."],
    [/^Missed the evening Shema at Maariv\? Have it in mind with the first paragraph — ideally before halachic midnight \((\S+)\)\.$/,
      "לא קראת קריאת שמע של ערבית? כוון לצאת בפרשה הראשונה — לכתחילה לפני חצות הלילה ($1)."],
    [/^Any time until sunset — many wait until (\S+)\.$/, "בכל זמן עד השקיעה — רבים ממתינים עד $1."],
    [/^Going to sleep after halachic midnight \((\S+)\)\? Many Sephardim say Hamapil without Hashem's name\. After dawn, Hamapil isn't said\.$/,
      "הולכים לישון אחרי חצות הלילה ($1)? ספרדים רבים אומרים ״המפיל״ בלי שם ומלכות. אחרי עלות השחר לא אומרים ״המפיל״."],
    [/^Report an error in this card \((.+)\)$/, (m) => `דיווח על טעות בכרטיס הזה (${m[1]})`], // the card's id stays as it is
    [/^Mark done: (.+)$/, (m, p) => `סימון כבוצע: ${p(m[1])}`],
    [/^(.+): not yet$/, (m, p) => `${p(m[1])}: עדיין לא`],
    // The Omer and Chanukah
    [/^Count the Omer tonight: day (\d+)$/, "ספירת העומר הלילה: יום $1"],
    [/^Count the Omer: day (\d+)$/, "ספירת העומר: יום $1"],
    [/^Today is day (\d+) of the Omer$/, "היום יום $1 לעומר"],
    [/^Day (\d) of Chanukah$/, "יום $1 של חנוכה"],
    [/^Light 1 Chanukah candle — night 1 of 8$/, "הדלקת נר חנוכה אחד — לילה 1 מתוך 8"],
    [/^Light (\d) Chanukah candles — night (\d) of 8$/, "הדלקת $1 נרות חנוכה — לילה $2 מתוך 8"],
    [/^Light (\d) Chanukah candles?$/, (m) => m[1] === "1" ? "הדלקת נר חנוכה אחד" : `הדלקת ${m[1]} נרות חנוכה`],
    [/^Sukkot night (\d): meal in the sukkah$/, "סוכות, לילה $1: סעודה בסוכה"],
    [/^The gifts of the tribal leader for day (\d+) of the Temple's dedication\.$/, "קרבנות הנשיא של היום ה־$1 לחנוכת המשכן."],
    [/^Torah reading for Chanukah: (\d) Candles?$/, "קריאת התורה לחנוכה: נר $1"],
    // The Torah portion, day by day
    [/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday): (\d)(?:st|nd|rd|th) aliyah \((.+)\)$/, (m, p) => `${HE_DAYS[m[1]]}: העלייה ה${heOrd(m[2])} (${p(m[3])})`],
    [/^Read Parshat (.+)\. (Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday): (\d)(?:st|nd|rd|th) aliyah \((.+)\)$/, (m, p) => `קראו את פרשת ${p(m[1])}. ${HE_DAYS[m[2]]}: העלייה ה${heOrd(m[3])} (${p(m[4])})`],
    [/^(.+) · today's part: the (\d)(?:st|nd|rd|th) aliyah \((.+)\)$/, (m, p) => `${p(m[1])} · החלק של היום: העלייה ה${heOrd(m[2])} (${p(m[3])})`],
    [/^Today: (\d)(?:st|nd|rd|th) aliyah \((.+)\)$/, (m, p) => `היום: העלייה ה${heOrd(m[1])} (${p(m[2])})`],
    [/^(\d)(?:st|nd|rd|th)$/, (m) => heOrd(m[1])],
    [/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday): the Torah is read at Shacharit$/, (m) => `${HE_DAYS[m[1]]}: קוראים בתורה בשחרית`],
    // The day's prayer changes, in lists
    [/^Today's prayer changes \(explained under Shacharit\): (.+)$/, (m, p) => `השינויים בתפילה היום (מוסברים בשחרית): ${HE_LIST(m[1], p)}`],
    [/^As every Monday & Thursday: (.+)$/, (m, p) => `כמו בכל שני וחמישי: ${HE_LIST(m[1], p)}`],
    [/^Today: (.+)$/, (m, p) => `היום: ${HE_LIST(m[1], p)}`],
    [/^Tonight: (.+?)(\.?)$/, (m, p) => `הלילה: ${HE_LIST(m[1], p)}${m[2]}`],
    [/^Torah reading: Parashat (.+)$/, (m, p) => `קריאת התורה: פרשת ${p(m[1])}`],
    [/^Torah reading for (.+)$/, (m, p) => `קריאת התורה ל${p(m[1])}`],
    [/^Torah reading: (.+)$/, (m, p) => `קריאת התורה: ${HE_LIST(m[1], p)}`],
    [/^Parshat (.+)$/, (m, p) => `פרשת ${p(m[1])}`],
    // The quiz's auto-built questions (quiz.js): the parsha's book, and today's mitzvah.
    [/^This week's Torah portion, (.+), comes from which book\?$/, (m, p) => `פרשת השבוע, ${p(m[1])}, מאיזה ספר היא?`],
    [/^"(.+)" describes which of today's mitzvot\?$/, (m) => `״${m[1]}״ — איזו מהמצוות של היום זו?`],
    [/^(.+) begins tonight$/, (m, p) => `${p(m[1])} מתחיל הלילה`],
    [/^Earlier today · (\d+) of (\d+) done$/, "מוקדם יותר היום · $1 מתוך $2 בוצעו"],
    [/^Step (\d) of (\d)$/, "שלב $1 מתוך $2"],
    // "What's different today"
    [/^Because it's (.+)$/, (m, p) => `כי היום ${p(m[1])}`],
    [/^Because (.+)$/, (m, p) => `כי ${p(m[1])}`],
    [/^As (.+) ends$/, (m, p) => `ביציאת ${p(m[1])}`],
    [/^As (.+) begins$/, (m, p) => `בכניסת ${p(m[1])}`],
    [/^(.+) has ended$/, (m, p) => `${p(m[1])} הסתיים`],
    [/^(.+) has begun$/, (m, p) => `${p(m[1])} התחיל`],
    [/^(.+) continues$/, (m, p) => `${p(m[1])} נמשך`],
    [/^(Chanukah|Purim) tonight$/, (m, p) => `${p(m[1])} הלילה`],
    [/^· day (\d+)$/, "· יום $1"], [/^day (\d+)$/, "יום $1"],
    [/^· (.+)$/, (m, p) => `· ${p(m[1])}`],
    // Hebcal's holiday names
    [/^(.+) ([IVX]+) \(CH’’M\)$/, (m, p) => `${p(m[1])} ${heNum(heRoman(m[2]))} (חול המועד)`],
    [/^(.+) ([IVX]+)$/, (m, p) => `${p(m[1])} ${heNum(heRoman(m[2]))}`],
    [/^(.+) \(Fast of the 10th of Tevet\)$/, (m, p) => `${p(m[1])} (צום עשרה בטבת)`],
    [/^(.+) \(Fast of Esther\)$/, (m, p) => `${p(m[1])} (תענית אסתר)`],
    [/^(.+) — Seder Night$/, (m, p) => `${p(m[1])} — ליל הסדר`],
    [/^(.+) — Chol HaMoed$/, (m, p) => `${p(m[1])} — חול המועד`],
    [/^Rosh Chodesh (.+) — New Month$/, (m, p) => `ראש חודש ${p(m[1])} — חודש חדש`],
    [new RegExp(`^Rosh Chodesh ${HE_MONTH_RE}$`), (m, p) => `ראש חודש ${p(m[1])}`],
    [new RegExp(`^Erev Rosh Chodesh ${HE_MONTH_RE}$`), (m, p) => `ערב ראש חודש ${p(m[1])}`],
    [/^Yahrzeit of (.+)$/, (m, p) => `יום ההילולא של ${p(m[1])}`],
    [/^(.+) \(outside of Israel\)$/, (m, p) => `${p(m[1])} (בחוץ לארץ)`],
    [/^📍 (.+)$/, (m, p) => `📍 ${p(m[1])}`],
    [/^← Back to (.+)$/, (m, p) => `→ חזרה ל${p(m[1])}`],
    [/^(.+) is coming up$/, (m, p) => `${p(m[1])} מתקרב`],
    [/^Get ready for (.+)$/, (m, p) => `מתכוננים ל${p(m[1])}`],
    [/^(.+), a Chabad festive day$/, (m, p) => `${p(m[1])}, יום חג בחב״ד`],
    [/^the day after (.+), a Chabad festive day$/, (m, p) => `היום שאחרי ${p(m[1])}, יום חג בחב״ד`]
  ]
};

// --- 6a: the interface ------------------------------------------------------------------------
Object.assign(I18N.he, {
  // Site frame, menus, page titles
  "One Mitzva a Day": "One Mitzva a Day",
  "One Mitzva a Day — Judaism, One Day at a Time": "One Mitzva a Day — יהדות, יום אחד בכל פעם",
  "One Mitzva a Day — Today": "One Mitzva a Day — היום",
  "A daily companion for exploring Judaism — today's Torah portion, the halacha and customs of the day, and a spiritual reflection, all keyed to the Jewish calendar.": "מלווה יומי להיכרות עם היהדות — פרשת השבוע, ההלכות והמנהגים של היום ומחשבה רוחנית, הכול לפי הלוח העברי.",
  "A daily companion for learning, living, and loving Jewish tradition — one day at a time.": "מלווה יומי ללמוד, לחיות ולאהוב את המסורת היהודית — יום אחד בכל פעם.",
  "Pages": "עמודים", "Settings": "הגדרות", "Today": "היום", "Torah": "תורה", "Siddur": "סידור", "Mitzvot": "מצוות",
  "Times": "זמנים", "About": "אודות", "Glossary": "מילון",
  "Today at a glance": "היום במבט אחד", "Choose a day": "בחירת יום", "The day, hour by hour": "היום, שעה אחר שעה",
  "Today is": "היום", "Built with data from": "נבנה בעזרת נתונים מ־", "and": "ו־",
  "Back to top": "חזרה למעלה", "Previous week": "השבוע הקודם", "Next week": "השבוע הבא", "This week": "השבוע",
  "Choose any date": "בחירת תאריך", "Other date": "תאריך אחר", "Later": "בהמשך", "fast": "צום",
  "Previous day": "היום הקודם", "Next day": "היום הבא", "Back to today": "חזרה להיום", "Go to Today →": "להיום ←",
  "← Back to today": "→ חזרה להיום", "← Back to Today": "→ חזרה להיום",
  "Coming soon in your language": "בקרוב בשפה שלך",
  "This section isn't available in your language yet. We're working on it.": "החלק הזה עדיין לא זמין בשפה שלך. אנחנו עובדים על זה.",
  "Sun": "א׳", "Mon": "ב׳", "Tue": "ג׳", "Wed": "ד׳", "Thu": "ה׳", "Fri": "ו׳", "Sat": "שבת",
  "Now": "עכשיו", "Right now": "עכשיו", "Also now": "גם עכשיו", "Also today": "גם היום", "Also tonight": "גם הלילה",
  "Tonight": "הלילה", "Later today": "בהמשך היום", "anytime": "בכל שעה", "on waking": "עם הקימה",
  "before sleep": "לפני השינה", "before sunset": "לפני השקיעה", "before candles": "לפני הדלקת הנרות",
  "before Shabbat candles": "לפני הדלקת נרות שבת", "latest": "לכל המאוחר", "from": "מ־", "until": "עד",
  "after": "אחרי", "by": "עד", "until dawn": "עד עלות השחר", "optional": "רשות", "Optional": "רשות",
  "Encouraged": "מומלץ", "skip today": "לא היום", "no Tachanun": "בלי תחנון",
  "Collapse all": "לכווץ הכול", "Expand all": "להרחיב הכול", "Undo": "ביטול", "Not for me today": "לא בשבילי היום",
  "Not yet": "עדיין לא", "Tried it ✓": "ניסיתי ✓", "✓ Done": "✓ בוצע", "What is this?": "מה זה?",
  "Report an error": "דיווח על טעות", "Open it →": "לפתיחה ←", "Read →": "לקריאה ←",
  "day {n}": "יום {n}", "{n} words": "{n} מילים", "Word of the week: {word}": "המילה של השבוע: {word}",
  // Parts of the day
  "🌅 Waking up": "🌅 השכמה", "☀️ Morning": "☀️ בוקר", "🕛 Midday": "🕛 צהריים", "🌤️ Afternoon": "🌤️ אחר הצהריים",
  "🌙 Evening": "🌙 ערב", "🛏️ Bedtime": "🛏️ לפני השינה", "☀️ All day": "☀️ כל היום",
  // Today card and "What's different today"
  "What's different today": "מה שונה היום", "What's different this day": "מה שונה ביום הזה",
  "A regular day — no changes to the prayers today.": "יום רגיל — אין היום שינויים בתפילה.",
  "A regular day — no changes to the prayers.": "יום רגיל — אין שינויים בתפילה.",
  "An ordinary weekday": "יום חול רגיל", "An ordinary weekday — where most of Jewish life happens": "יום חול רגיל — שם קורים רוב החיים היהודיים",
  "A special day": "יום מיוחד", "A special day for women": "יום מיוחד לנשים", "A change of season": "חילופי עונות",
  "Every Monday & Thursday": "בכל שני וחמישי", "Every Friday": "בכל יום שישי", "During the Omer": "בימי העומר",
  "The Three Weeks": "בין המצרים", "The Ten Days of Repentance": "עשרת ימי תשובה", "The season of teshuvah": "עונת התשובה",
  "Looking ahead": "במבט קדימה", "Looking ahead to": "במבט קדימה אל", "Fast": "צום", "Fast day": "יום צום",
  "The fast begins": "הצום מתחיל", "The fast ends": "הצום מסתיים", "Purim begins": "פורים מתחיל",
  "Tisha B'Av begins": "תשעה באב מתחיל", "Mimouna tonight": "מימונה הלילה", "First Selichot": "סליחות ראשונות",
  "Selichot Begins Tonight": "הסליחות מתחילות הלילה", "Leil Selichot": "ליל סליחות", "Melaveh Malkah": "מלווה מלכה",
  "‘Escorting the Queen’ — a small meal on Saturday night, saying goodbye to Shabbat with bread, a song or a story.": "״ליווי המלכה״ — סעודה קטנה במוצאי שבת, נפרדים מהשבת בפת, בשיר או בסיפור.",
  "From tonight": "מהלילה", "Al HaNissim from": "על הניסים מהלילה", "Ya'aleh v'Yavo from": "יעלה ויבוא מהלילה",
  // Prayers in the timeline
  "Modeh Ani": "מודה אני", "Your first words of the day: thank you for waking up.": "המילים הראשונות של היום: תודה על שהתעוררתם.",
  "A one-line thank-you said the moment you wake up, before anything else.": "תודה של שורה אחת שאומרים ברגע שמתעוררים, לפני כל דבר אחר.",
  "Wash your hands (netilat yadayim)": "נטילת ידיים",
  "A fresh, clean start: water over each hand, three times, then the blessing al netilat yadayim.": "התחלה נקייה ורעננה: מים על כל יד שלוש פעמים, ואחר כך הברכה ״על נטילת ידיים״.",
  "Washing your hands in a set way to start the day fresh — a cup, water, and a short blessing.": "נטילת ידיים בדרך קבועה כדי להתחיל את היום מחדש — כלי, מים וברכה קצרה.",
  "Asher Yatzar": "אשר יצר",
  "A blessing of thanks for a healthy body, said after using the bathroom.": "ברכת תודה על גוף בריא, שאומרים אחרי היציאה מבית השימוש.",
  "Thanking God for a body that works as it should — said after using the bathroom, and in the morning right after washing.": "תודה לה׳ על גוף שפועל כראוי — אומרים אחרי היציאה מבית השימוש, ובבוקר מיד אחרי נטילת הידיים.",
  "Getting dressed": "התלבשות",
  "Even getting dressed has small Jewish customs — a way of noticing everyday things.": "גם להתלבשות יש מנהגים יהודיים קטנים — דרך לשים לב לדברים היומיומיים.",
  "Even putting on shoes has a gentle order — right first, then left.": "גם לנעילת נעליים יש סדר עדין — קודם ימין, אחר כך שמאל.",
  "Morning blessings (Birchot HaShachar)": "ברכות השחר",
  "A string of short thank-yous for everyday gifts: seeing, standing, waking up free.": "שורה של תודות קצרות על מתנות יומיומיות: לראות, לעמוד, לקום בן חורין.",
  "Short thank-yous for everyday gifts — seeing, standing, getting dressed. They open Shacharit in the siddur; if you missed them, many say them until midday — ask your rabbi.": "תודות קצרות על מתנות יומיומיות — לראות, לעמוד, להתלבש. הן פותחות את שחרית בסידור; מי שלא אמר אותן — רבים אומרים אותן עד חצות היום. כדאי לשאול את הרב.",
  "Tallit and tefillin": "טלית ותפילין", "Tallit and tefillin — at Mincha today": "טלית ותפילין — היום במנחה",
  "Also now: Tallit and tefillin": "גם עכשיו: טלית ותפילין",
  "Two small black boxes with Torah verses, bound on the arm and head during weekday morning prayer.": "שני בתים שחורים קטנים ובהם פסוקי תורה, שקושרים על היד ועל הראש בתפילת שחרית של חול.",
  "Ideally put on before Shacharit and worn during it. Learn how with your rabbi — it takes a few minutes.": "לכתחילה מניחים לפני שחרית ונשארים איתם בתפילה. כדאי ללמוד איך עם הרב — זה לוקח כמה דקות.",
  "Ideally put on before Shacharit and worn during it; the latest is sunset. Traditionally a men's mitzvah; customs vary — learn with your rabbi.": "לכתחילה מניחים לפני שחרית ונשארים איתם בתפילה; לכל המאוחר עד השקיעה. במסורת זו מצווה של גברים; המנהגים שונים — כדאי ללמוד עם הרב.",
  "On Tisha B'Av they're worn at Mincha instead of the morning. Learn how with your rabbi — it takes a few minutes.": "בתשעה באב מניחים אותם במנחה ולא בבוקר. כדאי ללמוד איך עם הרב — זה לוקח כמה דקות.",
  "On Tisha B'Av they're worn at Mincha instead of the morning. Traditionally a men's mitzvah; customs vary.": "בתשעה באב מניחים אותם במנחה ולא בבוקר. במסורת זו מצווה של גברים; המנהגים שונים.",
  "No tefillin": "בלי תפילין", "No tefillin today": "היום לא מניחים תפילין",
  "Shabbat is itself the sign between God and the Jewish people, so tefillin aren't worn.": "השבת עצמה היא האות בין הקב״ה לעם ישראל, ולכן לא מניחים תפילין.",
  "Like Shabbat, the festival is its own sign, so tefillin aren't worn.": "כמו השבת, גם החג הוא אות בעצמו, ולכן לא מניחים תפילין.",
  "In Israel, tefillin aren't worn on Chol HaMoed — the festival itself is the sign.": "בארץ ישראל לא מניחים תפילין בחול המועד — החג עצמו הוא האות.",
  "Many Ashkenazim outside Israel wear tefillin on Chol HaMoed — some without the blessing, some saying it quietly — and many don't. Follow your family or shul.": "אשכנזים רבים בחוץ לארץ מניחים תפילין בחול המועד — יש בלי ברכה ויש שמברכים בלחש — ורבים לא מניחים. נהגו כמנהג המשפחה או בית הכנסת.",
  "Latest: before sunset (ideally worn for Shacharit)": "לכל המאוחר: לפני השקיעה (לכתחילה בשחרית)",
  "Morning Shema": "קריאת שמע של שחרית", "Say the morning Shema": "קריאת שמע של שחרית",
  "The central Jewish declaration of faith — \"Hear, Israel: the Lord is our God, the Lord is One.\"": "הצהרת האמונה המרכזית של היהדות — ״שמע ישראל ה׳ אלוקינו ה׳ אחד״.",
  "In the first part of the morning — it's inside Shacharit. Set your city for the exact times.": "בחלק הראשון של הבוקר — היא חלק משחרית. בחרו עיר כדי לראות את הזמנים המדויקים.",
  "It's inside Shacharit — if you'll pray later, say it on its own first.": "היא חלק משחרית — אם תתפללו מאוחר יותר, קראו אותה קודם בפני עצמה.",
  "The time for the Shema passed today. It's still good to say it (without its blessings) — ask your rabbi.": "זמן קריאת שמע עבר היום. עדיין טוב לקרוא אותה (בלי ברכותיה) — כדאי לשאול את הרב.",
  "Shacharit (morning prayer)": "שחרית (תפילת הבוקר)",
  "The morning prayer — the first of three daily prayers, at the heart of a Jewish day.": "תפילת הבוקר — הראשונה מבין שלוש התפילות היומיות, בלב היום היהודי.",
  "In the morning, ideally soon after sunrise.": "בבוקר, לכתחילה זמן קצר אחרי הנץ החמה.",
  "The best time has passed — you can still pray Shacharit until midday.": "הזמן המובחר עבר — עדיין אפשר להתפלל שחרית עד חצות היום.",
  "The best time has passed — still open.": "הזמן המובחר עבר — עדיין פתוח.",
  "The time for Shacharit passed today. Many make it up at Mincha — see the note there.": "זמן שחרית עבר היום. רבים משלימים במנחה — ראו את ההערה שם.",
  "Mincha (afternoon prayer)": "מנחה (תפילת אחר הצהריים)",
  "The short afternoon prayer — a few quiet minutes with God in the middle of the day.": "תפילת אחר הצהריים הקצרה — כמה דקות שקטות עם הקב״ה באמצע היום.",
  "In the afternoon, before sunset.": "אחר הצהריים, לפני השקיעה.",
  "Missed Shacharit today? Many make it up now: say the Amidah of Mincha twice — ask your rabbi.": "לא התפללתם שחרית היום? רבים משלימים עכשיו: מתפללים את עמידת מנחה פעמיים — כדאי לשאול את הרב.",
  "Maariv (evening prayer)": "ערבית (תפילת הערב)", "Maariv (evening prayer) and the evening Shema": "ערבית (תפילת הערב) וקריאת שמע של ערבית",
  "Maariv for Shabbat": "ערבית של שבת", "The evening prayer, said after dark.": "תפילת הערב, שמתפללים אחרי שירד החושך.",
  "After nightfall, with the evening Shema.": "אחרי צאת הכוכבים, עם קריאת שמע של ערבית.",
  "Missed the evening Shema at Maariv? Have it in mind with the first paragraph — ideally before halachic midnight.": "לא קראתם קריאת שמע של ערבית? כוונו לצאת בפרשה הראשונה — לכתחילה לפני חצות הלילה.",
  "Shema before sleep": "קריאת שמע שעל המיטה",
  "A short prayer before sleep: the first line of the Shema, and letting go of the day.": "תפילה קצרה לפני השינה: הפסוק הראשון של שמע, ושחרור של היום.",
  "End the day as it began: the first paragraph of the Shema, and letting go of the day's hurts.": "לסיים את היום כמו שהתחיל: הפרשה הראשונה של שמע, ומחילה על פגיעות היום.",
  "Hamapil, the closing blessing, is said with Hashem's name at any hour of the night, until dawn. After dawn, it isn't said.": "״המפיל״, הברכה החותמת, נאמרת בשם ומלכות בכל שעה בלילה עד עלות השחר. אחרי עלות השחר לא אומרים אותה.",
  "Hamapil, the closing blessing: Ashkenazim say it with Hashem's name at any hour of the night, until dawn. After halachic midnight, many Sephardim say it without Hashem's name. After dawn, it isn't said.": "״המפיל״, הברכה החותמת: אשכנזים אומרים אותה בשם ומלכות בכל שעה בלילה עד עלות השחר. אחרי חצות הלילה ספרדים רבים אומרים אותה בלי שם ומלכות. אחרי עלות השחר לא אומרים אותה.",
  "Weekday prayers": "תפילות של חול", "Shabbat prayers": "תפילות שבת", "Festival prayers": "תפילות החג",
  "Rosh Hashanah prayers": "תפילות ראש השנה", "Yom Kippur prayers": "תפילות יום כיפור",
  "Shabbat morning prayers": "תפילת שחרית של שבת", "Festival morning prayers": "תפילת שחרית של החג",
  "Evening prayers: Shabbat and the festival": "תפילת ערבית: שבת וחג", "Kabbalat Shabbat": "קבלת שבת",
  "Tehillim before Shacharit": "תהלים לפני שחרית", "Selichot and Avinu Malkeinu": "סליחות ואבינו מלכנו",
  "Avinu Malkeinu on Erev Yom Kippur": "אבינו מלכנו בערב יום כיפור",
  "Ten Days of Repentance changes": "שינויים של עשרת ימי תשובה", "Tisha B'Av changes": "שינויים של תשעה באב",
  "Full Hallel": "הלל שלם", "Half Hallel": "חצי הלל", "No Hallel today": "היום לא אומרים הלל",
  "Hallel? Depends on your community": "הלל? תלוי בקהילה", "No Tachanun": "בלי תחנון", "No Tachanun at Mincha": "בלי תחנון במנחה",
  "Tachanun: depends on your community": "תחנון: תלוי בקהילה", "Longer Tachanun (V'hu Rachum)": "תחנון ארוך (והוא רחום)",
  "Torah reading and Musaf": "קריאת התורה ומוסף", "Torah reading at Shacharit": "קריאת התורה בשחרית",
  "Fast-day Torah reading": "קריאת התורה של יום צום", "Aneinu": "עננו", "Al HaNissim": "על הניסים",
  "Atah Chonantanu": "אתה חוננתנו", "Ya'aleh v'Yavo": "יעלה ויבוא",
  "Start 'Mashiv haruach u'morid hageshem'": "מתחילים לומר ״משיב הרוח ומוריד הגשם״",
  "Start 'V'ten tal umatar livracha'": "מתחילים לומר ״ותן טל ומטר לברכה״",
  "Stop 'Mashiv haruach'": "מפסיקים לומר ״משיב הרוח״", "Last day of 'V'ten tal umatar'": "היום האחרון של ״ותן טל ומטר״",
  "Morning prayers, after the Amidah": "בתפילת שחרית, אחרי העמידה",
  // Zmanim labels
  "Dawn (alot hashachar)": "עלות השחר", "Sunrise (netz)": "הנץ החמה", "Midday (chatzot)": "חצות היום",
  "Sunset (shkiah)": "שקיעה", "Nightfall (three stars)": "צאת הכוכבים", "Plag HaMincha": "פלג המנחה",
  "Earliest (Mincha Gedolah)": "הכי מוקדם (מנחה גדולה)", "Preferred from (Mincha Ketanah)": "עדיף מ־(מנחה קטנה)",
  "Earliest (misheyakir — light enough to recognize someone)": "הכי מוקדם (משיכיר — כשיש מספיק אור לזהות אדם)",
  "Earliest (nightfall — three stars)": "הכי מוקדם (צאת הכוכבים)", "Earliest, after the fact (dawn, alot hashachar)": "הכי מוקדם, בדיעבד (עלות השחר)",
  "Ideal start (sunrise, netz)": "התחלה מובחרת (הנץ החמה)", "Ideally before (halachic midnight, about)": "לכתחילה לפני (חצות הלילה, בערך)",
  "Latest (Gra)": "סוף הזמן (הגר״א)", "Latest (Magen Avraham — earlier, stricter)": "סוף הזמן (מגן אברהם — מוקדם ומחמיר יותר)",
  "Latest (sunset)": "סוף הזמן (שקיעה)", "Latest after the fact (midday, chatzot)": "סוף הזמן בדיעבד (חצות היום)",
  "Latest after the fact: dawn": "סוף הזמן בדיעבד: עלות השחר", "Latest for the Amidah (Gra)": "סוף זמן העמידה (הגר״א)",
  "Latest for the Amidah (Magen Avraham — earlier, stricter)": "סוף זמן העמידה (מגן אברהם — מוקדם ומחמיר יותר)",
  "Today's times": "הזמנים של היום", "All of today's times →": "כל הזמנים של היום ←", "All of this day's times →": "כל הזמנים של היום הזה ←",
  "Set your city": "בחירת עיר", "Set your city for exact times": "בחרו עיר כדי לקבל זמנים מדויקים",
  "Set your city to see the exact times.": "בחרו עיר כדי לראות את הזמנים המדויקים.", "No city set yet": "עדיין לא נבחרה עיר",
  "Change city": "החלפת עיר", "Loading the times…": "טוען את הזמנים…",
  "Zmanim depend on sunrise and sunset where you are, so they need your city — they're never guessed.": "הזמנים תלויים בזריחה ובשקיעה במקום שבו אתם נמצאים, ולכן צריך לבחור עיר — אנחנו אף פעם לא מנחשים אותם.",
  "Times depend on your city — set it in settings for exact times. Customs differ, so check the details with your rabbi.": "הזמנים תלויים בעיר — בחרו אותה בהגדרות כדי לקבל זמנים מדויקים. המנהגים שונים, ולכן כדאי לברר את הפרטים עם הרב.",
  "Calculated by Hebcal for your city. Opinions differ on several of these times — ask your rabbi which ones your community follows.": "חושב על ידי Hebcal לעיר שלך. בכמה מהזמנים האלה יש דעות שונות — שאלו את הרב לפי אילו נוהגת הקהילה שלכם.",
  "The day's halachic times (zmanim) for your city — earliest and latest for tallit and tefillin, Shacharit, the Shema, Mincha and Maariv.": "הזמנים ההלכתיים של היום לעיר שלך — הכי מוקדם והכי מאוחר לטלית ותפילין, לשחרית, לקריאת שמע, למנחה ולערבית.",
  "Times (Zmanim) — One Mitzva a Day": "זמני היום — One Mitzva a Day",
  "Times calculated by": "הזמנים חושבו על ידי", "for your city. Ask your rabbi which opinions your community follows.": "לעיר שלך. שאלו את הרב לפי אילו דעות נוהגת הקהילה שלכם.",
  "<p>This page needs JavaScript to show the day's times.</p>": "<p>כדי להציג את זמני היום, העמוד הזה צריך JavaScript.</p>",
  // The day's guide items (titles and "when")
  "After Shabbat ends — never before": "אחרי צאת השבת — לא לפני", "After nightfall": "אחרי צאת הכוכבים",
  "After nightfall (usually at the end of Maariv)": "אחרי צאת הכוכבים (בדרך כלל בסוף ערבית)",
  "After nightfall, at synagogue": "אחרי צאת הכוכבים, בבית הכנסת",
  "After nightfall, when three stars appear (set your city for the exact time)": "אחרי צאת הכוכבים, כשנראים שלושה כוכבים (בחרו עיר לזמן המדויק)",
  "Around candle-lighting time, at synagogue or at home": "בסביבות זמן הדלקת הנרות, בבית הכנסת או בבית",
  "At nightfall (some light at sunset — follow your community)": "בצאת הכוכבים (יש מדליקים בשקיעה — נהגו כמנהג הקהילה)",
  "At sunset": "בשקיעה", "Before Mincha": "לפני מנחה", "Before candle lighting": "לפני הדלקת הנרות",
  "Before sunset (set your city for the exact time)": "לפני השקיעה (בחרו עיר לזמן המדויק)", "Before the Shabbat candles": "לפני הדלקת נרות שבת",
  "From dawn until nightfall": "מעלות השחר עד צאת הכוכבים", "In the morning, usually during prayers before Hallel": "בבוקר, בדרך כלל בתפילה לפני ההלל",
  "Until dawn tomorrow": "עד עלות השחר מחר", "Until nightfall": "עד צאת הכוכבים", "Until three stars appear tonight": "עד שיופיעו שלושה כוכבים הלילה",
  "Some may pray Maariv from here, and light Shabbat candles early": "יש שמתפללים ערבית מכאן ומדליקים נרות שבת מוקדם",
  "Light Shabbat candles": "הדלקת נרות שבת", "Light Yom Tov candles": "הדלקת נרות יום טוב",
  "Light Shabbat and Yom Tov candles": "הדלקת נרות שבת ויום טוב", "Light Yom Tov candles for the second night": "הדלקת נרות יום טוב ללילה השני",
  "Light candles before Yom Kippur begins": "הדלקת נרות לפני כניסת יום כיפור",
  "Shabbat dinner: Kiddush, washing, HaMotzi": "סעודת ליל שבת: קידוש, נטילת ידיים, המוציא",
  "Festival dinner: Kiddush, washing, HaMotzi": "סעודת ליל החג: קידוש, נטילת ידיים, המוציא",
  "Kiddush with Havdalah tonight (YaKNeHaZ)": "קידוש עם הבדלה הלילה (יקנה״ז)",
  "Make Eruv Tavshilin before the holiday": "להניח עירוב תבשילין לפני החג", "Eat your meals in the sukkah": "לאכול את הסעודות בסוכה",
  "Take the lulav and etrog": "נטילת לולב ואתרוג", "No lulav today (Shabbat)": "היום אין נטילת לולב (שבת)",
  "Hear the shofar": "שמיעת קול שופר", "No shofar today (Shabbat)": "היום לא תוקעים בשופר (שבת)",
  "Hoshana Rabbah: seven circuits and the willows": "הושענא רבה: שבע הקפות והערבות",
  "Simchat Torah: dance with the Torah": "שמחת תורה: לרקוד עם התורה", "Hear the Megillah": "שמיעת המגילה",
  "Hear the Megillah tonight": "שמיעת המגילה הלילה", "The four mitzvot of Purim": "ארבע המצוות של פורים",
  "Give the Half-Shekel (Machatzit HaShekel)": "נתינת מחצית השקל", "Search for chametz tonight (Bedikat Chametz)": "בדיקת חמץ הלילה",
  "Erev Pesach: the chametz deadlines": "ערב פסח: זמני החמץ", "The chametz deadlines": "זמני החמץ",
  "The first Seder": "הסדר הראשון", "The first Seder tonight": "הסדר הראשון הלילה", "The second Seder": "הסדר השני",
  "The second Seder tonight": "הסדר השני הלילה", "Counting the Omer": "ספירת העומר", "Yizkor today": "היום אומרים יזכור",
  "Tashlich this afternoon": "תשליך אחר הצהריים", "Eat fruits of the Land of Israel": "לאכול מפירות ארץ ישראל",
  "Remember the six million": "לזכור את ששת המיליונים", "Megillah reading": "קריאת המגילה",
  "Learn this week's Torah portion": "ללמוד את פרשת השבוע", "Pesach — Final Days": "פסח — הימים האחרונים",
  "The eighth day of Chanukah (\"Zot Chanukah\")": "היום השמיני של חנוכה (״זאת חנוכה״)",
  "Shivah Asar B'Tammuz (17th of Tammuz)": "שבעה עשר בתמוז", "Tzom Gedaliah (Fast of Gedaliah)": "צום גדליה",
  "Sukkot VII (Hoshana Raba)": "סוכות ז׳ (הושענא רבה)", "Pri Etz Hadar (Tu BiShvat seder)": "פרי עץ הדר (סדר ט״ו בשבט)",
  "Pray Maariv, then break the fast gently — a drink of water first.": "מתפללים ערבית, ואחר כך שוברים את הצום בעדינות — קודם כוס מים.",
  "No eating or drinking from now until the fast ends. If you're unwell, pregnant or nursing, ask your rabbi — health comes first.": "מעכשיו ועד סוף הצום לא אוכלים ולא שותים. מי שאינו חש בטוב, נשים בהריון או מניקות — שאלו את הרב. הבריאות קודמת לכול.",
  "No eating or drinking from dawn until nightfall (Tisha B'Av and Yom Kippur: from the evening before). Those who are ill, pregnant or nursing should ask a rabbi.": "לא אוכלים ולא שותים מעלות השחר עד צאת הכוכבים (בתשעה באב וביום כיפור: מהערב שלפני). חולים, נשים בהריון ומניקות — ישאלו רב.",
  "Eichah (Lamentations) and Kinot · Torah reading for Tish’a B’Av": "איכה וקינות · קריאת התורה לתשעה באב",
  "the Book of Esther (the Megillah) · Torah reading for Purim": "מגילת אסתר · קריאת התורה לפורים",
  "the Book of Ruth · Torah reading for Shavuot": "מגילת רות · קריאת התורה לשבועות",
  "The Book of Lamentations": "מגילת איכה", "The Book of Ruth": "מגילת רות", "The Haggadah": "ההגדה",
  // Holiday titles with subtitles
  "Elul — The King Is in the Field": "אלול — המלך בשדה", "Pesach Sheni — The Second Chance": "פסח שני — ההזדמנות השנייה",
  "Tu B'Av — The Day of Love": "ט״ו באב — יום האהבה", "Tu BiShvat — The New Year for Trees": "ט״ו בשבט — ראש השנה לאילנות",
  "Yom HaAtzma'ut — Israel's Independence Day": "יום העצמאות", "Yom HaShoah — Holocaust Remembrance Day": "יום הזיכרון לשואה ולגבורה",
  "Yom HaZikaron — Israel's Memorial Day": "יום הזיכרון לחללי מערכות ישראל", "Yom Yerushalayim — Jerusalem Day": "יום ירושלים",
  "Hillula of the Baba Sali": "הילולת הבבא סאלי", "Ben Ish Chai": "הבן איש חי", "Chafetz Chaim": "החפץ חיים",
  "Alter Rebbe": "אדמו״ר הזקן", "Rambam": "הרמב״ם"
});

Object.assign(I18N.he, {
  // Personal notes: for women, for men, with children, while converting
  "For men": "לגברים", "For women": "לנשים", "With children": "עם ילדים", "Married": "נשואים", "Grown children": "ילדים בוגרים",
  "Ask your rabbi which applies to you.": "שאלו את הרב מה נוגע אליכם.",
  "For women: Maariv was traditionally not taken on by women as an obligation — it's welcome if you'd like to say it.": "לנשים: במסורת, נשים לא קיבלו על עצמן את ערבית כחובה — ומי שרוצה להתפלל, ברוכה תהיה.",
  "For women: every mitzvah of the Seder — matzah, four cups, maror, telling the story — is fully women's too, because women were part of the Exodus.": "לנשים: כל מצוות הסדר — מצה, ארבע כוסות, מרור וסיפור יציאת מצרים — הן מצוות של נשים במלואן, כי אף הן היו באותו הנס.",
  "For women: exempt (it's tied to a set time), but many take the lulav. Ashkenazi women usually say the blessing; Sephardi women usually take it without the blessing.": "לנשים: פטורות (מצוות עשה שהזמן גרמא), אבל רבות נוטלות לולב. נשים אשכנזיות בדרך כלל מברכות; נשים ספרדיות בדרך כלל נוטלות בלי ברכה.",
  "For women: exempt (it's tied to a set time). Many women count anyway, and some count without the blessing — ask your rabbi.": "לנשים: פטורות (מצוות עשה שהזמן גרמא). נשים רבות סופרות בכל זאת, ויש שסופרות בלי ברכה — שאלו את הרב.",
  "For women: exempt from eating in the sukkah, but very welcome to — many do, with the blessing (Ashkenazi custom) or without it (Sephardi custom).": "לנשים: פטורות מאכילה בסוכה, אבל מוזמנות מאוד — רבות אוכלות בסוכה, בברכה (מנהג אשכנז) או בלי ברכה (מנהג ספרד).",
  "For women: fully yours too — women are obligated to hear the Megillah, because women were part of the miracle (Esther above all).": "לנשים: המצווה הזאת שלכן במלואה — נשים חייבות בשמיעת המגילה, כי אף הן היו באותו הנס (ואסתר בראשן).",
  "For women: hearing the shofar is tied to a set time, so women are exempt — but almost all women come to hear it, and it's a cherished custom. Can't get to synagogue? Many communities arrange a blowing nearby.": "לנשים: שמיעת שופר היא מצוות עשה שהזמן גרמא, ולכן נשים פטורות — אבל כמעט כל הנשים באות לשמוע, וזה מנהג חביב. לא מגיעות לבית הכנסת? קהילות רבות מארגנות תקיעה בשכונה.",
  "For women: many women say Mincha as well as Shacharit — customs differ, so ask your rabbi.": "לנשים: נשים רבות מתפללות גם מנחה ולא רק שחרית — המנהגים שונים, ולכן שאלו את הרב.",
  "For women: the Megillah, gifts of food, gifts to the poor and the festive meal are all fully women's mitzvot too.": "לנשים: המגילה, משלוח מנות, מתנות לאביונים והסעודה — כולן מצוות של נשים במלואן.",
  "For women: the morning Shema is tied to a set time, so women aren't obligated — but many say it, and saying at least the first verse (Shema Yisrael…) is widely encouraged.": "לנשים: קריאת שמע של שחרית היא מצוות עשה שהזמן גרמא, ולכן נשים אינן חייבות — אבל רבות קוראות, ומקובל מאוד לומר לפחות את הפסוק הראשון (״שמע ישראל…״).",
  "For women: this one is fully yours too — women are obligated in the Chanukah lights, because women were part of the miracle.": "לנשים: גם המצווה הזאת שלכן במלואה — נשים חייבות בנר חנוכה, כי אף הן היו באותו הנס.",
  "For women: women are fully obligated in Kiddush, just like men — and can say it for the whole table.": "לנשים: נשים חייבות בקידוש בדיוק כמו גברים — ויכולות לקדש לכל המסובים.",
  "For women: women pray every day too. Many say Shacharit and Mincha; at the least, a short prayer in your own words — praise, a request and thanks. Customs differ, so ask your rabbi.": "לנשים: גם נשים מתפללות בכל יום. רבות מתפללות שחרית ומנחה; לכל הפחות, תפילה קצרה במילים שלכן — שבח, בקשה והודיה. המנהגים שונים, ולכן שאלו את הרב.",
  "Women who eat in the sukkah usually do so without the blessing.": "נשים שאוכלות בסוכה בדרך כלל אוכלות בלי ברכה.",
  "Women who eat in the sukkah usually say \"leishev basukkah\" too.": "נשים שאוכלות בסוכה בדרך כלל מברכות גם ״לישב בסוכה״.",
  "Women who take the lulav usually do so without the blessing.": "נשים שנוטלות לולב בדרך כלל נוטלות בלי ברכה.",
  "Women who take the lulav usually say the blessing too.": "נשים שנוטלות לולב בדרך כלל גם מברכות.",
  "Traditionally lit by the woman of the home — a special mitzvah given to women. Anyone living alone lights for themselves.": "במסורת, אשת הבית מדליקה — מצווה מיוחדת שניתנה לנשים. מי שגר לבד מדליק לעצמו.",
  "You light for the whole household — a special mitzvah given to women. Many add one candle for each child.": "את מדליקה בשביל כל בני הבית — מצווה מיוחדת שניתנה לנשים. רבות מוסיפות נר לכל ילד.",
  "Your wife's lighting includes you. If she's away, you light, with the blessing — and you can help by setting up the candles.": "ההדלקה של אשתך פוטרת גם אותך. אם היא לא בבית — אתה מדליק, בברכה. ואפשר לעזור בהכנת הנרות.",
  "Light first, then cover your eyes and say the blessing — then uncover them and look at the lights.": "קודם מדליקים, אחר כך מכסים את העיניים ומברכים — ואז מגלים אותן ומביטים בנרות.",
  "Many Sephardim say the blessing first and then light (some families light first, as Ashkenazim do) — follow your family's way.": "ספרדים רבים מברכים קודם ואחר כך מדליקים (יש משפחות שמדליקות קודם, כמו האשכנזים) — נהגו כמנהג המשפחה.",
  "One menorah for the whole household, lit by the head of the home, adding a light each night.": "חנוכייה אחת לכל בני הבית, שבעל הבית מדליק, ומוסיפים נר בכל לילה.",
  "Each person in the home — often each child — lights their own menorah; a wife is usually included in her husband's lighting.": "כל אחד בבית — ולעיתים קרובות כל ילד — מדליק חנוכייה משלו; אישה בדרך כלל יוצאת בהדלקת בעלה.",
  "Every male, even young boys, lights his own menorah; women and girls are included in the household's lighting. The menorah stands indoors, by a doorway, opposite the mezuzah.": "כל זכר, גם ילדים קטנים, מדליק חנוכייה משלו; נשים ובנות יוצאות בהדלקת הבית. החנוכייה עומדת בתוך הבית, בפתח, מול המזוזה.",
  "Some families have girls light a candle of their own (the Chabad custom, from age 3); others include daughters in their mother's lighting. Either way, let the kids watch and answer \"Amen\".": "יש משפחות שבהן הבנות מדליקות נר משלהן (מנהג חב״ד, מגיל שלוש); באחרות הבנות יוצאות בהדלקת האם. כך או כך — תנו לילדים לראות ולענות ״אמן״.",
  "Before Kiddush, bless each child with your hands on their head — the words are below. Many add a few words of their own about the child's week.": "לפני הקידוש מברכים כל ילד בידיים על ראשו — המילים למטה. רבים מוסיפים כמה מילים משלהם על השבוע של הילד.",
  "Many parents bless their grown children by phone before Shabbat or the festival — the same words, below.": "הורים רבים מברכים את ילדיהם הבוגרים בטלפון לפני שבת או החג — באותן המילים, למטה.",
  "After Shalom Aleichem, many husbands sing Eishet Chayil (\"A woman of valor\") to their wives — a weekly thank-you. The words are below.": "אחרי ״שלום עליכם״ בעלים רבים שרים לנשותיהם ״אשת חיל״ — תודה שבועית. המילים למטה.",
  "A thought for the table: Shabbat candles are lit for shalom bayit, peace in the home. Tonight, tell each other one thing you appreciated this week.": "מחשבה לשולחן: נרות שבת מדליקים משום שלום בית. הלילה, ספרו זה לזה על דבר אחד שהערכתם השבוע.",
  "Let a child hold the braided candle up high, and pass the spices around for everyone to smell.": "תנו לילד להחזיק את נר ההבדלה גבוה, והעבירו את הבשמים שכולם יריחו.",
  "Let each child light their own menorah (or help light yours), then play dreidel with chocolate gelt and sing Maoz Tzur together.": "תנו לכל ילד להדליק חנוכייה משלו (או לעזור לכם להדליק), ואחר כך לשחק בסביבון עם מטבעות שוקולד ולשיר יחד ״מעוז צור״.",
  "Let the kids decorate the sukkah — paper chains, drawings, fruit — and tell stories in it after dinner.": "תנו לילדים לקשט את הסוכה — שרשראות נייר, ציורים, פירות — וספרו בה סיפורים אחרי הארוחה.",
  "Let the kids deliver the gifts of food (mishloach manot) to friends and neighbors, and put the coins for the poor in the box themselves.": "תנו לילדים להביא את משלוחי המנות לחברים ולשכנים, ולשים בעצמם את המטבעות לאביונים בקופה.",
  "Make a counting chart for the fridge and let the kids cross off each day after the count.": "הכינו לוח ספירה למקרר, ותנו לילדים לסמן כל יום אחרי הספירה.",
  "Costumes on! Give the kids a noisemaker (grogger) to drown out Haman's name every time it's read.": "מתחפשים! תנו לילדים רעשן כדי להשתיק את שמו של המן בכל פעם שהוא נקרא.",
  "Many synagogues hold a short children's shofar blowing in the afternoon — easier for little ones than the long service.": "בתי כנסת רבים עורכים תקיעת שופר קצרה לילדים אחר הצהריים — קל יותר לקטנים מהתפילה הארוכה.",
  "The youngest asks the Four Questions; hide the afikoman for the kids to find (and \"ransom\"); hand out small treats for good questions to keep them awake.": "הצעיר שואל את ״מה נשתנה״; מחביאים את האפיקומן כדי שהילדים ימצאו (ויבקשו עליו ״מתנה״); מחלקים פרסים קטנים על שאלות טובות כדי שיישארו ערים.",
  "While converting: Shabbat is a beautiful thing to begin now. Many rabbis also ask those in the process to keep one small part of it differently until the conversion — ask yours what that should be.": "בתהליך הגיור: שבת היא דבר יפה להתחיל בו כבר עכשיו. רבנים רבים מבקשים ממי שבתהליך לשמור חלק קטן אחד ממנה אחרת עד הגיור — שאלו את הרב שלכם מה.",
  "While converting: for blessings that say \"who has commanded us\", ask your rabbi whether to say them now — many advise saying them without God's name until the conversion. Doing the practices themselves is always welcome.": "בתהליך הגיור: בברכות שאומרים בהן ״וציוונו״ — שאלו את הרב אם לברך אותן כבר עכשיו. רבים מורים לומר אותן בלי שם ומלכות עד הגיור. לקיים את המצוות עצמן — תמיד מבורך.",
  "Shown because \"Show me everything\" is on in Settings. You can change this in Settings (⚙ at the top).": "מוצג כי ״להציג לי הכול״ מופעל בהגדרות. אפשר לשנות זאת בהגדרות (⚙ למעלה).",
  "Shown because you chose \"Prefer not to say\" in Settings, so you see practices for everyone. You can change this in Settings (⚙ at the top).": "מוצג כי בחרתם ״מעדיף/ה לא לציין״ בהגדרות, ולכן מוצגים מנהגים לכולם. אפשר לשנות זאת בהגדרות (⚙ למעלה).",
  "Shown because you chose Ashkenaz as your prayer tradition in Settings. You can change this in Settings (⚙ at the top).": "מוצג כי בחרתם בנוסח אשכנז בהגדרות. אפשר לשנות זאת בהגדרות (⚙ למעלה).",
  "Shown because you chose Sephardi / Edot HaMizrach as your prayer tradition in Settings. You can change this in Settings (⚙ at the top).": "מוצג כי בחרתם בנוסח ספרדי / עדות המזרח בהגדרות. אפשר לשנות זאת בהגדרות (⚙ למעלה).",
  "Shown because you said you have teens, in Settings. You can change this in Settings (⚙ at the top).": "מוצג כי ציינתם בהגדרות שיש לכם בני נוער. אפשר לשנות זאת בהגדרות (⚙ למעלה).",
  "Shown because you said you have young children, in Settings. You can change this in Settings (⚙ at the top).": "מוצג כי ציינתם בהגדרות שיש לכם ילדים קטנים. אפשר לשנות זאת בהגדרות (⚙ למעלה).",
  "Shown because you said you're married, in Settings. You can change this in Settings (⚙ at the top).": "מוצג כי ציינתם בהגדרות שאתם נשואים. אפשר לשנות זאת בהגדרות (⚙ למעלה).",
  "Shown side by side because your prayer tradition is set to \"Not sure\" or \"Other\" (or not set) in Settings. You can change this in Settings (⚙ at the top).": "מוצג זה לצד זה כי הנוסח שלכם בהגדרות הוא ״לא בטוח/ה״ או ״אחר״ (או שלא נבחר). אפשר לשנות זאת בהגדרות (⚙ למעלה).",
  // Customs
  "Ashkenazi custom": "מנהג אשכנז", "Sephardi custom": "מנהג ספרד", "Chabad custom": "מנהג חב״ד", "Chassidic custom": "מנהג החסידים",
  "Ashkenazi & Chassidic custom": "מנהג אשכנז והחסידים", "Ashkenazi, Chassidic & Chabad custom": "מנהג אשכנז, החסידים וחב״ד",
  "Chassidic, Sephardi & Chabad custom": "מנהג החסידים, ספרד וחב״ד", "Nusach": "נוסח",
  "Said \"…ba'Omer\" (בעמר), as in most Ashkenazi siddurim.": "אומרים ״…בעומר״, כמו ברוב הסידורים האשכנזיים.",
  "Said \"…la'Omer\" (לעמר), following the Arizal.": "אומרים ״…לעומר״, כדברי האריז״ל.",
  "No kitniyot (rice, corn, beans, lentils and similar) all Pesach.": "בלי קטניות (אורז, תירס, שעועית, עדשים וכדומה) כל ימי הפסח.",
  "No kitniyot all Pesach; many Chassidim also avoid gebrochts — matzah that has touched liquid (so no matzah balls).": "בלי קטניות כל ימי הפסח; חסידים רבים נמנעים גם מ״שרויה״ — מצה שבאה במגע עם נוזלים (ולכן בלי כופתאות מצה).",
  "No kitniyot, and no gebrochts — matzah is kept away from liquid — until the last day outside Israel, when it's eaten on purpose.": "בלי קטניות ובלי ״שרויה״ — מרחיקים את המצה מנוזלים — עד היום האחרון בחוץ לארץ, שבו אוכלים אותה בכוונה.",
  "Many Sephardim eat kitniyot (rice, legumes) on Pesach — customs differ by family (many Moroccans avoid rice, for example). Check them carefully for chametz first.": "ספרדים רבים אוכלים קטניות (אורז, קטניות) בפסח — המנהגים שונים ממשפחה למשפחה (מרוקאים רבים נמנעים מאורז, למשל). בודקים אותן היטב מחמץ קודם.",
  "Many Sephardi families open the new year with a seder of simanim — dates, pomegranate, leek, beets, gourd, black-eyed peas and a fish head — each with a short \"Yehi Ratzon\" blessing for the year ahead. (Ashkenazim keep the apple in honey.)": "משפחות ספרדיות רבות פותחות את השנה בסדר סימנים — תמרים, רימון, כרתי, סלק, קרא, רוביא וראש דג — ועל כל אחד ״יהי רצון״ קצר לשנה החדשה. (האשכנזים נוהגים בתפוח בדבש.)",
  "Sephardi and kabbalist families hold a Tu BiShvat seder the night it begins: fruits of the Land of Israel, four cups of wine from white to red, and a blessing over each new fruit.": "משפחות ספרדיות ומקובלים עורכים סדר ט״ו בשבט בליל החג: פירות ארץ ישראל, ארבע כוסות יין מלבן לאדום, וברכה על כל פרי חדש.",
  "When Pesach ends, Moroccan and many North African families open their homes for Mimouna: sweet mufleta pancakes with honey, and the greeting \"Terbhu u-tsa'du\" — may you prosper and succeed. In Israel it's become a celebration for everyone.": "במוצאי פסח פותחות משפחות ממרוקו ומצפון אפריקה את בתיהן לחג המימונה: מופלטות מתוקות בדבש וברכת ״תרבחו ותסעדו״ — שתצליחו ותשגשגו. בישראל זה הפך לחגיגה של כולם.",
  "Many women have the custom of doing less work today (like sewing or laundry) — a gift given to the women of the desert, who wouldn't give their jewelry for the golden calf.": "נשים רבות נוהגות למעט היום במלאכה (כמו תפירה או כביסה) — מתנה שניתנה לנשות המדבר, שלא נתנו את תכשיטיהן לעגל הזהב.",
  // Special days (community days)
  "\"Chag HaGeulah\" — the Previous Rebbe was freed from Soviet imprisonment in 1927, for teaching Torah. Celebrated with farbrengens on the 12th and 13th of Tammuz. No Tachanun.": "״חג הגאולה״ — הרבי הקודם שוחרר ב־1927 ממאסר בברית המועצות, שאליו נכלא על הפצת תורה. חוגגים בהתוועדויות בי״ב ובי״ג בתמוז. אין אומרים תחנון.",
  "The second day of Chag HaGeulah, when the Previous Rebbe's release took full effect. No Tachanun.": "היום השני של חג הגאולה, שבו נכנס שחרורו של הרבי הקודם לתוקף מלא. אין אומרים תחנון.",
  "The \"Rosh Hashanah of Chassidut\": the Alter Rebbe, founder of Chabad, was freed from prison in 1798. It's also the yahrzeit of the Maggid of Mezeritch. Celebrated with farbrengens; many sign up to learn a part of the Talmud in the year ahead. No Tachanun.": "״ראש השנה לחסידות״: אדמו״ר הזקן, מייסד חב״ד, שוחרר מהכלא ב־1798. זהו גם יום ההילולא של המגיד ממזריטש. חוגגים בהתוועדויות; רבים מתחייבים ללמוד חלק מהש״ס בשנה הבאה. אין אומרים תחנון.",
  "Birthday of the Baal Shem Tov, founder of Chassidut (1698), and of the Alter Rebbe (1745). \"Chai\" means life: the day brings new life into the Elul preparations for Rosh Hashanah.": "יום הולדתו של הבעל שם טוב, מייסד החסידות (1698), ושל אדמו״ר הזקן (1745). ״חי״ — חיים: היום מכניס חיות חדשה בהכנות של אלול לקראת ראש השנה.",
  "The Baal Shem Tov, founder of Chassidut, passed away on Shavuot in 1760. Many share his stories and teachings at the holiday table.": "הבעל שם טוב, מייסד החסידות, נפטר בשבועות בשנת 1760. רבים מספרים את סיפוריו ותורותיו ליד שולחן החג.",
  "The Rebbe's birthday (1902). Chabad custom is to start saying the chapter of Tehillim for the Rebbe's new year, and to add in acts of kindness.": "יום הולדתו של הרבי (1902). מנהג חב״ד להתחיל לומר את פרק התהלים של השנה החדשה של הרבי, ולהוסיף במעשי חסד.",
  "Rabbi Schneur Zalman of Liadi, founder of Chabad and author of the Tanya and the Shulchan Aruch HaRav, passed away in 1812. Many learn Tanya and give extra tzedakah.": "רבי שניאור זלמן מלאדי, מייסד חב״ד ובעל התניא והשולחן ערוך הרב, נפטר בשנת 1812. רבים לומדים תניא ומוסיפים בצדקה.",
  "Rabbi Yisrael Abuhatzeira (1984), the beloved Moroccan tzaddik. A hillula celebrates a righteous person's life: many gather at his resting place in Netivot, light candles and give tzedakah.": "רבי ישראל אבוחצירא (1984), הצדיק האהוב ממרוקו. הילולא חוגגת את חייו של צדיק: רבים מתכנסים ליד קברו בנתיבות, מדליקים נרות ונותנים צדקה.",
  "Rabbi Yisrael Meir Kagan (1933), author of the Mishnah Berurah — the everyday guide to Ashkenazi halacha — and of the classic work on guarding your speech.": "רבי ישראל מאיר הכהן (1933), בעל ה״משנה ברורה״ — המדריך היומיומי להלכה האשכנזית — ובעל הספר הקלאסי על שמירת הלשון.",
  "Rabbi Yosef Chaim of Baghdad (1909), whose Ben Ish Chai guides the customs of Iraqi and many other Sephardi families.": "רבי יוסף חיים מבגדאד (1909), שספרו ״בן איש חי״ מדריך את מנהגי יהדות עיראק ומשפחות ספרדיות רבות אחרות.",
  "Rabbi Eliyahu of Vilna (1797), the towering Lithuanian scholar whose customs many Ashkenazim follow — from the order of prayers to Torah learning on Chol HaMoed.": "רבי אליהו מווילנה (1797), גדול חכמי ליטא, שאשכנזים רבים נוהגים כמנהגיו — מסדר התפילה ועד לימוד תורה בחול המועד.",
  "Maimonides (1204) — doctor, philosopher and author of the Mishneh Torah, a pillar of Sephardi law and of every Jew's learning.": "הרמב״ם (1204) — רופא, פילוסוף ומחבר ״משנה תורה״, עמוד תווך של ההלכה הספרדית ושל הלימוד של כל יהודי.",
  "The Sephardi Chief Rabbi of Israel and author of Yabia Omer and Yechaveh Daat (2013), whose rulings shape Sephardi practice today. Many learn his halachot in his memory.": "הרב הראשי הספרדי לישראל, בעל ״יביע אומר״ ו״יחווה דעת״ (2013), שפסקיו מעצבים את המנהג הספרדי כיום. רבים לומדים את הלכותיו לזכרו.",
  "The first of three days (Monday, Thursday, Monday) after Pesach: many Ashkenazi communities add Selichot and Avinu Malkeinu, and some fast — asking forgiveness for anything said or done carelessly in the long festival. Optional; ask your rabbi.": "הראשון משלושת ימי בה״ב (שני, חמישי ושני) שאחרי פסח: קהילות אשכנזיות רבות מוסיפות סליחות ואבינו מלכנו, ויש שצמים — מבקשים מחילה על מה שנאמר או נעשה בקלות דעת בימי החג הארוכים. רשות; שאלו את הרב.",
  "The second of three days (Monday, Thursday, Monday) after Pesach: many Ashkenazi communities add Selichot and Avinu Malkeinu, and some fast — asking forgiveness for anything said or done carelessly in the long festival. Optional; ask your rabbi.": "השני משלושת ימי בה״ב (שני, חמישי ושני) שאחרי פסח: קהילות אשכנזיות רבות מוסיפות סליחות ואבינו מלכנו, ויש שצמים — מבקשים מחילה על מה שנאמר או נעשה בקלות דעת בימי החג הארוכים. רשות; שאלו את הרב.",
  "The last of three days (Monday, Thursday, Monday) after Pesach: many Ashkenazi communities add Selichot and Avinu Malkeinu, and some fast — asking forgiveness for anything said or done carelessly in the long festival. Optional; ask your rabbi.": "האחרון משלושת ימי בה״ב (שני, חמישי ושני) שאחרי פסח: קהילות אשכנזיות רבות מוסיפות סליחות ואבינו מלכנו, ויש שצמים — מבקשים מחילה על מה שנאמר או נעשה בקלות דעת בימי החג הארוכים. רשות; שאלו את הרב.",
  "The first of three days (Monday, Thursday, Monday) after Sukkot: many Ashkenazi communities add Selichot and Avinu Malkeinu, and some fast — asking forgiveness for anything said or done carelessly in the long festival. Optional; ask your rabbi.": "הראשון משלושת ימי בה״ב (שני, חמישי ושני) שאחרי סוכות: קהילות אשכנזיות רבות מוסיפות סליחות ואבינו מלכנו, ויש שצמים — מבקשים מחילה על מה שנאמר או נעשה בקלות דעת בימי החג הארוכים. רשות; שאלו את הרב.",
  "The second of three days (Monday, Thursday, Monday) after Sukkot: many Ashkenazi communities add Selichot and Avinu Malkeinu, and some fast — asking forgiveness for anything said or done carelessly in the long festival. Optional; ask your rabbi.": "השני משלושת ימי בה״ב (שני, חמישי ושני) שאחרי סוכות: קהילות אשכנזיות רבות מוסיפות סליחות ואבינו מלכנו, ויש שצמים — מבקשים מחילה על מה שנאמר או נעשה בקלות דעת בימי החג הארוכים. רשות; שאלו את הרב.",
  "The last of three days (Monday, Thursday, Monday) after Sukkot: many Ashkenazi communities add Selichot and Avinu Malkeinu, and some fast — asking forgiveness for anything said or done carelessly in the long festival. Optional; ask your rabbi.": "האחרון משלושת ימי בה״ב (שני, חמישי ושני) שאחרי סוכות: קהילות אשכנזיות רבות מוסיפות סליחות ואבינו מלכנו, ויש שצמים — מבקשים מחילה על מה שנאמר או נעשה בקלות דעת בימי החג הארוכים. רשות; שאלו את הרב.",
  // Sources that aren't Bible / Talmud / codes
  "Seder HaYom (R. Moshe ibn Makhir, 16th c.)": "סדר היום (ר׳ משה אבן מכיר, המאה ה־16)", "I Maccabees 4": "ספר המקבים א, ד",
  "Likkutei Torah, Re'eh 32b (\"the King in the field\")": "ליקוטי תורה, ראה לב ע״ב (״המלך בשדה״)",
  "Rashi on Leviticus 23:36": "רש״י על ויקרא כג, לו", "Talmud, Horayot 12a (simanim)": "תלמוד בבלי, הוריות יב ע״א (סימנים)",
  "Zohar III, 103b (Ushpizin)": "זוהר ח״ג, קג ע״ב (אושפיזין)",
  "Holocaust Martyrs' and Heroes' Remembrance Day Law, Israel (1959)": "חוק יום הזיכרון לשואה ולגבורה (תשי״ט–1959)",
  "Independence Day Law, Israel (1949)": "חוק יום העצמאות (תש״ט–1949)", "Israel's Declaration of Independence (1948)": "מגילת העצמאות (תש״ח–1948)",
  "Jerusalem Day Law, Israel (1998)": "חוק יום ירושלים (תשנ״ח–1998)", "Memorial Day for the Fallen of Israel's Wars Law (1963)": "חוק יום הזיכרון לחללי מערכות ישראל (תשכ״ג–1963)",
  // The Torah page
  "Torah portions": "פרשות השבוע", "Today's readings": "הקריאות של היום", "Read today's aliyah →": "לקריאת העלייה של היום ←",
  "Choose a day's aliyah": "בחירת העלייה של יום", "This aliyah on Sefaria →": "העלייה הזאת בספריא ←", "The whole parsha on Sefaria →": "כל הפרשה בספריא ←",
  "This Week's Torah — One Mitzva a Day": "פרשת השבוע — One Mitzva a Day",
  "This week's Torah portion, one part (aliyah) a day, in Hebrew and English.": "פרשת השבוע, עלייה אחת בכל יום.",
  "Each week, Jews everywhere read the same part of the Torah (the Five Books of Moses). Here's today's piece.": "בכל שבוע יהודים בכל העולם קוראים את אותו חלק בתורה (חמישה חומשי תורה). הנה החלק של היום.",
  "The week's reading is split into seven parts, called aliyot — one for each day, from Sunday to Shabbat. A few minutes a day, and you've read the whole portion by Shabbat.": "הקריאה של השבוע מחולקת לשבעה חלקים, ״עליות״ — אחת לכל יום, מיום ראשון ועד שבת. כמה דקות ביום, ועד שבת קראתם את כל הפרשה.",
  "This week's reading is set aside for Yom Tov — keep learning last week's": "השבוע קוראים קריאה מיוחדת ליום טוב — ממשיכים ללמוד את הפרשה של השבוע שעבר",
  "Loading this week's Torah portion…": "טוען את פרשת השבוע…", "Loading the text from Sefaria…": "טוען את הטקסט מספריא…", "Loading the text…": "טוען את הטקסט…",
  "Torah text from": "נוסח התורה מ־", "; the weekly reading from": "; הקריאה השבועית מ־",
  "<p>This page needs JavaScript to show this week's Torah portion.</p>": "<p>כדי להציג את פרשת השבוע, העמוד הזה צריך JavaScript.</p>",
  // The siddur page
  "Siddur — One Mitzva a Day": "סידור — One Mitzva a Day", "Contents": "תוכן העניינים", "Loading the contents…": "טוען את תוכן העניינים…",
  "Or pick any prayer from the contents.": "או בחרו תפילה כלשהי מתוך תוכן העניינים.",
  "Not sure which to use? Pick the one your synagogue uses — or set your tradition in Settings.": "לא בטוחים באיזה נוסח? בחרו את הנוסח של בית הכנסת שלכם — או הגדירו את המסורת שלכם בהגדרות.",
  "The prayer book, in your tradition — Hebrew and English, from Sefaria.": "הסידור, בנוסח שלכם — מספריא.",
  "An online siddur in your nusach — Ashkenaz, Sefard, Sephardi or Chabad — in Hebrew and English.": "סידור מקוון בנוסח שלכם — אשכנז, ספרד, עדות המזרח או חב״ד.",
  "Siddur texts and translations from": "נוסחי הסידור מ־", ", each with its own license; times and today's changes from": ", כל אחד ברישיון שלו; הזמנים והשינויים של היום מ־",
  "<p>This page needs JavaScript to show the siddur.</p>": "<p>כדי להציג את הסידור, העמוד הזה צריך JavaScript.</p>",
  // Other pages' titles (their content stays hidden until translated)
  "Everyday Mitzvot — One Mitzva a Day": "מצוות יומיומיות — One Mitzva a Day", "Glossary — One Mitzva a Day": "מילון — One Mitzva a Day",
  "Small Jewish practices for every day — prayer, food, home, kindness, speech and learning — each explained simply, with the blessings in Hebrew and English.": "מנהגים יהודיים קטנים לכל יום — תפילה, אוכל, בית, חסד, דיבור ולימוד — כל אחד מוסבר בפשטות, עם הברכות.",
  "Every Jewish word used in One Mitzva a Day, in plain English: what it means, how to say it, and why it matters.": "כל המילים היהודיות שבאתר, בשפה פשוטה: מה הן אומרות ולמה הן חשובות.",
  "Words in today's view": "מילים במבט של היום", "Open the Today page and the words it uses today will gather here.": "פתחו את עמוד ״היום״, והמילים שבו יתאספו כאן.",
  "All": "הכול", "Prayers & blessings": "תפילות וברכות", "Holidays & fasts": "חגים וצומות", "Calendar & times": "לוח שנה וזמנים",
  "Mitzvot & objects": "מצוות ותשמישי קדושה", "Blessings & meals": "ברכות וסעודות", "Food & kashrut": "אוכל וכשרות",
  "Life & family": "חיים ומשפחה", "Ideas & values": "רעיונות וערכים", "People & communities": "אנשים וקהילות", "Books & sources": "ספרים ומקורות",
  "Both": "שניהם", "English": "English",
  // The about page
  "About One Mitzva a Day": "אודות One Mitzva a Day", "About — One Mitzva a Day": "אודות — One Mitzva a Day",
  "Why this site exists, who it's for, and how it treats your privacy.": "למה האתר קיים, למי הוא מיועד, ואיך הוא שומר על הפרטיות שלכם.",
  "Why One Mitzva a Day exists: a convert's daily guide to what each Jewish day asks of us, something new to learn, and a thought to carry with you.": "למה One Mitzva a Day קיים: מדריך יומי שכתבה גיורת — מה כל יום יהודי מבקש מאיתנו, משהו חדש ללמוד ומחשבה לקחת איתכם.",
  "Why I made this": "למה יצרתי את זה", "Who it's for": "למי זה מיועד", "Learn with a rabbi": "ללמוד עם רב", "Your privacy": "הפרטיות שלכם",
  "Shiurim (Torah classes) aren't always easy to get to. And it isn't always comfortable to keep asking questions, again and again.": "לא תמיד קל להגיע לשיעורי תורה. ולא תמיד נוח לשאול שאלות שוב ושוב.",
  "So I created this guide: one place that shows what today holds, explains it gently, and gives you something to reflect on. My hope is that it helps all of us grow in our journey in Judaism, one mitzvah at a time — and bring a little more light into the world.": "אז יצרתי את המדריך הזה: מקום אחד שמראה מה היום מביא איתו, מסביר אותו בעדינות ונותן משהו להרהר בו. התקווה שלי היא שהוא יעזור לכולנו לצמוח בדרכנו ביהדות, מצווה אחת בכל פעם — ולהוסיף עוד קצת אור לעולם.",
  "Anyone curious about Judaism — people exploring conversion, people raised without much Jewish education, Jews reconnecting, or anyone who wants their day anchored to the rhythm of the Jewish calendar. It draws on Hebcal for accurate Hebrew dates, holidays and times, and on Sefaria for Torah text.": "לכל מי שסקרן לגבי היהדות — מי ששוקל גיור, מי שגדל בלי הרבה חינוך יהודי, יהודים שמתחברים מחדש, או כל מי שרוצה שהיום שלו יעוגן בקצב של הלוח העברי. האתר נעזר ב־Hebcal לתאריכים עבריים, לחגים ולזמנים מדויקים, ובספריא לנוסח התורה.",
  "Everything here is meant as an introduction and a source of inspiration, not a final halachic ruling — Jewish law has real nuance and depends on personal circumstances and community custom. For anything you plan to actually put into practice, please find a rabbi or teacher to learn with. If you spot something that looks wrong, every card has a \"Report an error\" link.": "כל מה שכאן נועד כמבוא וכמקור השראה, ולא כפסק הלכה סופי — להלכה יש דקויות רבות, והיא תלויה בנסיבות אישיות ובמנהג הקהילה. לכל דבר שאתם מתכוונים לקיים בפועל, מצאו רב או מורה ללמוד איתו. אם משהו נראה לכם שגוי — בכל כרטיס יש קישור ״דיווח על טעות״.",
  "There are no accounts and no cookies. Your settings (city, calendar, profile, reminders, and the mitzvot you mark as learning or doing) are saved only in this browser. To show dates, times and texts, the page asks Hebcal and Sefaria for data — your saved city goes to Hebcal to calculate times — and city searches go to Open-Meteo. If you turn on weekly & holiday messages, OneSignal stores a subscription ID for this device (no name or email). If you sign up for the weekly email, your email address (and first name, if you give it) is stored by Kit, our email provider, only to send that newsletter. We may count visits with GoatCounter, which uses no cookies and collects no personal data.": "אין חשבונות ואין עוגיות. ההגדרות שלכם (עיר, לוח, פרופיל, תזכורות, והמצוות שסימנתם כלומדים או מקיימים) נשמרות רק בדפדפן הזה. כדי להציג תאריכים, זמנים וטקסטים, העמוד מבקש נתונים מ־Hebcal ומספריא — העיר השמורה נשלחת ל־Hebcal לחישוב הזמנים — וחיפושי ערים נשלחים ל־Open-Meteo. אם תפעילו הודעות שבועיות ולחגים, OneSignal שומר מזהה מנוי למכשיר הזה (בלי שם או דוא״ל). אם תירשמו למייל השבועי, כתובת הדוא״ל (והשם הפרטי, אם תמסרו אותו) נשמרת אצל Kit, ספק הדוא״ל שלנו, רק לשליחת הניוזלטר. ייתכן שנספור ביקורים בעזרת GoatCounter, שאינו משתמש בעוגיות ואינו אוסף מידע אישי.",
  "On the Hebrew calendar this is <strong>{date}</strong>. Jewish days run from sundown to sundown, so each date — and each holiday — begins the evening before.": "בלוח העברי זהו <strong>{date}</strong>. היום היהודי מתחיל בשקיעה ונגמר בשקיעה, ולכן כל תאריך — וכל חג — מתחיל בערב שלפניו.",
  // Settings summary words
  "Growing": "מתחזקים", "Ashkenaz": "אשכנז"
});

Object.assign(I18N.he.__html, {
  "about-why": "התגיירתי. אחד הקשיים הגדולים שלי אחר כך היה פשוט לדעת <strong>מה לעשות בכל יום</strong> — אילו תפילות, אילו ברכות, מה היום בלוח העברי מבקש ממני — ועדיין למצוא רגע <strong>ללמוד משהו חדש</strong> ולשבת עם מחשבה רוחנית."
});

I18N.he.__patterns.push(
  [new RegExp(`^(\\d{1,2} ${HE_MONTH_RE}) · (.+)$`), (m, p) => `${p(m[1])} · ${p(m[3])}`],
  [/^(\d)(?:st|nd|rd|th) aliyah · (Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)$/, (m) => `העלייה ה${heOrd(m[1])} · ${HE_DAYS[m[2]]}`],
  [/^([^A-Za-z]+), (.+)$/, (m, p) => `${m[1]}, ${p(m[2])}`],
  [/^The plan for (.+)$/, (m, p) => `התוכנית ל${p(m[1])}`],
  [/^Read this Shabbat, (.+)$/, (m, p) => `נקראת בשבת הקרובה, ${p(m[1])}`],
  [/^Coming up at (\S+) — (.+)$/, (m, p) => `בקרוב, ב־${m[1]} — ${p(m[2])}`],
  [/^(.+?) \(([^()]+)\): (.+)$/, (m, p, strict) => { const a = strict(`${m[1]} (${m[2]})`), b = strict(m[3]); return a && b ? `${a}: ${b}` : null; }],
  [/^Times for (.+), calculated by Hebcal\. Customs differ — check the details with your rabbi\.$/, (m, p) => `הזמנים ל${p(m[1])}, בחישוב של Hebcal. המנהגים שונים — כדאי לברר את הפרטים עם הרב.`],
  [/^Times for (.+)$/, (m, p) => `הזמנים ל${p(m[1])}`],
  [/^For (.+)$/, (m, p) => `ל${p(m[1])}`],
  [/^Read Parshat (.+)\. This week's reading is set aside for Yom Tov — keep learning last week's$/, (m, p) => `קראו את פרשת ${p(m[1])}. השבוע קוראים קריאה מיוחדת ליום טוב — ממשיכים ללמוד את הפרשה של השבוע שעבר`],
  [/^Read Parshat (.+)\. Today: (\d)(?:st|nd|rd|th) aliyah \((.+)\)$/, (m, p) => `קראו את פרשת ${p(m[1])}. היום: העלייה ה${heOrd(m[2])} (${p(m[3])})`],
  [/^Your custom · (.+)$/, (m, p) => `המנהג שלכם · ${p(m[1])}`],
  [/^Set aside for today · ?(.*)$/, (m, p) => `נדחה להיום${m[1] ? " · " + p(m[1]) : " ·"}`],
  [new RegExp(`^Today is Shabbat Mevarchim — the new month is blessed after the Torah reading \\(Rosh Chodesh ${HE_MONTH_RE}\\)\\. Chabad and many Chassidic communities say the whole book of Tehillim before Shacharit, often together in shul\\.$`),
    (m) => `היום שבת מברכים — מברכים את החודש החדש אחרי קריאת התורה (ראש חודש ${HE_MONTHS[m[1]] || HE_MONTHS[m[1].replace("’", "'")]}). בחב״ד ובקהילות חסידיות רבות אומרים את כל ספר התהלים לפני שחרית, לעיתים קרובות יחד בבית הכנסת.`],
  [new RegExp(`^Erev Rosh Chodesh ${HE_MONTH_RE}: many Ashkenazim and Chassidim say special Selichot at Mincha — a "small Yom Kippur", a fresh start before the new month\\. Some also fast until midday\\.$`),
    (m) => `ערב ראש חודש ${HE_MONTHS[m[1]] || HE_MONTHS[m[1].replace("’", "'")]}: אשכנזים וחסידים רבים אומרים סליחות מיוחדות במנחה — ״יום כיפור קטן״, התחלה חדשה לפני החודש החדש. יש שגם צמים עד חצות היום.`]
);
Object.assign(I18N.he, { "Set aside for today ·": "נדחה להיום ·", "Or “a coat of many colors”; meaning of Heb. uncertain.": "או ״כתונת פסים״; פירוש העברית אינו ודאי.", "ornamented tunic": "כתונת מקושטת", "Translator's notes (1)": "הערות המתרגם (1)" });
Object.assign(I18N.he, {
  "+ today": "+ היום", "The day": "היום", "Bedtime & night": "שינה ולילה",
  ". Everything here is a starting point for learning with a rabbi, not a final halachic ruling.": ". כל מה שכאן הוא נקודת פתיחה ללימוד עם רב, ולא פסק הלכה סופי."
});
Object.assign(I18N.he, {
  // Items inside "Today: … · …" lists, and the reasons in "What's different today"
  "longer Tachanun (V'hu Rachum)": "תחנון ארוך (והוא רחום)", "Torah reading": "קריאת התורה",
  "Add Al HaNissim": "מוסיפים על הניסים", "Add Ya'aleh v'Yavo": "מוסיפים יעלה ויבוא", "Add Aneinu": "מוסיפים עננו",
  "Stop 'Mashiv haruach' — summer begins": "מפסיקים לומר ״משיב הרוח״ — מתחיל הקיץ",
  "the new month": "החודש החדש", "a day of rest": "יום מנוחה", "begins": "מתחיל", "began": "התחיל",
  "the whole month of Nisan is festive": "כל חודש ניסן הוא חודש של שמחה",
  "these are the festive days around Shavuot": "אלה ימי השמחה סביב שבועות",
  "from Erev Yom Kippur to the end of Tishrei is a festive stretch": "מערב יום כיפור ועד סוף תשרי הם ימים של שמחה",
  "Rosh Chodesh — New Month": "ראש חודש — חודש חדש",
  "Rosh Chodesh & festivals": "ראש חודש ומועדים", "Shabbat & festivals": "שבת ומועדים",
  "Ta’anit Esther · Torah reading for Erev Purim": "תענית אסתר · קריאת התורה לערב פורים"
});
Object.assign(I18N.he, {
  "the Tu BiShvat seder": "סדר ט״ו בשבט", "the Rosh Hashanah seder": "סדר ראש השנה", "Rosh Chodesh begins": "ראש חודש מתחיל",
  // The menu-bar summary of your settings
  "Daily reminders": "תזכורות יומיות", "Reconnecting": "מתחברים מחדש", "Converting": "בתהליך גיור", "Learning": "לומדים",
  "Curious": "סקרנים", "Sefard (Chassidic)": "ספרד (חסידי)", "Sephardi / Edot HaMizrach": "ספרדי / עדות המזרח",
  "Chabad (Nusach Ari)": "חב״ד (נוסח האר״י)", "Other": "אחר", "Not sure": "לא בטוח/ה"
});
// "Morning Shema: Latest (…)" — a name and a label, each known on its own
I18N.he.__patterns.push([/^([^:]{2,60}): (.+)$/, (m, p, strict) => { const a = strict(m[1]), b = strict(m[2]); return a && b ? `${a}: ${b}` : null; }]);
Object.assign(I18N.he, {
  "Yahrzeit of the Previous Rebbe, Rabbi Yosef Yitzchak Schneersohn (1950) — and the day, a year later, that the Rebbe accepted the leadership of Chabad. A day of farbrengens and good resolutions.": "יום ההילולא של הרבי הקודם, רבי יוסף יצחק שניאורסון (1950) — והיום שבו, שנה אחר כך, קיבל הרבי על עצמו את נשיאות חב״ד. יום של התוועדויות והחלטות טובות.",
  "Yahrzeit of the Rebbe, Rabbi Menachem Mendel Schneerson (1994). Many visit the Ohel, learn his teachings, and take on a new good deed.": "יום ההילולא של הרבי, רבי מנחם מענדל שניאורסון (1994). רבים פוקדים את האוהל, לומדים מתורתו ומקבלים על עצמם מעשה טוב חדש.",
  "Yahrzeit of Rabbi Levi Yitzchak Schneerson, the Rebbe's father, who died in exile in 1944 after being arrested for teaching Torah under Soviet rule.": "יום ההילולא של רבי לוי יצחק שניאורסון, אביו של הרבי, שנפטר בגלות בשנת 1944 לאחר שנאסר על הפצת תורה תחת השלטון הסובייטי."
});
// --- Settings and the welcome wizard ---------------------------------------------------------
Object.assign(I18N.he, {
  "Close settings": "סגירת ההגדרות", "Done": "סיום", "Remove": "הסרה",
  "What brings you here": "מה מביא אותך לכאן", "What brings you here?": "מה מביא אותך לכאן?",
  "Gender": "מגדר", "Children": "ילדים", "Prayer tradition": "נוסח התפילה",
  "Search for a city…": "חיפוש עיר…", "Search for a city": "חיפוש עיר", "Matching cities": "ערים מתאימות",
  "Israel or outside Israel customs": "מנהגי ארץ ישראל או חוץ לארץ",
  "🔒 Saved only on this device. Only your city is sent (to Hebcal), to calculate times.": "🔒 נשמר רק במכשיר הזה. רק העיר נשלחת (ל־Hebcal), לחישוב הזמנים.",
  "Language / Idioma": "שפה / Language",
  "Sets how much we explain and the kind of encouragement you'll see.": "קובע כמה נסביר ואיזה סוג של עידוד תראו.",
  "I'm Jewish — I want daily reminders": "אני יהודי/ה — רוצה תזכורות יומיות", "Concise: what to do and when": "בקצרה: מה לעשות ומתי",
  "I'm Jewish — becoming more observant": "אני יהודי/ה — מתחזק/ת", "Step by step, with the \"why\"": "צעד אחר צעד, עם ה״למה״",
  "I'm Jewish — reconnecting with Judaism": "אני יהודי/ה — מתחבר/ת מחדש ליהדות", "Gentle, from the beginning, no pressure": "בעדינות, מההתחלה, בלי לחץ",
  "I'm in the process of converting": "אני בתהליך גיור", "Notes on blessings and Shabbat for this stage": "הערות על ברכות ועל שבת לשלב הזה",
  "I recently converted": "התגיירתי לאחרונה", "Beginner-friendly explanations — you're fully Jewish": "הסברים למתחילים — את/ה יהודי/ה לכל דבר",
  "I'm curious to learn more": "אני סקרן/ית ללמוד עוד", "Everything explained, nothing assumed": "הכול מוסבר, שום דבר לא מובן מאליו",
  "About you": "עליך", "Some mitzvot are different for men and women. We'll show the ones that are yours.": "יש מצוות ששונות לגברים ולנשים. נציג את אלה ששייכות לך.",
  "Male": "גבר", "Female": "אישה", "Prefer not to say": "מעדיף/ה לא לציין",
  "Family": "משפחה", "Not married": "לא נשוי/אה", "No children": "בלי ילדים", "Young children": "ילדים קטנים", "Teens": "בני נוער",
  "With children, you'll see kids' activities and things to share with them.": "עם ילדים, תראו פעילויות לילדים ודברים לשתף איתם.",
  "Your prayer tradition (nusach)": "נוסח התפילה שלך",
  "Blessings and customs follow your tradition. Not sure? We'll show the common practice and the alternatives.": "הברכות והמנהגים לפי הנוסח שלך. לא בטוחים? נציג את המנהג הנפוץ ואת החלופות.",
  "Your tradition also adds the days your community keeps to the calendar.": "הנוסח שלך מוסיף ללוח גם את הימים שהקהילה שלך מציינת.",
  "How do I know my nusach?": "איך אדע מה הנוסח שלי?",
  "Ask where your family comes from: Central or Eastern Europe usually means Ashkenaz; North Africa, the Middle East, Spain, Iraq, Yemen or Persia usually means Sephardi / Edot HaMizrach.": "שאלו מאיפה המשפחה שלכם: מרכז או מזרח אירופה — בדרך כלל אשכנז; צפון אפריקה, המזרח התיכון, ספרד, עיראק, תימן או פרס — בדרך כלל ספרדי / עדות המזרח.",
  "A Chassidic family or shul usually prays Nusach Sefard; a Chabad family or Chabad House prays Nusach Ari.": "משפחה או בית כנסת חסידיים מתפללים בדרך כלל בנוסח ספרד; משפחת חב״ד או בית חב״ד — בנוסח האר״י.",
  "Look at the siddur at your synagogue — the cover or first pages usually name the nusach.": "הסתכלו בסידור של בית הכנסת — על הכריכה או בעמודים הראשונים בדרך כלל כתוב הנוסח.",
  "Converting or recently converted? Follow the community and rabbi who guide your conversion.": "בתהליך גיור או שהתגיירתם לאחרונה? לכו לפי הקהילה והרב שמלווים את הגיור.",
  "not sure? Choose \"Not sure\" — we'll show the customs side by side. Any nusach prayed sincerely is right; what matters is keeping to one.": "עדיין לא בטוחים? בחרו ״לא בטוח/ה״ — נציג את המנהגים זה לצד זה. כל נוסח שמתפללים בו בכנות הוא נכון; העיקר להיצמד לאחד.",
  "Where you are": "איפה אתם", "Your city sets candle-lighting, Havdalah, fast and prayer times.": "העיר קובעת את זמני הדלקת הנרות, ההבדלה, הצומות והתפילות.",
  "Use my current location instead": "להשתמש במיקום הנוכחי שלי", "Customs": "מנהגים",
  "Automatic (outside Israel)": "אוטומטי (חוץ לארץ)", "Automatic (Israel)": "אוטומטי (ארץ ישראל)",
  "Israel customs": "מנהגי ארץ ישראל", "Outside Israel customs": "מנהגי חוץ לארץ",
  "Outside Israel, most festivals have an extra day and some weeks' Torah readings differ. Visiting Israel? Keep the customs of where you live.": "בחוץ לארץ ברוב החגים יש יום טוב שני, ובחלק מהשבועות קריאת התורה שונה. מבקרים בארץ? נהגו כמנהג המקום שבו אתם גרים.",
  "Show me everything": "להציג לי הכול", "See practices for everyone, each one labeled (for men, for women, with children…).": "הצגת המנהגים לכולם, כל אחד עם תווית (לגברים, לנשים, עם ילדים…).",
  "Reminders": "תזכורות", "These only work while this page (or the installed app) is open.": "התזכורות פועלות רק כשהעמוד הזה (או האפליקציה המותקנת) פתוח.",
  "Candle lighting — 30 minutes before": "הדלקת נרות — 30 דקות לפני",
  "Tallit and tefillin — 30 minutes before the best time for Shacharit ends (weekdays)": "טלית ותפילין — 30 דקות לפני שהזמן המובחר לשחרית מסתיים (בימי חול)",
  "When a holiday prep checklist is ready": "כשרשימת ההכנות לחג מוכנה",
  "Sefard (Chassidic)": "ספרד (חסידי)", "Sephardi / Mizrahi": "ספרדי / מזרחי", "Litvish / Yeshivish": "ליטאי / ישיבתי", "Other / not sure": "אחר / לא בטוח/ה",
  "Just exploring": "רק מסתכלים", "Next →": "הבא ←", "Start →": "להתחיל ←", "← Back": "→ חזרה", "Back": "חזרה", "Skip": "דילוג", "Skip for now": "לדלג בינתיים"
});
I18N.he.__patterns.push(
  [/^open — latest (\S+)$/, "פתוח — לכל המאוחר $1"],
  [/^You're in (.+), but chose Israel customs\.$/, (m, p) => `אתם ב${p(m[1])}, אבל בחרתם במנהגי ארץ ישראל.`],
  [/^You're in (.+), but chose outside-Israel customs\.$/, (m, p) => `אתם ב${p(m[1])}, אבל בחרתם במנהגי חוץ לארץ.`]
);
Object.assign(I18N.he, {
  "Welcome to One Mitzva a Day": "ברוכים הבאים ל־One Mitzva a Day",
  "Choose your language. · Elige tu idioma.": "בחרו שפה. · Choose your language.",
  "🔒 Saved only on this device. You can change it anytime in Settings.": "🔒 נשמר רק במכשיר הזה. אפשר לשנות בכל עת בהגדרות.",
  "This sets how much we explain and the kind of encouragement you'll see.": "זה קובע כמה נסביר ואיזה סוג של עידוד תראו.",
  "A little about you": "קצת עליך",
  "So we can show the mitzvot and reflections that fit your life. Some mitzvot are different for men and women.": "כדי שנוכל להציג את המצוות והמחשבות שמתאימות לחיים שלך. יש מצוות ששונות לגברים ולנשים.",
  "Your prayer tradition": "נוסח התפילה שלך",
  "Blessings and customs follow your nusach. Not sure? We'll show the common practice and the alternatives.": "הברכות והמנהגים לפי הנוסח שלך. לא בטוחים? נציג את המנהג הנפוץ ואת החלופות.",
  "Your city sets candle-lighting and prayer times. Customs set the holiday calendar and Torah readings.": "העיר קובעת את זמני הדלקת הנרות והתפילות. המנהגים קובעים את לוח החגים ואת קריאות התורה.",
  "No city yet": "עדיין אין עיר", "Choose my city": "בחירת העיר שלי", "Visiting Israel? Keep the customs of where you live.": "מבקרים בארץ? נהגו כמנהג המקום שבו אתם גרים.",
  "All set — we'll keep it short: what to do, and when.": "הכול מוכן — נשמור על קיצור: מה לעשות ומתי.",
  "Wonderful. We'll go step by step, with the \"why\" behind each one — and suggest a next step each week.": "נפלא. נתקדם צעד אחר צעד, עם ה״למה״ שמאחורי כל דבר — ונציע צעד הבא בכל שבוע.",
  "Welcome back. There's no test here — one small thing a day is plenty.": "ברוכים השבים. אין כאן מבחן — דבר קטן אחד ביום זה די והותר.",
  "What a journey. We'll note what fits this stage — and your rabbi is always your best guide.": "איזה מסע. נציין מה מתאים לשלב הזה — והרב שלכם הוא תמיד המדריך הטוב ביותר.",
  "Welcome. Everything here is yours — we'll explain as we go.": "ברוכים הבאים. כל מה שכאן שייך לכם — נסביר תוך כדי.",
  "Welcome! Everything is explained, nothing is assumed — try whatever speaks to you.": "ברוכים הבאים! הכול מוסבר, שום דבר לא מובן מאליו — נסו את מה שמדבר אליכם.",
  "Shown with a label because you haven't chosen male or female in Settings. You can change this in Settings (⚙ at the top).": "מוצג עם תווית כי לא בחרתם גבר או אישה בהגדרות. אפשר לשנות זאת בהגדרות (⚙ למעלה)."
});
I18N.he.__patterns.push([/^Step (\d) of (\d)$/, "שלב $1 מתוך $2"]);
Object.assign(I18N.he, { "No city set — times are hidden or approximate.": "לא נבחרה עיר — הזמנים מוסתרים או משוערים." });
Object.assign(I18N.he, { "More prayers": "תפילות נוספות" });
// --- 6b: the glossary page and word cards ----------------------------------------------------
Object.assign(I18N.he, {
  "Glossary of Jewish words": "מילון המונחים היהודיים", "Close": "סגירה", "Why it matters:": "למה זה חשוב:", "Related:": "קשור:",
  "See in glossary →": "במילון ←", "Learn more →": "לקריאה נוספת ←", "Say it:": "הגייה:", "Also: {words}": "גם: {words}",
  "Your custom ({label}):": "המנהג שלך ({label}):", "Ashkenazi": "אשכנזי", "Chassidic (Nusach Sefard)": "חסידי (נוסח ספרד)",
  "Sephardi / Mizrahi": "ספרדי / מזרחי", "Chabad": "חב״ד",
  "Find a word": "חיפוש מילה", "Search the glossary": "חיפוש במילון", "Search a word — e.g. Tachanun, Kiddush, nusach": "חיפוש מילה — למשל תחנון, קידוש, נוסח",
  "Categories": "קטגוריות", "Jump to a letter": "קפיצה לאות", "Shabbat": "שבת",
  "Every Jewish word in the app, in plain English — what it means, how to say it, and why it matters. Anywhere in the app, tap (or hover over) an underlined word to see its card.": "כל המונחים היהודיים שבאתר, בשפה פשוטה — מה הם אומרים ולמה הם חשובים. בכל מקום באתר, הקישו על מילה מסומנת בקו (או העבירו עליה את העכבר) כדי לראות את הכרטיס שלה.",
  "No words match — try another spelling (Shabbat, Shabbos…).": "אין מילים מתאימות — נסו כתיב אחר (שבת, שבתות…).",
  "{n} of {total} words": "{n} מתוך {total} מילים",
  // Not shown in Hebrew (the pronunciation key), translated for completeness
  "How to say it:": "הגייה:", "CAPITALS show the stressed syllable.": "אותיות גדולות מסמנות את ההברה המוטעמת.",
  "ch": "ch", "is the throaty sound in “Bach” or “loch” — never as in “church”.": "היא הצליל הגרוני כמו ח׳."
});
Object.assign(I18N.he, {
  "Explain Jewish words": "הסבר מונחים יהודיים",
  "Underline words like Tachanun or Kiddush so you can tap (or hover) for a short explanation. The full Glossary is always in the menu.": "סימון מילים כמו תחנון או קידוש בקו, כדי שאפשר יהיה להקיש עליהן (או להעביר עליהן את העכבר) ולקבל הסבר קצר. המילון המלא תמיד נמצא בתפריט."
});

// --- 6c-1: the everyday mitzvot — the Mitzvot page, the mitzvah of the day, sources ---------
Object.assign(I18N.he, {
  "Everyday Mitzvot": "מצוות יומיומיות", "Mitzvah of the day": "המצווה של היום",
  "How to do it · the words": "איך עושים", "How to do it": "איך עושים", "How It's Done": "איך עושים", "Reflection": "מחשבה",
  "Sources:": "מקורות:", "Sources": "מקורות", "Show me how": "הראו לי איך", "More everyday mitzvot →": "עוד מצוות יומיומיות ←",
  "Customs vary even within a community — your family's tradition and your rabbi's guidance come first.": "המנהגים שונים גם בתוך אותה קהילה — מסורת המשפחה והדרכת הרב שלכם קודמות.",
  "Mitzvah of the day · Learn this week's Torah portion": "המצווה של היום · ללמוד את פרשת השבוע",
  "<p>This page needs JavaScript to show the mitzvot.</p>": "<p>כדי להציג את המצוות, העמוד הזה צריך JavaScript.</p>",
  "Small practices for every day — pick one, learn it, try it. There's no rush.": "מנהגים קטנים לכל יום — בחרו אחד, למדו אותו, נסו אותו. אין לחץ.",
  "Search: challah, mezuzah, kindness…": "חיפוש: חלה, מזוזה, חסד…", "Search the everyday mitzvot": "חיפוש במצוות היומיומיות",
  "Themes": "נושאים", "Today's mitzvah": "המצווה של היום", "Start here": "להתחיל כאן", "gentle first steps": "צעדים ראשונים ועדינים",
  "Traditionally for women": "במסורת — לנשים", "Traditionally for men": "במסורת — לגברים",
  "Previous and next mitzvah": "המצווה הקודמת והבאה", "← All everyday mitzvot": "→ כל המצוות היומיומיות",
  "📖 I'm learning this": "📖 אני לומד/ת את זה", "✓ I do this": "✓ אני מקיים/ת את זה", "Saved only on this device — no account.": "נשמר רק במכשיר הזה — בלי חשבון.",
  "Why it matters": "למה זה חשוב", "A thought to take with you": "מחשבה לקחת איתכם", "Your community's custom": "המנהג של הקהילה שלכם",
  "← Previous": "→ הקודמת", "Next →": "הבא ←", "Next mitzvah →": "המצווה הבאה ←",
  "Text from Sefaria": "הנוסח מספריא",
  // Sources without numbers
  "Siddur, Friday night table customs": "סידור, מנהגי שולחן ליל שבת", "Mishnah Mikvaot": "משנה, מסכת מקוואות", "Mishnah Challah": "משנה, מסכת חלה",
  "Aleinu prayer": "תפילת עלינו", "Chafetz Chaim (Rabbi Yisrael Meir Kagan, 1873)": "חפץ חיים (רבי ישראל מאיר הכהן, 1873)",
  "Rambam, Letter to Ovadiah the Convert": "רמב״ם, איגרת לעובדיה הגר"
});
// Rambam's laws, by their section names
const HE_HILCHOT = { "Mamrim": "ממרים", "Melachim": "מלכים", "Shabbat": "שבת", "Teshuvah": "תשובה", "Matanot Aniyim": "מתנות עניים",
  "De'ot": "דעות", "Tefillah": "תפילה", "Berachot": "ברכות", "Talmud Torah": "תלמוד תורה", "Avel": "אבל", "Chanukah": "חנוכה",
  "Megillah": "מגילה", "Megillah v'Chanukah": "מגילה וחנוכה", "Shofar": "שופר", "Sukkah": "סוכה", "Lulav": "לולב", "Chametz u'Matzah": "חמץ ומצה",
  "Yom Tov": "יום טוב", "Shevitat Asor": "שביתת עשור", "Ta'aniyot": "תעניות", "Tzitzit": "ציצית", "Tefillin": "תפילין", "Mezuzah": "מזוזה",
  "Ma'achalot Asurot": "מאכלות אסורות", "Shechitah": "שחיטה", "Issurei Biah": "איסורי ביאה", "Gezelah va'Avedah": "גזלה ואבדה",
  "Mechirah": "מכירה", "Malveh v'Loveh": "מלווה ולווה", "Sechirut": "שכירות", "Rotzeach u'Shmirat Nefesh": "רוצח ושמירת נפש",
  "Kilayim": "כלאיים", "Mikvaot": "מקוואות", "Bikkurim": "ביכורים", "Shemitah v'Yovel": "שמיטה ויובל", "Yesodei HaTorah": "יסודי התורה" };
I18N.he.__patterns.push(
  [/^Rambam, Hilchot ([^\d]+?)(?: ([\d:–\-, ]+))?$/, (m) => HE_HILCHOT[m[1]] ? `רמב״ם, הלכות ${HE_HILCHOT[m[1]]}${m[2] ? " " + heNums(m[2]) : ""}` : null],
  [/^(Rashi|Ramban|Ibn Ezra|Sforno|Or HaChaim) on (.+)$/, (m, p, strict) => { const r = heSource(m[2]); const who = { "Rashi": "רש״י", "Ramban": "רמב״ן", "Ibn Ezra": "אבן עזרא", "Sforno": "ספורנו", "Or HaChaim": "אור החיים" }[m[1]]; return r ? `${who} על ${r}` : null; }],
  [/^Rema on Shulchan Aruch, (Orach Chaim|Yoreh De'ah|Choshen Mishpat|Even HaEzer) ([\d:–\-, ]+)$/, (m) => `רמ״א על שולחן ערוך, ${HE_BOOKS[m[1]]} ${heNums(m[2])}`],
  [/^The best time \((\S+)\) has passed — you can still say it with its blessings until (\S+)\.$/, "הזמן המובחר ($1) עבר — עדיין אפשר לקרוא אותה בברכותיה עד $2."],
  [/^The best time \((\S+)\) has passed — still open$/, "הזמן המובחר ($1) עבר — עדיין פתוח"],
  [/^Also now: (.+)$/, (m, p) => `גם עכשיו: ${HE_LIST(m[1], p)}`],
  [/^ideally before (.+)$/, (m, p) => `לכתחילה לפני ${p(m[1])}`],
  [/^Share with your kids: tell them about (.+) in one sentence, then ask — when could we do this together tomorrow\?$/,
    (m, p) => `לשתף את הילדים: ספרו להם על ״${p(m[1])}״ במשפט אחד, ואז שאלו — מתי נוכל לעשות את זה יחד מחר?`],
  [/^See all (\d+) in (.+) →$/, (m, p) => `לכל ה־${m[1]} ב${p(m[2])} ←`],
  [/^More in (.+)$/, (m, p) => `עוד ב${p(m[1])}`]
);
Object.assign(I18N.he, {
  "Taking this on": "לקבל על עצמכם", "With teens": "עם בני נוער", "With young children": "עם ילדים קטנים",
  "While converting: Shabbat is a beautiful thing to begin now. Many rabbis also ask those in the process to keep one small part of Shabbat differently until the conversion — ask yours what that should be.": "בתהליך הגיור: שבת היא דבר יפה להתחיל בו כבר עכשיו. רבנים רבים מבקשים ממי שבתהליך לשמור חלק קטן אחד מהשבת אחרת עד הגיור — שאלו את הרב שלכם מה."
});
I18N.he.__patterns.push(
  [/^Talk with your teens: why might (.+) matter\? Is it easy or hard to keep — and what would make it easier\?$/,
    (m, p) => `לדבר עם בני הנוער: למה ״${p(m[1])}״ יכול להיות חשוב? קל או קשה לקיים את זה — ומה היה עוזר?`]
);
Object.assign(I18N.he, {
  "Taking it on": "לקבל על עצמכם", "How different communities do it": "איך נוהגות קהילות שונות",
  "While converting: tefillin and tzitzit are usually begun after the conversion — ask your rabbi when to start. Learning how now is a great step.": "בתהליך הגיור: בתפילין ובציצית מתחילים בדרך כלל אחרי הגיור — שאלו את הרב מתי להתחיל. ללמוד איך כבר עכשיו זה צעד נהדר.",
  "The best time has passed — you can still say it with its blessings until the latest time shown.": "הזמן המובחר עבר — עדיין אפשר לקרוא אותה בברכותיה עד הזמן האחרון שמוצג.",
  "A mitzvah is a commandment — and also, people say, a good deed. Here's one to learn today.": "מצווה היא ציווי — וגם, כמו שאומרים, מעשה טוב. הנה אחת ללמוד היום."
});
// The best time has passed (they depend on the time of day)
Object.assign(I18N.he, {
  "The best time (before midnight) has passed — you can still say Maariv until dawn.": "הזמן המובחר (לפני חצות) עבר — עדיין אפשר להתפלל ערבית עד עלות השחר.",
  "The time for the morning Shema has passed — no worries. You can still say the first verse now.": "זמן קריאת שמע של שחרית עבר — לא נורא. עדיין אפשר לומר עכשיו את הפסוק הראשון."
});
I18N.he.__patterns.push(
  [/^The best time \((\S+)\) has passed — you can still pray until (\S+)\.$/, "הזמן המובחר ($1) עבר — עדיין אפשר להתפלל עד $2."],
  [/^The best time \(before (\S+)\) has passed — you can still say Maariv until dawn\.$/, "הזמן המובחר (לפני $1) עבר — עדיין אפשר להתפלל ערבית עד עלות השחר."]
);
// --- 6c-2: the day's content — a thought for today, more about today, your next step ---------
Object.assign(I18N.he, {
  "💭 A thought for today": "💭 מחשבה להיום", "💭 A thought for this day": "💭 מחשבה ליום הזה",
  "🌱 Your next step this week": "🌱 הצעד הבא שלכם השבוע", "Learn how →": "ללמוד איך ←",
  "More about today": "עוד על היום", "More about this day": "עוד על היום הזה", "Why today?": "למה היום?",
  "New to this?": "חדשים בזה?", "Halacha & Practice": "הלכה ומעשה", "If you're converting": "בתהליך גיור",
  "There's still time — you can say it with its blessings until the latest time shown.": "עדיין יש זמן — אפשר לקרוא אותה בברכותיה עד הזמן האחרון שמוצג.",
  "There's still time — you can pray Shacharit until midday.": "עדיין יש זמן — אפשר להתפלל שחרית עד חצות היום.",
  "There's still time — you can say Maariv until dawn.": "עדיין יש זמן — אפשר להתפלל ערבית עד עלות השחר.",
  "Yud Kislev": "יו״ד כסלו",
  // 6c-3: the kids' and teens' corners under the parsha
  "🎈 For the kids this week": "🎈 לילדים השבוע",
  "Ask them": "שאלו אותם",
  "💬 Talk about it with your teens": "💬 דברו על זה עם בני הנוער",
  "Questions for the table": "שאלות לשולחן",
  "The Mitteler Rebbe (Rabbi DovBer, the second Chabad Rebbe) was freed from prison on this day in 1826. Marked with a farbrengen — a joyful gathering with stories, songs and resolutions.": "האדמו״ר האמצעי (רבי דובער, האדמו״ר השני של חב״ד) שוחרר מהכלא ביום הזה בשנת 1826. מציינים אותו בהתוועדות — מפגש שמח של סיפורים, ניגונים והחלטות טובות."
});

// --- 6c-4: the get-ready guides and the quiz (their text is in prep-he.js / quiz-he.js) ---
I18N.he.__patterns.push(
  [/^Starts (today|tomorrow|in (\d+) days)( \(as of the day you're viewing\))? · about (\d+) days? offline once it begins$/, (m) => `${m[1] === "today" ? "מתחיל היום" : m[1] === "tomorrow" ? "מתחיל מחר" : `מתחיל בעוד ${m[2]} ימים`}${m[3] ? " (מהיום שאתם צופים בו)" : ""} · ${m[4] === "1" ? "בערך יום אחד" : `בערך ${m[4]} ימים`} בלי טלפון כשהוא מתחיל`],
  [/^(In (\d+) days|Today|Tomorrow)( \(from the day you're viewing\))? · (.+)$/, (m) => `${m[2] ? `בעוד ${m[2]} ימים` : m[1] === "Today" ? "היום" : "מחר"}${m[3] ? " (מהיום שאתם צופים בו)" : ""} · ${m[4]}`],
  [/^Getting Ready for (.+)$/, (m, p) => `מתכוננים ל${p(m[1])}`],
  [/^Let's get ready: (.+)$/, (m, p) => `בואו נתכונן: ${p(m[1])}`],
  [/^Get ready: (.+)$/, (m, p) => `להתכונן: ${p(m[1])}`],
  [/^Since you won't be checking this page once (.+) begins, here's what's worth handling now\.$/, (m, p) => `מפני שלא תבדקו את העמוד הזה כש${p(m[1])} מתחיל, הנה מה שכדאי לסדר עכשיו.`],
  [/^(\d+) quick questions? on what's above$/, (m) => m[1] === "1" ? "שאלה קצרה אחת על מה שלמעלה" : `${m[1]} שאלות קצרות על מה שלמעלה`]
);
Object.assign(I18N.he, {
  "Get ready →": "להתכונן ←",
  "🏆 Test yourself": "🏆 בחנו את עצמכם",
  "Test Yourself": "בחנו את עצמכם",
  "A few quick questions on today's mitzvah and Torah portion — just for fun.": "כמה שאלות קצרות על המצווה של היום ועל פרשת השבוע — סתם בשביל הכיף.",
  "Start the quiz": "להתחיל את החידון",
  "See what stuck — no pressure, just for fun.": "בדקו מה נשאר לכם — בלי לחץ, סתם בשביל הכיף.",
  "No questions for today yet — come back tomorrow.": "עוד אין שאלות להיום — חזרו מחר.",
  "Perfect score! You clearly know your stuff today.": "ציון מושלם! רואים שאתם יודעים את החומר של היום.",
  "Great job — you've nearly got today locked in.": "כל הכבוד — כמעט שלטתם בכל מה שהיה היום.",
  "Solid! A couple worth a second look.": "יפה! כמה שאלות שכדאי להציץ בהן שוב.",
  "A good first pass — scroll back up and try again anytime.": "ניסיון ראשון טוב — גללו למעלה ונסו שוב מתי שתרצו.",
  "Shuffle & Try Again": "לערבב ולנסות שוב",
  "Today in the Jewish Calendar": "היום בלוח השנה היהודי",
  "This Week's Torah Portion": "פרשת השבוע",
  "Today's Mitzvah": "המצווה של היום",
  "Before It Begins": "לפני שהוא מתחיל",
  "What to Expect": "למה לצפות",
  "The Story": "הסיפור",
  "Getting Ready": "ההכנות",
  "Preparing Yourself": "הכנה פנימית",
  "Shopping List": "רשימת קניות",
  "The blessings to learn": "הברכות ללמוד",
  // The guides' names (prep.js)
  "Pesach (Passover)": "פסח",
  "Asara B'Tevet (the Fast of the Tenth of Tevet)": "עשרה בטבת",
  "Yom HaShoah (Holocaust Remembrance Day)": "יום השואה",
  "Yom HaZikaron and Yom HaAtzma'ut": "יום הזיכרון ויום העצמאות",
  "Yom Yerushalayim (Jerusalem Day)": "יום ירושלים",
  "The 17th of Tammuz and the Three Weeks": "שבעה עשר בתמוז ושלושת השבועות",
  "Tisha B'Av and the Nine Days": "תשעה באב ותשעת הימים",
  "Tzom Gedaliah (the Fast of Gedaliah)": "צום גדליה",
  // The guides' sources
  "1 Maccabees 4": "ספר מקבים א׳, ד׳",
  "The Book of Esther": "מגילת אסתר",
  "Deuteronomy 25:17 (\"Remember\")": "דברים כ״ה, י״ז (״זכור״)",
  "Knesset resolution, 1951; Yom HaShoah law, 1959": "החלטת הכנסת, תשי״א; חוק יום הזיכרון לשואה ולגבורה, תשי״ט",
  "Yad Vashem (yadvashem.org)": "יד ושם (yadvashem.org)",
  "Memorial Day law (1963)": "חוק יום הזיכרון לחללי מערכות ישראל (תשכ״ג)",
  "Israel's Yizkor site (izkor.gov.il)": "אתר ״יזכור״ (izkor.gov.il)",
  "Chief Rabbinate of Israel (1968)": "הרבנות הראשית לישראל (תשכ״ח)",
  "Pri Etz Hadar (the Safed Tu BiShvat seder)": "פרי עץ הדר (סדר ט״ו בשבט של צפת)",
  "The Book of Eichah (Lamentations)": "מגילת איכה"
});

// --- 6d-1: the prayer words (their names and notes are in prayers-he.js) ---
Object.assign(I18N.he, {
  "Show the words": "להציג את המילים",
  "The words": "המילים",
  "The blessings": "הברכות",
  "Also said now": "אומרים עכשיו גם",
  "Listen": "להאזנה",
  "Listen (read by your device's voice)": "להאזנה (בקול של המכשיר)",
  "Stop": "עצירה",
  "Loading the text from Sefaria…": "טוען את הנוסח מספריא…",
  "Couldn't load the psalms right now — they're Psalms 113–118 in any siddur or Bible.": "לא הצלחנו לטעון את המזמורים כרגע — הם תהלים קי״ג–קי״ח, בכל סידור או תנ״ך."
});
// The label over each psalm loaded from Sefaria (Hallel): "Psalm 113" → "תהלים קי״ג".
I18N.he.__patterns.push([/^Psalm (\d+)$/, (m) => `תהלים ${heNum(m[1])}`]);
