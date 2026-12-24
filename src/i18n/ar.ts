import type { Translations } from "../types/i18n";

/**
 * Arabic translations (العربية)
 *
 * RTL language support for Now & Then application.
 */
export const ar: Translations = {
  common: {
    loading: "جار التحميل...",
    close: "إغلاق",
    next: "التالي",
    previous: "السابق",
    reset: "إعادة تعيين",
    help: "مساعدة",
    unknown: "غير معروف",
  },

  header: {
    title: "Then & Now",
  },

  map: {
    switchTo: "التبديل إلى",
    satelliteImagery: "صور الأقمار الصناعية",
  },

  timeline: {
    play: "تشغيل",
    pause: "إيقاف مؤقت",
    playTooltip: "تحريك الخريطة لإظهار أحداث تدمير المواقع بمرور الوقت",
    speed: "السرعة",
    syncMap: "مزامنة الخريطة",
    showUnknownDates: "إظهار التواريخ غير المعروفة",
    showUnknownDatesTooltip: "المواقع بدون تواريخ تدمير تُعرض باستخدام تاريخ المسح بدلاً من ذلك",
    zoomToSite: "التكبير إلى الموقع",
    showMapMarkers: "إظهار علامات الخريطة",
    comparisonMode: "وضع المقارنة",
    previousAriaLabel: "الانتقال إلى حدث التدمير السابق",
    previousTitle: "الانتقال إلى حدث التدمير السابق",
    nextAriaLabel: "الانتقال إلى حدث التدمير التالي",
    nextTitle: "الانتقال إلى حدث التدمير التالي",
    to: "إلى",
    tooltipDefault: "انقر فوق تشغيل لتحريك أحداث التدمير. استخدم مرشح التاريخ للتركيز على فترات زمنية محددة. انقر فوق النقاط لمشاهدة تفاصيل الموقع.",
    tooltipAdvanced:
      "الجدول الزمني للمواقع: كل نقطة تمثل موقعًا تراثيًا واحدًا موضوعًا في تاريخ تدميره.\n" +
      "• النقاط المتراصة في عمود واحد تمثل مواقع دُمّرت في اليوم نفسه، فكلما ارتفع العمود ثقلت حصيلة ذلك اليوم.\n" +
      "• الحلقات المفرغة أسفل المحور تمثل مواقع تذكر المصادر شهر تدميرها دون يومه، وهي موزعة على امتداد ذلك الشهر للدلالة على النطاق لا على تاريخ محدد.\n" +
      "انقر فوق نقطة لتحديد ذلك الموقع على الخرائط وفي قائمة المواقع؛ استخدم السابق/التالي للتنقل بين الأحداث. انتقل إلى تبويب الصور للتنقل بين تواريخ صور الأقمار الصناعية المتاحة بدلاً من ذلك.",
    tooltipImagery: "الجدول الزمني للصور: كل علامة تمثل تاريخًا تتوفر فيه صور في أرشيف الأقمار الصناعية. اسحب المقبض لتغيير الصور المعروضة على الخرائط. انتقل إلى تبويب المواقع لتصفح المواقع التراثية حسب تاريخ تدميرها بدلاً من ذلك.",
    interval: "الفاصل الزمني",
    intervalAsLargeAsPossible: "أكبر ما يمكن",
    intervalAsLargeAsPossibleTooltip:
      "صور ما قبل هي أقدم إصدار متاح — أوسع فارق زمني.",
    intervalAsSmallAsPossible: "أصغر ما يمكن",
    intervalAsSmallAsPossibleTooltip:
      "صور ما قبل هي آخر إصدار يسبق تاريخ التدمير — أضيق فارق زمني.",
    interval1Month: "شهر واحد (٣٠ يومًا)",
    interval1MonthTooltip: "صور ما قبل مؤرخة قبل ٣٠ يومًا من تاريخ التدمير.",
    interval1Year: "سنة واحدة",
    interval1YearTooltip: "صور ما قبل مؤرخة قبل سنة واحدة من تاريخ التدمير.",
    interval5Years: "٥ سنوات",
    interval5YearsTooltip: "صور ما قبل مؤرخة قبل ٥ سنوات من تاريخ التدمير.",
    syncMapVersion: "مزامنة إصدار الخريطة",
    syncMapVersionTooltip:
      "ينتقل تلقائيًا إلى إصدار صور الأقمار الصناعية الأقرب إلى (وبعد) تاريخ تدمير كل موقع",
    beforeImageryDate: "صور ما قبل",
    afterImageryDate: "صور ما بعد",
    manualMapVersion: "نطاق إصدار الخريطة يدويًا",
    manualMapVersionTooltip:
      "يحتفظ بصور الأقمار الصناعية التي اخترتها على شريط التمرير عند النقر على موقع",
    unknownDate: "غير معروف",
    noImageryAvailable: "لا توجد إصدارات صور متاحة",
    separateTimelines: "خطوط زمنية منفصلة",
    separateTimelinesTooltip:
      "عرض شريط الصور والخط الزمني للمواقع فوق بعضهما بدلاً من علامات تبويب",
    tabImagery: "الصور",
    tabSites: "المواقع",
    advancedSettings: "إعدادات متقدمة",
    darkMode: "الوضع الداكن",
    language: "اللغة",
  },

  table: {
    type: "النوع",
    status: "الحالة",
    yearBuilt: "سنة البناء",
    dateDestroyed: "تاريخ التدمير",
    viewDetails: "عرض التفاصيل",
    heritageSites: "المواقع التراثية",
    expandTable: "توسيع الجدول لعرض جميع الأعمدة",
    selectExportFormat: "اختر تنسيق التصدير",
    export: "تصدير",
    siteName: "اسم الموقع",
    destructionDate: "تاريخ التدمير",
    surveyDate: "تاريخ المسح",
    tooltip: "انقر فوق أي صف موقع لعرض معلومات مفصلة. استخدم رؤوس الأعمدة للفرز.",
    tooltipDataPage: "تصفح وتصفية جميع المواقع التراثية. انقر فوق أي صف لعرض معلومات مفصلة. استخدم رؤوس الأعمدة للفرز. قم بتصدير البيانات المفلترة باستخدام زر التصدير أعلاه.",
    showing: "عرض",
    site: "موقع",
    sites: "مواقع",
    description: "الوصف",
    coordinates: "الإحداثيات",
    sources: "المصادر",
    lastUpdated: "آخر تحديث",
  },

  filters: {
    filters: "المرشحات",
    filterActive: "مرشح نشط",
    settings: "الإعدادات",
    sites: "المواقع",
    clear: "مسح",
    clearAll: "مسح الكل",
    searchPlaceholder: "بحث...",
    search: "بحث",
    clearSearch: "مسح البحث",
    openFilters: "فتح قائمة المرشحات",
    hideFilters: "إخفاء",
    showFilters: "إظهار المرشحات",
    switchToSidebar: "التبديل إلى الشريط الجانبي",
    switchToTopBar: "التبديل إلى الشريط العلوي",
    siteType: "نوع الموقع",
    selectTypes: "اختر الأنواع...",
    selectStatus: "اختر الحالة...",
    destructionDate: "نطاق تاريخ التدمير",
    yearBuilt: "نطاق سنة البناء",
    showingCount: "عرض {{filtered}} من {{total}} موقع",
    apply: "تطبيق",
    closeFilters: "إغلاق عوامل التصفية",
    fromDate: "من",
    toDate: "إلى",
    fromYear: "من سنة",
    toYear: "إلى سنة",
  },

  siteTypes: {
    mosque: "مسجد",
    church: "كنيسة",
    archaeological: "موقع أثري",
    museum: "متحف",
    historicBuilding: "مبنى تاريخي",
    hospital: "مستشفى",
    school: "مدرسة / جامعة",
    monument: "نصب تذكاري",
    cemetery: "مقبرة",
    archive: "أرشيف",
  },

  siteStatus: {
    destroyed: "مدمر",
    heavilyDamaged: "متضرر بشدة",
    looted: "منهوب",
    damaged: "متضرر جزئيًا",
    abandoned: "مهجور",
    unknown: "غير مؤكد",
    unharmed: "سليم",
  },

  siteDetail: {
    historicalSignificance: "الأهمية التاريخية",
    sources: "المصادر",
    images: "الصور",
    coordinates: "الإحداثيات",
    coordinatesApproximate: "تقريبية",
    siteType: "نوع الموقع",
    yearBuilt: "سنة البناء",
    status: "الحالة",
    dateDestroyed: "تاريخ التدمير/التلف",
    surveyDate: "تاريخ المسح",
    lastUpdated: "آخر تحديث",
    description: "الوصف",
    whatWasLost: "ما تم فقدانه",
    beforeDestruction: "قبل التدمير",
    afterDestruction: "بعد التدمير",
    seeMore: "شاهد المزيد",
  },

  aria: {
    changeLocation: "تغيير الموقع",
    viewGithub: "عرض الكود المصدري على جيت هاب",
    resizeTable: "تغيير حجم الجدول",
    dragToResizeTable: "اسحب لتغيير حجم الجدول",
  },

  pagination: {
    showingPage: "عرض الصفحة",
    of: "من",
    totalSites: "إجمالي المواقع",
    previous: "السابق",
    next: "التالي",
    goToPage: "الانتقال إلى الصفحة",
  },

  loading: {
    message: "جار التحميل...",
    pleaseWait: "جار تحميل المحتوى، يرجى الانتظار...",
  },

  footer: {
    title: "{location}: Then & Now",
    github: "جيت هاب",
  },

  // Resources section - using English descriptions for now (can be translated later)
};
