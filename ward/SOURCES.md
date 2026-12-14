# ورد النهاردة — where it comes from

The page shows a **position**, never Quran text. Nothing readable from the Quran is stored in this folder or served to the browser.

## `ward/plan.json` — the position map
- Built on 2026-12-14 from `https://api.alquran.cloud/v1/quran/quran-uthmani` (Tanzil Uthmani), used only to derive:
  - the surah table (`surahs`: number, name, first-ayah index, ayah count),
  - the Madani mushaf page of every ayah (`page`),
  - the character length of every ayah (`len`).
- No ayah text is kept. The `len` array exists only so a day's portion stays a similar size when ayahs are long; it cannot be turned back into a verse.
- Surah names had harakat and tatweel removed for display.

## `ADHKAR` in `app.js` — the dhikr
Seven short adhkar from Hisn al-Muslim, chapter «أذكار الصباح والمساء» (chapter 27), on sunnah.com. One per day, rotating. Each entry carries its Hisn item number and URL:

| # | Hisn item | URL |
|---|-----------|-----|
| 1 | 86 | https://sunnah.com/hisn/87 |
| 2 | 95 | https://sunnah.com/hisn/96 |
| 3 | 97 | https://sunnah.com/hisn/98 |
| 4 | 92 | https://sunnah.com/hisn/93 |
| 5 | 94 | https://sunnah.com/hisn/95 |
| 6 | 88 | https://sunnah.com/hisn/89 |
| 7 | 82 | https://sunnah.com/hisn/83 |

The Arabic is copied from the page, including Hisn's parenthetical notes (e.g. «ثلاث مرات إذا أصبح»). The dhikr is separate from the position tracker: emptying the `ADHKAR` array removes it and leaves the ward as a position only.

## The daily cycle
- Position: starts where the previous day's portion ended, walks forward through the mushaf, and takes ayahs until it passes ~260 characters (minimum 2, maximum 6, never crossing a surah boundary). After the last ayah it starts again (about 1,730 days).
- Dhikr: `dayIndex % 7`, so it repeats weekly.
- `dayIndex` is days since 2026-01-01 in the reader's local date, so everyone sees the same position on the same day.
