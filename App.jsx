import React, { useState, useMemo, useEffect } from 'react';
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  LayoutDashboard, Users, UserCheck, Search, FileText, Printer, 
  AlertCircle, CheckCircle, Clock, XCircle, ChevronRight, Upload, Filter,
  Calendar, ArrowUpRight, RefreshCw, Link as LinkIcon, ExternalLink, X,
  Globe, Type, Minus, Plus, FileQuestion, User, Phone, BookOpen, Book, Ban, Settings, Menu, List, File
} from 'lucide-react';

// --- Configuration ---
const GOOGLE_SHEET_ID = '1XZQm51A5AoIzAbUeJoIhsni4KAInii_Du542GyX-rPI'; 
const CSV_EXPORT_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/export?format=csv`;
const OLD_SYSTEM_URL = 'https://ghhambal.github.io/azizstanReGrade/';

// --- Translations ---
const TRANSLATIONS = {
  th: {
    dashboardTitle: "ระบบติดตามผลการแก้ผลการเรียน",
    dashboardSubtitle: "Real-time Dashboard",
    overview: "ภาพรวม",
    teachers: "ครู/อุสตะฯ", // Changed
    students: "นักเรียน",
    reports: "รายงาน",
    pendingAction: "รอตอบรับ/มอบหมายงาน",
    completed: "มอบหมายสมบูรณ์ (ครบ)",
    incomplete: "มอบหมายไม่สมบูรณ์ (ขาดไฟล์)",
    overdue: "เกินกำหนดส่ง",
    totalTasks: "งานค้างทั้งหมด",
    inProgress: "กำลังดำเนินการ",
    noRight: "หมดสิทธิ์",
    passed: "ผ่านแล้ว",
    searchTeacher: "ค้นหารหัสครู / ชื่อครู...",
    searchStudent: "กรอกรหัสนักเรียน หรือ ชื่อ...",
    oldSystem: "ระบบแก้ค้างเก่า", // Changed
    printReport: "พิมพ์รายงาน",
    teacherRank: "อันดับครูค้างให้งาน",
    studentTracker: "ระบบติดตามงานแก้ค้างเก่า", // Changed
    updateLast: "อัปเดต",
    loading: "กำลังโหลด...",
    connectionError: "เกิดข้อผิดพลาดในการเชื่อมต่อ",
    teacher: "ครูผู้สอน",
    student: "นักเรียน",
    subject: "วิชา",
    status: "สถานะ",
    completeness: "ความสมบูรณ์ของงาน",
    deadline: "วันหมดเขต",
    viewWork: "เปิดดูงาน",
    shortForm: "ใบสั้น",
    fileStatus: "สถานะไฟล์",
    missingWork: "ขาดใบงาน",
    missingForm: "ขาดใบสั้น",
    missingBoth: "ขาดทั้งคู่",
    openWork: "เปิดใบงาน",
    openForm: "เปิดใบสั้น",
    pendingList: "รายชื่อครูที่งานยังไม่สมบูรณ์ (ขาดลิงก์/ใบสั้น)",
    reportTitle: "รายงานติดตามผลการแก้ผลการเรียน",
    reAssignGuidance: "แนะนำ: ระบบตรวจสอบไม่พบไฟล์ กรุณามอบงานซ้ำอีกครั้ง",
    goToSystem: "ไปที่ระบบให้งาน",
    contactTeacher: "กรุณาติดต่อครูผู้สอนด่วน",
    generalSubject: "วิชาสามัญ",
    religiousSubject: "วิชาศาสนา",
    allSubjects: "ทุกหมวดวิชา",
    studentReady: "พร้อมทำ (ครูสั่งแล้ว)",
    studentWaiting: "รอครูสั่งงาน",
    language: "ภาษา",
    textSize: "ขนาดอักษร",
    settings: "ตั้งค่าการแสดงผล",
    close: "ปิด",
    filterTeacher: "กรองชื่อครู...", // New
    reportFormat: "รูปแบบรายงาน", // New
    formatDetail: "แบบละเอียด (แสดงรายวิชา)", // New
    formatSummary: "แบบสรุป (เฉพาะชื่อครู)" // New
  },
  en: {
    dashboardTitle: "Remedial Grade Tracking System",
    dashboardSubtitle: "Real-time Dashboard",
    overview: "Overview",
    teachers: "Teachers/Ustaz",
    students: "Student",
    reports: "Reports",
    pendingAction: "Waiting for Assignment",
    completed: "Fully Assigned",
    incomplete: "Incomplete Assignment",
    overdue: "Overdue",
    totalTasks: "Total Pending Tasks",
    inProgress: "In Progress",
    noRight: "No Right",
    passed: "Passed",
    searchTeacher: "Search Teacher ID / Name...",
    searchStudent: "Enter Student ID or Name...",
    oldSystem: "Old System",
    printReport: "Print Report",
    teacherRank: "Teacher Ranking",
    studentTracker: "Remedial Work Tracker",
    updateLast: "Updated",
    loading: "Loading...",
    connectionError: "Connection Error",
    teacher: "Teacher",
    student: "Student",
    subject: "Subject",
    status: "Status",
    completeness: "Completeness",
    deadline: "Deadline",
    viewWork: "View Work",
    shortForm: "Form",
    fileStatus: "File Status",
    missingWork: "Missing Work",
    missingForm: "Missing Form",
    missingBoth: "Missing Both",
    openWork: "Open Work",
    openForm: "Open Form",
    pendingList: "Teachers with Incomplete Assignments",
    reportTitle: "Remedial System Report",
    reAssignGuidance: "Suggestion: Files missing. Please re-assign.",
    goToSystem: "Go to Assignment System",
    contactTeacher: "Please contact teacher immediately",
    generalSubject: "General Subjects",
    religiousSubject: "Religious Subjects",
    allSubjects: "All Subjects",
    studentReady: "Ready to Start",
    studentWaiting: "Waiting for Teacher",
    language: "Language",
    textSize: "Text Size",
    settings: "Display Settings",
    close: "Close",
    filterTeacher: "Filter Teacher...",
    reportFormat: "Report Format",
    formatDetail: "Detailed (Show Subjects)",
    formatSummary: "Summary (Names Only)"
  },
  ms: {
    dashboardTitle: "Sistem Pemantauan Pemulihan Gred",
    dashboardSubtitle: "Papan Pemuka Masa Nyata",
    overview: "Gambaran",
    teachers: "Guru/Ustaz",
    students: "Pelajar",
    reports: "Laporan",
    pendingAction: "Menunggu Tugasan",
    completed: "Tugasan Lengkap",
    incomplete: "Tugasan Tidak Lengkap",
    overdue: "Lewat Tarikh",
    totalTasks: "Jumlah Tugasan",
    inProgress: "Sedang Diproses",
    noRight: "Tiada Hak",
    passed: "Lulus",
    searchTeacher: "Cari ID Guru / Nama...",
    searchStudent: "Masukkan ID Pelajar atau Nama...",
    oldSystem: "Sistem Lama",
    printReport: "Cetak Laporan",
    teacherRank: "Senarai Guru",
    studentTracker: "Penjejak Kerja Pemulihan",
    updateLast: "Kemas Kini",
    loading: "Memuatkan...",
    connectionError: "Ralat Sambungan",
    teacher: "Guru",
    student: "Pelajar",
    subject: "Subjek",
    status: "Status",
    completeness: "Kelengkapan",
    deadline: "Tarikh Akhir",
    viewWork: "Lihat Tugasan",
    shortForm: "Borang",
    fileStatus: "Status Fail",
    missingWork: "Tiada Tugasan",
    missingForm: "Tiada Borang",
    missingBoth: "Tiada Kedua-duanya",
    openWork: "Buka Tugasan",
    openForm: "Buka Borang",
    pendingList: "Senarai Guru Belum Selesai Tugasan",
    reportTitle: "Laporan Sistem Pemulihan",
    reAssignGuidance: "Cadangan: Fail hilang. Sila tugaskan semula.",
    goToSystem: "Ke Sistem Tugasan",
    contactTeacher: "Sila hubungi guru segera",
    generalSubject: "Subjek Umum",
    religiousSubject: "Subjek Agama",
    allSubjects: "Semua Subjek",
    studentReady: "Sedia Bermula",
    studentWaiting: "Menunggu Guru",
    language: "Bahasa",
    textSize: "Saiz Teks",
    settings: "Tetapan Paparan",
    close: "Tutup",
    filterTeacher: "Tapis Guru...",
    reportFormat: "Format Laporan",
    formatDetail: "Terperinci (Tunjuk Subjek)",
    formatSummary: "Ringkasan (Nama Sahaja)"
  },
  ar: {
    dashboardTitle: "نظام متابعة معالجة الدرجات",
    dashboardSubtitle: "لوحة القيادة الحية",
    overview: "نظرة عامة",
    teachers: "المعلمين/الأساتذة",
    students: "الطالب",
    reports: "تقرير",
    pendingAction: "بانتظار التعيين",
    completed: "تعيين مكتمل",
    incomplete: "تعيين غير مكتمل",
    overdue: "تأخر الموعد",
    totalTasks: "إجمالي المهام",
    inProgress: "قيد التنفيذ",
    noRight: "لا يحق له",
    passed: "ناجح",
    searchTeacher: "بحث عن هوية المعلم / الاسم...",
    searchStudent: "أدخل هوية الطالب أو الاسم...",
    oldSystem: "النظام القديم",
    printReport: "طباعة التقرير",
    teacherRank: "ترتيب المعلمين",
    studentTracker: "نظام تتبع المعالجة",
    updateLast: "تحديث",
    loading: "جار التحميل...",
    connectionError: "خطأ في الاتصال",
    teacher: "المعلم",
    student: "الطالب",
    subject: "المادة",
    status: "الحالة",
    completeness: "الاكتمال",
    deadline: "الموعد النهائي",
    viewWork: "عرض الواجب",
    shortForm: "استمارة",
    fileStatus: "حالة الملف",
    missingWork: "واجب مفقود",
    missingForm: "استمارة مفقودة",
    missingBoth: "كلاهما مفقود",
    openWork: "فتح الواجب",
    openForm: "فتح الاستمارة",
    pendingList: "قائمة المعلمين بانتظار تحديد المهام",
    reportTitle: "تقرير نظام المعالجة",
    reAssignGuidance: "اقتراح: الملفات مفقودة. يرجى إعادة التعيين.",
    goToSystem: "الذهاب لنظام التعيين",
    contactTeacher: "يرجى الاتصال بالمعلم فورا",
    generalSubject: "المواد العامة",
    religiousSubject: "المواد الدينية",
    allSubjects: "كل المواد",
    studentReady: "جاهز للبدء",
    studentWaiting: "بانتظار المعلم",
    language: "اللغة",
    textSize: "حجم النص",
    settings: "إعدادات العرض",
    close: "أغلق",
    filterTeacher: "تصفية المعلم...",
    reportFormat: "تنسيق التقرير",
    formatDetail: "مفصل (عرض المواد)",
    formatSummary: "ملخص (الأسماء فقط)"
  }
};

// --- Helper Functions ---

const extractDate = (text) => {
  if (!text) return null;
  const match = text.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (match) {
    let year = parseInt(match[3]);
    if (year > 2400) year -= 543;
    return new Date(year, parseInt(match[2]) - 1, parseInt(match[1]));
  }
  return null;
};

// Robust link extraction
const extractLink = (text) => {
  if (!text) return null;
  const targetMatch = text.match(/href=["'](.*?)["']\s+target/i);
  if (targetMatch) return targetMatch[1];
  const anchorMatch = text.match(/href=["'](.*?)["']/i);
  if (anchorMatch) return anchorMatch[1];
  const urlMatch = text.match(/(https?:\/\/[^\s"'>]+)/i);
  if (urlMatch) return urlMatch[0];
  return null;
};

const hasLink = (text) => {
  if (!text) return false;
  return text.toLowerCase().includes('http');
};

const getStatusColor = (status, isOverdue, isIncomplete) => {
  if (status?.includes('หมดสิทธิ์')) return 'bg-red-100 text-red-800 border-red-200';
  if (status?.includes('ผ่าน')) return 'bg-green-100 text-green-800 border-green-200';
  
  if (isIncomplete) return 'bg-yellow-100 text-yellow-800 border-yellow-200'; // Waiting for teacher
  if (isOverdue) return 'bg-red-50 text-red-900 border-red-300 font-bold';
  if (status?.includes('กำลังดำเนินการ')) return 'bg-blue-50 text-blue-800 border-blue-200';
  
  return 'bg-gray-100 text-gray-800 border-gray-200';
};

const ThaiDate = ({ date }) => {
  if (!date) return <span className="text-gray-400 text-xs">-</span>;
  return (
    <span>
      {date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' })}
    </span>
  );
};

const parseCSV = (text) => {
  const rows = [];
  let currentRow = [];
  let currentCell = '';
  let inQuotes = false;
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];
    
    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentCell += '"';
        i++; 
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      currentRow.push(currentCell);
      currentCell = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      currentRow.push(currentCell);
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += char;
    }
  }
  if (currentCell || currentRow.length > 0) {
    currentRow.push(currentCell);
    rows.push(currentRow);
  }
  return rows;
};

const getDedupedData = (data) => {
  const groups = {};
  data.forEach(item => {
    const key = `${item.studentId}_${item.subjectCode}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  });

  const final = [];
  Object.values(groups).forEach(group => {
    if (group.length === 1) {
      final.push(group[0]);
    } else {
      const completedItem = group.find(i => i.isAssignmentReady);
      if (completedItem) {
        final.push(completedItem);
      } else {
        const anyActiveItem = group.find(i => !i.isNoRight && !i.isPass);
        final.push(anyActiveItem || group[0]);
      }
    }
  });
  return final;
};

