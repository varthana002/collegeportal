import { useEffect, useMemo, useState } from 'react';

const API_BASE = 'https://collegeportal-jolx.onrender.com';
const STORAGE_STUDENTS_KEY = 'jmc_students_50_each_v3';
const STORAGE_STAFF_KEY = 'jmc_staff_v3';
const STORAGE_CAMPUS_USER_KEY = 'jmc_campus_user_v3';
const MIN_PASSWORD_LEN = 7;

const UG_DEPTS = [
  { code: 'BCA', name: 'BCA (Computer Applications)', durationYears: 3 },
  { code: 'BCS', name: 'B.Sc Computer Science', durationYears: 3 },
  { code: 'BCOM', name: 'B.Com (General)', durationYears: 3 },
  { code: 'BBA', name: 'BBA (Business Administration)', durationYears: 3 },
  { code: 'ECE', name: 'B.Sc Electronics & Communication (ECE)', durationYears: 3 },
  { code: 'CIVIL', name: 'Civil & Infrastructure Engineering', durationYears: 4 }
];

const PG_DEPTS = [
  { code: 'MCA', name: 'MCA (Master of Computer Applications)', durationYears: 2 },
  { code: 'MCS', name: 'M.Sc Computer Science', durationYears: 2 },
  { code: 'MCOM', name: 'M.Com', durationYears: 2 },
  { code: 'MECE', name: 'M.Sc Applied Electronics (ECE)', durationYears: 2 },
  { code: 'MCIVIL', name: 'M.Sc Structural & Civil Engineering', durationYears: 4 }
];

const ALL_DEPARTMENTS = [...UG_DEPTS, ...PG_DEPTS];

function isEngineeringOrCivil(deptCode, deptName = '') {
  const c = String(deptCode || '').toUpperCase();
  const n = String(deptName || '').toLowerCase();
  return c === 'CIVIL' || c === 'MCIVIL' || n.includes('civil') || n.includes('engineering');
}

function ReactLogoBadge() {
  return (
    <span
      className="header-crest"
      title="React"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        borderRadius: 10,
        background: '#0f172a',
        color: '#61dafb',
        flexShrink: 0
      }}
    >
      <svg width="24" height="24" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    </span>
  );
}

const INITIAL_STAFF = [
  {
    staff_id: 'STF101',
    staff_name: 'Dr. Kavitha',
    email: 'kavitha@jmc.edu.in',
    password: 'password123',
    subject_code: 'CS5001',
    subject: 'Computer Science',
    designation: 'Assistant Professor',
    program_level: 'PG',
    dept_code: 'MCA',
    year: 1,
    department: 'PG MCA • Computer Science',
    status: 'Active'
  },
  {
    staff_id: 'STF102',
    staff_name: 'Meera Nair',
    email: 'meera.nair@jmc.edu.in',
    password: 'password123',
    subject_code: 'CA3002',
    subject: 'Computer Applications',
    designation: 'Associate Professor',
    program_level: 'UG',
    dept_code: 'BCA',
    year: 2,
    department: 'Computer Applications',
    status: 'Active'
  }
];

function create50PerDeptStudents() {
  const rows = [];
  const names = [
    'Diya', 'Karthik', 'Nandhini', 'Aarav', 'Praveen', 'Harini', 'Vikram', 'Kavya',
    'Surya', 'Ananya', 'Rohan', 'Priya', 'Dinesh', 'Shruti', 'Manoj', 'Deepika',
    'Arjun', 'Meera', 'Naveen', 'Swathi', 'Gokul', 'Lavanya', 'Harish', 'Pooja',
    'Santhosh', 'Divya', 'Vignesh', 'Keerthi', 'Anitha', 'Sneha'
  ];

  UG_DEPTS.forEach((dept, dIdx) => {
    const maxYr = isEngineeringOrCivil(dept.code, dept.name) ? 4 : 3;
    for (let i = 1; i <= 50; i++) {
      const seq = String(i).padStart(3, '0');
      const rollNo = `24UG${dept.code}${seq}`;
      const yr = ((i - 1) % maxYr) + 1;
      rows.push({
        roll_no: rollNo,
        name: `${names[(dIdx * 5 + i) % names.length]} (${dept.code}-${seq})`,
        email: `${rollNo.toLowerCase()}@jmc.edu.in`,
        password: 'password123',
        program_level: 'UG',
        department: dept.name,
        dept_code: dept.code,
        year: yr,
        batch_start: 2024,
        batch_end: 2024 + maxYr,
        phone: `9840${String(100000 + dIdx * 100 + i).slice(0, 6)}`
      });
    }
  });

  PG_DEPTS.forEach((dept, dIdx) => {
    const maxYr = isEngineeringOrCivil(dept.code, dept.name) ? 4 : 2;
    for (let i = 1; i <= 50; i++) {
      const seq = String(i).padStart(3, '0');
      const rollNo = `24PG${dept.code}${seq}`;
      const yr = ((i - 1) % maxYr) + 1;
      rows.push({
        roll_no: rollNo,
        name: `${names[(dIdx * 7 + i + 3) % names.length]} (${dept.code}-${seq})`,
        email: `${rollNo.toLowerCase()}@jmc.edu.in`,
        password: 'password123',
        program_level: 'PG',
        department: dept.name,
        dept_code: dept.code,
        year: yr,
        batch_start: 2024,
        batch_end: 2024 + maxYr,
        phone: `9841${String(300000 + dIdx * 100 + i).slice(0, 6)}`
      });
    }
  });

  return rows;
}

const NOTICES_DATA = [
  {
    id: 1,
    title: 'End-Semester Marksheet & Provisional Grade Card',
    date: '2026-11-28',
    dept: 'Dean Academics',
    targetView: 'marksheet',
    body: 'Select Department and Year to view End-Semester Marksheet subjects and credits.'
  },
  {
    id: 2,
    title: 'End-Semester DA & Practical Exam Timetable',
    date: '2026-11-30',
    dept: 'Controller of Examinations',
    targetView: 'da-practical',
    body: 'Select Department and Year to view Practical & DA exam dates, start time, and venue.'
  },
  {
    id: 3,
    title: 'Hall Ticket Download — UG & PG Examinations',
    date: '2026-11-26',
    dept: 'Examination Cell',
    targetView: 'hall-ticket',
    body: 'Enter Roll Number, Department, and Year to preview and download your Hall Ticket.'
  }
];

function getMarksheetByDeptYear(deptCode, year) {
  return [
    { code: `${deptCode}${year}01`, subject: `${deptCode} Core Course I`, credits: 4 },
    { code: `${deptCode}${year}02`, subject: `${deptCode} Core Course II`, credits: 4 },
    { code: `${deptCode}${year}03`, subject: `${deptCode} Elective Course`, credits: 3 },
    { code: `${deptCode}${year}04`, subject: `${deptCode} Practical Lab`, credits: 2 }
  ];
}

