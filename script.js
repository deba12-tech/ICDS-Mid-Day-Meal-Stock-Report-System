// ===================== TRANSLATIONS =====================
const T = {
  bn: {
    appTitle: 'ICDS মিড-ডে মিল মজুদ রিপোর্ট সিস্টেম',
    appSubtitle: 'সমন্বিত শিশু উন্নয়ন পরিষেবা — পশ্চিমবঙ্গ সরকার',
    centerInfo: 'কেন্দ্রের তথ্য',
    workerName: 'কর্মীর নাম', centerName: 'কেন্দ্রের নাম',
    project: 'প্রকল্পের নাম', block: 'ব্লক',
    month: 'মাস', year: 'বছর',
    children: 'শিশুর সংখ্যা', mothers: 'মায়েদের সংখ্যা',
    openingStock: 'মাসের শুরুর মজুদ (কেজি)',
    rice: 'চাল', dal: 'ডাল', sattu: 'সত্তু', oil: 'তেল', salt: 'নুন',
    rates: 'দৈনিক রেশন হার (গ্রাম/জনপ্রতি)',
    ingredient: 'উপাদান', who: 'কে',
    mon:'সোম', tue:'মঙ্গল', wed:'বুধ', thu:'বৃহ', fri:'শুক্র', sat:'শনি',
    children_s: 'শিশু', mothers_s: 'মা',
    oilNote: 'তেল: প্রতিদিন ২ গ্রাম/জন | নুন: প্রতিদিন ২ গ্রাম/জন (রবিবার ও ছুটির দিন বাদে)',
    generate: 'রিপোর্ট তৈরি করুন', pdf: 'PDF সেভ করুন', print: 'প্রিন্ট করুন',
    reportTitle: 'মিড-ডে মিল মজুদ ও বিতরণ রেজিস্টার',
    months: ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'],
    date:'তারিখ', day:'বার', beneficiary:'উপকারভোগী',
    received:'প্রাপ্ত', used:'ব্যবহৃত', balance:'অবশিষ্ট', opening:'প্রারম্ভ',
    sunday:'রবিবার', holiday:'সরকারি ছুটি', rest:'বন্ধ',
    total:'মাসিক মোট', workingDays:'কার্যদিবস',
    mlWorker:'কর্মীর নাম', mlCenter:'কেন্দ্র', mlBlock:'ব্লক', mlProject:'প্রকল্প',
    mlChildren:'শিশু সংখ্যা', mlMothers:'মা সংখ্যা',
    days:['রবি','সোম','মঙ্গল','বুধ','বৃহ','শুক্র','শনি'],
    legend_sun:'🟡 রবিবার', legend_hol:'🔴 সরকারি ছুটি', legend_work:'🟢 কার্যদিবস',
    lbRiceOpen:'চাল — প্রারম্ভিক মজুদ (kg)', lbDalOpen:'ডাল — প্রারম্ভিক মজুদ (kg)',
    lbSattuOpen:'সত্তু — প্রারম্ভিক মজুদ (kg)', lbOilOpen:'তেল — প্রারম্ভিক মজুদ (kg)',
    lbSaltOpen:'নুন — প্রারম্ভিক মজুদ (kg)',
    navCenter:'কেন্দ্রের তথ্য', navStock:'প্রারম্ভিক মজুদ', navRates:'দৈনিক রেশন হার', navHoliday:'ছুটি ও ছুটি', navReport:'রিপোর্ট',
    navAttendance:'দৈনিক উপস্থিতি', dailyAttendance:'দৈনিক উপস্থিতি ব্যবস্থাপনা',
    totalChildren:'মোট শিশু', totalMothers:'মোট মা', avgChildrenDay:'গড় শিশু/দিন', avgMothersDay:'গড় মা/দিন',
    workingDays:'কার্যদিবস', autoFillMode:'অটো-ফিল মোড', fullAttendance:'পূর্ণ উপস্থিতি (ডিফল্ট)', customAttendance:'কাস্টম উপস্থিতি',
    resetToFull:'পূর্ণে রিসেট', exportExcel:'এক্সেল এক্সপোর্ট', monthYearAttendance:'মাস বছর উপস্থিতি',
    clickWorkingDays:'কার্যদিবসে ক্লিক করে উপস্থিতি সম্পাদনা করুন', date:'তারিখ', day:'বার', status:'স্ট্যাটাস',
    childrenPresent:'শিশু উপস্থিত', mothersPresent:'মা উপস্থিত', childrenAbsent:'শিশু অনুপস্থিত', mothersAbsent:'মা অনুপস্থিত',
    working:'কার্যরত', holiday:'ছুটি', sunday:'রবিবার', manual:'ম্যানুয়াল',
  },
  hi: {
    appTitle: 'ICDS मध्याह्न भोजन स्टॉक रिपोर्ट सिस्टम',
    appSubtitle: 'एकीकृत बाल विकास सेवाएं — पश्चिम बंगाल सरकार',
    centerInfo: 'केंद्र की जानकारी',
    workerName: 'कार्यकर्ता का नाम', centerName: 'केंद्र का नाम',
    project: 'परियोजना का नाम', block: 'ब्लॉक',
    month: 'महीना', year: 'वर्ष',
    children: 'बच्चों की संख्या', mothers: 'माताओं की संख्या',
    openingStock: 'माह के प्रारंभ का स्टॉक (किग्रा)',
    rice: 'चावल', dal: 'दाल', sattu: 'सत्तू', oil: 'तेल', salt: 'नमक',
    rates: 'दैनिक राशन दर (ग्राम/व्यक्ति)',
    ingredient: 'सामग्री', who: 'कौन',
    mon:'सोम', tue:'मंगल', wed:'बुध', thu:'गुरु', fri:'शुक्र', sat:'शनि',
    children_s: 'बच्चे', mothers_s: 'माताएं',
    oilNote: 'तेल: प्रतिदिन 2 ग्राम/व्यक्ति | नमक: प्रतिदिन 2 ग्राम/व्यक्ति (रविवार व छुट्टी को छोड़कर)',
    generate: 'रिपोर्ट बनाएं', pdf: 'PDF सेव करें', print: 'प्रिंट करें',
    reportTitle: 'मध्याह्न भोजन स्टॉक एवं वितरण रजिस्टर',
    months: ['जनवरी','फरवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'],
    date:'तारीख', day:'वार', beneficiary:'लाभार्थी',
    received:'प्राप्त', used:'उपयोग', balance:'शेष', opening:'प्रारंभ',
    sunday:'रविवार', holiday:'सरकारी छुट्टी', rest:'बंद',
    total:'मासिक कुल', workingDays:'कार्यदिवस',
    mlWorker:'कार्यकर्ता', mlCenter:'केंद्र', mlBlock:'ब्लॉक', mlProject:'परियोजना',
    mlChildren:'बच्चे', mlMothers:'माताएं',
    days:['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'],
    legend_sun:'🟡 रविवार', legend_hol:'🔴 सरकारी छुट्टी', legend_work:'🟢 कार्यदिवस',
    lbRiceOpen:'चावल — प्रारंभिक स्टॉक (kg)', lbDalOpen:'दाल — प्रारंभिक स्टॉक (kg)',
    lbSattuOpen:'सत्तू — प्रारंभिक स्टॉक (kg)', lbOilOpen:'तेल — प्रारंभिक स्टॉक (kg)',
    lbSaltOpen:'नमक — प्रारंभिक स्टॉक (kg)',
    navCenter:'केंद्र जानकारी', navStock:'प्रारंभिक स्टॉक', navRates:'दैनिक दरें', navHoliday:'छुट्टी और अवकाश', navReport:'रिपोर्ट',
    navAttendance:'दैनिक उपस्थिति', dailyAttendance:'दैनिक उपस्थिति प्रबंधन',
    totalChildren:'कुल बच्चे', totalMothers:'कुल माताएं', avgChildrenDay:'औसत बच्चे/दिन', avgMothersDay:'औसत माताएं/दिन',
    workingDays:'कार्यदिवस', autoFillMode:'ऑटो-फिल मोड', fullAttendance:'पूर्ण उपस्थिति (डिफ़ॉल्ट)', customAttendance:'कस्टम उपस्थिति',
    resetToFull:'पूर्ण में रीसेट', exportExcel:'एक्सेल एक्सपोर्ट', monthYearAttendance:'माह वर्ष उपस्थिति',
    clickWorkingDays:'कार्यदिवस पर क्लिक करके उपस्थिति संपादित करें', date:'तारीख', day:'वार', status:'स्थिति',
    childrenPresent:'बच्चे उपस्थित', mothersPresent:'माताएं उपस्थित', childrenAbsent:'बच्चे अनुपस्थित', mothersAbsent:'माताएं अनुपस्थित',
    working:'कार्यरत', holiday:'छुट्टी', sunday:'रविवार', manual:'मैनुअल',
  },
  en: {
    appTitle: 'ICDS Mid-Day Meal Stock Report System',
    appSubtitle: 'Integrated Child Development Services — West Bengal Government',
    centerInfo: 'Center Information',
    workerName: 'Worker Name', centerName: 'Center Name',
    project: 'Project Name', block: 'Block',
    month: 'Month', year: 'Year',
    children: 'No. of Children', mothers: 'No. of Mothers',
    openingStock: 'Opening Stock for Month (kg)',
    rice: 'Rice', dal: 'Dal', sattu: 'Sattu', oil: 'Oil', salt: 'Salt',
    rates: 'Daily Ration Rates (grams/person)',
    ingredient: 'Ingredient', who: 'For',
    mon:'Mon', tue:'Tue', wed:'Wed', thu:'Thu', fri:'Fri', sat:'Sat',
    children_s: 'Children', mothers_s: 'Mothers',
    oilNote: 'Oil: 2g/person/day | Salt: 2g/person/day (excluding Sundays & holidays)',
    generate: 'Generate Report', pdf: 'Save PDF', print: 'Print',
    reportTitle: 'Mid-Day Meal Stock & Distribution Register',
    months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    date:'Date', day:'Day', beneficiary:'Beneficiary',
    received:'Received', used:'Used', balance:'Balance', opening:'Opening',
    sunday:'Sunday', holiday:'Public Holiday', rest:'Closed',
    total:'Monthly Total', workingDays:'Working Days',
    mlWorker:'Worker', mlCenter:'Center', mlBlock:'Block', mlProject:'Project',
    mlChildren:'Children', mlMothers:'Mothers',
    days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
    legend_sun:'🟡 Sunday', legend_hol:'🔴 Public Holiday', legend_work:'🟢 Working Day',
    lbRiceOpen:'Rice — Opening Stock (kg)', lbDalOpen:'Dal — Opening Stock (kg)',
    lbSattuOpen:'Sattu — Opening Stock (kg)', lbOilOpen:'Oil — Opening Stock (kg)',
    lbSaltOpen:'Salt — Opening Stock (kg)',
    navCenter:'Center Info', navStock:'Opening Stock', navRates:'Daily Rates', navHoliday:'Holiday & Leave', navReport:'Report',
    navAttendance:'Daily Attendance', dailyAttendance:'Daily Attendance Management',
    totalChildren:'Total Children', totalMothers:'Total Mothers', avgChildrenDay:'Avg Children/Day', avgMothersDay:'Avg Mothers/Day',
    workingDays:'Working Days', autoFillMode:'Auto-fill Mode', fullAttendance:'Full Attendance (Default)', customAttendance:'Custom Attendance',
    resetToFull:'Reset to Full', exportExcel:'Export Excel', monthYearAttendance:'Month Year Attendance',
    clickWorkingDays:'Click working days to edit attendance', date:'Date', day:'Day', status:'Status',
    childrenPresent:'Children Present', mothersPresent:'Mothers Present', childrenAbsent:'Children Absent', mothersAbsent:'Mothers Absent',
    working:'Working', holiday:'Holiday', sunday:'Sunday', manual:'Manual',
  }
};