// --- Print Logic ---
const openPrintWindow = (title, contentHTML) => {
  const printWindow = window.open('', '_blank', 'width=900,height=800');
  if (!printWindow) {
    alert('Please allow popups to print.');
    return;
  }
  const html = `
    <!DOCTYPE html><html><head><title>${title}</title>
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;600&display=swap" rel="stylesheet">
    <style>
      body{font-family:'Sarabun',sans-serif;padding:20px;color:#000}h1{font-size:20px;font-weight:bold;text-align:center;margin-bottom:5px}h2{font-size:16px;text-align:center;margin-bottom:20px;font-weight:normal}table{width:100%;border-collapse:collapse;margin-bottom:15px;font-size:12px}th,td{border:1px solid #333;padding:5px 8px;text-align:left;vertical-align:top}th{background-color:#f0f0f0;font-weight:bold;text-align:center}.text-center{text-align:center}.text-red{color:#cc0000;font-weight:bold}.footer{margin-top:40px;display:flex;justify-content:space-between;page-break-inside:avoid}.sign-box{text-align:center;width:40%}.line{border-bottom:1px solid #000;margin-bottom:5px;width:80%;margin-left:auto;margin-right:auto;height:30px}@media print{@page{size:A4;margin:15mm}.no-print{display:none}}
    </style></head><body>${contentHTML}<script>window.onload=function(){window.print()}</script></body></html>`;
  printWindow.document.write(html);
  printWindow.document.close();
};

