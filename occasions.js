/* أوهانا — كلندر المناسبات (بيانات)
   ------------------------------------------------------------------
   كل تاريخ هنا وراه مصدر مكتوب في حقل s، والمصادر نفسها في SRC تحت.
   • k:"off" = عطلة رسمية في البلد  • k:"obs" = مناسبة (مش عطلة رسمية)
   • x:1 = تاريخ هجري «متوقع»، لأن الشهر الهجري بيتحدد برؤية الهلال.
   • c = البلد/الدول، وبيظهر في كارت الخليج.
   السنة الأساسية ٢٠٢٧، وباقي ٢٠٢٦ من ٢٢ ديسمبر (يوم بناء الكلندر).
   مفيش أي نص قرآن في الملف ده.
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  var SRC = {
    pres26: { n: 'رئاسة الجمهورية — العطلات الرسمية ٢٠٢٦', u: 'https://www.presidency.eg/ar/%D9%85%D8%B5%D8%B1/%D8%A7%D9%84%D8%B9%D8%B7%D9%84%D8%A7%D8%AA-%D8%A7%D9%84%D8%B1%D8%B3%D9%85%D9%8A%D8%A9/' },
    tndEg27: { n: 'Time and Date — أعياد مصر ٢٠٢٧', u: 'https://www.timeanddate.com/holidays/egypt/2027' },
    sisMom: { n: 'الهيئة العامة للاستعلامات — عيد الأم', u: 'https://sis.gov.eg/Story/103670?lang=ar' },
    cairo: { n: 'بوابة محافظة القاهرة — أيام واحتفالات مصرية', u: 'https://cairo.gov.eg/ar/culture/cultural-days-and-festivals/egyptian-days-and-celebrations/' },
    ahramDad: { n: 'بوابة الأهرام — اليوم العالمي للأب', u: 'https://gate.ahram.org.eg/News/5677030.aspx' },
    cbeNy: { n: 'مباشر — البنك المركزي يعطّل البنوك ١ يناير', u: 'https://www.mubasher.info/news/21525458/' },
    tndSa27: { n: 'Time and Date — أعياد السعودية ٢٠٢٧', u: 'https://www.timeanddate.com/holidays/saudi-arabia/2027' },
    tndAe27: { n: 'Time and Date — أعياد الإمارات ٢٠٢٧', u: 'https://www.timeanddate.com/holidays/united-arab-emirates/2027' },
    tndKw27: { n: 'Time and Date — أعياد الكويت ٢٠٢٧', u: 'https://www.timeanddate.com/holidays/kuwait/2027' },
    tndQa27: { n: 'Time and Date — أعياد قطر ٢٠٢٧', u: 'https://www.timeanddate.com/holidays/qatar/2027' },
    tndBh27: { n: 'Time and Date — أعياد البحرين ٢٠٢٧', u: 'https://www.timeanddate.com/holidays/bahrain/2027' },
    tndOm27: { n: 'Time and Date — أعياد عمان ٢٠٢٧', u: 'https://www.timeanddate.com/holidays/oman/2027' },
    uaeGov: { n: 'حكومة الإمارات — العطلات الرسمية', u: 'https://u.ae/en/information-and-services/public-holidays-and-religious-affairs/public-holidays' },
    omDecree: { n: 'مرسوم سلطاني ٨٨/٢٠٢٢ — الإجازات الرسمية في عمان', u: 'https://www.omaninfo.om/module.php?CatID=161&ID=866&m=pages-showpage' },
    un: { n: 'الأمم المتحدة — الأيام الدولية', u: 'https://www.un.org/en/observances/list-days-weeks' },
    xmas: { n: 'Time and Date — عيد الميلاد ٢٥ ديسمبر', u: 'https://www.timeanddate.com/holidays/jordan/2026' },
    nye: { n: 'Time and Date — ليلة رأس السنة', u: 'https://www.timeanddate.com/holidays/kuwait/2026' }
  };

  /* مناسبات ثابتة كل سنة (شهر/يوم). بندخلها لـ٢٠٢٧، ولـ٢٠٢٦ لو لسه جاية. */
  var FIXED = [
    /* ——— مصر ——— */
    { g: 'eg', m: 1, d: 1, n: 'رأس السنة الميلادية', k: 'obs', s: 'cbeNy', note: 'إجازة للبنوك، ومش عطلة رسمية للدولة' },
    { g: 'eg', m: 1, d: 7, n: 'عيد الميلاد المجيد', k: 'off', s: 'pres26' },
    { g: 'eg', m: 1, d: 25, n: 'عيد الشرطة وثورة ٢٥ يناير', k: 'off', s: 'pres26' },
    { g: 'eg', m: 3, d: 21, n: 'عيد الأم', k: 'obs', s: 'sisMom' },
    { g: 'eg', m: 4, d: 25, n: 'عيد تحرير سيناء', k: 'off', s: 'pres26' },
    { g: 'eg', m: 5, d: 1, n: 'عيد العمال', k: 'off', s: 'pres26' },
    { g: 'eg', m: 6, d: 21, n: 'عيد الأب', k: 'obs', s: 'ahramDad' },
    { g: 'eg', m: 6, d: 30, n: 'ثورة ٣٠ يونيو', k: 'off', s: 'pres26' },
    { g: 'eg', m: 7, d: 23, n: 'ثورة ٢٣ يوليو', k: 'off', s: 'pres26' },
    { g: 'eg', m: 10, d: 6, n: 'عيد القوات المسلحة', k: 'off', s: 'pres26' },

    /* ——— عالمية (أيام الأمم المتحدة) ——— */
    { g: 'intl', m: 2, d: 11, n: 'اليوم الدولي للمرأة والفتاة في العلوم', k: 'obs', s: 'un' },
    { g: 'intl', m: 2, d: 21, n: 'اليوم الدولي للغة الأم', k: 'obs', s: 'un' },
    { g: 'intl', m: 3, d: 8, n: 'اليوم العالمي للمرأة', k: 'obs', s: 'un' },
    { g: 'intl', m: 3, d: 20, n: 'اليوم الدولي للسعادة', k: 'obs', s: 'un' },
    { g: 'intl', m: 3, d: 21, n: 'اليوم العالمي لمتلازمة داون', k: 'obs', s: 'un' },
    { g: 'intl', m: 4, d: 2, n: 'اليوم العالمي للتوحد', k: 'obs', s: 'un' },
    { g: 'intl', m: 4, d: 7, n: 'يوم الصحة العالمي', k: 'obs', s: 'un' },
    { g: 'intl', m: 4, d: 23, n: 'اليوم العالمي للكتاب', k: 'obs', s: 'un' },
    { g: 'intl', m: 5, d: 15, n: 'اليوم الدولي للأسرة', k: 'obs', s: 'un' },
    { g: 'intl', m: 6, d: 1, n: 'اليوم العالمي للوالدين', k: 'obs', s: 'un' },
    { g: 'intl', m: 6, d: 5, n: 'يوم البيئة العالمي', k: 'obs', s: 'un' },
    { g: 'intl', m: 6, d: 11, n: 'اليوم الدولي للعب', k: 'obs', s: 'un' },
    { g: 'intl', m: 7, d: 30, n: 'اليوم الدولي للصداقة', k: 'obs', s: 'un' },
    { g: 'intl', m: 8, d: 1, n: 'أسبوع الرضاعة الطبيعية العالمي (١–٧ أغسطس)', k: 'obs', s: 'un' },
    { g: 'intl', m: 9, d: 8, n: 'اليوم الدولي لمحو الأمية', k: 'obs', s: 'un' },
    { g: 'intl', m: 9, d: 21, n: 'اليوم الدولي للسلام', k: 'obs', s: 'un' },
    { g: 'intl', m: 10, d: 1, n: 'اليوم الدولي للمسنين', k: 'obs', s: 'un' },
    { g: 'intl', m: 10, d: 5, n: 'اليوم العالمي للمعلمين', k: 'obs', s: 'un' },
    { g: 'intl', m: 10, d: 10, n: 'اليوم العالمي للصحة النفسية', k: 'obs', s: 'un' },
    { g: 'intl', m: 10, d: 11, n: 'اليوم الدولي للطفلة', k: 'obs', s: 'un' },
    { g: 'intl', m: 10, d: 15, n: 'اليوم الدولي للمرأة الريفية', k: 'obs', s: 'un' },
    { g: 'intl', m: 10, d: 16, n: 'يوم الغذاء العالمي', k: 'obs', s: 'un' },
    { g: 'intl', m: 10, d: 29, n: 'اليوم الدولي للرعاية والدعم', k: 'obs', s: 'un' },
    { g: 'intl', m: 11, d: 20, n: 'اليوم العالمي للطفل', k: 'obs', s: 'un' },
    { g: 'intl', m: 11, d: 25, n: 'اليوم الدولي للقضاء على العنف ضد المرأة', k: 'obs', s: 'un' },
    { g: 'intl', m: 12, d: 3, n: 'اليوم الدولي للأشخاص ذوي الإعاقة', k: 'obs', s: 'un' },
    { g: 'intl', m: 12, d: 10, n: 'يوم حقوق الإنسان', k: 'obs', s: 'un' },
    { g: 'intl', m: 12, d: 25, n: 'عيد الميلاد المجيد (٢٥ ديسمبر)', k: 'obs', s: 'xmas' },
    { g: 'intl', m: 12, d: 31, n: 'ليلة رأس السنة', k: 'obs', s: 'nye' }
  ];

  /* تواريخ محددة (هجري متوقع، أو مناسبات مش ثابتة كل سنة). */
  var DATED = [
    /* ——— مصر ٢٠٢٧ ——— */
    { date: '2027-01-06', g: 'eg', n: 'الإسراء والمعراج', k: 'obs', x: 1, s: 'tndKw27' },
    { date: '2027-03-10', g: 'eg', n: 'عيد الفطر المبارك', k: 'off', x: 1, s: 'tndEg27' },
    { date: '2027-05-02', g: 'eg', n: 'عيد القيامة القبطي', k: 'obs', s: 'tndEg27' },
    { date: '2027-05-03', g: 'eg', n: 'شم النسيم', k: 'off', s: 'tndEg27' },
    { date: '2027-05-16', g: 'eg', n: 'وقفة عرفة', k: 'off', x: 1, s: 'tndEg27' },
    { date: '2027-05-17', g: 'eg', n: 'عيد الأضحى المبارك', k: 'off', x: 1, s: 'tndEg27' },
    { date: '2027-06-07', g: 'eg', n: 'رأس السنة الهجرية', k: 'off', x: 1, s: 'tndEg27' },
    { date: '2027-06-16', g: 'eg', n: 'عاشوراء', k: 'obs', x: 1, s: 'tndEg27' },
    { date: '2027-08-15', g: 'eg', n: 'المولد النبوي الشريف', k: 'off', x: 1, s: 'tndEg27' },
    { date: '2027-08-15', g: 'eg', n: 'عيد وفاء النيل', k: 'obs', s: 'cairo' },

    /* ——— الخليج ٢٠٢٧ ——— */
    { date: '2027-01-01', g: 'gulf', c: 'الإمارات والكويت والبحرين', n: 'رأس السنة الميلادية', k: 'off', s: 'tndAe27' },
    { date: '2027-01-06', g: 'gulf', c: 'الكويت وعمان', n: 'الإسراء والمعراج', k: 'off', x: 1, s: 'tndKw27' },
    { date: '2027-01-11', g: 'gulf', c: 'عمان', n: 'يوم تولّي السلطان مقاليد الحكم', k: 'off', s: 'omDecree' },
    { date: '2027-02-09', g: 'gulf', c: 'قطر', n: 'اليوم الرياضي', k: 'off', s: 'tndQa27' },
    { date: '2027-02-22', g: 'gulf', c: 'السعودية', n: 'يوم التأسيس', k: 'off', s: 'tndSa27' },
    { date: '2027-02-25', g: 'gulf', c: 'الكويت', n: 'العيد الوطني', k: 'off', s: 'tndKw27' },
    { date: '2027-02-26', g: 'gulf', c: 'الكويت', n: 'عيد التحرير', k: 'off', s: 'tndKw27' },
    { date: '2027-03-10', g: 'gulf', c: 'الخليج', n: 'عيد الفطر المبارك', k: 'off', x: 1, s: 'tndSa27' },
    { date: '2027-03-11', g: 'gulf', c: 'السعودية', n: 'يوم العلم', k: 'obs', s: 'tndSa27' },
    { date: '2027-05-01', g: 'gulf', c: 'البحرين', n: 'عيد العمال', k: 'off', s: 'tndBh27' },
    { date: '2027-05-17', g: 'gulf', c: 'الخليج', n: 'عيد الأضحى المبارك', k: 'off', x: 1, s: 'tndSa27', note: 'السعودية بتبدأ ١٦ مايو، وباقي دول الخليج ١٧ مايو (متوقع)' },
    { date: '2027-06-06', g: 'gulf', c: 'الخليج', n: 'رأس السنة الهجرية', k: 'off', x: 1, s: 'tndSa27' },
    { date: '2027-06-15', g: 'gulf', c: 'البحرين', n: 'عاشوراء', k: 'off', x: 1, s: 'tndBh27' },
    { date: '2027-08-15', g: 'gulf', c: 'الخليج', n: 'المولد النبوي الشريف', k: 'off', x: 1, s: 'tndSa27' },
    { date: '2027-09-23', g: 'gulf', c: 'السعودية', n: 'اليوم الوطني', k: 'off', s: 'tndSa27' },
    { date: '2027-11-20', g: 'gulf', c: 'عمان', n: 'العيد الوطني (٢٠–٢١ نوفمبر)', k: 'off', s: 'omDecree' },
    { date: '2027-11-30', g: 'gulf', c: 'الإمارات', n: 'يوم الشهيد', k: 'off', s: 'tndAe27' },
    { date: '2027-12-02', g: 'gulf', c: 'الإمارات', n: 'العيد الوطني (٢–٣ ديسمبر)', k: 'off', s: 'uaeGov' },
    { date: '2027-12-16', g: 'gulf', c: 'البحرين', n: 'العيد الوطني (١٦–١٧ ديسمبر)', k: 'off', s: 'tndBh27' },
    { date: '2027-12-18', g: 'gulf', c: 'قطر', n: 'العيد الوطني', k: 'off', s: 'tndQa27' },
    { date: '2027-12-26', g: 'gulf', c: 'الكويت وعمان', n: 'الإسراء والمعراج', k: 'off', x: 1, s: 'tndKw27' }
  ];

  var FROM = '2026-12-22';        /* أول يوم في الكلندر لسنة ٢٠٢٦ */
  var YEARS = [2026, 2027];

  function iso(y, m, d) {
    return y + '-' + (m < 10 ? '0' + m : m) + '-' + (d < 10 ? '0' + d : d);
  }

  var out = [];
  FIXED.forEach(function (e) {
    YEARS.forEach(function (y) {
      var key = iso(y, e.m, e.d);
      if (key < FROM) return;
      out.push({ date: key, g: e.g, c: e.c || '', n: e.n, k: e.k, x: !!e.x, s: e.s, note: e.note || '' });
    });
  });
  DATED.forEach(function (e) {
    if (e.date < FROM) return;
    out.push({ date: e.date, g: e.g, c: e.c || '', n: e.n, k: e.k, x: !!e.x, s: e.s, note: e.note || '' });
  });
  out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

  window.OHANA_SOURCES = SRC;
  window.OHANA_OCCASIONS = out;
})();