let lang = 'bn';

// ===================== DYNAMIC HOLIDAY ENGINE =====================
// LocalStorage Database Keys
const DB_RULES = 'icds_holiday_rules';
const DB_HOLIDAYS = 'icds_holidays';
const DB_MANUAL = 'icds_manual_closures';
const DB_ATTENDANCE = 'icds_daily_attendance';

// Initialize DB if empty
function initDB() {
  if (!localStorage.getItem(DB_RULES)) localStorage.setItem(DB_RULES, JSON.stringify({ pattern: 'sun' }));
  if (!localStorage.getItem(DB_HOLIDAYS)) localStorage.setItem(DB_HOLIDAYS, JSON.stringify([]));
  if (!localStorage.getItem(DB_MANUAL)) localStorage.setItem(DB_MANUAL, JSON.stringify([]));
  if (!localStorage.getItem(DB_ATTENDANCE)) localStorage.setItem(DB_ATTENDANCE, JSON.stringify({}));
}
initDB();

// Getters
function getRules() { return JSON.parse(localStorage.getItem(DB_RULES)); }
function getHolidays() { return JSON.parse(localStorage.getItem(DB_HOLIDAYS)); }
function getManuals() { return JSON.parse(localStorage.getItem(DB_MANUAL)); }
function getAttendance() { return JSON.parse(localStorage.getItem(DB_ATTENDANCE)); }