// --- Main Component ---

export default function RemedialDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  
  const [selectedTeacherId, setSelectedTeacherId] = useState(null);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isMobileSettingsOpen, setIsMobileSettingsOpen] = useState(false);
  
  // Print Settings
  const [reportType, setReportType] = useState('pending_teachers');
  const [printFilter, setPrintFilter] = useState('');
  const [printFormat, setPrintFormat] = useState('detail'); // 'detail' or 'summary'

  const [language, setLanguage] = useState('th');
  const [textSize, setTextSize] = useState(100); 

  const t = (key) => {
    const langData = TRANSLATIONS[language];
    if (!langData) return key; 
    return langData[key] || key; 
  };

  useEffect(() => {
    document.documentElement.style.fontSize = `${textSize}%`; 
  }, [textSize]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(CSV_EXPORT_URL);
      if (!response.ok) throw new Error(t('connectionError'));
      const text = await response.text();
      const dataRows = parseCSV(text).slice(1).filter(r => r.length > 5); 
      const parsed = dataRows.map(cols => ({
          studentId: cols[0],
          name: cols[1],
          grade: cols[2],
          subjectCode: cols[4],
          subjectName: cols[5],
          credit: cols[6],
          photo: cols[8],
          term: cols[10],
          tcID: cols[11],
          teacher: cols[12],
          category: cols[13],
          fid: cols[14],
          status: cols[15],
          guidelines: cols[16],
          shortForm: cols[17]
      })).filter(x => x);
      setRawData(parsed);
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
      setError(err.message);
      setRawData([]); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const processedData = useMemo(() => {
    const today = new Date();
    return rawData.map(item => {
      const guidelineText = (item.guidelines || item['แนวทางการปรับแก้'] || '').trim();
      const statusText = (item.status || item['สถานะ'] || '').trim();
      const shortFormLink = (item.shortForm || item['ใบสั้น'] || '').trim();
      
      const deadline = extractDate(guidelineText);
      const workLink = extractLink(guidelineText); 
      const formLink = extractLink(shortFormLink);

      const hasWorkLink = !!workLink;
      const hasFormLink = !!formLink;
      
      const isNoRight = statusText.includes('หมดสิทธิ์');
      const isPass = statusText.includes('ผ่าน');
      const isRequested = statusText === 'จำนงแล้ว';
      const isInProgress = statusText.includes('กำลังดำเนินการ');

      const isAssignmentReady = hasWorkLink && hasFormLink;
      const isAssignmentIncomplete = (!hasWorkLink || !hasFormLink) && !isNoRight && !isPass;
      const isPendingAction = isRequested && isAssignmentIncomplete;
      
      const isOverdue = deadline && deadline < today && !isPass && !isNoRight;
      
      return {
        ...item,
        guidelines: guidelineText,
        shortForm: shortFormLink,
        status: statusText,
        term: item.term || item['ภาคเรียน/ปีการศึกษา'],
        teacher: item.teacher || item['ชื่อครูผู้สอน'],
        studentName: item.name || item['ชื่อ-สกุล'],
        studentId: item.studentId || item['รหัสนักเรียน'],
        deadline,
        hasWorkLink,
        hasFormLink,
        isPendingAction,
        isAssignmentReady,
        isAssignmentIncomplete,
        isNoRight,
        isPass,
        isOverdue,
        workLink,
        formLink,
        category: item.category
      };
    });
  }, [rawData]);

  const dedupedData = useMemo(() => getDedupedData(processedData), [processedData]);

  const kpis = useMemo(() => {
    return {
      total: dedupedData.length,
      pendingTeacher: dedupedData.filter(d => d.isAssignmentIncomplete).length, 
      inProgress: dedupedData.filter(d => d.status.includes('กำลังดำเนินการ')).length,
      noRight: dedupedData.filter(d => d.isNoRight).length,
      overdue: dedupedData.filter(d => d.isOverdue).length,
    };
  }, [dedupedData]);

  // --- Report Generation Logic ---
  const generateAndOpenReport = () => {
    let title = '';
    let content = '';

    if (reportType === 'pending_teachers') {
      title = `${t('pendingList')}`;
      const stats = {};
      dedupedData.forEach(d => {
        if (d.isAssignmentIncomplete) {
          // Filter logic here
          if (printFilter && !d.teacher.toLowerCase().includes(printFilter.toLowerCase()) && !d.tcID.includes(printFilter)) {
             return;
          }
          if (!stats[d.tcID]) stats[d.tcID] = { id: d.tcID, name: d.teacher, items: [] };
          stats[d.tcID].items.push(d);
        }
      });
      const reportList = Object.values(stats).sort((a,b) => b.items.length - a.items.length);

      if (reportList.length === 0) {
        content = `<div class="text-center" style="padding:50px;">- ไม่พบข้อมูลตามเงื่อนไข -</div>`;
      } else {
        if (printFormat === 'summary') {
           // --- Summary Mode ---
           content = `
             <table style="width:100%; border-collapse:collapse; font-size:14px;">
               <thead>
                 <tr style="background:#f0f0f0;">
                   <th style="border:1px solid #333; padding:8px; text-align:center; width:10%;">#</th>
                   <th style="border:1px solid #333; padding:8px; text-align:left;">ชื่อครู</th>
                   <th style="border:1px solid #333; padding:8px; text-align:center; width:15%;">รหัส</th>
                   <th style="border:1px solid #333; padding:8px; text-align:center; width:15%;">จำนวนค้าง</th>
                   <th style="border:1px solid #333; padding:8px; text-align:center; width:20%;">หมายเหตุ</th>
                 </tr>
               </thead>
               <tbody>
                 ${reportList.map((t, idx) => `
                   <tr>
                     <td style="border:1px solid #333; padding:8px; text-align:center;">${idx + 1}</td>
                     <td style="border:1px solid #333; padding:8px;">${t.name}</td>
                     <td style="border:1px solid #333; padding:8px; text-align:center;">${t.id}</td>
                     <td style="border:1px solid #333; padding:8px; text-align:center; font-weight:bold; color:red;">${t.items.length}</td>
                     <td style="border:1px solid #333; padding:8px;"></td>
                   </tr>
                 `).join('')}
               </tbody>
             </table>
           `;
        } else {
           // --- Detailed Mode ---
           content = reportList.map((t, idx) => `
            <div style="margin-bottom: 25px; page-break-inside: avoid;">
              <div style="display:flex; justify-content:space-between; border-bottom:1px solid #ccc; margin-bottom:5px;">
                <strong>${idx + 1}. ${t.name} (${t.id})</strong>
                <strong class="text-red">${t.items.length} รายการ</strong>
              </div>
              <table>
                <thead>
                  <tr>
                    <th style="width:15%">ID</th>
                    <th style="width:25%">Name</th>
                    <th style="width:10%">Class</th>
                    <th style="width:30%">Subject</th>
                    <th style="width:20%">Missing</th>
                  </tr>
                </thead>
                <tbody>
                  ${t.items.map(item => `
                    <tr>
                      <td class="text-center">${item.studentId}</td>
                      <td>${item.studentName}</td>
                      <td class="text-center">${item.grade}</td>
                      <td>${item.subjectName} (${item.subjectCode})</td>
                      <td class="text-center text-red">
                        ${!item.hasWorkLink && !item.hasFormLink ? 'Work & Form' : !item.hasWorkLink ? 'Work Link' : 'Form Link'}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `).join('');
        }
      }
    } 
    const fullHtml = `
      <!DOCTYPE html><html><head><title>${title}</title>
      <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;600&display=swap" rel="stylesheet">
      <style>
        body{font-family:'Sarabun',sans-serif;padding:20px;color:#000}h1{font-size:20px;font-weight:bold;text-align:center;margin-bottom:5px}h2{font-size:16px;text-align:center;margin-bottom:20px;font-weight:normal}table{width:100%;border-collapse:collapse;margin-bottom:15px;font-size:12px}th,td{border:1px solid #333;padding:5px 8px;text-align:left;vertical-align:top}th{background-color:#f0f0f0;font-weight:bold;text-align:center}.text-center{text-align:center}.text-red{color:#cc0000;font-weight:bold}.footer{margin-top:40px;display:flex;justify-content:space-between;page-break-inside:avoid}.sign-box{text-align:center;width:40%}.line{border-bottom:1px solid #000;margin-bottom:5px;width:80%;margin-left:auto;margin-right:auto;height:30px}@media print{@page{size:A4;margin:15mm}.no-print{display:none}}
      </style></head><body>
      <h1>${t('reportTitle')}</h1><h2>${title}</h2>
      <p style="text-align:right;font-size:10px;color:#666;">${t('updateLast')}: ${new Date().toLocaleString('th-TH', { dateStyle: 'long', timeStyle: 'short' })}</p>
      <hr style="border:0;border-top:2px solid #000;margin-bottom:20px;">${content}
      <div class="footer"><div class="sign-box"><div class="line"></div><p>Registrar</p></div><div class="sign-box"><div class="line"></div><p>Director</p></div></div><script>window.onload=function(){window.print()}</script></body></html>`;
    openPrintWindow(title, fullHtml);
  };

  const PrintModal = () => {
    if (!isPrintModalOpen) return null;
    let previewCount = 0;
    let previewItems = [];
    if (reportType === 'pending_teachers') {
       const stats = {};
       dedupedData.forEach(d => {
          if (d.isAssignmentIncomplete) {
             if (printFilter && !d.teacher.toLowerCase().includes(printFilter.toLowerCase()) && !d.tcID.includes(printFilter)) return;
             if (!stats[d.tcID]) stats[d.tcID] = { id: d.tcID, name: d.teacher, count: 0 };
             stats[d.tcID].count++;
          }
       });
       previewItems = Object.values(stats).sort((a,b) => b.count - a.count);
       previewCount = previewItems.length;
    }
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200" style={{ fontSize: `${textSize}%` }}>
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl flex flex-col max-h-[90vh]">
          <div className="flex justify-between items-center p-5 border-b border-gray-100">
             <div className="flex items-center gap-2"><Printer className="w-6 h-6 text-blue-600" /><h3 className="text-xl font-bold text-gray-800">{t('printReport')}</h3></div>
             <button onClick={() => setIsPrintModalOpen(false)} className="text-gray-400 hover:text-red-500 transition"><X className="w-6 h-6" /></button>
          </div>
          <div className="p-6 overflow-y-auto flex-1">
             {/* Report Filters */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
               <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">{t('filterTeacher')}</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={printFilter} 
                      onChange={(e) => setPrintFilter(e.target.value)} 
                      placeholder="ชื่อ หรือ รหัส..."
                      className="w-full pl-9 p-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  </div>
               </div>
               <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">{t('reportFormat')}</label>
                  <div className="flex bg-gray-100 p-1 rounded-lg">
                     <button onClick={() => setPrintFormat('detail')} className={`flex-1 py-1.5 text-xs rounded-md font-medium transition ${printFormat === 'detail' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}>{t('formatDetail')}</button>
                     <button onClick={() => setPrintFormat('summary')} className={`flex-1 py-1.5 text-xs rounded-md font-medium transition ${printFormat === 'summary' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}>{t('formatSummary')}</button>
                  </div>
               </div>
             </div>

             <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 h-64 overflow-y-auto">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Preview ({previewCount})</h4>
                <table className="w-full text-sm">
                   <thead className="bg-gray-100 text-gray-600 sticky top-0"><tr><th className="p-2 text-left">{t('teacher')}</th><th className="p-2 text-center text-red-600">Count</th></tr></thead>
                   <tbody className="divide-y divide-gray-200">{previewItems.map((item, i) => (<tr key={i}><td className="p-2">{item.name}</td><td className="p-2 text-center font-bold text-red-600">{item.count}</td></tr>))}</tbody>
                </table>
             </div>
          </div>
          <div className="p-5 border-t border-gray-100 bg-gray-50 rounded-b-xl flex justify-end gap-3">
             <button onClick={() => setIsPrintModalOpen(false)} className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">{t('close')}</button>
             <button onClick={generateAndOpenReport} className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition shadow-sm"><Printer className="w-4 h-4" /> Print</button>
          </div>
        </div>
      </div>
    );
  };

  const MobileSettingsModal = () => {
    if (!isMobileSettingsOpen) return null;
    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in zoom-in-95 duration-200">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
           <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Settings className="w-5 h-5"/> {t('settings')}</h3>
              <button onClick={() => setIsMobileSettingsOpen(false)}><X className="w-6 h-6" /></button>
           </div>
           <div className="p-6 space-y-6">
              <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-500" /> {t('language')}
                 </label>
                 <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'th', label: '🇹🇭 TH', name: 'ไทย' },
                      { id: 'en', label: '🇬🇧 EN', name: 'English' },
                      { id: 'ms', label: '🇲🇾 MS', name: 'Melayu' },
                      { id: 'ar', label: '🇸🇦 AR', name: 'العربية' }
                    ].map(l => (
                      <button key={l.id} onClick={() => setLanguage(l.id)} 
                        className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${language === l.id ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-100 bg-gray-50 text-gray-600'}`}
                      >
                        <span className="text-2xl mb-1">{l.label.split(' ')[0]}</span>
                        <span className="text-xs font-bold">{l.name}</span>
                      </button>
                    ))}
                 </div>
              </div>
              <div>
                 <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <Type className="w-4 h-4 text-blue-500" /> {t('textSize')}
                 </label>
                 <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl border border-gray-100">
                    <button onClick={() => setTextSize(Math.max(80, textSize - 10))} className="p-3 rounded-lg bg-white shadow-sm border border-gray-200 text-gray-600 active:scale-90 transition"><Minus className="w-5 h-5" /></button>
                    <div className="flex-1 text-center font-bold text-lg text-blue-600">{textSize}%</div>
                    <button onClick={() => setTextSize(Math.min(140, textSize + 10))} className="p-3 rounded-lg bg-white shadow-sm border border-gray-200 text-gray-600 active:scale-90 transition"><Plus className="w-5 h-5" /></button>
                 </div>
              </div>
           </div>
           <div className="p-4 border-t border-gray-100">
              <button onClick={() => setIsMobileSettingsOpen(false)} className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl">{t('close')}</button>
           </div>
        </div>
      </div>
    );
  }

  const KpiCard = ({ title, value, icon: Icon, color, onClick, active }) => (
    <div onClick={onClick} className={`p-5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${active ? `bg-${color.split('-')[1]}-50 border-${color.split('-')[1]}-500 shadow-md transform scale-[1.02]` : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-sm'}`}>
      <div className="flex justify-between items-start">
        <div><p className="text-xs text-gray-500 mb-1">{title}</p><h3 className={`text-2xl font-bold ${color}`}>{value}</h3></div>
        <div className={`p-2 rounded-full ${color.replace('text-', 'bg-').replace('600', '100').replace('700', '100').replace('500','100')} ${active ? 'bg-white bg-opacity-50' : ''}`}><Icon className={`w-5 h-5 ${color}`} /></div>
      </div>
      {active && <div className={`absolute bottom-0 left-0 h-1 w-full bg-${color.split('-')[1]}-500`}></div>}
    </div>
  );

  const TeacherList = () => {
    const [filters, setFilters] = useState({ id: '', name: '' });
    const teacherStats = useMemo(() => {
      const stats = {};
      dedupedData.forEach(d => {
        if (d.isNoRight) return;
        if (!stats[d.tcID]) stats[d.tcID] = { id: d.tcID, name: d.teacher, total: 0, pending: 0, overdue: 0 };
        stats[d.tcID].total++;
        if (d.isAssignmentIncomplete) stats[d.tcID].pending++;
        if (d.isOverdue) stats[d.tcID].overdue++;
      });
      let result = Object.values(stats);
      if (filters.name) result = result.filter(t => (t.name || '').toLowerCase().includes(filters.name.toLowerCase()));
      if (filters.id) result = result.filter(t => (t.id || '').toString().includes(filters.id));
      return result.sort((a, b) => b.pending - a.pending);
    }, [dedupedData, filters]);

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center flex-wrap gap-4">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2"><Users className="w-5 h-5 text-blue-600" /> {t('teachers')}</h2>
          <div className="flex gap-2">
             <a href={OLD_SYSTEM_URL} target="_blank" rel="noreferrer" className="text-sm bg-gray-100 text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"><ExternalLink className="w-4 h-4" /> {t('oldSystem')}</a>
             <button onClick={() => setIsPrintModalOpen(true)} className="text-sm bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition whitespace-nowrap flex items-center gap-2"><Printer className="w-4 h-4" /> {t('printReport')}</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-medium">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4"><div className="mb-2">{t('teacher')}</div><input className="w-full p-1 border rounded text-xs font-normal" placeholder={t('searchTeacher')} value={filters.name} onChange={e => setFilters({...filters, name: e.target.value})} /></th>
                <th className="p-4"><div className="mb-2">ID</div><input className="w-20 p-1 border rounded text-xs font-normal" placeholder="ID..." value={filters.id} onChange={e => setFilters({...filters, id: e.target.value})} /></th>
                <th className="p-4 text-center text-red-600 font-bold">{t('incomplete')}</th>
                <th className="p-4 text-center">Total</th>
                <th className="p-4 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {teacherStats.map((t, idx) => (
                <tr key={t.id} className="hover:bg-gray-50 transition">
                  <td className="p-4 text-gray-500">{idx + 1}</td>
                  <td className="p-4 font-medium text-gray-800">{t.name}</td>
                  <td className="p-4 text-gray-500">{t.id}</td>
                  <td className="p-4 text-center">
                    {t.pending > 0 ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">{t.pending}</span> : <span className="text-gray-300">-</span>}
                  </td>
                  <td className="p-4 text-center text-gray-600">{t.total}</td>
                  <td className="p-4 text-center">
                    <button onClick={() => { setSelectedTeacherId(t.id); setActiveTab('drilldown'); }} className="text-blue-600 hover:text-blue-800 font-medium text-xs border border-blue-200 hover:bg-blue-50 px-3 py-1.5 rounded transition flex items-center justify-center gap-1 mx-auto">Check <ChevronRight className="w-3 h-3" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const TeacherDrilldown = () => {
    const [filterStatus, setFilterStatus] = useState('ALL'); 
    const [colFilters, setColFilters] = useState({ student: '', subject: '', status: '' });
    // IMPORTANT: Exclude No Right from list as per request
    const rawTeacherData = dedupedData.filter(d => d.tcID === selectedTeacherId && !d.isNoRight);
    
    if (!rawTeacherData.length) return (<div className="text-center p-10"><p className="text-gray-500">No data found</p><button onClick={() => setActiveTab('teachers')} className="text-blue-500 underline mt-2">Back</button></div>);

    const teacherInfo = rawTeacherData[0];
    const counts = {
      all: rawTeacherData.length,
      incomplete: rawTeacherData.filter(d => d.isAssignmentIncomplete).length, 
      complete: rawTeacherData.filter(d => d.isAssignmentReady).length,
      overdue: rawTeacherData.filter(d => d.isOverdue).length
    };

    const displayedData = rawTeacherData.filter(d => {
      if (filterStatus === 'INCOMPLETE' && !d.isAssignmentIncomplete) return false;
      if (filterStatus === 'COMPLETE' && !d.isAssignmentReady) return false;
      if (filterStatus === 'OVERDUE' && !d.isOverdue) return false;
      if (colFilters.student && !d.studentName.includes(colFilters.student) && !d.studentId.includes(colFilters.student)) return false;
      if (colFilters.subject && !d.subjectName.includes(colFilters.subject) && !d.subjectCode.includes(colFilters.subject)) return false;
      if (colFilters.status && !d.status.includes(colFilters.status)) return false;
      return true;
    });

    return (
      <div className="space-y-6 animate-in fade-in duration-300">
        <button onClick={() => setActiveTab('teachers')} className="flex items-center text-gray-500 hover:text-gray-800 mb-4"><ChevronRight className="w-4 h-4 rotate-180 mr-1" /> Back</button>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4">
           <div><h2 className="text-2xl font-bold text-gray-800">{teacherInfo.teacher}</h2><p className="text-gray-500">ID: {teacherInfo.tcID} | Term: {teacherInfo.term}</p></div>
           <div className="flex gap-2 mt-4 md:mt-0">
             <a href={OLD_SYSTEM_URL} target="_blank" rel="noreferrer" className="text-sm bg-gray-100 text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"><ExternalLink className="w-4 h-4" /> {t('oldSystem')}</a>
             <button onClick={() => setIsPrintModalOpen(true)} className="text-sm bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition flex items-center gap-2"><Printer className="w-4 h-4" /> {t('printReport')}</button>
           </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
           <KpiCard title="All" value={counts.all} icon={Users} color="text-blue-600" onClick={() => setFilterStatus('ALL')} active={filterStatus === 'ALL'}/>
           <KpiCard title={t('incomplete')} value={counts.incomplete} icon={AlertCircle} color="text-red-600" onClick={() => setFilterStatus('INCOMPLETE')} active={filterStatus === 'INCOMPLETE'}/>
           <KpiCard title={t('completed')} value={counts.complete} icon={CheckCircle} color="text-green-600" onClick={() => setFilterStatus('COMPLETE')} active={filterStatus === 'COMPLETE'}/>
           <KpiCard title={t('overdue')} value={counts.overdue} icon={Clock} color="text-yellow-600" onClick={() => setFilterStatus('OVERDUE')} active={filterStatus === 'OVERDUE'}/>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-white border-b border-gray-200 text-gray-500">
                <tr>
                  <th className="p-3 text-left bg-gray-50 align-top"><div className="mb-2">{t('status')}</div><input className="w-full p-1 border rounded text-xs font-normal" placeholder="..." value={colFilters.status} onChange={e => setColFilters({...colFilters, status: e.target.value})} /></th>
                  <th className="p-3 text-left bg-gray-50 align-top"><div className="mb-2">{t('student')}</div><input className="w-full p-1 border rounded text-xs font-normal" placeholder="..." value={colFilters.student} onChange={e => setColFilters({...colFilters, student: e.target.value})} /></th>
                  <th className="p-3 text-left bg-gray-50 align-top"><div className="mb-2">{t('subject')}</div><input className="w-full p-1 border rounded text-xs font-normal" placeholder="..." value={colFilters.subject} onChange={e => setColFilters({...colFilters, subject: e.target.value})} /></th>
                  <th className="p-3 text-left bg-gray-50 align-top">{t('fileStatus')}</th>
                  <th className="p-3 text-left bg-gray-50 align-top">{t('deadline')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {displayedData.map((row, i) => (
                  <tr key={i} className={`hover:bg-gray-50 ${row.isAssignmentIncomplete ? 'bg-red-50/20' : ''}`}>
                    <td className="p-3"><span className={`px-2 py-1 rounded text-xs border ${getStatusColor(row.status, row.isOverdue, row.isAssignmentIncomplete)}`}>{row.status}</span></td>
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 border border-gray-200 shrink-0"><img src={row.photo} alt="" className="w-full h-full object-cover" onError={(e) => e.target.src = 'https://placehold.co/100?text=No+Img'} /></div>
                        <div><div className="font-medium text-gray-900">{row.studentName}</div><div className="text-xs text-gray-500">{row.grade} ({row.studentId})</div></div>
                      </div>
                    </td>
                    <td className="p-3"><div className="text-gray-900">{row.subjectName}</div><div className="text-xs text-gray-500">{row.subjectCode}</div></td>
                    <td className="p-3">
                       <div className="flex gap-2 mb-2">
                          {row.hasWorkLink ? <a href={row.workLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs hover:bg-blue-200 border border-blue-200"><LinkIcon className="w-3 h-3" /> {t('openWork')}</a> : <span className="flex items-center gap-1 bg-gray-100 text-gray-400 px-2 py-1 rounded text-xs border border-gray-200 cursor-not-allowed"><XCircle className="w-3 h-3" /> {t('missingWork')}</span>}
                          {row.hasFormLink ? <a href={row.formLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs hover:bg-green-200 border border-green-200"><FileText className="w-3 h-3" /> {t('openForm')}</a> : <span className="flex items-center gap-1 bg-gray-100 text-gray-400 px-2 py-1 rounded text-xs border border-gray-200 cursor-not-allowed"><XCircle className="w-3 h-3" /> {t('missingForm')}</span>}
                       </div>
                       {row.isAssignmentIncomplete && (
                          <div className="p-2 bg-red-50 rounded border border-red-100">
                             <div className="text-xs text-red-600 font-bold mb-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {t('incomplete')}</div>
                             <div className="text-xs text-gray-600 mb-1">{t('reAssignGuidance')}</div>
                             <a href={OLD_SYSTEM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition shadow-sm"><ExternalLink className="w-3 h-3" /> {t('goToSystem')}</a>
                          </div>
                       )}
                    </td>
                    <td className="p-3 whitespace-nowrap"><ThaiDate date={row.deadline} />{row.isOverdue && <span className="ml-2 text-xs text-red-600 font-bold block">(Overdue)</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const StudentTracker = () => {
    const [search, setSearch] = useState('');
    const [taskFilters, setTaskFilters] = useState({ subject: '', teacher: '' });
    const [filterStatus, setFilterStatus] = useState('ALL'); 
    const [categoryTab, setCategoryTab] = useState('ALL'); 

    const studentDataRaw = useMemo(() => {
      if (!search || search.length < 3) return [];
      return dedupedData.filter(d => d.studentId.includes(search) || d.studentName.includes(search));
    }, [search, dedupedData]);

    const studentProfile = studentDataRaw.length > 0 ? studentDataRaw[0] : null;

    // --- Filter Category First ---
    const categoryFilteredData = useMemo(() => {
        let result = studentDataRaw;
        if (categoryTab === 'GENERAL') result = result.filter(d => d.category?.includes('สามัญ'));
        if (categoryTab === 'RELIGIOUS') result = result.filter(d => d.category?.includes('ศาสนา'));
        return result;
    }, [studentDataRaw, categoryTab]);

    // --- Stats based on Category Filtered Data ---
    const stats = useMemo(() => {
        return {
            all: categoryFilteredData.length,
            waiting: categoryFilteredData.filter(d => d.isAssignmentIncomplete).length,
            ready: categoryFilteredData.filter(d => d.isAssignmentReady).length,
            overdue: categoryFilteredData.filter(d => d.isOverdue).length
        };
    }, [categoryFilteredData]);

    const displayedTasks = useMemo(() => {
        let result = categoryFilteredData; 

        if (filterStatus === 'WAITING') result = result.filter(d => d.isAssignmentIncomplete);
        if (filterStatus === 'READY') result = result.filter(d => d.isAssignmentReady);
        if (filterStatus === 'OVERDUE') result = result.filter(d => d.isOverdue);

        if (taskFilters.subject) result = result.filter(d => d.subjectName.includes(taskFilters.subject) || d.subjectCode.includes(taskFilters.subject));
        if (taskFilters.teacher) result = result.filter(d => d.teacher.includes(taskFilters.teacher));

        return result;
    }, [categoryFilteredData, filterStatus, taskFilters]);

    return (
      <div className="space-y-6 max-w-4xl mx-auto pb-20 md:pb-0"> {/* Add padding bottom for mobile nav */}
        <div className="bg-blue-600 p-8 rounded-2xl text-white shadow-lg text-center">
            <h2 className="text-2xl font-bold mb-4">{t('studentTracker')}</h2>
            <div className="relative max-w-md mx-auto">
              <input type="text" placeholder={t('searchStudent')} className="w-full pl-10 pr-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-400" value={search} onChange={(e) => setSearch(e.target.value)} />
              <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            </div>
            <div className="mt-4 flex justify-center"><a href={OLD_SYSTEM_URL} target="_blank" rel="noreferrer" className="text-sm bg-blue-700 text-blue-100 px-4 py-2 rounded-full hover:bg-blue-800 transition flex items-center gap-2 border border-blue-500"><ExternalLink className="w-4 h-4" /> {t('oldSystem')}</a></div>
        </div>
        {studentProfile && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
             <div className="bg-white rounded-xl shadow border border-gray-100 p-6 mb-6 flex items-center gap-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full overflow-hidden border-4 border-white shadow-md shrink-0"><img src={studentProfile.photo} alt="Student" className="w-full h-full object-cover" onError={(e) => e.target.src = 'https://placehold.co/100?text=No+Img'} /></div>
                <div><h3 className="text-2xl font-bold text-gray-800">{studentProfile.studentName}</h3><p className="text-gray-500 text-lg">{studentProfile.studentId} | {studentProfile.grade}</p></div>
             </div>
             <div className="flex mb-6 bg-white p-1 rounded-xl shadow-sm border border-gray-200">
                <button onClick={() => setCategoryTab('ALL')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition ${categoryTab === 'ALL' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}>{t('allSubjects')}</button>
                <button onClick={() => setCategoryTab('GENERAL')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition flex items-center justify-center gap-2 ${categoryTab === 'GENERAL' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}><BookOpen className="w-4 h-4" /> {t('generalSubject')}</button>
                <button onClick={() => setCategoryTab('RELIGIOUS')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition flex items-center justify-center gap-2 ${categoryTab === 'RELIGIOUS' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}><Book className="w-4 h-4" /> {t('religiousSubject')}</button>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
               <KpiCard title="All" value={stats.all} icon={Users} color="text-blue-600" onClick={() => setFilterStatus('ALL')} active={filterStatus === 'ALL'}/>
               <KpiCard title={t('studentWaiting')} value={stats.waiting} icon={AlertCircle} color="text-yellow-600" onClick={() => setFilterStatus('WAITING')} active={filterStatus === 'WAITING'}/>
               <KpiCard title={t('studentReady')} value={stats.ready} icon={CheckCircle} color="text-green-600" onClick={() => setFilterStatus('READY')} active={filterStatus === 'READY'}/>
               <KpiCard title={t('overdue')} value={stats.overdue} icon={Clock} color="text-red-600" onClick={() => setFilterStatus('OVERDUE')} active={filterStatus === 'OVERDUE'}/>
             </div>
             <div className="bg-gray-50 p-4 rounded-lg mb-4 flex gap-4">
                 <div className="flex-1"><label className="text-xs text-gray-500 mb-1 block">{t('subject')}</label><input className="w-full p-2 border rounded text-sm" value={taskFilters.subject} onChange={e => setTaskFilters({...taskFilters, subject: e.target.value})} /></div>
                 <div className="flex-1"><label className="text-xs text-gray-500 mb-1 block">{t('teacher')}</label><input className="w-full p-2 border rounded text-sm" value={taskFilters.teacher} onChange={e => setTaskFilters({...taskFilters, teacher: e.target.value})} /></div>
             </div>
             <div className="grid gap-4">
                {displayedTasks.map((task, i) => {
                  const daysLeft = task.deadline ? Math.ceil((task.deadline - new Date()) / (1000 * 60 * 60 * 24)) : null;
                  return (
                    <div key={i} className={`bg-white rounded-lg border border-gray-200 p-5 shadow-sm hover:shadow-md transition flex flex-col md:flex-row justify-between gap-4 ${task.isNoRight ? 'opacity-70 bg-gray-50' : ''}`}>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs text-gray-400 border border-gray-200 px-1.5 py-0.5 rounded mr-2">{task.subjectCode}</span><span className="font-bold text-lg text-gray-800">{task.subjectName}</span><span className="ml-2 text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{task.category}</span>
                          </div>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(task.status, task.isOverdue, task.isAssignmentIncomplete)}`}>{task.isAssignmentIncomplete ? t('pendingAction') : task.status}</span>
                        </div>
                        <div className="mt-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
                           <strong>{t('teacher')}:</strong> {task.teacher} <br/>
                           <div className="mt-1"><strong>Detail:</strong> <div className="pl-2 border-l-2 border-gray-300 mt-1" dangerouslySetInnerHTML={{__html: task.guidelines || "-"}} /></div>
                           {!task.isNoRight && (
                             <div className="flex flex-wrap gap-2 mt-3">
                                {task.hasWorkLink ? <a href={task.workLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-700 transition shadow-sm"><LinkIcon className="w-3 h-3" /> {t('openWork')}</a> : <span className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-red-200 cursor-not-allowed"><XCircle className="w-3 h-3" /> {t('missingWork')}</span>}
                                {task.hasFormLink ? <a href={task.formLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 transition shadow-sm"><FileText className="w-3 h-3" /> {t('openForm')}</a> : <span className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-red-200 cursor-not-allowed"><XCircle className="w-3 h-3" /> {t('missingForm')}</span>}
                             </div>
                           )}
                           {task.isAssignmentIncomplete && !task.isNoRight && <div className="mt-3 text-xs text-red-600 font-bold bg-white p-2 rounded border border-red-100 flex items-center gap-2"><Phone className="w-4 h-4" /> {t('contactTeacher')}</div>}
                           {task.isNoRight && <div className="mt-3 text-xs text-red-600 font-bold bg-red-50 p-2 rounded border border-red-100 flex items-center gap-2"><Ban className="w-4 h-4" /> {t('noRight')}</div>}
                        </div>
                      </div>
                      <div className="flex flex-col justify-between items-end min-w-[160px]">
                         <div className="text-right">
                            <p className="text-xs text-gray-400">{t('deadline')}</p>
                            <p className="font-semibold text-gray-700"><ThaiDate date={task.deadline} /></p>
                            {daysLeft !== null && !task.isNoRight ? <p className={`text-xs font-bold mt-1 ${daysLeft < 0 ? 'text-red-500' : 'text-green-600'}`}>{daysLeft < 0 ? `+${Math.abs(daysLeft)} Day` : `${daysLeft} Day`}</p> : <p className="text-xs text-red-400 mt-1">-</p>}
                         </div>
                      </div>
                    </div>
                  );
                })}
                {displayedTasks.length === 0 && <div className="text-center py-10 text-gray-400">ไม่พบรายการตามเงื่อนไขที่เลือก</div>}
             </div>
          </div>
        )}
      </div>
    );
  };

  const renderContent = () => {
    if (loading && rawData.length === 0) return <div className="flex flex-col items-center justify-center h-64 text-gray-500"><RefreshCw className="w-10 h-10 animate-spin mb-4 text-blue-500" /><p>{t('loading')}</p></div>;
    if (error && rawData.length === 0) return <div className="text-center p-10 bg-red-50 rounded-xl border border-red-200 text-red-700"><AlertCircle className="w-10 h-10 mx-auto mb-2" /><h3 className="font-bold">{t('connectionError')}</h3><p className="mb-4">{error}</p><button onClick={fetchData} className="px-4 py-2 bg-red-600 text-white rounded shadow hover:bg-red-700">Retry</button></div>;

    switch(activeTab) {
      case 'teachers': return <TeacherList />;
      case 'drilldown': return <TeacherDrilldown />;
      case 'student': return <StudentTracker />;
      case 'overview':
      default:
        const statusData = [
          { name: t('pendingAction'), value: kpis.pendingTeacher, color: '#F59E0B' },
          { name: t('inProgress'), value: kpis.inProgress, color: '#10B981' },
          { name: t('noRight'), value: kpis.noRight, color: '#EF4444' },
          { name: 'Other', value: kpis.total - kpis.pendingTeacher - kpis.inProgress - kpis.noRight, color: '#9CA3AF' }
        ].filter(d => d.value > 0);
        const topPendingTeachers = Object.values(dedupedData.reduce((acc, curr) => {
             if (curr.isPendingAction && !curr.status.includes('หมดสิทธิ์')) {
                 acc[curr.tcID] = acc[curr.tcID] || { name: curr.teacher, count: 0 };
                 acc[curr.tcID].count++;
             }
             return acc;
        }, {})).sort((a, b) => b.count - a.count).slice(0, 5);

        return (
          <div className="space-y-6 animate-in fade-in pb-20 md:pb-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               <KpiCard title={t('totalTasks')} value={kpis.total} icon={LayoutDashboard} color="text-blue-600" />
               <KpiCard title={t('pendingAction')} value={kpis.pendingTeacher} icon={AlertCircle} color="text-yellow-600" onClick={() => setActiveTab('teachers')} />
               <KpiCard title={t('overdue')} value={kpis.overdue} icon={Clock} color="text-red-600" />
               <KpiCard title={t('inProgress')} value={kpis.inProgress} icon={CheckCircle} color="text-green-600" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h3 className="text-lg font-bold mb-4 text-gray-700">Status</h3>
                  <div className="h-64"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">{statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}</Pie><RechartsTooltip /><Legend /></PieChart></ResponsiveContainer></div>
               </div>
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h3 className="text-lg font-bold mb-4 text-gray-700 flex justify-between"><span>{t('teacherRank')}</span><button onClick={() => setActiveTab('teachers')} className="text-xs text-blue-500 flex items-center">View All <ArrowUpRight className="w-3 h-3" /></button></h3>
                  <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={topPendingTeachers} layout="vertical"><CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} /><XAxis type="number" hide /><YAxis dataKey="name" type="category" width={120} tick={{fontSize: 12}} /><RechartsTooltip /><Bar dataKey="count" fill="#F59E0B" radius={[0, 4, 4, 0]} barSize={20} /></BarChart></ResponsiveContainer></div>
               </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col md:flex-row ${language === 'ar' ? 'md:flex-row-reverse' : ''}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <PrintModal /> 
      <MobileSettingsModal />

      {/* --- Sidebar (Desktop) --- */}
      <aside className={`bg-white border-r border-gray-200 w-64 flex-shrink-0 hidden md:flex flex-col h-screen fixed md:relative z-20`}>
        <div className="p-6 border-b border-gray-100">
           <div className="flex items-center gap-2 font-bold text-xl text-blue-700">
              <LayoutDashboard className="w-8 h-8" />
              <span>Remedial<br/><span className="text-sm text-gray-400 font-normal">{t('dashboardSubtitle')}</span></span>
           </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: 'overview', label: t('overview'), icon: LayoutDashboard }, 
            { id: 'teachers', label: t('teachers'), icon: Users }, 
            { id: 'student', label: t('students'), icon: UserCheck }
          ].map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === item.id ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}>
              <item.icon className="w-5 h-5" /> {item.label}
            </button>
          ))}
          <button onClick={() => setIsPrintModalOpen(true)} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors text-gray-600 hover:bg-gray-50">
             <Printer className="w-5 h-5" /> {t('reports')}
          </button>
        </nav>
        
        {/* Settings Panel in Sidebar */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
             <span className="text-xs text-gray-500 font-bold flex items-center gap-1"><Settings className="w-3 h-3" /> {t('language')}</span>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-4">
             {[
               { id: 'th', label: '🇹🇭' },
               { id: 'en', label: '🇬🇧' },
               { id: 'ms', label: '🇲🇾' },
               { id: 'ar', label: '🇸🇦' }
             ].map(l => (
               <button key={l.id} onClick={() => setLanguage(l.id)} className={`text-lg p-1 rounded-lg border flex items-center justify-center transition ${language === l.id ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-100' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                 {l.label}
               </button>
             ))}
          </div>
          
          <div className="flex items-center justify-between mb-2">
             <span className="text-xs text-gray-500 font-bold flex items-center gap-1"><Type className="w-3 h-3" /> {t('textSize')}</span>
             <span className="text-xs text-gray-500">{textSize}%</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
             <button onClick={() => setTextSize(Math.max(80, textSize - 10))} className="p-1.5 rounded-md bg-white shadow-sm hover:bg-gray-50 text-gray-600 active:scale-95 transition"><Minus className="w-3 h-3" /></button>
             <div className="flex-1 flex justify-center text-xs font-medium text-gray-500">Aa</div>
             <button onClick={() => setTextSize(Math.min(140, textSize + 10))} className="p-1.5 rounded-md bg-white shadow-sm hover:bg-gray-50 text-gray-600 active:scale-95 transition"><Plus className="w-3 h-3" /></button>
          </div>
        </div>
      </aside>

      {/* --- Bottom Nav (Mobile) --- */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-30 flex justify-around p-2 pb-safe">
         {[
            { id: 'overview', label: t('overview'), icon: LayoutDashboard }, 
            { id: 'teachers', label: t('teachers'), icon: Users }, 
            { id: 'student', label: t('students'), icon: UserCheck },
            { id: 'reports', label: t('reports'), icon: Printer }
          ].map(item => (
            <button 
              key={item.id} 
              onClick={() => item.id === 'reports' ? setIsPrintModalOpen(true) : setActiveTab(item.id)}
              className={`flex flex-col items-center p-2 rounded-lg ${activeTab === item.id && item.id !== 'reports' ? 'text-blue-600' : 'text-gray-500'}`}
            >
               <item.icon className="w-6 h-6" />
               <span className="text-[10px] font-medium mt-1">{item.label}</span>
            </button>
          ))}
      </div>

      <main className="flex-1 overflow-y-auto h-screen w-full">
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 sticky top-0 z-10 flex justify-between items-center">
           <h1 className="text-lg md:text-xl font-bold text-gray-800 truncate mr-2">
             {t(activeTab === 'overview' ? 'dashboardTitle' : activeTab === 'teachers' ? 'teachers' : activeTab === 'student' ? 'students' : 'reports')}
           </h1>
           <div className="flex items-center gap-3">
              <button onClick={() => setIsMobileSettingsOpen(true)} className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                 <Settings className="w-6 h-6" />
              </button>
              {loading ? <span className="flex items-center gap-2 text-xs text-blue-600 hidden md:flex"><RefreshCw className="w-3 h-3 animate-spin"/> {t('loading')}</span> : <div className="flex items-center gap-3"><div className="text-right hidden md:block"><p className="text-xs text-gray-400">{t('updateLast')}</p><p className="text-xs font-bold text-gray-700">{lastUpdated ? lastUpdated.toLocaleTimeString('th-TH') : '-'}</p></div><button onClick={fetchData} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 hover:text-blue-600 transition hidden md:block" title="Refresh"><RefreshCw className="w-5 h-5" /></button></div>}
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold hidden md:flex">A</div>
           </div>
        </header>
        <div className="p-4 md:p-8">{renderContent()}</div>
      </main>
    </div>
  );
}
