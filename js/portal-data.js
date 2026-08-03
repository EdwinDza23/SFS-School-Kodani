/**
 * S.F.S Kodani Portal — Full Mock Data Layer
 * All values are invented demo data. Replace with real API when backend exists.
 * Every dashboard page reads from window.PORTAL_DATA only.
 */
window.PORTAL_DATA = {

  /* ------------------------------------------------------------------ */
  /* STUDENT LIST (basic — for admin overview / register)               */
  /* ------------------------------------------------------------------ */
  students: [
    { id: "SFS24001", name: "Aditi Nair",     grade: "Class VI",   attendance: 96, feeStatus: "paid" },
    { id: "SFS24002", name: "Rohan Nair",     grade: "Class II",   attendance: 91, feeStatus: "paid" },
    { id: "SFS24015", name: "Prinstan",       grade: "Class IX",   attendance: 88, feeStatus: "pending" },
    { id: "SFS24022", name: "Sujal Naik",     grade: "Class X",    attendance: 79, feeStatus: "overdue" },
    { id: "SFS24030", name: "Ishaan Poojary", grade: "UKG",        attendance: 98, feeStatus: "paid" },
    { id: "SFS24041", name: "Tanvi Hegde",    grade: "Class VIII", attendance: 93, feeStatus: "pending" },
  ],

  /* STUDENT LIST — extended (for admin Students page) */
  studentsExtended: [
    { id: "SFS24001", name: "Aditi Nair",     grade: "Class VI",   section: "A", dob: "2014-05-12", guardianName: "Ravi Nair",      guardianPhone: "9845001234", address: "Kodani, Honnavar",  attendance: 96, feeStatus: "paid",    admissionDate: "2019-06-01" },
    { id: "SFS24002", name: "Rohan Nair",     grade: "Class II",   section: "A", dob: "2018-09-20", guardianName: "Ravi Nair",      guardianPhone: "9845001234", address: "Kodani, Honnavar",  attendance: 91, feeStatus: "paid",    admissionDate: "2023-06-01" },
    { id: "SFS24015", name: "Prinstan",       grade: "Class IX",   section: "B", dob: "2011-03-15", guardianName: "Edwin Dsouza",   guardianPhone: "9876543210", address: "Honnavar",          attendance: 88, feeStatus: "pending", admissionDate: "2024-06-01" },
    { id: "SFS24022", name: "Sujal Naik",     grade: "Class X",    section: "A", dob: "2010-11-08", guardianName: "Mohan Naik",     guardianPhone: "9742008765", address: "Sirsi",              attendance: 79, feeStatus: "overdue", admissionDate: "2016-06-01" },
    { id: "SFS24030", name: "Ishaan Poojary", grade: "UKG",        section: "A", dob: "2020-07-22", guardianName: "Dinesh Poojary", guardianPhone: "9632145678", address: "Honnavar",          attendance: 98, feeStatus: "paid",    admissionDate: "2025-06-01" },
    { id: "SFS24041", name: "Tanvi Hegde",    grade: "Class VIII", section: "B", dob: "2012-02-14", guardianName: "Suresh Hegde",   guardianPhone: "9876000123", address: "Kumta",              attendance: 93, feeStatus: "pending", admissionDate: "2018-06-01" },
  ],

  /* ------------------------------------------------------------------ */
  /* ADMIN KPIs                                                          */
  /* ------------------------------------------------------------------ */
  adminKpis: {
    totalStudents: 96,
    presentToday: 88,
    feesCollectedPct: 78,
    pendingEnquiries: 5,
  },

  /* ------------------------------------------------------------------ */
  /* ATTENDANCE — monthly summary (for overview KPI cards)              */
  /* ------------------------------------------------------------------ */
  attendanceByStudent: {
    SFS24001: { thisMonthPct: 96, presentDays: 24, totalDays: 25 },
    SFS24002: { thisMonthPct: 91, presentDays: 21, totalDays: 23 },
    SFS24015: { thisMonthPct: 88, presentDays: 22, totalDays: 25 },
  },

  /* ATTENDANCE — daily calendar records (for Attendance detail page)   */
  attendanceCalendarByStudent: {
    SFS24015: {
      month: "July", year: 2026,
      presentDays: 22, absentDays: 3, workingDays: 25,
      records: [
        /* date, status: "present" | "absent" | "holiday" */
        { date: "2026-07-01", status: "present"  },
        { date: "2026-07-02", status: "present"  },
        { date: "2026-07-03", status: "absent"   },
        { date: "2026-07-04", status: "holiday"  },
        { date: "2026-07-05", status: "holiday"  },
        { date: "2026-07-06", status: "present"  },
        { date: "2026-07-07", status: "present"  },
        { date: "2026-07-08", status: "present"  },
        { date: "2026-07-09", status: "present"  },
        { date: "2026-07-10", status: "absent"   },
        { date: "2026-07-11", status: "holiday"  },
        { date: "2026-07-12", status: "holiday"  },
        { date: "2026-07-13", status: "present"  },
        { date: "2026-07-14", status: "present"  },
        { date: "2026-07-15", status: "absent"   },
        { date: "2026-07-16", status: "present"  },
        { date: "2026-07-17", status: "present"  },
        { date: "2026-07-18", status: "holiday"  },
        { date: "2026-07-19", status: "holiday"  },
        { date: "2026-07-20", status: "present"  },
        { date: "2026-07-21", status: "present"  },
        { date: "2026-07-22", status: "present"  },
        { date: "2026-07-23", status: "present"  },
        { date: "2026-07-24", status: "present"  },
        { date: "2026-07-25", status: "holiday"  },
        { date: "2026-07-26", status: "holiday"  },
        { date: "2026-07-27", status: "present"  },
        { date: "2026-07-28", status: "present"  },
        { date: "2026-07-29", status: "present"  },
        { date: "2026-07-30", status: "present"  },
        { date: "2026-07-31", status: "present"  },
      ],
    },
  },

  /* ADMIN — today's attendance register (for Attendance marking page)  */
  todayAttendanceRegister: [
    { studentId: "SFS24001", name: "Aditi Nair",     grade: "Class VI",   section: "A", status: "present" },
    { studentId: "SFS24002", name: "Rohan Nair",     grade: "Class II",   section: "A", status: "present" },
    { studentId: "SFS24015", name: "Prinstan",       grade: "Class IX",   section: "B", status: "present" },
    { studentId: "SFS24022", name: "Sujal Naik",     grade: "Class X",    section: "A", status: "absent"  },
    { studentId: "SFS24030", name: "Ishaan Poojary", grade: "UKG",        section: "A", status: "present" },
    { studentId: "SFS24041", name: "Tanvi Hegde",    grade: "Class VIII", section: "B", status: "late"    },
  ],

  /* ------------------------------------------------------------------ */
  /* HOMEWORK (keyed by student ID)                                     */
  /* ------------------------------------------------------------------ */
  homeworkByStudent: {
    SFS24015: [
      { id: "hw1", subject: "Science",       color: "#276B53", icon: "science",   detail: "Chapter 4 numericals, Q1–Q10",                               due: "Tomorrow",  dueDate: "2026-08-04", assignedOn: "2026-08-02", status: "pending", teacherNote: "Show all working steps clearly." },
      { id: "hw2", subject: "Social Science",color: "#B9791E", icon: "public",    detail: "Map work — label major river systems of India",               due: "In 3 days", dueDate: "2026-08-06", assignedOn: "2026-08-02", status: "pending", teacherNote: "" },
      { id: "hw4", subject: "English",       color: "#1565C0", icon: "menu_book", detail: "Write a letter to the editor on water conservation (200 words)",due: "Today",   dueDate: "2026-08-03", assignedOn: "2026-07-31", status: "pending", teacherNote: "Formal letter format required." },
      { id: "hw3", subject: "Mathematics",   color: "#1F5A45", icon: "calculate", detail: "Exercise 3.2 — Q1 to Q8, Algebra",                            due: "Done",      dueDate: "2026-08-02", assignedOn: "2026-07-31", status: "done",    teacherNote: "Use graph paper for Q6–8." },
      { id: "hw5", subject: "Kannada",       color: "#6A1B9A", icon: "translate", detail: "ಪಾಠ 5 ಪ್ರಶ್ನೋತ್ತರ (Lesson 5 Q&A)",                         due: "Done",      dueDate: "2026-08-01", assignedOn: "2026-07-30", status: "done",    teacherNote: "" },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* FEES                                                                */
  /* ------------------------------------------------------------------ */
  feesByStudent: {
    SFS24001: { due: 0,    dueDate: null,         status: "paid"    },
    SFS24002: { due: 0,    dueDate: null,         status: "paid"    },
    SFS24015: { due: 4500, dueDate: "2026-08-10", status: "pending" },
    SFS24022: { due: 9200, dueDate: "2026-07-25", status: "overdue" },
  },

  /* FEES — term-wise detail (for Fees detail page)                     */
  feesDetailByStudent: {
    SFS24015: {
      totalAnnualFees: 18000,
      paidAmount: 13500,
      dueAmount: 4500,
      terms: [
        { term: "Term 1", period: "April – June 2026",     amount: 6000, dueDate: "2026-06-15", paidDate: "2026-06-10", status: "paid",     receiptNo: "RCP/2026/001" },
        { term: "Term 2", period: "July – September 2026", amount: 7500, dueDate: "2026-08-10", paidDate: null,         status: "pending",  receiptNo: null           },
        { term: "Term 3", period: "October – Dec 2026",    amount: 4500, dueDate: "2026-10-15", paidDate: null,         status: "upcoming", receiptNo: null           },
      ],
      breakdown: [
        { head: "Tuition Fee",     amount: 12000 },
        { head: "Library Fee",     amount: 1000  },
        { head: "Lab Fee",         amount: 2000  },
        { head: "Sports Fee",      amount: 1500  },
        { head: "Examination Fee", amount: 1500  },
      ],
    },
  },

  /* FEES — all students (for admin Fees page)                         */
  feesAllStudents: [
    { studentId: "SFS24001", name: "Aditi Nair",     grade: "Class VI",   totalFees: 18000, paid: 18000, due: 0,    status: "paid",    lastPayDate: "2026-06-10", lastAmount: 7500 },
    { studentId: "SFS24002", name: "Rohan Nair",     grade: "Class II",   totalFees: 15000, paid: 15000, due: 0,    status: "paid",    lastPayDate: "2026-06-10", lastAmount: 6000 },
    { studentId: "SFS24015", name: "Prinstan",       grade: "Class IX",   totalFees: 18000, paid: 13500, due: 4500, status: "pending", lastPayDate: "2026-06-10", lastAmount: 6000 },
    { studentId: "SFS24022", name: "Sujal Naik",     grade: "Class X",    totalFees: 20000, paid: 10800, due: 9200, status: "overdue", lastPayDate: "2026-05-15", lastAmount: 5400 },
    { studentId: "SFS24030", name: "Ishaan Poojary", grade: "UKG",        totalFees: 12000, paid: 12000, due: 0,    status: "paid",    lastPayDate: "2026-06-08", lastAmount: 4500 },
    { studentId: "SFS24041", name: "Tanvi Hegde",    grade: "Class VIII", totalFees: 18000, paid: 13500, due: 4500, status: "pending", lastPayDate: "2026-06-12", lastAmount: 6000 },
  ],

  /* ------------------------------------------------------------------ */
  /* TIMETABLE                                                           */
  /* ------------------------------------------------------------------ */

  /* Simple array — used by student overview KPI (period count for today) */
  timetableByStudent: {
    SFS24015: [
      { period: "1", time: "9:00–9:40",   subject: "Mathematics"     },
      { period: "2", time: "9:40–10:20",  subject: "Science"         },
      { period: "3", time: "10:20–11:00", subject: "Kannada"         },
      { period: "4", time: "11:15–11:55", subject: "Social Science"  },
      { period: "5", time: "11:55–12:35", subject: "English"         },
      { period: "6", time: "1:15–1:55",   subject: "Physical Education" },
      { period: "7", time: "1:55–2:35",   subject: "Art"             },
    ],
  },

  /* Full weekly — used by the Timetable detail page                    */
  timetableWeeklyByStudent: {
    SFS24015: {
      periodTimes: [
        { num: 1, time: "9:00–9:40"   },
        { num: 2, time: "9:40–10:20"  },
        { num: 3, time: "10:20–11:00" },
        { num: 4, time: "11:15–11:55" },
        { num: 5, time: "11:55–12:35" },
        { num: 6, time: "1:15–1:55"   },
        { num: 7, time: "1:55–2:35"   },
      ],
      schedule: {
        Monday:    ["Mathematics",     "Science",          "Kannada",   "Social Science",      "English",     "Physical Education", "Art"          ],
        Tuesday:   ["English",         "Mathematics",      "Science",   "Kannada",             "Social Science", "Mathematics",     "Library"      ],
        Wednesday: ["Science",         "English",          "Mathematics","Physical Education", "Kannada",     "Social Science",     "English"      ],
        Thursday:  ["Social Science",  "Kannada",          "English",   "Mathematics",         "Science",     "Kannada",            "Moral Science"],
        Friday:    ["Kannada",         "Social Science",   "Physical Education","Science",     "Mathematics", "English",            "Art"          ],
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* RESULTS                                                             */
  /* ------------------------------------------------------------------ */
  resultsByStudent: {
    SFS24015: [
      { exam: "Unit Test 1",  date: "2026-06-20", subject: "Mathematics",    marks: 42, maxMarks: 50,  grade: "A"  },
      { exam: "Unit Test 1",  date: "2026-06-20", subject: "Science",        marks: 38, maxMarks: 50,  grade: "B+" },
      { exam: "Unit Test 1",  date: "2026-06-20", subject: "English",        marks: 45, maxMarks: 50,  grade: "A+" },
      { exam: "Unit Test 1",  date: "2026-06-20", subject: "Social Science", marks: 40, maxMarks: 50,  grade: "A"  },
      { exam: "Unit Test 1",  date: "2026-06-20", subject: "Kannada",        marks: 36, maxMarks: 50,  grade: "B"  },
      { exam: "Term 1 Exam",  date: "2026-07-22", subject: "Mathematics",    marks: 82, maxMarks: 100, grade: "A+" },
      { exam: "Term 1 Exam",  date: "2026-07-22", subject: "Science",        marks: 75, maxMarks: 100, grade: "A"  },
      { exam: "Term 1 Exam",  date: "2026-07-22", subject: "English",        marks: 88, maxMarks: 100, grade: "A+" },
      { exam: "Term 1 Exam",  date: "2026-07-22", subject: "Social Science", marks: 70, maxMarks: 100, grade: "B+" },
      { exam: "Term 1 Exam",  date: "2026-07-22", subject: "Kannada",        marks: 68, maxMarks: 100, grade: "B+" },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* CIRCULARS                                                           */
  /* ------------------------------------------------------------------ */
  circulars: [
    {
      id: "circ1", category: "Event",     isPinned: true,  date: "2026-08-02",
      publishedBy: "Principal's Office",
      title: "Annual Sports Day — 15 Aug 2026",
      body: "Dear Parents and Students,\n\nWe are delighted to announce our Annual Sports Day on Saturday, 15th August 2026, coinciding with Independence Day celebrations.\n\nAll students must report by 8:00 AM in house colour T-shirts. Parents are cordially invited. Refreshments will be provided.\n\nFor participation forms, contact the Sports Teacher or Front Office.",
    },
    {
      id: "circ2", category: "Academics", isPinned: true,  date: "2026-07-28",
      publishedBy: "Academic Coordinator",
      title: "Term 1 Parent–Teacher Meeting Schedule",
      body: "Parent–Teacher Meetings for Term 1 are scheduled as follows:\n\nClasses I–V:  Saturday, 9th Aug 2026 — 9:00 AM to 12:00 PM\nClasses VI–X: Saturday, 9th Aug 2026 — 1:00 PM to 4:00 PM\n\nPlease carry your ward's report card. Each meeting is 10 minutes. Book your slot with the class teacher before 6th August.",
    },
    {
      id: "circ3", category: "Notice",    isPinned: false, date: "2026-07-20",
      publishedBy: "Front Office",
      title: "Monsoon Uniform Reminder",
      body: "All students must wear the prescribed monsoon uniform on rainy days. Proper footwear is mandatory. Students not in uniform will be asked to contact their parents.\n\nKindly ensure raincoats or umbrellas are carried. The school is not responsible for wet footwear.",
    },
    {
      id: "circ4", category: "Academics", isPinned: false, date: "2026-07-15",
      publishedBy: "Examination Cell",
      title: "Mid-Term Examination Schedule",
      body: "Mid-Term Examinations for Classes I–X will commence from 18th August 2026.\n\nDetailed timetables will be shared by class teachers. Students are advised to revise all topics covered to date.\n\nNo leave will be granted during exams except in medical emergencies with valid documentation.",
    },
    {
      id: "circ5", category: "Notice",    isPinned: false, date: "2026-07-10",
      publishedBy: "Library",
      title: "Library Books Return Notice",
      body: "All students who have borrowed library books are requested to return them by 10th August 2026. A fine of ₹2 per day will be charged for overdue books.\n\nNew book issues will resume after the Mid-Term examinations.",
    },
  ],

};