// Format date to YYYY-MM-DD local
function formatDateLocal(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Check Weekly Off
function isWeeklyOff(dateObj) {
  const dow = dateObj.getDay();
  const rules = getRules();
  if (rules.pattern === 'sun' && dow === 0) return true;
  if (rules.pattern === 'sat_sun' && (dow === 0 || dow === 6)) return true;
  return false;
}

// Check if a date is off (Returns object with info)
function checkDateStatus(dateObj) {
  const ds = formatDateLocal(dateObj);
  const weekly = isWeeklyOff(dateObj);
  
  const holidays = getHolidays();
  const hMatch = holidays.find(h => h.date === ds || (h.recurring && h.date.substring(5) === ds.substring(5)));
  
  const manuals = getManuals();
  const mMatch = manuals.find(m => m.date === ds);
  
  if (mMatch) {
    return { isOff: true, type: 'manual', isDuplicate: weekly || hMatch, name: mMatch.reason, obj: mMatch };
  }
  if (hMatch) {
    return { isOff: true, type: 'holiday', isDuplicate: weekly, name: hMatch.name, obj: hMatch };
  }
  if (weekly) {
    return { isOff: true, type: 'sunday', isDuplicate: false, name: 'Weekly Off' };
  }
  
  return { isOff: false, type: 'working', isDuplicate: false, name: '' };
}

// Compatibility for existing code
function isHoliday(dateObj) {
  const status = checkDateStatus(dateObj);
  return status.isOff;
}

// Global state for modal
let currentModalDate = null;
let currentModalEditObj = null;

function renderCalendar() {
  const year = parseInt(document.getElementById('selYear').value);
  const month = parseInt(document.getElementById('selMonth').value);
  const grid = document.getElementById('calendarDays');
  
  document.getElementById('cal-month-year-title').textContent = `${T[lang].months[month]} ${year}`;
  
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  let html = '';
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-cell cal-empty"></div>`;
  }
  
  let stats = { total: daysInMonth, weekly: 0, govt: 0, manual: 0, dup: 0, actualOff: 0 };
  
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const status = checkDateStatus(dateObj);
    const ds = formatDateLocal(dateObj);
    
    let cls = 'cal-working';
    if (status.type === 'sunday') { cls = 'cal-sunday'; stats.weekly++; }
    else if (status.type === 'holiday') { 
      cls = status.isDuplicate ? 'cal-duplicate' : 'cal-holiday'; 
      stats.govt++; 
      if(status.isDuplicate) stats.dup++;
    }
    else if (status.type === 'manual') { 
      cls = status.isDuplicate ? 'cal-duplicate' : 'cal-manual'; 
      stats.manual++;
      if(status.isDuplicate) stats.dup++;
    }

    html += `<div class="cal-cell ${cls}" onclick="openModal('${ds}')" title="${status.name}">${d}</div>`;
  }
  
  grid.innerHTML = html;
  
  stats.actualOff = stats.weekly + stats.govt + stats.manual - stats.dup;
  const workingDays = stats.total - stats.actualOff;
  
  document.getElementById('stat-total-days').textContent = stats.total;
  document.getElementById('stat-weekly-offs').textContent = stats.weekly;
  document.getElementById('stat-govt-holidays').textContent = stats.govt;
  document.getElementById('stat-manual-leaves').textContent = stats.manual;
  document.getElementById('stat-working-days').textContent = workingDays;
  
  document.getElementById('selWeeklyOff').value = getRules().pattern;
}

function updateHolidayEngine() {
  const pattern = document.getElementById('selWeeklyOff').value;
  localStorage.setItem(DB_RULES, JSON.stringify({ pattern }));
  renderCalendar();
  showToast('Holiday rules updated');
}

function openModal(dateStr) {
  currentModalDate = dateStr;
  document.getElementById('modalDate').value = dateStr;
  
  const dateObj = new Date(dateStr);
  const status = checkDateStatus(dateObj);
  
  currentModalEditObj = null;
  document.getElementById('btnDeleteHoliday').style.display = 'none';
  
  if (status.type === 'holiday' || status.type === 'manual') {
    currentModalEditObj = status.obj;
    document.getElementById('modalType').value = status.type === 'holiday' ? 'govt' : 'manual';
    document.getElementById('btnDeleteHoliday').style.display = 'block';
    
    if(status.type === 'holiday') {
      document.getElementById('modalGovtName').value = status.obj.name;
      document.getElementById('modalGovtCategory').value = status.obj.category;
    } else {
      document.getElementById('modalManualReason').value = status.obj.reason;
      document.getElementById('modalManualNotes').value = status.obj.notes;
    }
  } else {
    document.getElementById('modalType').value = 'govt';
    document.getElementById('modalGovtName').value = '';
    document.getElementById('modalManualReason').value = '';
    document.getElementById('modalManualNotes').value = '';
  }
  
  toggleModalFields();
  document.getElementById('holidayModal').classList.add('active');
}

function closeModal() {
  document.getElementById('holidayModal').classList.remove('active');
}

function toggleModalFields() {
  const type = document.getElementById('modalType').value;
  document.getElementById('modalGovtFields').style.display = type === 'govt' ? 'block' : 'none';
  document.getElementById('modalManualFields').style.display = type === 'manual' ? 'block' : 'none';
}

function saveHoliday() {
  const type = document.getElementById('modalType').value;
  
  if (type === 'govt') {
    let holidays = getHolidays();
    if(currentModalEditObj && currentModalEditObj.id) {
      holidays = holidays.filter(h => h.id !== currentModalEditObj.id);
    }
    const name = document.getElementById('modalGovtName').value;
    if(!name) return alert('Enter holiday name');
    holidays.push({
      id: Date.now(),
      date: currentModalDate,
      name: name,
      category: document.getElementById('modalGovtCategory').value,
      recurring: false
    });
    localStorage.setItem(DB_HOLIDAYS, JSON.stringify(holidays));
  } else {
    let manuals = getManuals();
    if(currentModalEditObj && currentModalEditObj.id) {
      manuals = manuals.filter(m => m.id !== currentModalEditObj.id);
    }
    const reason = document.getElementById('modalManualReason').value;
    if(!reason) return alert('Enter reason');
    manuals.push({
      id: Date.now(),
      date: currentModalDate,
      reason: reason,
      notes: document.getElementById('modalManualNotes').value,
      type: 'full'
    });
    localStorage.setItem(DB_MANUAL, JSON.stringify(manuals));
  }
  
  closeModal();
  renderCalendar();
  showToast('Saved successfully');
}

