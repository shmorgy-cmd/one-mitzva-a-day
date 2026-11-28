# One Mitzva a Day

A daily companion site for learning Judaism, keyed to the Jewish calendar. Each day it shows:

- Today's Hebrew and Gregorian date
- A day strip ([`js/daystrip.js`](js/daystrip.js)): today and the next 7 days as tiles (weekday, date, Hebrew date from the browser's own Hebrew calendar). Special days — festivals, fasts, Rosh Chodesh, Shabbat — get a small icon and their name; days with a get-ready guide (`PREP_GUIDES` in [`js/prep.js`](js/prep.js)) get a "Get ready" button the whole week they're in the strip, which opens the guide in a panel that slides up, with jump buttons to each part. ‹ › move a week, "Other date" opens a calendar, and a "Later" line of chips shows what's further off
- Halacha, customs, and a spiritual reflection for whatever the day actually is (Selichot, Rosh Hashanah, Erev Tavshilin, Sukkot, Chanukah, Purim, Pesach, the Omer, Tisha B'Av, an ordinary Tuesday, etc.) — content lives in [`js/content.js`](js/content.js)
- This week's Torah portion: a line in the date card ("Parshat Vayishlach · Today: 5th aliyah") opens the reading page ([`torah.html`](torah.html), [`js/torah-page.js`](js/torah-page.js)) — the week's seven aliyot, one per day (Sunday = 1st ... Shabbat = 7th), Hebrew without cantillation then English, verse by verse, live from Sefaria. Shared helpers are in [`js/torah.js`](js/torah.js)

It's plain HTML/CSS/JS — no build step, no dependencies to install. It fetches live data client-side from the [Hebcal](https://www.hebcal.com/home/developer-apis) and [Sefaria](https://developers.sefaria.org/) public APIs, so it needs to be served over `http(s)://`, not opened directly as a `file://` page (the browser blocks the fetches otherwise).

## Running it locally

Any static file server works. If you have Node or Python installed:

```bash
npx serve .
```

```bash
python -m http.server 8420
```

Then open the printed local URL.

## Deploying

Since it's just static files, you can drop the whole folder onto GitHub Pages, Netlify, Vercel, or any static host — no build step required.

## Extending the content

Add new occasions to the `OCCASIONS` array in [`js/content.js`](js/content.js). Each entry needs a `match(ctx)` function (see the comment at the top of that file for what's available on `ctx`) and a `content` object with `intro`, `halacha`, `customs`, and `inspiration`. Higher `priority` wins when multiple occasions match the same day. Add the occasion's classic sources to `OCCASION_SOURCES` at the bottom of `content.js`; mitzvot carry a `sources` array inline. Sources show at the bottom of every card.

## Menu bar

Every page has the same banner at the top ([`js/nav.js`](js/nav.js)): the logo (home) with the tagline ("A daily companion for learning, living, and loving Jewish tradition — one day at a time."), the pages — Today, Torah, Siddur, Everyday Mitzvot, Times, Glossary, About — and a **Settings** button with the saved city under it. The banner stays at the top; once the page scrolls it shrinks to a slim bar and the tagline hides. On phones five pages move to a bottom bar (Today, Torah, Siddur, Mitzvot, Times), and the top keeps the logo, an **A–Z** button for the Glossary, and Settings. On tablets the menu sits on its own row under the logo. A link inside a page (e.g. "See in glossary" on a word card) is remembered: the page it opens shows a "← Back to Today" button that stays under the menu bar, and going back scrolls Today to the same timeline item (an installed app has no browser back button). Menu and tab links start fresh, with no back button. Every page also has a round ↑ "back to top" button once you scroll down. Each page names itself with `<body data-page="…">` so the bar can mark it; a page can set `window.onSettingsChanged` to refresh after a settings change (the Today page does), otherwise it reloads.

## Settings and location

The Settings panel, opened from the menu bar on any page, ([`js/settings.js`](js/settings.js)) stores the visitor's city, Israel/outside-Israel calendar choice and profile in `localStorage` only. The city is passed to every Hebcal call (calendar + Torah readings with `i=on`/`c=on`, and zmanim) for candle-lighting, Havdalah, fast and prayer times. City search uses [Open-Meteo's free geocoder](https://open-meteo.com/en/docs/geocoding-api) because Hebcal's own autocomplete doesn't allow cross-site requests; it returns the same GeoNames ids Hebcal uses.

**Visitors to Israel.** Hebcal always sends Israel's schedule for a city in Israel, even with outside-Israel customs. So for outside-Israel customs with a city in Israel (`isVisitorInIsrael`), `hebcalCalendarItems` (in `settings.js`, used by the Today, Torah and Siddur pages) takes the holidays and Torah readings from Hebcal's outside-Israel calendar and the times from the city, adjusted for the second day: Israel's Havdalah after a first day of Yom Tov becomes candle lighting for the second night, and Havdalah is added at nightfall after the second day (from the city's zmanim). Everything else — the second Seder, no tefillin on the second day, the date card, reminders — follows from that.

**"Where is your home?"** One or two days of Yom Tov follow where you live, not where you are. When the city and the chosen customs disagree — a city in Israel with outside-Israel customs, or a city abroad with Israel customs — Settings (and, for choices saved earlier, any page on load) asks once (`askWhereHome` in `settings.js`): "I live abroad and I'm visiting Israel" keeps two days; "I live in Israel" switches back to Automatic; and the other way round. The answer is remembered per city and choice (`settings.homeAnswered`). "Automatic" never asks. On the second day of Yom Tov (16 & 23 Tishri, 16 & 22 Nisan, 7 Sivan) "What's different today" adds a note: for visitors to Israel, that Israeli shuls are on Chol HaMoed or a weekday and to find a visitors' minyan or pray the Yom Tov prayers privately; for Israelis abroad, that it's a weekday for them but to avoid work in public (marit ayin). Both say some keep it differently — ask your rabbi.

## Prayer changes engine

[`js/prayer-changes.js`](js/prayer-changes.js) works out what changes in the prayers for a given day (Ya'aleh v'Yavo, Hallel, Tachanun, Al HaNissim, fast-day additions, the Omer, Avinu Malkeinu, Selichot, the Ten Days changes, and the seasonal rain/dew wording) from the Hebrew date, the Israel setting and Hebcal's events. It's a pure function with no page code. Open [`tests.html`](tests.html) on the local server to check it against about 25 known dates (it fetches live Hebcal data). **The halachic content still needs rabbinic review.**

## "What to do today" guide

[`js/daily-guide.js`](js/daily-guide.js) turns each day into concrete instructions — **tonight** (the evening that starts the next Jewish day) and **today**: how many Chanukah candles and in what order, which blessings (written out in Hebrew, transliteration and English — e.g. Shehecheyanu only on the first night), Shabbat/Yom Tov candles with the right blessing, Kiddush and Havdalah variants, the Seder, the chametz search and deadlines, Eruv Tavshilin, the shofar and Tashlich, the lulav (not on Shabbat), the sukkah and Ushpizin, the Purim mitzvot, fast times, and the day's readings. Times come from Hebcal's events for the saved city. `tests.html` checks it on known dates. On Mondays and Thursdays (only) it adds the Shacharit Torah reading — the opening section of the coming Shabbat's parsha, from Hebcal's leyning data — unless the day has its own reading. Fridays get the full evening: candles, Kabbalat Shabbat, Shalom Aleichem, Kiddush, washing, HaMotzi and Birkat HaMazon.

## Prayer texts

[`js/prayer-texts.js`](js/prayer-texts.js) holds the actual words of the prayers the site mentions — Hebrew, transliteration and our own English — so the guide and the prayer-changes card can show them: HaNerot Halalu, Ma'oz Tzur, Al HaNissim (Chanukah/Purim), Ya'aleh v'Yavo (naming the day), Aneinu, Atah Chonantanu, the rain and dew phrases, the Ten Days additions, the Omer count (worded for each of the 49 days), Lecha Dodi, Shalom Aleichem, the Shabbat and festival Kiddush, Havdalah and the Torah blessings. Hallel (Psalms 113–118) loads live from Sefaria. `PRAYER_CHANGE_TEXTS` maps each prayer-change id to its texts. Wording follows the common Ashkenazi siddur and still needs review.

**How blessings are shown.** Everywhere a blessing or prayer appears, the Hebrew comes first, then the English. Hovering over the Hebrew (or tapping it on a phone) shows the transliteration; an "Always show transliteration" link turns it on for the whole site (saved in this browser), and printed pages always include it. Every blessing has vowels (nikud) — the short ones in `BLESSINGS` ([`js/daily-guide.js`](js/daily-guide.js)) and the full texts in `prayer-texts.js`: Modeh Ani, Asher Yatzar, Elohai Neshamah, the morning Torah blessings and Birchot HaShachar, the tallit and tefillin blessings (by community), the Shema, the bedtime Shema with Hamapil, the food blessings with Borei Nefashot and Al HaMichyah, the apple on Rosh Hashanah, blessing the children, Tefillat HaDerech and Kiddush Levana. Birkat HaMazon and the Shema paragraphs load from Sefaria. Mitzvot, holiday cards and get-ready guides list theirs in `blessings` / `texts` fields, and `tests.html` checks that every one exists and is complete. The longer prayers and songs (Al HaNissim, Ya'aleh v'Yavo, Shalom Aleichem…) don't have vowels yet.

**Listening.** A speaker button sits next to each line of Hebrew ([`js/audio.js`](js/audio.js)). It plays the real recording when there is one; until then it reads the line with the device's own Hebrew voice (and is hidden on devices that have none). God's name is spoken as "Adoshem", and "Eloheinu" (and its forms) as "Elokeinu". Recordings live in `audio/` as `<id>.m4a` (or `.mp3`) and are listed in `AUDIO_RECORDINGS`; [`recordings.html`](recordings.html) is the checklist of every line to record, with its file name and words. Recordings are saved for offline use (and kept across app updates).

## The day timeline

At the top, a compact card: "Today is" with the date and the Hebrew date (in English, e.g. "17 Kislev 5787", and in Hebrew, on one line, and one small line about the change of date ("🌇 19 Kislev begins at sunset · 4:36 PM (in 44 min)"), with a live clock (beside "Today is" on a phone, before that line on a computer). At sunset the card turns to the new Hebrew date — "Saturday evening, Nov 28, 2026" · "19 Kislev 5787" — with a short "It's now 19 Kislev" notice if the page was open. A small tag beside "Today is" names the day, and the line under the Hebrew date says what matters next: "Shabbat" (Shabbat ends 5:16 PM, Havdalah), "Erev Shabbat" and "Erev Pesach"-style eves (candle lighting · sunset), Yom Tov by name ("Pesach", "Yom Kippur" — ends at Havdalah, or continues tonight with candle lighting), a fast by name ("Asara B'Tevet", "Tisha B'Av" — fast began · ends; "Erev Tisha B'Av" — fast begins); in the evening "Leil Shabbat" on Friday night, a festival or Tisha B'Av by name once it has begun; "Still Shabbat" (or Yom Tov) from sunset until Havdalah time, with "Shabbat ends 5:16 PM"; then "Motzei Shabbat" (or Motzei Yom Tov) and "Saturday night" — the tags are glossary words; after midnight, or when the app is reopened on a later day, Today reloads itself (`renderLiveDate` in `app.js`; `?now=…` or `window.OMAD_CLOCK_OFFSET` move its clock for checking)), what kind of day it is, "What's different today", grouped by cause (`renderDayNotes`): "Because it's Shabbat", "Because it's Rosh Chodesh", "Because it's Erev Pesach", "Every Monday & Thursday", "Because the whole month of Nisan is festive"… — each item once, under its reason (an item whose explanation names a reason goes under that reason), with tonight's items in their own "Tonight" groups ("As Shabbat ends", "Chanukah tonight", "Counting the Omer") and no duplicates. Tapping an item jumps to it in the timeline (which glows briefly); items with no timeline item — a community day, the women's Rosh Chodesh custom, Yom Tov Sheni, Melaveh Malkah — are marked ⓘ and open their explanation in place. When the day turns — sunset, or Havdalah time (or the end of a fast) on a day that ends tonight — Tonight comes first ("Shabbat has ended": Havdalah "if you haven't yet", Atah Chonantanu, Melaveh Malkah) and today folds into "Earlier today ▾", without a reload (`liveTurned`). A regular day says "A regular day — no changes to the prayers", "Add to your home screen" when the browser allows it, then the "Right now" card beside a side column with the parsha, "A thought for today" (folded to a one-line preview) and "More about today" — stacked on a phone. Under the date, one line says what today is (e.g. "Shabbat · Chanukah"), followed by the "Right now" card, "A thought for today" (the occasion's reflection, three lines with "Read more") and, on holidays, fasts and seasons, a closed "More about today" with the halacha, customs, blessings and notes ([`renderTodayContext`](js/app.js)). Below that, the page is the day as a timeline ([`js/timeline.js`](js/timeline.js)), built on the zmanim for the saved city: **Waking up** (Modeh Ani, hand-washing, morning blessings), **Morning** (tallit and tefillin, the Shema with its deadline, Shacharit), **Midday** (the mitzvah of the day, this week's Torah portion), **Afternoon** (Mincha), **Evening** (Maariv) and **Bedtime**. Each part shows the Hebrew date it falls on — the evening and bedtime already belong to the next date — and the Evening opens with a line saying the Hebrew date changes at sunset. The daily guide's items slot in at their times — candles before sunset, Kabbalat Shabbat, Havdalah, the menorah, the Omer, fast start and end — and whole-day ones (Shabbat, a fast, a festival) sit in an "All day" box above. Each prayer shows the day's changes on its card and, behind "How to pray", the full changes with their words plus what the prayer is. A "Right now" card under the date says the one thing to do now, how long is left and what's next; the timeline updates every minute, finished parts of the day fold away, and items can be ticked off (saved for a week, in this browser only). Other dates show the plan without "now". Without a city the day keeps its order but shows no clock times. `buildDayTimeline` has no DOM, so `tests.html` checks it; adding `?now=2026-12-04T16:30-05:00` to the URL pretends it's that moment, for checking.

**What's open now, and what follows you.** In today's timeline the most urgent open prayer is "Now" (solid blue, with the sliding marker); other open prayers and things like tallit and tefillin are "Also now" (lighter blue), and the "Right now" card lists them. Tallit and tefillin are ideally put on before Shacharit, so until Shacharit's time ends they sit above it with the same bright "Now" box. Small steps (Modeh Ani, getting dressed) stay plain and never become "Now" — they belong to the moment you wake up and have no countdown. Time-bound items (the Shema, Shacharit, tallit and tefillin, Mincha, Maariv) show "From" at the top of the time column and the latest time they can still be done at the bottom ("Latest", "Until"), and the Now marker moves between the two; the best time is a gentle note on the card ("Best by …"), and once it passes the note calmly says it's still open until the latest time. Within the part of the day you're in, done items go to the top and open ones sit by "now", most urgent first. The "anytime" practices (the Mitzvah of the day, the Torah portion) stay with the part of the day you're in once Midday has passed, ticked or not, so ticking one never moves anything; tefillin (open until sunset) once the morning is over, with "Still open — latest …". "Not for me today" sets an item aside without marking it done (saved for the day, Undo brings it back). Only the part of the day you're in is open (plus an earlier one with something still open — e.g. Waking up stays open until its steps are ticked or Shacharit's latest time passes, about 10 AM); the others fold to one line — "Earlier today · 3 of 4 done", or a preview of what's coming — and each has a ▾ / ▸ button, with "Expand all / Collapse all" above. What you open or fold is remembered for the day. When the last item in a part is ticked (or set aside), a small bubble celebrates it and says what's next, then that part folds and the next one opens — once per part per day. Items can't be ticked before their time starts ("Available from …"), and only a part of the day that has started is celebrated. The morning Shema has a best time (its "By") and, after it, stays open with "The best time has passed — say it now" (with its blessings until Shacharit's latest time); if it was missed altogether, it stays visible in the morning with what to do. The same goes for the other time-bound items: Shacharit has a best time (the latest for the Amidah) and stays open until midday with a note; Maariv is ideally before midnight and stays open until dawn; tallit and tefillin are worn by day. If Shacharit or Mincha was missed, the next prayer (Mincha or Maariv) carries a note on making it up by saying its Amidah twice — ask your rabbi.

## Everyday Mitzvot page

[`mitzvot.html`](mitzvot.html) ([`js/mitzvot-page.js`](js/mitzvot-page.js)) is the library of everyday mitzvot, linked from the top menu and the Mitzvot tab (and from the "Mitzvah of the day" in the timeline). It opens with today's mitzvah and a "Start here" row of first steps chosen by the visitor's profile, then shows each theme (`MITZVA_CATEGORIES` in [`js/mitzvot.js`](js/mitzvot.js)) with a few mitzvot and "See all". A search box and theme chips narrow the list. Each mitzvah opens at `mitzvot.html#<id>` (shareable, and Back works) with why it matters, numbered steps, the words (blessings with transliteration and the speaker), the visitor's community custom, a thought to take along, sources, related mitzvot and previous/next. "I'm learning this" / "I do this" are saved only in the browser and add a "My mitzvot" filter. Display helpers shared with the home page live in [`js/ui.js`](js/ui.js).

## About page

[`about.html`](about.html) tells why the site exists (a convert's story: knowing what to do each day, learning something new, a spiritual thought — without always being able to get to a shiur or ask), who it's for, the "learn with a rabbi" note, and the privacy summary. "About" in the menu bar (and the phone's bottom bar) opens it.

## Zmanim

The Times page ([`zmanim.html`](zmanim.html), [`js/zmanim-page.js`](js/zmanim-page.js), groups in [`js/zmanim.js`](js/zmanim.js)) shows a day's times for the saved city from Hebcal's `/zmanim`, with a day picker (‹ Today ›, any date; `zmanim.html?date=2026-12-04`) — the day itself (dawn, sunrise, midday, sunset, nightfall) and, grouped by what you're doing, earliest and latest: tallit and tefillin, Shacharit, the morning Shema (Magen Avraham and Gra), Mincha and Maariv. Chabad profiles get the Alter Rebbe's times. Without a city it asks for one instead of guessing.

## Printable Shabbat / Yom Tov sheet

The "Print for Shabbat" button next to the day strip's arrows ([`js/print.js`](js/print.js)) builds a warm, colorful two-page A4 sheet for the next Shabbat or Yom Tov stretch (every day until it ends, from Hebcal's data) that still reads well in black and white. **Page 1, for the table:** the title and Hebrew date with a box of candle-lighting and Havdalah times for the saved city; the candle blessing, Kiddush outline, hand-washing and HaMotzi in Hebrew, transliteration and English; "At the table" with the parsha in a few lines, a verse, a thought and discussion questions; the prayer changes and Torah reading; and Havdalah. **Page 2, the kids' corner:** the parsha as a story for children, "this week's word", questions, a Shabbat checklist with pictures, a "Draw it!" box and the mitzvah of the week. The parsha content for all 54 portions is in [`js/parsha-content.js`](js/parsha-content.js) (double portions show both summaries); holiday-only stretches fall back to Sefaria's summary and general questions. The content still needs rabbinic review.

## Installable app, offline and reminders

- [`manifest.json`](manifest.json) + [`icons/`](icons/) make the site installable ("Add to Home Screen").
- [`sw.js`](sw.js) is the service worker: app files are saved for offline use; Hebcal/Sefaria data is network-first with a saved fallback. **Bump `CACHE_VERSION` in `sw.js` whenever you change any app file**, so visitors get the new version. The worker shows the saved copy first, so the first open after an update is the old version; when the new version takes over, `offline.js` reloads the page once if it was only just opened (under 20 seconds, untouched), or shows an "A new version is ready — Refresh" bar if the visitor is already reading.
- [`js/offline.js`](js/offline.js) prefetches the next 14 days of data once a day, shows the offline notice and the install hint (Android prompt / iOS "Share → Add to Home Screen"), and runs the opt-in local reminders from Settings (only while the app is open): candle lighting 30 minutes before; tallit and tefillin 30 minutes before the best time for Shacharit ends (sof zman tefillah, the Alter Rebbe's for Chabad) on days tefillin are worn — not Shabbat, Yom Tov, Tisha B'Av morning, or Chol HaMoed where your custom doesn't wear them — and not once ticked on the timeline (offered to women only with "Show me everything"); and the holiday prep checklist.

## Optional outside services ([`js/config.js`](js/config.js))

Each one stays off while its value in `js/config.js` is empty:

- **`oneSignalAppId`** — weekly/holiday push messages. Create a free OneSignal account → New App → Web; site URL `https://shmorgy-cmd.github.io`; choose "Custom code"; under advanced settings set the service worker path to `/one-mitzva-a-day/`, the main and updater worker filename to `sw.js`, and the scope to `/one-mitzva-a-day/`. Paste the App ID here. The OneSignal script only loads for visitors who turn on "Weekly & holiday messages" in Settings. Send messages from the OneSignal dashboard.
- **`kitFormId`** — the weekly email sign-up card. In Kit, create a form, then Publish → HTML and copy the number from `action="https://app.kit.com/forms/<ID>/subscriptions"`. The card is a plain HTML form posted to Kit (no Kit script loads); it stays hidden while this is empty.
- **`goatCounterCode`** — cookie-free visit counts. Create a site at goatcounter.com and paste its code (the part before `.goatcounter.com`).
- **`reportEmail`** — where "Report an error" links go. Empty = a prefilled GitHub issue on this repo.

## Personalization

On a first visit a 4-step welcome ([`js/profile.js`](js/profile.js)) asks: what brings you here, about you (gender, married, children), prayer tradition (nusach), and where you are (city plus Israel or outside-Israel customs). Every answer can be skipped and changed later in Settings, which has the same numbered sections plus a "Show me everything" switch and reminders. The profile is saved only in this browser (`omad_profile_v1`); older profiles (`reason: "jewish"` + `community`) are migrated when read.

| Field | Values |
| --- | --- |
| `reason` | `jewish-reminders`, `jewish-growing`, `jewish-reconnecting`, `converting`, `converted`, `curious` |
| `gender` | `male`, `female`, `unspecified` |
| `married` | `true` / `false` |
| `children` | `none`, `young`, `teens`, `grown` |
| `nusach` | `ashkenaz`, `sefard`, `sephardi`, `chabad`, `other`, `unsure` |
| `community` | derived from nusach: `ashkenazi`, `sephardi`, `chabad`, or `other` (shows each side by side) |
| `showAll` | show practices for everyone, labeled |

**Gender** (`genderView` / `genderShow` / `genderTag` in `personalize.js`). Male sees men's practices, Female sees women's, and "Prefer not to say" (or not set) sees both, each labeled "For men" / "For women"; "Show me everything" turns hidden practices into labeled ones. Each label explains itself when tapped ("Why am I seeing this?").

- Timeline ([`js/timeline.js`](js/timeline.js), `tlApplyGender`): tallit and tefillin (`TL_FOR_MEN`) are left off for women; women get gentle notes (`TL_WOMEN_NOTES`) on the morning Shema ("Encouraged"), Shacharit, Mincha and Maariv ("Optional"), on exempt-but-welcome practices (shofar, lulav, sukkah, the Omer) and on ones women are fully obligated in (Chanukah lights, Megillah, Purim, Kiddush, the Seder). Candle lighting has its own wording for each view (`TL_CANDLE_NOTES`).
- "What's different today": no "No tefillin today" chip for women; on Rosh Chodesh, "A special day for women" with its explanation.
- Everyday Mitzvot: `MITZVA_GENDER` in [`js/mitzvot.js`](js/mitzvot.js) labels tefillin and tzitzit "For men" and Shabbat candles and challah "Traditionally for women"; nothing is hidden there. For women, "Start here" swaps tefillin for Shabbat candles and the mitzvah of the day skips men's mitzvot.

**Family** (`childrenStage` / `familyShow` / `familyTag` in `personalize.js`). Family content shows only for what the visitor said (married; young children, teens or grown children), or for everyone, labeled, with "Show me everything" — never for a profile that didn't answer. Each piece carries a green "Married" / "With children" label that explains itself.

- Friday night (`tlApplyFamily` in `timeline.js`): married adds Eishet Chayil (Proverbs 31, loaded from Sefaria) and a shalom bayit thought; children add Blessing the children (grown children: "many bless them by phone").
- Candle lighting (`tlCandleNote`): its own wording for a married woman, married man, single woman and single man.
- Holiday tips for families with children (`TL_KIDS_TIPS`): Shabbat candles, Chanukah, Purim, the Seder, Sukkot, shofar, Havdalah and the Omer.
- The mitzvah of the day gets "Share with your kids" (young) or "Talk with your teens".
- Under the week's parsha on the Today page (`renderFamilyCorner` in `app.js`): a folded "For the kids this week" corner (story, word of the week, questions, drawing) for young children, or "Talk about it with your teens" (summary and questions), from `parsha-content.js`.

**Prayer tradition (nusach).**

- Community days ([`js/community-days.js`](js/community-days.js)): days a community keeps — Chabad (Yud Kislev, Yud-Tes Kislev, the Alter Rebbe's yahrzeit, Yud Shevat, Yud-Alef Nissan, Gimmel Tammuz, Yud-Beis Tammuz, Chof Av, Chai Elul), Chassidic (Yud-Tes Kislev, Chai Elul, Yom Kippur Katan), Sephardi (Rav Ovadia Yosef, the Rambam, the Baba Sali, the Ben Ish Chai, Mimouna, the Rosh Hashanah and Tu BiShvat seders) and Ashkenazi (Yom Kippur Katan, BeHaB, the Vilna Gaon, the Chafetz Chaim). All are computed from the Hebrew date with the browser's Intl Hebrew calendar (Yom Kippur Katan moves to Thursday and is skipped before Tishrei, Cheshvan, Tevet and Iyar; BeHaB follows the first Shabbat of Cheshvan and Iyar; Mimouna follows the Israel setting). They're added to the Hebcal events as category `community` and appear in the day strip, the "Later" chips and "What's different today" (with their story and a gold label) for that nusach only; "Not sure" and "Other" (and "Show me everything") see them all, labeled. Chabad and Chassidim also get "Tehillim before Shacharit" on Shabbat Mevarchim.
- Timeline (`tlApplyNusach`, `TL_NUSACH_NOTES` in `timeline.js`): your custom for Shabbat candles (blessing before or after lighting), Chanukah lights, counting the Omer, women and the lulav / sukkah, and kitniyot / gebrochts on Pesach. Each nusach sees only its own custom ("Your custom"); "Not sure" and "Other" see them all side by side, and no answer sees none. The custom boxes on prayer cards, holidays and mitzvot work the same way. No tefillin on Chol HaMoed for everyone in Israel and for Chassidim, Sephardim and Chabad everywhere (`tlNoTefillinOnCholHamoed`).
- Prayer cards: "Your siddur" and your community's order differences, shown open. Birkat HaMazon loads in Nusach Sefard (Chassidic and Chabad) or Edot HaMizrach (Sephardi) from Sefaria (`PT_BIRKAT_BY_NUSACH` in `prayer-texts.js`); Nusach Sefard counts the Omer "la'omer".
- Nusach Sefard has its own `sefard` entries in the custom boxes where it differs, and otherwise follows the Ashkenazi ones. Settings and the welcome have a folded "How do I know my nusach?" guide.

**Tone, by what brings you here** (`toneOf`, `TONE_WELCOME`, `toneMitzvahNote` in `personalize.js`; `tlApplyTone`, `TL_WHAT_IS`, `tlCheerLine` in `timeline.js`). The content stays the same; how it's framed changes:

- Daily reminders: short cards (the "why" lines stay in the drop-down), no word explanations, short cheers ("Morning — done ✓").
- Becoming more observant: explanations, a "Your next step this week" card under the parsha (a mitzvah not yet marked "I do this", the same all week), and cheers that count days in a row.
- Reconnecting: a "there's no test here" note, gentle wording when a time has passed (nothing looks like a failure), and "Not for me today" on every timed item.
- Converting: a note on blessings ("who has commanded us") at the top of the day, notes on tallit and tefillin and on Shabbat at this stage, also on those mitzvot's pages.
- Recently converted: explanations, never labeled; a note on "God of our fathers" in Shacharit (the Rambam's letter to Ovadia the convert) and on honoring parents.
- Curious: a "What is this?" line on each prayer and practice, and the tick reads "Tried it ✓".
- The welcome's last step closes with a line in that tone.

Other answers change the page through [`js/personalize.js`](js/personalize.js):

- **A nusach**: a "Your custom" box on each card with only that community's minhagim ("Other" / "Not sure" shows all communities side by side), and the matching blessing texts and times.
- **Any reason except "daily reminders"**: Hebrew terms become tap-to-explain (from `GLOSSARY`), plus a "Why today?" note on each day.
- **Converting**: everything above, plus a "Taking this on" note with a practical first step.

The extra content is keyed by id in `OCCASION_EXTRAS`, `MITZVA_EXTRAS`, `PRAYER_EXTRAS` and `PREP_EXTRAS` — when adding a new occasion, add a matching entry there too. Minhagim vary widely, so new entries should be checked by someone knowledgeable.

**No Tachanun at a glance.** Days without Tachanun (by your community's custom, from `noTachanunReason` in `prayer-changes.js`) are marked "no Tachanun" on the day strip (`dsNoTachanun` in `daystrip.js`, from the browser's Hebrew calendar) and with a "No Tachanun" tag on the Shacharit and Mincha cards (Mincha also on Fridays and before such days). Chassidic festive days (Yud-Tes Kislev for Chabad and Chassidim; 20 Kislev and 12–13 Tammuz for Chabad) leave out Tachanun for those communities, and show "Tachanun: depends on your community" (side by side) to those whose nusach is "Not sure" or "Other". Festive days that every community keeps (Rosh Chodesh, Chanukah, Nisan, Lag BaOmer…) are marked for every nusach.

## Siddur

[`siddur.html`](siddur.html) ([`js/siddur-page.js`](js/siddur-page.js)) is an online siddur in each nusach, from Sefaria, linked from the top menu and the phone's bottom bar (where it took About's place; About is in the top menu and at the bottom of Settings):

| Nusach | Sefaria siddur |
| --- | --- |
| Ashkenaz | Siddur Ashkenaz (Hebrew and English) |
| Sefard (Chassidic) | Siddur Sefard (Hebrew and English) |
| Sephardi / Edot HaMizrach | Siddur Edot HaMizrach (Hebrew; English for part) |
| Chabad | Weekday Siddur Chabad (Hebrew), with Shabbat and festivals from Siddur Sefard, marked as such |

It opens in your nusach (switchable at the top; "Other", "Not sure" and no answer start on Ashkenaz). The contents come live from each book's Sefaria index, grouped into Weekday prayers, Shabbat, Rosh Chodesh & festivals, Blessings & meals, Bedtime & night. A section opens in Hebrew, English or both, with previous / next and the edition and license Sefaria gives for it; sections without English say so. "Right now" suggests the prayer for this time of day (Shabbat-aware, from the city's zmanim) with today's prayer changes from `getPrayerChanges`. Every prayer card on the timeline links to it ("Open in your siddur →", `siddur.html#p=shacharit|mincha|maariv|kabbalat|…`). Opened sections are saved in the `omad-siddur-v1` cache, so they open offline later.

**The siddur, for today** (`sdDayNotes` in `siddur-page.js`). Each section opens with "For today" notes from the same prayer-changes engine as the home page: ⛔ what's skipped today (Tachanun and Vidui / Nefilat Apayim / Shomer Yisrael on days without it — including Friday Mincha and the afternoon before such a day — Lamenatze'ach, Avinu Malkeinu outside fasts and the Ten Days, Kel Erech Apayim and the Torah reading outside Mondays, Thursdays and special days, Barchi Nafshi outside Rosh Chodesh, L'David outside Elul–Sukkot), ➕ what's added and where (Ya'aleh v'Yavo in R'tzei, Al HaNissim in Modim, Aneinu in Shema Koleinu, Mashiv haRuach, V'ten tal umatar, Atah Chonantanu at Maariv, the Ten Days' changes, in Birkat HaMazon too), ✅ what's said today (Hallel full or half, Musaf, the Monday and Thursday V'hu Rachum), and ℹ️ the psalm of the day. Maariv follows tonight's changes. In the contents, sections skipped today are crossed out ("skip today") and ones with additions are marked "+ today".

## Glossary

Every Jewish word the app uses (521 entries) is in [`js/glossary-data.js`](js/glossary-data.js): its spellings, the Hebrew, how to say it (CAPITALS = stressed syllable; "ch" as in "Bach"), a one- or two-sentence definition, "why it matters", related words, a category, and — where communities differ — each community's custom (`cust`), shown by nusach like the rest of the app (your own only; side by side for "Not sure" / "Other" / "Show me everything"). Short words that are also English or names (Bo, Av, Ari, Tish…) match only with their exact capitals (`cs`).

[`js/glossary.js`](js/glossary.js) underlines these words wherever the app's own text shows them, as pages render — the first time a word appears in each card (card titles such as "Tallit and tefillin" count on their own), never in page headings, links, ordinary buttons, Hebrew, transliterations or the Sefaria prayer and Torah texts. Tap a word (or hover with a mouse) for its card: Hebrew, say it, meaning, why it matters, your custom, related words (tap to switch) and "See in glossary". Words inside the "What's different today" chips and the day strip's "Later" chips are underlined too, but a tap still opens the chip: hover (computer) or press and hold (phone) shows the word. When a chip or a timeline item's "How to do it" opens, it starts with a short "what it is" line for the words in its title (`glMeaning`), skipped when the chip is the word itself or the card already says "What is this?". Underlining is on by default, except for "Just reminders" visitors; Settings has an **Explain Jewish words** switch.

[`glossary.html`](glossary.html) ([`js/glossary-page.js`](js/glossary-page.js)) lists every word with search (all spellings, Hebrew and definitions), category pills, an A–Z bar and **Words in today's view** — the words on the Today page today, remembered when you open it. Each word has its own link, e.g. `glossary.html#tachanun`.

The definitions should be reviewed by a rabbi, like the rest of the halachic content.

## Languages

English is the source; Spanish is the first translation ([`js/i18n.js`](js/i18n.js), [`js/i18n-es.js`](js/i18n-es.js)).

- **Which language:** `?lang=es` in the address (a preview, kept for that tab) → the language chosen in Settings → the phone's language, if released (`I18N_RELEASED`) → English. Settings has **Idioma / Language** at the top, and the welcome wizard asks it first, once a second language is released.
- **No mixing:** a reader sees only their language (and Hebrew). Page text is translated as it appears, by exact match; text built around times, numbers and names goes through `__patterns`, whose parts are translated in turn; Jewish names, months, Bible books and parashiot through `__names` (Shabbat → Shabat, Chanukah → Janucá). Sections that aren't translated yet are hidden in that language (`I18N_SECTIONS`, unlocked by the dictionary's `__sections`): the thought for today, the mitzvah of the day, the quiz, "How to do it", get-ready guides, print, newsletter, the family corner, the glossary; Everyday Mitzvot and the Glossary page show "coming soon".
- **Checking:** in a translated language, any English still showing — even inside a longer text — is recorded in `window.I18N_MISSING` (with where it is). Sweep many days and profiles in `?lang=es` and the list should be empty.
- **Torah in Spanish:** Rav Yehuda Ribco's *Tanaj Español* (2026) from Sefaria, CC BY-NC-ND — shown unchanged, with credit, in a free app. **Siddur in Spanish:** Sefaria has no Spanish siddur, so it's Hebrew only, with Hebrew section names.
- Dates and times follow the language (`LOCALE`). The translations should be reviewed by a Spanish-speaking rabbi, like the English.