function getExamTimetableByDeptYear(deptCode, year) {
  const startTime = year === 1 ? '09:30 AM' : year === 2 ? '10:00 AM' : year === 3 ? '01:30 PM' : '02:00 PM';
  return [
    { date: '2026-12-03', startTime, exam: `${deptCode} Year ${year} — DA Internal Assessment`, venue: 'Main Block' },
    { date: '2026-12-06', startTime, exam: `${deptCode} Year ${year} — Practical Examination`, venue: `${deptCode} Lab` },
    { date: '2026-12-10', startTime, exam: `${deptCode} Year ${year} — End-Semester Exam`, venue: 'Exam Hall' }
  ];
}

function triggerFileDownload(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const EMPTY_STUDENT_ADMISSION = {
  roll_no: '',
  name: '',
  email: '',
  password: '',
  program_level: 'UG',
  department: '',
  year: 1,
  phone: ''
};

const EMPTY_STAFF_ADMISSION = {
  staff_id: '',
  staff_name: '',
  email: '',
  password: '',
  subject_code: '',
  subject: 'Computer Science',
  designation: '',
  program_level: 'PG',
  dept_code: 'MCA',
  year: 1
};

const EMPTY_CAMPUS_USER = {
  name: '',
  email: '',
  password: '',
  avatar: ''
};

export default function App() {
  const [page, setPage] = useState('student-portal');
  const [activeNoticeModal, setActiveNoticeModal] = useState(null);
  const [selectedStudentProfile, setSelectedStudentProfile] = useState(null);
  const [modalDeptCode, setModalDeptCode] = useState('BCA');
  const [modalYear, setModalYear] = useState(1);
  const [hallTicketRollNo, setHallTicketRollNo] = useState('');

  const [campusUser, setCampusUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CAMPUS_USER_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback below
    }
    return EMPTY_CAMPUS_USER;
  });
  const [showCampusProfileModal, setShowCampusProfileModal] = useState(false);
  const [profileDraft, setProfileDraft] = useState(campusUser);

  const [tickerIdx, setTickerIdx] = useState(0);
  const [notices, setNotices] = useState(NOTICES_DATA);
  const [noticeForm, setNoticeForm] = useState({
    title: '',
    dept: 'College Office',
    targetView: 'marksheet',
    body: ''
  });

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STUDENTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === ALL_DEPARTMENTS.length * 50) {
          return parsed;
        }
      }
    } catch {
      // Fallback below
    }
    const seeded = create50PerDeptStudents();
    try {
      localStorage.setItem(STORAGE_STUDENTS_KEY, JSON.stringify(seeded));
    } catch {
      // Ignore storage error
    }
    return seeded;
  });

  const [staffList, setStaffList] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STAFF_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback below
    }
    return INITIAL_STAFF;
  });

  const [statusMsg, setStatusMsg] = useState(null);

  const [studentLoginForm, setStudentLoginForm] = useState({
    roll_no: '',
    password: ''
  });
  const [loggedInStudent, setLoggedInStudent] = useState(null);

  const [staffLoginForm, setStaffLoginForm] = useState({
    staff_id: '',
    password: ''
  });
  const [loggedInStaff, setLoggedInStaff] = useState(null);

  const [staffForm, setStaffForm] = useState(EMPTY_STAFF_ADMISSION);
  const [editingStaffIdx, setEditingStaffIdx] = useState(null);
  const [studentForm, setStudentForm] = useState(EMPTY_STUDENT_ADMISSION);

  const [searchText, setSearchText] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [editRollNo, setEditRollNo] = useState(null);
  const [editStudentForm, setEditStudentForm] = useState({
    roll_no: '',
    name: '',
    email: '',
    program_level: 'UG',
    department: '',
    year: 1,
    phone: ''
  });

  const validateMinPassword = (pwd) => {
    if (String(pwd || '').length < MIN_PASSWORD_LEN) {
      setStatusMsg({
        type: 'err',
        text: `Password must be at least ${MIN_PASSWORD_LEN} characters long.`
      });
      return false;
    }
    return true;
  };

  const saveStudents = (next) => {
    setStudents(next);
    try {
      localStorage.setItem(STORAGE_STUDENTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const saveStaffList = (next) => {
    setStaffList(next);
    try {
      localStorage.setItem(STORAGE_STAFF_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const saveCampusUser = (next) => {
    setCampusUser(next);
    try {
      localStorage.setItem(STORAGE_CAMPUS_USER_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const handleCampusLogout = () => {
    saveCampusUser(EMPTY_CAMPUS_USER);
    setProfileDraft(EMPTY_CAMPUS_USER);
    setLoggedInStaff(null);
    setLoggedInStudent(null);
    setStaffLoginForm({ staff_id: '', password: '' });
    setStudentLoginForm({ roll_no: '', password: '' });
    setShowCampusProfileModal(false);
    setStatusMsg({ type: 'ok', text: 'Logged out from Knowledge Portal.' });
  };

  useEffect(() => {
    document.title = 'Knowledge Portal';
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % notices.length);
    }, 5500);
    return () => clearInterval(id);
  }, [notices.length]);

  const openNoticeView = (notice) => {
    setModalDeptCode('BCA');
    setModalYear(1);
    setHallTicketRollNo(loggedInStudent ? loggedInStudent.roll_no : '');
    setActiveNoticeModal(notice);
  };

  const openHallTicketModal = () => {
    setModalDeptCode('BCA');
    setModalYear(1);
    setHallTicketRollNo(loggedInStudent ? loggedInStudent.roll_no : '');
    setActiveNoticeModal({
      id: 'hall-ticket',
      title: 'Hall Ticket Download — UG & PG Examinations',
      date: '2026-11-30',
      dept: 'Examination Cell',
      targetView: 'hall-ticket',
      body: 'Enter Roll Number, Department, and Year to download your Hall Ticket.'
    });
  };

  const handleDownloadHallTicket = () => {
    const roll = hallTicketRollNo.trim() || 'STUDENT';
    const subjects = getMarksheetByDeptYear(modalDeptCode, modalYear);
    const exams = getExamTimetableByDeptYear(modalDeptCode, modalYear);
    const lines = [
      'KNOWLEDGE PORTAL - UG & PG CAMPUS',
      'EXAMINATION HALL TICKET',
      '----------------------------------------',
      `Roll Number : ${roll}`,
      `Department  : ${modalDeptCode}`,
      `Year        : Year ${modalYear}`,
      '',
      'REGISTERED COURSES:',
      ...subjects.map((s) => `- ${s.code} | ${s.subject} (${s.credits} Credits)`),
      '',
      'EXAMINATION & PRACTICAL SCHEDULE:',
      ...exams.map((ex) => `- ${ex.date} | ${ex.startTime} | ${ex.exam} | Venue: ${ex.venue}`)
    ];
    triggerFileDownload(`Hall_Ticket_${roll}_${modalDeptCode}_Y${modalYear}.txt`, lines.join('\n'));
    setStatusMsg({ type: 'ok', text: `Hall Ticket downloaded for ${roll} (${modalDeptCode} Year ${modalYear}).` });
  };

  const handleDownloadPracticalSchedule = () => {
    const exams = getExamTimetableByDeptYear(modalDeptCode, modalYear);
    const lines = [
      'KNOWLEDGE PORTAL - UG & PG CAMPUS',
      `DA & PRACTICAL EXAM TIMETABLE (${modalDeptCode} - Year ${modalYear})`,
      '------------------------------------------------------------',
      ...exams.map((ex) => `${ex.date} | ${ex.startTime} | ${ex.exam} | Venue: ${ex.venue}`)
    ];
    triggerFileDownload(`Practical_Exam_Schedule_${modalDeptCode}_Y${modalYear}.txt`, lines.join('\n'));
    setStatusMsg({ type: 'ok', text: `Practical & Exam schedule downloaded for ${modalDeptCode} Year ${modalYear}.` });
  };

  const handlePublishNotice = (e) => {
    e.preventDefault();
    if (!noticeForm.title.trim()) {
      setStatusMsg({ type: 'err', text: 'Please enter Notice Title.' });
      return;
    }
    const created = {
      id: Date.now(),
      title: noticeForm.title.trim(),
      date: new Date().toISOString().slice(0, 10),
      dept: noticeForm.dept.trim() || 'College Office',
      targetView: noticeForm.targetView,
      body: noticeForm.body.trim() || `${noticeForm.title.trim()} — Official circular.`
    };
    setNotices((prev) => [created, ...prev]);
    setTickerIdx(0);
    setNoticeForm({ title: '', dept: 'College Office', targetView: 'marksheet', body: '' });
    setStatusMsg({ type: 'ok', text: `Notice published: ${created.title}` });
  };

  const handleStaffSignIn = (e) => {
    e.preventDefault();
    const idTrim = staffLoginForm.staff_id.trim();
    const passTrim = staffLoginForm.password;
    if (!idTrim || !passTrim) {
      setStatusMsg({ type: 'err', text: 'Enter Staff ID and Password.' });
      return;
    }
    if (!validateMinPassword(passTrim)) return;

    const matched = staffList.find((st) => {
      return String(st.staff_id).trim().toLowerCase() === idTrim.toLowerCase();
    });
    const sessionStaff = matched || {
      staff_id: idTrim,
      staff_name: idTrim,
      email: `${idTrim.toLowerCase()}@college.edu.in`,
      designation: 'Faculty',
      department: 'UG & PG Campus'
    };
    setLoggedInStaff(sessionStaff);
    saveCampusUser({
      name: sessionStaff.staff_name,
      email: sessionStaff.email || '',
      password: passTrim,
      avatar: campusUser.avatar || ''
    });
    setStatusMsg({ type: 'ok', text: `Staff Portal signed in (${sessionStaff.staff_id}).` });
  };

  const handleStudentSignIn = async (e) => {
    e.preventDefault();
    const roll = studentLoginForm.roll_no.trim();
    const pass = studentLoginForm.password;
    if (!roll || !pass) {
      setStatusMsg({ type: 'err', text: 'Enter Roll Number and Password.' });
      return;
    }
    if (!validateMinPassword(pass)) return;

    try {
      await fetch(`${API_BASE}/portal/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roll_no: roll, password: pass })
      });
    } catch {
      // Local check continues
    }
    const found = students.find((s) => {
      return String(s.roll_no).trim().toLowerCase() === roll.toLowerCase();
    });
    const sessionStudent = found || {
      roll_no: roll,
      name: roll,
      email: `${roll.toLowerCase()}@college.edu.in`,
      program_level: roll.toUpperCase().includes('PG') ? 'PG' : 'UG',
      department: 'UG & PG Campus',
      year: 1
    };
    setLoggedInStudent(sessionStudent);
    saveCampusUser({
      name: sessionStudent.name,
      email: sessionStudent.email || '',
      password: pass,
      avatar: campusUser.avatar || ''
    });
    setStatusMsg({ type: 'ok', text: `Student Portal signed in (${sessionStudent.roll_no}).` });
  };

  const handleStaffAdmissionSubmit = (e) => {
    e.preventDefault();
    if (!staffForm.staff_id.trim() || !staffForm.staff_name.trim() || !staffForm.email.trim()) {
      setStatusMsg({ type: 'err', text: 'Fill Staff ID, Faculty Name, and Official Email.' });
      return;
    }
    if (!validateMinPassword(staffForm.password)) return;

    const entry = {
      staff_id: staffForm.staff_id.trim(),
      staff_name: staffForm.staff_name.trim(),
      email: staffForm.email.trim(),
      password: staffForm.password,
      subject_code: staffForm.subject_code.trim() || 'CS5001',
      subject: staffForm.subject.trim() || 'Computer Science',
      designation: staffForm.designation || 'Assistant Professor',
      program_level: staffForm.program_level,
      dept_code: staffForm.dept_code,
      year: Number(staffForm.year) || 1,
      department: `${staffForm.program_level} ${staffForm.dept_code} • ${staffForm.subject || 'Computer Science'}`,
      status: 'Active'
    };

    if (editingStaffIdx !== null) {
      const updated = staffList.map((item, idx) => {
        return idx === editingStaffIdx ? entry : item;
      });
      saveStaffList(updated);
      setEditingStaffIdx(null);
      setStatusMsg({ type: 'ok', text: `Updated staff ${entry.staff_name} (${entry.staff_id}).` });
    } else {
      saveStaffList([...staffList, entry]);
      setStatusMsg({ type: 'ok', text: `Staff admitted: ${entry.staff_name} (${entry.staff_id}).` });
    }

    setStaffForm(EMPTY_STAFF_ADMISSION);
  };

  const handleStudentAdmissionSubmit = async (e) => {
    e.preventDefault();
    const roll = studentForm.roll_no.trim();
    const deptList = studentForm.program_level === 'PG' ? PG_DEPTS : UG_DEPTS;
    const chosenDept = deptList.find((d) => {
      return d.name === studentForm.department;
    });

    if (!roll || !studentForm.name.trim() || !studentForm.email.trim() || !studentForm.password || !studentForm.department) {
      setStatusMsg({ type: 'err', text: 'Please fill all required student admission fields.' });
      return;
    }
    if (!validateMinPassword(studentForm.password)) return;

    const maxYr = chosenDept ? chosenDept.durationYears : isEngineeringOrCivil('', studentForm.department) ? 4 : 3;
    const yr = Math.min(Number(studentForm.year) || 1, maxYr);
    const newStudent = {
      roll_no: roll,
      name: studentForm.name.trim(),
      email: studentForm.email.trim(),
      password: studentForm.password,
      program_level: studentForm.program_level,
      department: studentForm.department,
      dept_code: chosenDept ? chosenDept.code : studentForm.department.slice(0, 4).toUpperCase(),
      year: yr,
      batch_start: 2024,
      batch_end: 2024 + maxYr,
      phone: studentForm.phone.trim()
    };

    try {
      await fetch(`${API_BASE}/students/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent)
      });
    } catch {
      // Local persistence continues
    }

    const remaining = students.filter((s) => {
      return s.roll_no !== roll;
    });
    saveStudents([...remaining, newStudent]);
    setStudentForm(EMPTY_STUDENT_ADMISSION);
    setStatusMsg({ type: 'ok', text: `Student admitted: ${newStudent.name} (${roll}).` });
  };

  const startEditStudent = (st) => {
    setEditRollNo(st.roll_no);
    setEditStudentForm({
      roll_no: st.roll_no,
      name: st.name,
      email: st.email,
      program_level: st.program_level,
      department: st.department,
      year: st.year,
      phone: st.phone || ''
    });
  };

  const saveEditedStudent = async (e) => {
    e.preventDefault();
    const maxYr = isEngineeringOrCivil('', editStudentForm.department) ? 4 : 3;
    const updated = { ...editStudentForm, year: Math.min(Number(editStudentForm.year) || 1, maxYr) };
    try {
      await fetch(`${API_BASE}/students/${encodeURIComponent(editRollNo)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch {
      // Local update continues
    }
    const nextList = students.map((s) => {
      return s.roll_no === editRollNo ? { ...s, ...updated } : s;
    });
    saveStudents(nextList);
    setEditRollNo(null);
    setStatusMsg({ type: 'ok', text: `Updated student ${updated.roll_no}.` });
  };

  const deleteStudent = async (rollNo) => {
    try {
      await fetch(`${API_BASE}/students/${encodeURIComponent(rollNo)}`, { method: 'DELETE' });
    } catch {
      // Local delete continues
    }
    const nextList = students.filter((s) => {
      return s.roll_no !== rollNo;
    });
    saveStudents(nextList);
    setStatusMsg({ type: 'ok', text: `Deleted student ${rollNo}.` });
  };

  const handleAvatarFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProfileDraft((prev) => ({ ...prev, avatar: String(reader.result || '') }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCampusProfile = (e) => {
    e.preventDefault();
    if (profileDraft.password && !validateMinPassword(profileDraft.password)) return;
    saveCampusUser(profileDraft);
    setShowCampusProfileModal(false);
    setStatusMsg({ type: 'ok', text: 'Knowledge Portal profile updated.' });
  };

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchLvl = levelFilter === 'ALL' || s.program_level === levelFilter;
      const q = searchText.trim().toLowerCase();
      const matchQ =
        !q ||
        String(s.roll_no).toLowerCase().includes(q) ||
        String(s.name).toLowerCase().includes(q) ||
        String(s.department).toLowerCase().includes(q);
      return matchLvl && matchQ;
    });
  }, [students, levelFilter, searchText]);

  const ugCount = useMemo(() => {
    return students.filter((s) => {
      return s.program_level === 'UG';
    }).length;
  }, [students]);

  const pgCount = useMemo(() => {
    return students.filter((s) => {
      return s.program_level === 'PG';
    }).length;
  }, [students]);

  const currentNotice = notices[tickerIdx] || notices[0];
  const deptOptionsForStudentAdmission =
    studentForm.program_level === 'PG' ? PG_DEPTS : UG_DEPTS;
  const studentAdmissionMaxYear = isEngineeringOrCivil('', studentForm.department) ? 4 : 3;
  const modalMaxYear = isEngineeringOrCivil(modalDeptCode) ? 4 : 3;
  const isCampusLoggedIn = Boolean(campusUser.name || campusUser.email || loggedInStaff || loggedInStudent);

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="header-left">
          <ReactLogoBadge />
          <div>
            <h1 className="header-brand-title">Knowledge Portal</h1>
            <p className="header-brand-sub">Knowledge Portal - UG &amp; PG Campus</p>
          </div>
        </div>

        <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="btn-outline-sm"
            style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            onClick={() => {
              setProfileDraft(campusUser);
              setShowCampusProfileModal(true);
            }}
          >
            {campusUser.avatar ? (
              <img
                src={campusUser.avatar}
                alt="Profile"
                style={{ width: 22, height: 22, borderRadius: '50%', objectFit: 'cover' }}
              />
            ) : (
              <span>👤</span>
            )}
            <span>{campusUser.name ? campusUser.name : 'Knowledge Portal'}</span>
          </button>

          {isCampusLoggedIn && (
            <button
              type="button"
              className="btn-del-outline"
              onClick={handleCampusLogout}
            >
              Logout
            </button>
          )}
        </div>
      </header>

      <div className="workspace-row">
        <aside className="left-sidebar">
          {[
            { id: 'home', icon: '🏠', label: 'Home' },
            { id: 'students', icon: '👥', label: `Students Admin (${students.length})` },
            { id: 'admission', icon: '📝', label: 'Admission' },
            { id: 'staff-admission', icon: '📋', label: `Staff Admission (${staffList.length})` },
            { id: 'student-portal', icon: '🎓', label: 'Student Portal' },
            { id: 'staff-portal', icon: '👨‍🏫', label: 'Staff Portal' }
          ].map((nav) => {
            return (
              <button
                key={nav.id}
                type="button"
                className={`side-nav-item ${page === nav.id ? 'active' : ''}`}
                onClick={() => {
                  setPage(nav.id);
                }}
              >
                <span>{nav.icon}</span>
                <span>{nav.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            className="side-nav-item"
            onClick={openHallTicketModal}
          >
            <span>🎫</span>
            <span>Hall Ticket (Download)</span>
          </button>

          <button
            type="button"
            className="side-nav-item"
            onClick={() => {
              openNoticeView({
                id: 'practical-side',
                title: 'End-Semester DA & Practical Exam Timetable',
                date: '2026-11-30',
                dept: 'Controller of Examinations',
                targetView: 'da-practical',
                body: 'View and download Practical & DA exam schedule.'
              });
            }}
          >
            <span>🧪</span>
            <span>Practical &amp; Exam</span>
          </button>
        </aside>

        <main className="main-content">
          {currentNotice && (
            <div className="flash-bar">
              <button
                type="button"
                className="flash-trigger"
                onClick={() => {
                  openNoticeView(currentNotice);
                }}
              >
                <span className="flash-pill">FLASH NOTICE</span>
                <span className="flash-title">
                  {currentNotice.title}
                  <span className="flash-open">→ Click to Open</span>
                </span>
              </button>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="arrow-btn"
                  onClick={() => {
                    setTickerIdx((p) => {
                      return (p - 1 + notices.length) % notices.length;
                    });
                  }}
                >
                  ◀
                </button>
                <button
                  type="button"
                  className="arrow-btn"
                  onClick={() => {
                    setTickerIdx((p) => {
                      return (p + 1) % notices.length;
                    });
                  }}
                >
                  ▶
                </button>
              </div>
            </div>
          )}

          {statusMsg && (
            <div className={`status-banner ${statusMsg.type === 'err' ? 'err' : 'ok'}`}>
              {statusMsg.text}
            </div>
          )}

          {page === 'student-portal' && (
            <section className="ui-card">
              <div className="ui-card-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <h2>Student Portal</h2>
                  <span className="blue-badge">UG &amp; PG Access</span>
                </div>
                {loggedInStudent && (
                  <button
                    type="button"
                    className="btn-del-outline"
                    onClick={() => {
                      setLoggedInStudent(null);
                      setStudentLoginForm({ roll_no: '', password: '' });
                      setStatusMsg({ type: 'ok', text: 'Logged out from Student Portal.' });
                    }}
                  >
                    Logout
                  </button>
                )}
              </div>

              {!loggedInStudent ? (
                <form onSubmit={handleStudentSignIn} className="form-grid-4">
                  <div className="input-group">
                    <label>Roll Number</label>
                    <input
                      placeholder="Enter Roll Number"
                      value={studentLoginForm.roll_no}
                      onChange={(e) => {
                        setStudentLoginForm({ ...studentLoginForm, roll_no: e.target.value });
                      }}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Password (Min {MIN_PASSWORD_LEN} chars)</label>
                    <input
                      type="password"
                      minLength={MIN_PASSWORD_LEN}
                      placeholder={`Min ${MIN_PASSWORD_LEN} characters`}
                      value={studentLoginForm.password}
                      onChange={(e) => {
                        setStudentLoginForm({ ...studentLoginForm, password: e.target.value });
                      }}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Campus Level</label>
                    <select defaultValue="">
                      <option value="">-- Select Level --</option>
                      <option value="UG">UG (Undergraduate)</option>
                      <option value="PG">PG (Postgraduate)</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button type="submit" className="btn-blue-full">
                      Sign In to Student Portal
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, padding: 14, borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <div>
                    <strong>{loggedInStudent.name}</strong> ({loggedInStudent.roll_no}) —{' '}
                    {loggedInStudent.program_level} Year {loggedInStudent.year} • {loggedInStudent.department}
                  </div>
                  <button
                    type="button"
                    className="btn-del-outline"
                    onClick={() => {
                      setLoggedInStudent(null);
                      setStudentLoginForm({ roll_no: '', password: '' });
                      setStatusMsg({ type: 'ok', text: 'Logged out from Student Portal.' });
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}

              <div style={{ marginTop: 18 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 6 }}>Quick Links</div>
                <button type="button" className="quick-link-row" onClick={openHallTicketModal}>
                  <span>🎫 Hall Ticket (Download)</span>
                  <span>›</span>
                </button>
                <button
                  type="button"
                  className="quick-link-row"
                  onClick={() => {
                    openNoticeView({
                      title: 'End-Semester Marksheet',
                      dept: 'Dean Academics',
                      targetView: 'marksheet',
                      body: 'Select Department and Year to view subjects and credits.'
                    });
                  }}
                >
                  <span>📄 End-Semester Marksheet</span>
                  <span>›</span>
                </button>
                <button
                  type="button"
                  className="quick-link-row"
                  onClick={() => {
                    openNoticeView({
                      title: 'End-Semester DA & Practical Exam Timetable',
                      dept: 'Controller of Examinations',
                      targetView: 'da-practical',
                      body: 'Select Department and Year to check Practical & Exam schedule.'
                    });
                  }}
                >
                  <span>🧪 Practical &amp; Exam Timetable</span>
                  <span>›</span>
                </button>
              </div>
            </section>
          )}

          {page === 'staff-portal' && (
            <section className="ui-card">
              <div className="ui-card-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <h2>Staff Portal</h2>
                  <span className="pill-active">Faculty Access</span>
                </div>
                {loggedInStaff && (
                  <button
                    type="button"
                    className="btn-del-outline"
                    onClick={() => {
                      setLoggedInStaff(null);
                      setStaffLoginForm({ staff_id: '', password: '' });
                      setStatusMsg({ type: 'ok', text: 'Logged out from Staff Portal.' });
                    }}
                  >
                    Logout
                  </button>
                )}
              </div>

              {!loggedInStaff ? (
                <form onSubmit={handleStaffSignIn} className="form-grid-4">
                  <div className="input-group">
                    <label>Staff ID</label>
                    <input
                      placeholder="Enter Staff ID"
                      value={staffLoginForm.staff_id}
                      onChange={(e) => {
                        setStaffLoginForm({ ...staffLoginForm, staff_id: e.target.value });
                      }}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Password (Min {MIN_PASSWORD_LEN} chars)</label>
                    <input
                      type="password"
                      minLength={MIN_PASSWORD_LEN}
                      placeholder={`Min ${MIN_PASSWORD_LEN} characters`}
                      value={staffLoginForm.password}
                      onChange={(e) => {
                        setStaffLoginForm({ ...staffLoginForm, password: e.target.value });
                      }}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Department</label>
                    <select defaultValue="">
                      <option value="">-- Select Department --</option>
                      {ALL_DEPARTMENTS.map((d) => {
                        return (
                          <option key={d.code} value={d.code}>{d.name}</option>
                        );
                      })}
                    </select>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button type="submit" className="btn-dark-navy" style={{ width: '100%' }}>
                      Sign In to Staff Portal
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, padding: 14, borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <div>
                    <strong>{loggedInStaff.staff_name}</strong> ({loggedInStaff.staff_id}) —{' '}
                    {loggedInStaff.designation || 'Faculty'} • {loggedInStaff.department || 'UG & PG Campus'}
                  </div>
                  <button
                    type="button"
                    className="btn-del-outline"
                    onClick={() => {
                      setLoggedInStaff(null);
                      setStaffLoginForm({ staff_id: '', password: '' });
                      setStatusMsg({ type: 'ok', text: 'Logged out from Staff Portal.' });
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </section>
          )}

          {page === 'staff-admission' && (
            <div>
              <section className="ui-card">
                <div className="ui-card-head">
                  <h2>Staff Admission (Faculty Onboarding)</h2>
                  <span className="blue-badge">Staff Login Ready</span>
                </div>

                <form onSubmit={handleStaffAdmissionSubmit}>
                  <div className="form-grid-4">
                    <div className="input-group">
                      <label>Staff ID <span className="req-star">*</span></label>
                      <input
                        placeholder="Enter Staff ID"
                        value={staffForm.staff_id}
                        onChange={(e) => {
                          setStaffForm({ ...staffForm, staff_id: e.target.value });
                        }}
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Faculty Name <span className="req-star">*</span></label>
                      <input
                        placeholder="Enter full name"
                        value={staffForm.staff_name}
                        onChange={(e) => {
                          setStaffForm({ ...staffForm, staff_name: e.target.value });
                        }}
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Official Email <span className="req-star">*</span></label>
                      <input
                        type="email"
                        placeholder="faculty@college.edu.in"
                        value={staffForm.email}
                        onChange={(e) => {
                          setStaffForm({ ...staffForm, email: e.target.value });
                        }}
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Portal Password (Min {MIN_PASSWORD_LEN}) <span className="req-star">*</span></label>
                      <input
                        type="password"
                        minLength={MIN_PASSWORD_LEN}
                        placeholder={`Min ${MIN_PASSWORD_LEN} characters`}
                        value={staffForm.password}
                        onChange={(e) => {
                          setStaffForm({ ...staffForm, password: e.target.value });
                        }}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-grid-2" style={{ marginTop: 14 }}>
                    <div className="input-group">
                      <label>Department <span className="req-star">*</span></label>
                      <select
                        value={staffForm.subject}
                        onChange={(e) => {
                          setStaffForm({ ...staffForm, subject: e.target.value });
                        }}
                      >
                        <option value="Computer Science">Computer Science</option>
                        <option value="Computer Applications">Computer Applications</option>
                        <option value="Civil Engineering">Civil Engineering</option>
                        <option value="Commerce">Commerce</option>
                      </select>
                    </div>
                    <div className="input-group">
                      <label>Designation</label>
                      <select
                        value={staffForm.designation}
                        onChange={(e) => {
                          setStaffForm({ ...staffForm, designation: e.target.value });
                        }}
                      >
                        <option value="">-- Select Designation --</option>
                        <option value="Assistant Professor">Assistant Professor</option>
                        <option value="Associate Professor">Associate Professor</option>
                        <option value="Professor & Head">Professor &amp; Head</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginTop: 16 }}>
                    <button type="submit" className="btn-dark-navy">
                      {editingStaffIdx !== null ? 'Update Staff Admission' : 'Submit Staff Admission'}
                    </button>
                  </div>
                </form>
              </section>

              <section className="ui-card">
                <div className="ui-card-head">
                  <h2>Admitted Staff Directory ({staffList.length})</h2>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>STAFF ID</th>
                        <th>FACULTY NAME</th>
                        <th>DEPARTMENT</th>
                        <th>DESIGNATION</th>
                        <th>STATUS</th>
                        <th>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {staffList.map((st, idx) => {
                        return (
                          <tr key={`${st.staff_id}-${idx}`}>
                            <td>{st.staff_id}</td>
                            <td>{st.staff_name}</td>
                            <td>{st.subject || st.department}</td>
                            <td>{st.designation || 'Assistant Professor'}</td>
                            <td><span className="pill-active">Active</span></td>
                            <td style={{ display: 'flex', gap: 8 }}>
                              <button
                                type="button"
                                className="btn-outline-sm"
                                onClick={() => {
                                  setEditingStaffIdx(idx);
                                  setStaffForm({
                                    ...EMPTY_STAFF_ADMISSION,
                                    staff_id: st.staff_id,
                                    staff_name: st.staff_name,
                                    email: st.email || 'faculty@college.edu.in',
                                    password: st.password || '',
                                    subject: st.subject || 'Computer Science',
                                    designation: st.designation || ''
                                  });
                                }}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn-del-outline"
                                onClick={() => {
                                  const nextStaff = staffList.filter((_, i) => {
                                    return i !== idx;
                                  });
                                  saveStaffList(nextStaff);
                                }}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {page === 'admission' && (
            <section className="ui-card">
              <div className="ui-card-head">
                <h2>Student Admission (UG / PG)</h2>
                <span className="ready-badge">Portal Login Ready</span>
              </div>

              <form onSubmit={handleStudentAdmissionSubmit}>
                <div className="form-grid-4">
                  <div className="input-group">
                    <label>Roll Number <span className="req-star">*</span></label>
                    <input
                      placeholder="Enter Roll No"
                      value={studentForm.roll_no}
                      onChange={(e) => {
                        setStudentForm({ ...studentForm, roll_no: e.target.value });
                      }}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Student Name <span className="req-star">*</span></label>
                    <input
                      placeholder="Enter full name"
                      value={studentForm.name}
                      onChange={(e) => {
                        setStudentForm({ ...studentForm, name: e.target.value });
                      }}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Email ID <span className="req-star">*</span></label>
                    <input
                      type="email"
                      placeholder="student@college.edu.in"
                      value={studentForm.email}
                      onChange={(e) => {
                        setStudentForm({ ...studentForm, email: e.target.value });
                      }}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Portal Password (Min {MIN_PASSWORD_LEN}) <span className="req-star">*</span></label>
                    <input
                      type="password"
                      minLength={MIN_PASSWORD_LEN}
                      placeholder={`Min ${MIN_PASSWORD_LEN} characters`}
                      value={studentForm.password}
                      onChange={(e) => {
                        setStudentForm({ ...studentForm, password: e.target.value });
                      }}
                      required
                    />
                  </div>
                </div>

                <div className="form-grid-4" style={{ marginTop: 14 }}>
                  <div className="input-group">
                    <label>Select UG or PG <span className="req-star">*</span></label>
                    <select
                      value={studentForm.program_level}
                      onChange={(e) => {
                        setStudentForm({
                          ...studentForm,
                          program_level: e.target.value,
                          department: '',
                          year: 1
                        });
                      }}
                    >
                      <option value="UG">UG (Undergraduate)</option>
                      <option value="PG">PG (Postgraduate)</option>
                    </select>
                  </div>

                  <div className="input-group">
                    <label>Select {studentForm.program_level} Department <span className="req-star">*</span></label>
                    <select
                      value={studentForm.department}
                      onChange={(e) => {
                        setStudentForm({ ...studentForm, department: e.target.value, year: 1 });
                      }}
                      required
                    >
                      <option value="">-- Choose {studentForm.program_level} Department --</option>
                      {deptOptionsForStudentAdmission.map((d) => {
                        return (
                          <option key={d.code} value={d.name}>
                            {d.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div className="input-group">
                    <label>Year <span className="req-star">*</span></label>
                    <select
                      value={studentForm.year}
                      onChange={(e) => {
                        setStudentForm({ ...studentForm, year: Number(e.target.value) });
                      }}
                    >
                      {Array.from({ length: studentAdmissionMaxYear }, (_, idx) => idx + 1).map((yr) => {
                        return (
                          <option key={yr} value={yr}>Year {yr}</option>
                        );
                      })}
                    </select>
                  </div>

                  <div className="input-group">
                    <label>Phone</label>
                    <input
                      placeholder="10-digit mobile"
                      value={studentForm.phone}
                      onChange={(e) => {
                        setStudentForm({ ...studentForm, phone: e.target.value });
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: 18 }}>
                  <button type="submit" className="btn-dark-navy">
                    Submit Student Admission
                  </button>
                </div>
              </form>
            </section>
          )}

          {page === 'students' && (
            <section className="ui-card">
              <div className="ui-card-head">
                <div>
                  <h2>Students Admin ({students.length} Students • 50 per Dept across All Depts)</h2>
                  <p className="ui-card-sub">
                    Click any <strong>Student Name</strong> to view Year, Class (UG/PG), Department, and Batch Years.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <input
                    style={{ width: 220 }}
                    placeholder="Filter Roll No, Name, Dept..."
                    value={searchText}
                    onChange={(e) => {
                      setSearchText(e.target.value);
                    }}
                  />
                  {['ALL', 'UG', 'PG'].map((lvl) => {
                    return (
                      <button
                        key={lvl}
                        type="button"
                        className={`btn-outline-sm ${levelFilter === lvl ? 'active-filter' : ''}`}
                        onClick={() => {
                          setLevelFilter(lvl);
                        }}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {editRollNo && (
                <form
                  onSubmit={saveEditedStudent}
                  style={{
                    padding: 14,
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: 10,
                    marginBottom: 14
                  }}
                >
                  <div className="form-grid-4">
                    <div className="input-group">
                      <label>Name</label>
                      <input
                        value={editStudentForm.name}
                        onChange={(e) => {
                          setEditStudentForm({ ...editStudentForm, name: e.target.value });
                        }}
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Department</label>
                      <input
                        value={editStudentForm.department}
                        onChange={(e) => {
                          setEditStudentForm({ ...editStudentForm, department: e.target.value });
                        }}
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Year</label>
                      <input
                        type="number"
                        min="1"
                        max="4"
                        value={editStudentForm.year}
                        onChange={(e) => {
                          setEditStudentForm({ ...editStudentForm, year: e.target.value });
                        }}
                        required
                      />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
                      <button type="submit" className="btn-dark-navy">Save</button>
                      <button
                        type="button"
                        className="btn-outline-sm"
                        onClick={() => {
                          setEditRollNo(null);
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>ROLL NO</th>
                      <th>STUDENT NAME (CLICK)</th>
                      <th>CLASS (UG/PG)</th>
                      <th>DEPARTMENT</th>
                      <th>YEAR</th>
                      <th>BATCH</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.slice(0, 150).map((st) => {
                      return (
                        <tr key={st.roll_no}>
                          <td><strong>{st.roll_no}</strong></td>
                          <td>
                            <button
                              type="button"
                              className="student-name-btn"
                              onClick={() => {
                                setSelectedStudentProfile(st);
                              }}
                            >
                              {st.name}
                            </button>
                          </td>
                          <td>
                            <span className={st.program_level === 'PG' ? 'pill-pg' : 'pill-ug'}>
                              {st.program_level}
                            </span>
                          </td>
                          <td>{st.department}</td>
                          <td>Year {st.year}</td>
                          <td>{st.batch_start} – {st.batch_end}</td>
                          <td style={{ display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              className="btn-outline-sm"
                              onClick={() => {
                                startEditStudent(st);
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn-del-outline"
                              onClick={() => {
                                deleteStudent(st.roll_no);
                              }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {page === 'home' && (
            <div>
              <section className="hero-panel">
                <div>
                  <span className="hero-kicker">KNOWLEDGE PORTAL - UG &amp; PG CAMPUS</span>
                  <h2>Knowledge Portal — UG &amp; PG Digital Campus</h2>
                  <p>
                    50 students per department across all UG &amp; PG departments, Staff Admission, clickable notices,
                    Hall Ticket download, and separate Student &amp; Staff Portals.
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn-amber"
                      onClick={() => {
                        setPage('student-portal');
                      }}
                    >
                      Open Student Portal →
                    </button>
                    <button
                      type="button"
                      className="btn-outline-sm"
                      onClick={openHallTicketModal}
                    >
                      Download Hall Ticket
                    </button>
                  </div>
                </div>

                <div className="stats-grid-2x2">
                  <div className="stat-box">
                    <strong>{students.length}</strong>
                    <span>Total Students (50 / Dept)</span>
                  </div>
                  <div className="stat-box">
                    <strong>{ugCount} / {pgCount}</strong>
                    <span>UG / PG Students Count</span>
                  </div>
                  <div className="stat-box">
                    <strong>{staffList.length}</strong>
                    <span>Admitted Staff</span>
                  </div>
                  <div className="stat-box">
                    <strong>{notices.length}</strong>
                    <span>Active Notices</span>
                  </div>
                </div>
              </section>

              <div className="grid-2">
                <section className="ui-card">
                  <div className="ui-card-head">
                    <h3>Official Notices (End-Semester, Practical &amp; Hall Ticket)</h3>
                    <span className="blue-badge">Interactive</span>
                  </div>
                  {notices.map((n) => {
                    return (
                      <div
                        key={n.id}
                        className="notice-card-item"
                        onClick={() => {
                          openNoticeView(n);
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                          <strong>{n.title}</strong>
                          <span className="blue-badge">{n.date}</span>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 2 }}>{n.dept}</div>
                        <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: '#334155' }}>{n.body}</p>
                      </div>
                    );
                  })}
                </section>

                <section className="ui-card">
                  <div className="ui-card-head">
                    <h3>Publish New Notice</h3>
                  </div>
                  <form onSubmit={handlePublishNotice} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div className="form-grid-2">
                      <div className="input-group">
                        <label>Notice Title *</label>
                        <input
                          placeholder="Notice Title"
                          value={noticeForm.title}
                          onChange={(e) => {
                            setNoticeForm({ ...noticeForm, title: e.target.value });
                          }}
                          required
                        />
                      </div>
                      <div className="input-group">
                        <label>Schedule View</label>
                        <select
                          value={noticeForm.targetView}
                          onChange={(e) => {
                            setNoticeForm({ ...noticeForm, targetView: e.target.value });
                          }}
                        >
                          <option value="marksheet">End-Semester Marksheet</option>
                          <option value="da-practical">DA &amp; Practical Exam Timetable</option>
                          <option value="hall-ticket">Hall Ticket (Download)</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="input-group">
                        <label>Department / Office</label>
                        <input
                          value={noticeForm.dept}
                          onChange={(e) => {
                            setNoticeForm({ ...noticeForm, dept: e.target.value });
                          }}
                        />
                      </div>
                      <div className="input-group">
                        <label>Notice Details (Optional)</label>
                        <input
                          placeholder="Notice Details"
                          value={noticeForm.body}
                          onChange={(e) => {
                            setNoticeForm({ ...noticeForm, body: e.target.value });
                          }}
                        />
                      </div>
                    </div>

                    <button type="submit" className="btn-dark-navy" style={{ width: '100%' }}>
                      Publish Notice
                    </button>
                  </form>
                </section>
              </div>
            </div>
          )}
        </main>
      </div>

      {showCampusProfileModal && (
        <div
          className="modal-overlay"
          onClick={() => {
            setShowCampusProfileModal(false);
          }}
        >
          <div
            className="modal-card"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="blue-badge">Knowledge Portal Profile</span>
              <div style={{ display: 'flex', gap: 8 }}>
                {isCampusLoggedIn && (
                  <button
                    type="button"
                    className="btn-del-outline"
                    onClick={handleCampusLogout}
                  >
                    Logout
                  </button>
                )}
                <button
                  type="button"
                  className="btn-outline-sm"
                  onClick={() => {
                    setShowCampusProfileModal(false);
                  }}
                >
                  Close ✕
                </button>
              </div>
            </div>

            <form onSubmit={handleSaveCampusProfile} style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                {profileDraft.avatar ? (
                  <img
                    src={profileDraft.avatar}
                    alt="User Avatar"
                    style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', border: '2px solid #cbd5e1' }}
                  />
                ) : (
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#e2e8f0', display: 'grid', placeItems: 'center', fontSize: '1.5rem' }}>
                    👤
                  </div>
                )}
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Change Profile Image</label>
                  <input type="file" accept="image/*" onChange={handleAvatarFileChange} />
                </div>
              </div>

              <div className="input-group">
                <label>Name</label>
                <input
                  placeholder="Enter your name"
                  value={profileDraft.name}
                  onChange={(e) => {
                    setProfileDraft({ ...profileDraft, name: e.target.value });
                  }}
                />
              </div>

              <div className="input-group">
                <label>Email ID</label>
                <input
                  type="email"
                  placeholder="Enter your email ID"
                  value={profileDraft.email}
                  onChange={(e) => {
                    setProfileDraft({ ...profileDraft, email: e.target.value });
                  }}
                />
              </div>

              <div className="input-group">
                <label>Password (Min {MIN_PASSWORD_LEN} chars)</label>
                <input
                  type="password"
                  minLength={MIN_PASSWORD_LEN}
                  placeholder={`Min ${MIN_PASSWORD_LEN} characters`}
                  value={profileDraft.password}
                  onChange={(e) => {
                    setProfileDraft({ ...profileDraft, password: e.target.value });
                  }}
                />
              </div>

              <button type="submit" className="btn-dark-navy">
                Save Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {selectedStudentProfile && (
        <div
          className="modal-overlay"
          onClick={() => {
            setSelectedStudentProfile(null);
          }}
        >
          <div
            className="modal-card"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="blue-badge">Student Academic Profile</span>
              <button
                type="button"
                className="btn-outline-sm"
                onClick={() => {
                  setSelectedStudentProfile(null);
                }}
              >
                Close ✕
              </button>
            </div>
            <h3 style={{ margin: '12px 0 4px' }}>{selectedStudentProfile.name}</h3>
            <p style={{ margin: '0 0 12px', color: '#475569' }}>
              Roll No: <strong>{selectedStudentProfile.roll_no}</strong> • {selectedStudentProfile.email}
            </p>
            <p><strong>Class &amp; Department:</strong> {selectedStudentProfile.program_level} — {selectedStudentProfile.department}</p>
            <p><strong>Year:</strong> Year {selectedStudentProfile.year}</p>
            <p><strong>Batch Duration:</strong> {selectedStudentProfile.batch_start} – {selectedStudentProfile.batch_end}</p>
          </div>
        </div>
      )}

      {activeNoticeModal && (
        <div
          className="modal-overlay"
          onClick={() => {
            setActiveNoticeModal(null);
          }}
        >
          <div
            className="modal-card"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="blue-badge">{activeNoticeModal.dept}</span>
              <button
                type="button"
                className="btn-outline-sm"
                onClick={() => {
                  setActiveNoticeModal(null);
                }}
              >
                Close ✕
              </button>
            </div>
            <h3 style={{ margin: '12px 0 6px' }}>{activeNoticeModal.title}</h3>
            <p style={{ color: '#475569', marginTop: 0 }}>{activeNoticeModal.body}</p>

            {activeNoticeModal.targetView === 'hall-ticket' && (
              <div>
                <div className="form-grid-2" style={{ marginBottom: 12 }}>
                  <div className="input-group">
                    <label>Roll Number</label>
                    <input
                      placeholder="Enter Roll Number"
                      value={hallTicketRollNo}
                      onChange={(e) => {
                        setHallTicketRollNo(e.target.value);
                       }}
                    />
                  </div>
                  <div className="input-group">
                    <label>Department</label>
                    <select
                      value={modalDeptCode}
                      onChange={(e) => {
                        setModalDeptCode(e.target.value);
                        setModalYear(1);
                      }}
                    >
                      {ALL_DEPARTMENTS.map((d) => {
                        return (
                          <option key={d.code} value={d.code}>{d.code} — {d.name}</option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                <div className="form-grid-2" style={{ marginBottom: 14 }}>
                  <div className="input-group">
                    <label>Year</label>
                    <select
                      value={modalYear}
                      onChange={(e) => {
                        setModalYear(Number(e.target.value));
                      }}
                    >
                      {Array.from({ length: modalMaxYear }, (_, idx) => idx + 1).map((yr) => {
                        return (
                          <option key={yr} value={yr}>{yr}{yr === 1 ? 'st' : yr === 2 ? 'nd' : yr === 3 ? 'rd' : 'th'} Year</option>
                        );
                      })}
                    </select>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn-dark-navy"
                      style={{ width: '100%' }}
                      onClick={handleDownloadHallTicket}
                    >
                      ⬇ Download Hall Ticket
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeNoticeModal.targetView === 'marksheet' && (
              <div>
                <div className="form-grid-2" style={{ marginBottom: 12 }}>
                  <div className="input-group">
                    <label>Department</label>
                    <select
                      value={modalDeptCode}
                      onChange={(e) => {
                        setModalDeptCode(e.target.value);
                        setModalYear(1);
                      }}
                    >
                      {ALL_DEPARTMENTS.map((d) => {
                        return (
                          <option key={d.code} value={d.code}>{d.code} — {d.name}</option>
                        );
                      })}
                    </select>
                  </div>
                  <div className="input-group">
                    <label>Year</label>
                    <select
                      value={modalYear}
                      onChange={(e) => {
                        setModalYear(Number(e.target.value));
                      }}
                    >
                      {Array.from({ length: modalMaxYear }, (_, idx) => idx + 1).map((yr) => {
                        return (
                          <option key={yr} value={yr}>{yr}{yr === 1 ? 'st' : yr === 2 ? 'nd' : yr === 3 ? 'rd' : 'th'} Year</option>
                        );
                      })}
                    </select>
                  </div>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Course Code</th>
                        <th>Subject</th>
                        <th>Credits</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getMarksheetByDeptYear(modalDeptCode, modalYear).map((m) => {
                        return (
                          <tr key={m.code}>
                            <td><strong>{m.code}</strong></td>
                            <td>{m.subject}</td>
                            <td><span className="pill-ug">{m.credits} Credits</span></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeNoticeModal.targetView === 'da-practical' && (
              <div>
                <div className="form-grid-2" style={{ marginBottom: 12 }}>
                  <div className="input-group">
                    <label>Department</label>
                    <select
                      value={modalDeptCode}
                      onChange={(e) => {
                        setModalDeptCode(e.target.value);
                        setModalYear(1);
                      }}
                    >
                      {ALL_DEPARTMENTS.map((d) => {
                        return (
                          <option key={d.code} value={d.code}>{d.code} — {d.name}</option>
                        );
                      })}
                    </select>
                  </div>
                  <div className="input-group">
                    <label>Year</label>
                    <select
                      value={modalYear}
                      onChange={(e) => {
                        setModalYear(Number(e.target.value));
                      }}
                    >
                      {Array.from({ length: modalMaxYear }, (_, idx) => idx + 1).map((yr) => {
                        return (
                          <option key={yr} value={yr}>{yr}{yr === 1 ? 'st' : yr === 2 ? 'nd' : yr === 3 ? 'rd' : 'th'} Year</option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <button
                    type="button"
                    className="btn-dark-navy"
                    onClick={handleDownloadPracticalSchedule}
                  >
                    ⬇ Download Practical &amp; Exam Schedule
                  </button>
                </div>

                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Start Time</th>
                        <th>Examination</th>
                        <th>Venue</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getExamTimetableByDeptYear(modalDeptCode, modalYear).map((r, i) => {
                        return (
                          <tr key={i}>
                            <td><strong>{r.date}</strong></td>
                            <td><span className="pill-pg">{r.startTime}</span></td>
                            <td>{r.exam}</td>
                            <td>{r.venue}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}