function deleteHoliday() {
  if(!currentModalEditObj) return;
  const type = document.getElementById('modalType').value;
  if(type === 'govt') {
    let list = getHolidays().filter(x => x.id !== currentModalEditObj.id);
    localStorage.setItem(DB_HOLIDAYS, JSON.stringify(list));
  } else {
    let list = getManuals().filter(x => x.id !== currentModalEditObj.id);
    localStorage.setItem(DB_MANUAL, JSON.stringify(list));
  }
  closeModal();
  renderCalendar();
  showToast('Deleted');
}

function loadWBPreset() {
  if(!confirm('This will add West Bengal 2025/2026 default holidays. Proceed?')) return;
  
  const presetHolidays = [
    { name: 'New Year', date: '2025-01-01', cat: 'National' },
    { name: 'Makar Sankranti', date: '2025-01-14', cat: 'Festival' },
    { name: 'Netaji Birthday', date: '2025-01-23', cat: 'National' },
    { name: 'Republic Day', date: '2025-01-26', cat: 'National' },
    { name: 'Shivaratri', date: '2025-02-26', cat: 'Festival' },
    { name: 'Doljatra', date: '2025-03-14', cat: 'Festival' },
    { name: 'Eid al-Fitr', date: '2025-03-31', cat: 'Festival' },
    { name: 'Bengali New Year', date: '2025-04-15', cat: 'State' },
    { name: 'Independence Day', date: '2025-08-15', cat: 'National' },
    { name: 'Durga Puja', date: '2025-10-02', cat: 'Festival' },
    { name: 'Durga Puja', date: '2025-10-03', cat: 'Festival' },
    { name: 'Christmas', date: '2025-12-25', cat: 'National' },
    { name: 'New Year', date: '2026-01-01', cat: 'National' },
    { name: 'Netaji Birthday', date: '2026-01-23', cat: 'National' },
    { name: 'Republic Day', date: '2026-01-26', cat: 'National' },
    { name: 'Saraswati Puja', date: '2026-01-24', cat: 'Festival' },
    { name: 'Independence Day', date: '2026-08-15', cat: 'National' },
    { name: 'Durga Puja', date: '2026-10-19', cat: 'Festival' },
    { name: 'Durga Puja', date: '2026-10-20', cat: 'Festival' },
    { name: 'Christmas', date: '2026-12-25', cat: 'National' }
  ];
  
  let holidays = getHolidays();
  presetHolidays.forEach(h => {
    if(!holidays.find(ex => ex.date === h.date)) {
      holidays.push({ id: Math.random(), date: h.date, name: h.name, category: h.cat, recurring: false });
    }
  });
  localStorage.setItem(DB_HOLIDAYS, JSON.stringify(holidays));
  localStorage.setItem(DB_RULES, JSON.stringify({ pattern: 'sun' }));
  
  renderCalendar();
  showToast('WB Preset Loaded');
}

function exportHolidays() {
  if(!window.XLSX) return alert('Excel library loading, please wait.');
  const wb = XLSX.utils.book_new();
  const hols = getHolidays().map(h => ({ Date: h.date, Name: h.name, Category: h.category, Type: 'Government' }));
  const mans = getManuals().map(m => ({ Date: m.date, Name: m.reason, Category: m.notes, Type: 'Manual Closure' }));
  
  const ws = XLSX.utils.json_to_sheet([...hols, ...mans].sort((a,b) => a.Date.localeCompare(b.Date)));
  XLSX.utils.book_append_sheet(wb, ws, "Holidays_Leaves");
  XLSX.writeFile(wb, "ICDS_Holidays.xlsx");
}

function importHolidays(e) {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const wb = XLSX.read(data, {type: 'array'});
      const json = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
      
      let holidays = getHolidays();
      let manuals = getManuals();
      
      json.forEach(row => {
        if(row.Date && row.Name) {
          let dStr = row.Date;
          if(typeof row.Date === 'number') {
            const dateObj = new Date(Math.round((row.Date - 25569)*86400*1000));
            dStr = formatDateLocal(dateObj);
          }
          if(row.Type === 'Manual Closure') {
            if(!manuals.find(x=>x.date===dStr)) manuals.push({id: Math.random(), date: dStr, reason: row.Name, notes: row.Category});
          } else {
            if(!holidays.find(x=>x.date===dStr)) holidays.push({id: Math.random(), date: dStr, name: row.Name, category: row.Category});
          }
        }
      });
      localStorage.setItem(DB_HOLIDAYS, JSON.stringify(holidays));
      localStorage.setItem(DB_MANUAL, JSON.stringify(manuals));
      renderCalendar();
      showToast('Import successful');
    } catch(err) {
      alert('Error parsing file: ' + err.message);
    }
  };
  reader.readAsArrayBuffer(file);
}

// ===================== ATTENDANCE MANAGEMENT =====================

function getAttendanceKey() {
  const year = parseInt(document.getElementById('selYear').value);
  const month = parseInt(document.getElementById('selMonth').value);
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

function getCurrentAttendance() {
  const attendance = getAttendance();
  const key = getAttendanceKey();
  return attendance[key] || {};
}

function saveCurrentAttendance(att) {
  const attendance = getAttendance();
  const key = getAttendanceKey();
  attendance[key] = att;
  localStorage.setItem(DB_ATTENDANCE, JSON.stringify(attendance));
}

function getDateAttendance(dateStr) {
  const currentAtt = getCurrentAttendance();
  return currentAtt[dateStr] || { children: 0, mothers: 0 };
}

function setDateAttendance(dateStr, children, mothers) {
  const currentAtt = getCurrentAttendance();
  currentAtt[dateStr] = { children: parseInt(children) || 0, mothers: parseInt(mothers) || 0 };
  saveCurrentAttendance(currentAtt);
  renderAttendanceTable();
  updateAttendanceStats();
}

function autoFillAttendance() {
  const year = parseInt(document.getElementById('selYear').value);
  const month = parseInt(document.getElementById('selMonth').value);
  const children = parseInt(document.getElementById('numChildren').value);
  const mothers = parseInt(document.getElementById('numMothers').value);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  const currentAtt = {};
  
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const status = checkDateStatus(dateObj);
    const dateStr = formatDateLocal(dateObj);
    
    if (!status.isOff) {
      currentAtt[dateStr] = { children: children, mothers: mothers };
    } else {
      currentAtt[dateStr] = { children: 0, mothers: 0 };
    }
  }
  
  saveCurrentAttendance(currentAtt);
  renderAttendanceTable();
  updateAttendanceStats();
}

function resetAttendance() {
  if (confirm('Reset all attendance to full for working days?')) {
    autoFillAttendance();
    showToast('Attendance reset to full');
  }
}

function updateAutoFill() {
  const mode = document.getElementById('selAutoFill').value;
  if (mode === 'full') {
    autoFillAttendance();
  }
}

function renderAttendanceTable() {
  const t = T[lang];
  const year = parseInt(document.getElementById('selYear').value);
  const month = parseInt(document.getElementById('selMonth').value);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const tbody = document.getElementById('attendanceTableBody');
  let currentAtt = getCurrentAttendance();
  
  if (Object.keys(currentAtt).length === 0) {
    autoFillAttendance();
    currentAtt = getCurrentAttendance();
  }
  
  document.getElementById('att-month-year-title').textContent = `${t.months[month]} ${year} ${t.monthYearAttendance}`;
  
  let rows = '';
  
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dow = dateObj.getDay();
    const status = checkDateStatus(dateObj);
    const dateStr = formatDateLocal(dateObj);
    const dayName = t.days[dow];
    const att = currentAtt[dateStr] || { children: 0, mothers: 0 };
    
    let statusBadge = '';
    let rowClass = '';
    let inputDisabled = '';
    
    if (status.type === 'sunday') {
      statusBadge = `<span class="sunday-badge">${t.sunday}</span>`;
      rowClass = 'sunday';
      inputDisabled = 'disabled';
    } else if (status.type === 'holiday') {
      statusBadge = `<span class="holiday-badge">${t.holiday}</span>`;
      rowClass = 'holiday';
      inputDisabled = 'disabled';
    } else if (status.type === 'manual') {
      statusBadge = `<span class="manual-badge">${t.manual}</span>`;
      rowClass = 'manual';
      inputDisabled = 'disabled';
    } else {
      statusBadge = `<span class="status-badge">${t.working}</span>`;
      rowClass = 'working';
    }
    
    const totalChildren = parseInt(document.getElementById('numChildren').value) || 0;
    const totalMothers = parseInt(document.getElementById('numMothers').value) || 0;
    const childrenAbsent = totalChildren - att.children;
    const mothersAbsent = totalMothers - att.mothers;
    
    rows += `<tr class="${rowClass}">
      <td>${d}</td>
      <td>${dayName}</td>
      <td>${statusBadge}</td>
      <td><input type="number" min="0" max="${totalChildren}" value="${att.children}" ${inputDisabled} onchange="setDateAttendance('${dateStr}', this.value, ${att.mothers})"></td>
      <td><input type="number" min="0" max="${totalMothers}" value="${att.mothers}" ${inputDisabled} onchange="setDateAttendance('${dateStr}', ${att.children}, this.value)"></td>
      <td>${childrenAbsent}</td>
      <td>${mothersAbsent}</td>
    </tr>`;
  }
  
  tbody.innerHTML = rows;
}

function updateAttendanceStats() {
  const currentAtt = getCurrentAttendance();
  const totalChildren = parseInt(document.getElementById('numChildren').value) || 0;
  const totalMothers = parseInt(document.getElementById('numMothers').value) || 0;
  
  let totalChildrenPresent = 0;
  let totalMothersPresent = 0;
  let workingDays = 0;
  
  Object.values(currentAtt).forEach(att => {
    if (att.children > 0 || att.mothers > 0) {
      totalChildrenPresent += att.children;
      totalMothersPresent += att.mothers;
      workingDays++;
    }
  });
  
  const avgChildren = workingDays > 0 ? Math.round(totalChildrenPresent / workingDays) : 0;
  const avgMothers = workingDays > 0 ? Math.round(totalMothersPresent / workingDays) : 0;
  
  document.getElementById('att-total-children').textContent = totalChildren;
  document.getElementById('att-total-mothers').textContent = totalMothers;
  document.getElementById('att-avg-children').textContent = avgChildren;
  document.getElementById('att-avg-mothers').textContent = avgMothers;
  document.getElementById('att-working-days').textContent = workingDays;
}

function exportAttendance() {
  if(!window.XLSX) return alert('Excel library loading, please wait.');
  const t = T[lang];
  const year = parseInt(document.getElementById('selYear').value);
  const month = parseInt(document.getElementById('selMonth').value);
  const currentAtt = getCurrentAttendance();
  const totalChildren = parseInt(document.getElementById('numChildren').value) || 0;
  const totalMothers = parseInt(document.getElementById('numMothers').value) || 0;
  
  const data = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const status = checkDateStatus(dateObj);
    const dateStr = formatDateLocal(dateObj);
    const att = currentAtt[dateStr] || { children: 0, mothers: 0 };
    
    data.push({
      Date: d,
      Day: t.days[dateObj.getDay()],
      Status: status.type,
      'Children Present': att.children,
      'Mothers Present': att.mothers,
      'Children Absent': totalChildren - att.children,
      'Mothers Absent': totalMothers - att.mothers
    });
  }
  
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Attendance");
  XLSX.writeFile(wb, `ICDS_Attendance_${t.months[month]}_${year}.xlsx`);
}

// ===================== RATE TABLES =====================
const RATES_DEFAULT = {
  rice:   { children: [50,75,50,75,50,75], mothers: [110,75,110,75,110,75] },
  dal:    { children: [0,30,0,30,0,30],   mothers: [0,30,0,30,0,30] },
  sattu:  { children: [35,0,35,0,35,0],   mothers: [0,0,0,0,0,0] },
};
const OIL_RATE = 2;
const SALT_RATE = 2;

let rates = JSON.parse(JSON.stringify(RATES_DEFAULT));

function buildRateTable() {
  const t = T[lang];
  const tbody = document.getElementById('rateTableBody');
  const rows = [
    { key:'rice', label: t.rice },
    { key:'dal',  label: t.dal  },
    { key:'sattu',label: t.sattu},
  ];
  const groups = [
    { sub:'children', label: t.children_s },
    { sub:'mothers',  label: t.mothers_s  },
  ];
  let html = '';
  rows.forEach(r => {
    groups.forEach(g => {
      html += `<tr>
        <td><b>${r.label}</b></td>
        <td>${g.label}</td>`;
      for(let i=0;i<6;i++) {
        html += `<td><input type="number" min="0" value="${rates[r.key][g.sub][i]}"
          onchange="rates['${r.key}']['${g.sub}'][${i}]=+this.value"></td>`;
      }
      html += '</tr>';
    });
  });
  tbody.innerHTML = html;
}

// ===================== LANGUAGE SWITCH =====================
function setLang(l) {
  lang = l;
  ['bn','hi','en'].forEach(x => document.getElementById('btn-'+x).classList.toggle('active', x===l));
  const t = T[l];
  document.getElementById('app-title').textContent = t.appTitle;
  document.getElementById('app-subtitle').textContent = t.appSubtitle;
  document.getElementById('lbl-center-info').textContent = t.centerInfo;
  document.getElementById('lbl-worker-name').textContent = t.workerName;
  document.getElementById('lbl-center-name').textContent = t.centerName;
  document.getElementById('lbl-project').textContent = t.project;
  document.getElementById('lbl-block').textContent = t.block;
  document.getElementById('lbl-month').textContent = t.month;
  document.getElementById('lbl-year').textContent = t.year;
  document.getElementById('lbl-children').textContent = t.children;
  document.getElementById('lbl-mothers').textContent = t.mothers;
  document.getElementById('lbl-opening-stock').textContent = t.openingStock;
  document.getElementById('lbl-rice-open').textContent = t.lbRiceOpen;
  document.getElementById('lbl-dal-open').textContent = t.lbDalOpen;
  document.getElementById('lbl-sattu-open').textContent = t.lbSattuOpen;
  document.getElementById('lbl-oil-open').textContent = t.lbOilOpen;
  document.getElementById('lbl-salt-open').textContent = t.lbSaltOpen;
  document.getElementById('lbl-rates').textContent = t.rates;
  document.getElementById('th-ingredient').textContent = t.ingredient;
  document.getElementById('th-who').textContent = t.who;
  document.getElementById('th-mon').textContent = t.mon;
  document.getElementById('th-tue').textContent = t.tue;
  document.getElementById('th-wed').textContent = t.wed;
  document.getElementById('th-thu').textContent = t.thu;
  document.getElementById('th-fri').textContent = t.fri;
  document.getElementById('th-sat').textContent = t.sat;
  document.getElementById('lbl-oil-note').textContent = t.oilNote;
  document.getElementById('btn-generate').textContent = t.generate;
  document.getElementById('btn-pdf').textContent = t.pdf;
  document.getElementById('btn-print').textContent = t.print;
  
  if(document.getElementById('nav-center')) document.getElementById('nav-center').textContent = t.navCenter;
  if(document.getElementById('nav-stock')) document.getElementById('nav-stock').textContent = t.navStock;
  if(document.getElementById('nav-rates')) document.getElementById('nav-rates').textContent = t.navRates;
  if(document.getElementById('nav-attendance')) document.getElementById('nav-attendance').textContent = t.navAttendance;
  if(document.getElementById('nav-holiday')) document.getElementById('nav-holiday').textContent = t.navHoliday;
  if(document.getElementById('nav-report')) document.getElementById('nav-report').textContent = t.navReport;

  if(document.getElementById('lbl-daily-attendance')) document.getElementById('lbl-daily-attendance').textContent = t.dailyAttendance;
  if(document.getElementById('att-month-year-title')) document.getElementById('att-month-year-title').textContent = `${t.months[parseInt(document.getElementById('selMonth').value)]} ${document.getElementById('selYear').value} ${t.monthYearAttendance}`;
  
  if(document.getElementById('att-th-date')) document.getElementById('att-th-date').textContent = t.date;
  if(document.getElementById('att-th-day')) document.getElementById('att-th-day').textContent = t.day;
  if(document.getElementById('att-th-status')) document.getElementById('att-th-status').textContent = t.status;
  if(document.getElementById('att-th-children-present')) document.getElementById('att-th-children-present').textContent = t.childrenPresent;
  if(document.getElementById('att-th-mothers-present')) document.getElementById('att-th-mothers-present').textContent = t.mothersPresent;
  if(document.getElementById('att-th-children-absent')) document.getElementById('att-th-children-absent').textContent = t.childrenAbsent;
  if(document.getElementById('att-th-mothers-absent')) document.getElementById('att-th-mothers-absent').textContent = t.mothersAbsent;

  const sel = document.getElementById('selMonth');
  const cur = sel.value;
  sel.innerHTML = t.months.map((m,i)=>`<option value="${i}">${m}</option>`).join('');
  sel.value = cur;
  document.getElementById('legendRow').innerHTML =
    `<span>${t.legend_sun}</span><span>${t.legend_hol}</span><span>${t.legend_work}</span>`;
  buildRateTable();
  renderAttendanceTable();
  updateAttendanceStats();
}

// ===================== REPORT GENERATION =====================
function generateReport() {
  const t = T[lang];
  const month = +document.getElementById('selMonth').value;
  const year = +document.getElementById('selYear').value;
  const children = +document.getElementById('numChildren').value;
  const mothers = +document.getElementById('numMothers').value;
  const total = children + mothers;

  let stock = {
    rice:  +document.getElementById('openRice').value * 1000,
    dal:   +document.getElementById('openDal').value * 1000,
    sattu: +document.getElementById('openSattu').value * 1000,
    oil:   +document.getElementById('openOil').value * 1000,
    salt:  +document.getElementById('openSalt').value * 1000,
  };

  document.getElementById('reportTitle').textContent = t.reportTitle;
  document.getElementById('reportSubtitle').textContent = t.months[month] + ' ' + year;
  document.getElementById('mv-worker').textContent = document.getElementById('workerName').value;
  document.getElementById('mv-center').textContent = document.getElementById('centerName').value;
  document.getElementById('mv-block').textContent = document.getElementById('blockName').value;
  document.getElementById('mv-project').textContent = document.getElementById('projectName').value;
  document.getElementById('mv-children').textContent = children;
  document.getElementById('mv-mothers').textContent = mothers;
  document.getElementById('ml-worker').textContent = t.mlWorker;
  document.getElementById('ml-center').textContent = t.mlCenter;
  document.getElementById('ml-block').textContent = t.mlBlock;
  document.getElementById('ml-project').textContent = t.mlProject;
  document.getElementById('ml-children').textContent = t.mlChildren;
  document.getElementById('ml-mothers').textContent = t.mlMothers;

  const ingredients = ['rice','dal','sattu','oil','salt'];
  const ingLabels = [t.rice, t.dal, t.sattu, t.oil, t.salt];
  const thead = document.getElementById('ledgerHead');
  thead.innerHTML = `
    <tr>
      <th rowspan="2">${t.date}</th>
      <th rowspan="2">${t.day}</th>
      <th rowspan="2">${t.childrenPresent}</th>
      <th rowspan="2">${t.mothersPresent}</th>
      <th rowspan="2">${t.childrenAbsent}</th>
      <th rowspan="2">${t.mothersAbsent}</th>
      ${ingLabels.map(l=>`<th colspan="3">${l}</th>`).join('')}
    </tr>
    <tr>
      ${ingredients.map(()=>`<th>${t.opening}</th><th>${t.used}</th><th>${t.balance}</th>`).join('')}
    </tr>`;

  const daysInMonth = new Date(year, month+1, 0).getDate();
  const tbody = document.getElementById('ledgerBody');
  let rows = '';
  let totals = { rice:0, dal:0, sattu:0, oil:0, salt:0 };
  let workingDays = 0;

  const attendance = getCurrentAttendance();

  for(let d=1; d<=daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dow = dateObj.getDay();
    
    const status = checkDateStatus(dateObj);
    const isWorking = !status.isOff;
    const dateStr = formatDateLocal(dateObj);
    const att = attendance[dateStr] || { children: 0, mothers: 0 };

    let used = { rice:0, dal:0, sattu:0, oil:0, salt:0 };
    let statusText = '';
    let rowClass = '';

    if(!isWorking) {
      if(status.type === 'sunday') { rowClass = 'sunday'; statusText = t.sunday; }
      else if(status.type === 'holiday') { rowClass = 'holiday'; statusText = t.holiday; }
      else if(status.type === 'manual') { rowClass = 'manual'; statusText = t.rest; }
      else { rowClass = 'holiday'; statusText = t.holiday; }
    } else {
      rowClass = 'working'; workingDays++;
      const ri = dow === 0 ? 5 : dow - 1;
      used.rice  = rates.rice.children[ri]*att.children  + rates.rice.mothers[ri]*att.mothers;
      used.dal   = rates.dal.children[ri]*att.children   + rates.dal.mothers[ri]*att.mothers;
      used.sattu = rates.sattu.children[ri]*att.children + rates.sattu.mothers[ri]*att.mothers;
      used.oil   = OIL_RATE * (att.children + att.mothers);
      used.salt  = SALT_RATE * (att.children + att.mothers);
    }

    let prev = { ...stock };
    if(isWorking) {
      stock.rice  -= used.rice;
      stock.dal   -= used.dal;
      stock.sattu -= used.sattu;
      stock.oil   -= used.oil;
      stock.salt  -= used.salt;
      Object.keys(totals).forEach(k => totals[k] += used[k]);
    }

    const dateStrDisplay = d + '/' + (month+1) + '/' + year;
    const dayName = t.days[dow];

    if(!isWorking) {
      rows += `<tr class="${rowClass}">
        <td>${d}</td>
        <td>${dayName}</td>
        <td colspan="${4+ingredients.length*3}" style="text-align:center">
          <span class="${status.type === 'sunday' ? 'skip-badge' : 'holiday-badge'}">${statusText} - ${status.name}</span>
        </td>
      </tr>`;
    } else {
      rows += `<tr class="${rowClass}">
        <td>${d}</td>
        <td>${dayName}</td>
        <td>${att.children}</td>
        <td>${att.mothers}</td>
        <td>${children - att.children}</td>
        <td>${mothers - att.mothers}</td>
        ${ingredients.map(k=>`
          <td>${prev[k].toLocaleString()}</td>
          <td><b>${used[k].toLocaleString()}</b></td>
          <td style="color:${stock[k]<0?'var(--danger)':'inherit'}">${stock[k].toLocaleString()}</td>
        `).join('')}
      </tr>`;
    }
  }

  rows += `<tr class="total-row">
    <td colspan="6">${t.total} (${workingDays} ${t.workingDays})</td>
    ${ingredients.map(k=>`<td>—</td><td><b>${totals[k].toLocaleString()}</b></td><td>—</td>`).join('')}
  </tr>`;

  tbody.innerHTML = rows;

  document.getElementById('reportOutput').style.display = 'block';
  document.getElementById('btn-pdf-wrap').style.display = 'inline-flex';
  document.getElementById('btn-print-wrap').style.display = 'inline-flex';
  document.getElementById('nav-report-link').style.display = 'flex';
  
  setTimeout(() => {
    document.getElementById('report-output-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    updateActiveNav();
  }, 100);
}

// ===================== PDF GENERATION =====================
function generatePDF() {
  const { jsPDF } = window.jspdf;
  const t = T[lang];
  const month = +document.getElementById('selMonth').value;
  const year = +document.getElementById('selYear').value;
  const children = +document.getElementById('numChildren').value;
  const mothers = +document.getElementById('numMothers').value;
  const total = children + mothers;

  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a3' });

  doc.setFontSize(16);
  doc.setFont('helvetica','bold');
  doc.text(t.reportTitle, doc.internal.pageSize.getWidth()/2, 16, {align:'center'});
  doc.setFontSize(12);
  doc.setFont('helvetica','normal');
  doc.text(t.months[month] + ' ' + year, doc.internal.pageSize.getWidth()/2, 23, {align:'center'});

  doc.setFontSize(10);
  const meta = [
    [t.mlWorker+': '+document.getElementById('workerName').value,
     t.mlCenter+': '+document.getElementById('centerName').value,
     t.mlBlock+': '+document.getElementById('blockName').value],
    [t.mlProject+': '+document.getElementById('projectName').value,
     t.mlChildren+': '+children,
     t.mlMothers+': '+mothers]
  ];
  meta.forEach((row, ri) => {
    row.forEach((cell, ci) => doc.text(cell, 15 + ci*120, 30+ri*6));
  });

  const ingredients = ['rice','dal','sattu','oil','salt'];
  const ingLabels   = [t.rice, t.dal, t.sattu, t.oil, t.salt];

  const head = [
    [t.date, t.day, t.childrenPresent, t.mothersPresent, t.childrenAbsent, t.mothersAbsent,
     ...ingLabels.flatMap(l=>[l+' '+t.opening, l+' '+t.used, l+' '+t.balance])
    ]
  ];

  let stock = {
    rice:  +document.getElementById('openRice').value * 1000,
    dal:   +document.getElementById('openDal').value * 1000,
    sattu: +document.getElementById('openSattu').value * 1000,
    oil:   +document.getElementById('openOil').value * 1000,
    salt:  +document.getElementById('openSalt').value * 1000,
  };

  const daysInMonth = new Date(year, month+1, 0).getDate();
  const body = [];
  let totals = { rice:0, dal:0, sattu:0, oil:0, salt:0 };
  let workingDays = 0;

  const attendance = getCurrentAttendance();

  for(let d=1; d<=daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dow = dateObj.getDay();
    
    const status = checkDateStatus(dateObj);
    const isWorking = !status.isOff;
    const dayName = t.days[dow];
    const dateStr = formatDateLocal(dateObj);
    const att = attendance[dateStr] || { children: 0, mothers: 0 };

    if(!isWorking) {
      let statusText = status.type === 'sunday' ? t.sunday : (status.type === 'manual' ? t.rest : t.holiday);
      statusText += status.name ? ` - ${status.name}` : '';
      body.push([d, dayName, '—', '—', '—', '—', ...Array(ingredients.length*3).fill('—')]);
    } else {
      workingDays++;
      const ri = dow === 0 ? 5 : dow - 1;
      let used = {
        rice:  rates.rice.children[ri]*att.children  + rates.rice.mothers[ri]*att.mothers,
        dal:   rates.dal.children[ri]*att.children   + rates.dal.mothers[ri]*att.mothers,
        sattu: rates.sattu.children[ri]*att.children + rates.sattu.mothers[ri]*att.mothers,
        oil:   OIL_RATE * (att.children + att.mothers),
        salt:  SALT_RATE * (att.children + att.mothers),
      };
      let prev = { ...stock };
      Object.keys(stock).forEach(k => { stock[k] -= used[k]; totals[k] += used[k]; });
      body.push([
        d, dayName, att.children, att.mothers, children - att.children, mothers - att.mothers,
        ...ingredients.flatMap(k=>[prev[k], used[k], stock[k]])
      ]);
    }
  }
  body.push([t.total+' ('+workingDays+')', '', '—', '—', '—', '—', ...ingredients.flatMap(k=>['—', totals[k], '—'])]);

  doc.autoTable({
    startY: 44,
    head: head,
    body: body,
    styles: { fontSize: 7, cellPadding: 1.5, halign: 'center' },
    headStyles: { fillColor: [30,64,175], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248,250,252] },
    didParseCell(data) {
      const row = data.row.raw;
      if(data.section==='body' && typeof row[2]==='string' && row[2].includes(t.sunday))
        data.cell.styles.fillColor = [254,252,232];
      if(data.section==='body' && typeof row[2]==='string' && (row[2].includes(t.holiday) || row[2].includes(t.rest)))
        data.cell.styles.fillColor = [254,242,242];
      if(data.section==='body' && data.row.index===body.length-1)
        data.cell.styles.fillColor = [220,252,231];
    },
    margin: { left: 10, right: 10 }
  });

  doc.save('ICDS_Report_' + t.months[month] + '_' + year + '.pdf');
}

// ===================== INITIALIZATION =====================
setLang('bn');
const now = new Date();
document.getElementById('selMonth').value = now.getMonth();
document.getElementById('selYear').value = now.getFullYear();

// ===================== UI UTILITIES =====================
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 10);
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function handleGenerateReport() {
  const loader = document.getElementById('loaderOverlay');
  loader.classList.add('active');
  
  setTimeout(() => {
    generateReport();
    loader.classList.remove('active');
    showToast(lang === 'en' ? 'Report Generated Successfully' : lang === 'hi' ? 'रिपोर्ट सफलतापूर्वक बनाई गई' : 'রিপোর্ট সফলভাবে তৈরি হয়েছে');
  }, 600);
}

function handleGeneratePDF() {
  const loader = document.getElementById('loaderOverlay');
  loader.classList.add('active');
  
  setTimeout(() => {
    generatePDF();
    loader.classList.remove('active');
    showToast(lang === 'en' ? 'PDF Saved Successfully' : lang === 'hi' ? 'PDF सफलतापूर्वक सेव हो गई' : 'PDF সফলভাবে সেভ হয়েছে');
  }, 800);
}

const sidebar = document.getElementById('sidebar');
document.getElementById('mobileToggle').addEventListener('click', () => {
  sidebar.classList.toggle('open');
  updateSidebarOverlay();
});

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    if(window.innerWidth <= 768) {
      sidebar.classList.remove('open');
      updateSidebarOverlay();
    }
  });
});

const sidebarOverlay = document.createElement('div');
sidebarOverlay.id = 'sidebarOverlay';
sidebarOverlay.style.cssText = `
  position:fixed; top:0; left:0; width:100%; height:100%;
  background:rgba(0,0,0,0.5); z-index:49;
  display:none; backdrop-filter:blur(2px);
`;
document.body.appendChild(sidebarOverlay);
sidebarOverlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  updateSidebarOverlay();
});

function updateSidebarOverlay() {
  if(window.innerWidth <= 768) {
    sidebarOverlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
  } else {
    sidebarOverlay.style.display = 'none';
  }
}

window.addEventListener('resize', () => {
  if(window.innerWidth > 768) {
    sidebar.classList.remove('open');
    sidebarOverlay.style.display = 'none';
  }
});

function updateActiveNav() {
  const sections = ['center-info', 'opening-stock', 'daily-rates', 'daily-attendance', 'holiday-mgmt', 'reportOutput'];
  const navItems = document.querySelectorAll('.nav-item');
  
  let currentSection = sections[0];
  
  for(let id of sections) {
    const element = document.getElementById(id);
    if(element && element.getBoundingClientRect().top <= 100) {
      currentSection = id;
    }
  }
  
  navItems.forEach(item => {
    item.classList.remove('active');
    if(item.getAttribute('href') === '#' + currentSection || 
      (currentSection === 'reportOutput' && item.getAttribute('href') === '#report-output')) {
      item.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveNav);

window.addEventListener('DOMContentLoaded', () => {
  renderCalendar();
  renderAttendanceTable();
  updateAttendanceStats();
  document.getElementById('selMonth').addEventListener('change', () => {
    renderCalendar();
    renderAttendanceTable();
    updateAttendanceStats();
  });
  document.getElementById('selYear').addEventListener('change', () => {
    renderCalendar();
    renderAttendanceTable();
    updateAttendanceStats();
  });
  document.getElementById('numChildren').addEventListener('change', () => {
    renderAttendanceTable();
    updateAttendanceStats();
  });
  document.getElementById('numMothers').addEventListener('change', () => {
    renderAttendanceTable();
    updateAttendanceStats();
  });
});

const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');

function setTheme(isDark) {
  if(isDark) {
    htmlEl.setAttribute('data-theme', 'dark');
    sunIcon.style.display = 'block';
    moonIcon.style.display = 'none';
    localStorage.setItem('theme', 'dark');
  } else {
    htmlEl.removeAttribute('data-theme');
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
    localStorage.setItem('theme', 'light');
  }
}

if(localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  setTheme(true);
}

themeToggle.addEventListener('click', () => {
  const isDark = htmlEl.hasAttribute('data-theme');
  setTheme(!isDark);
});
