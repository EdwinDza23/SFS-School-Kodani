/**
 * Mock data for the S.F.S Kodani portal prototype.
 * Every value here is invented for demo purposes — none of it is real
 * student, staff, or family data. Swap this file out entirely once a real
 * backend exists; every dashboard reads from window.PORTAL_DATA only.
 */
window.PORTAL_DATA = {
  students: [
    { id: "SFS24001", name: "Aditi Nair", grade: "Class VI", attendance: 96, feeStatus: "paid" },
    { id: "SFS24002", name: "Rohan Nair", grade: "Class II", attendance: 91, feeStatus: "paid" },
    { id: "SFS24015", name: "Meghana Bhat", grade: "Class IX", attendance: 88, feeStatus: "pending" },
    { id: "SFS24022", name: "Sujal Naik", grade: "Class X", attendance: 79, feeStatus: "overdue" },
    { id: "SFS24030", name: "Ishaan Poojary", grade: "UKG", attendance: 98, feeStatus: "paid" },
    { id: "SFS24041", name: "Tanvi Hegde", grade: "Class VIII", attendance: 93, feeStatus: "pending" }
  ],

  adminKpis: {
    totalStudents: 96,
    presentToday: 91,
    feesCollectedPct: 78,
    pendingEnquiries: 5
  },

  circulars: [
    { title: "Annual Sports Day — 15 Aug", date: "2026-08-02", category: "Event" },
    { title: "Term 1 Parent–Teacher Meeting schedule", date: "2026-07-28", category: "Academics" },
    { title: "Monsoon uniform reminder", date: "2026-07-20", category: "Notice" }
  ],

  // Keyed by student ID so the Parent dashboard can switch between children.
  homeworkByStudent: {
    SFS24001: [
      { subject: "Mathematics", detail: "Fractions worksheet, pg. 12–13", due: "Tomorrow" },
      { subject: "EVS", detail: "Draw the water cycle", due: "In 2 days" }
    ],
    SFS24002: [
      { subject: "English", detail: "Copy 10 new words, 3 times each", due: "Tomorrow" }
    ],
    SFS24015: [
      { subject: "Science", detail: "Chapter 4 numericals, Q1–Q10", due: "Tomorrow" },
      { subject: "Social Science", detail: "Map work — river systems", due: "In 3 days" }
    ]
  },

  feesByStudent: {
    SFS24001: { due: 0, dueDate: null, status: "paid" },
    SFS24002: { due: 0, dueDate: null, status: "paid" },
    SFS24015: { due: 4500, dueDate: "2026-08-10", status: "pending" },
    SFS24022: { due: 9200, dueDate: "2026-07-25", status: "overdue" }
  },

  attendanceByStudent: {
    SFS24001: { thisMonthPct: 96, presentDays: 24, totalDays: 25 },
    SFS24002: { thisMonthPct: 91, presentDays: 21, totalDays: 23 },
    SFS24015: { thisMonthPct: 88, presentDays: 22, totalDays: 25 }
  },

  timetableByStudent: {
    SFS24015: [
      { period: "1", time: "9:00 – 9:40", subject: "Mathematics" },
      { period: "2", time: "9:40 – 10:20", subject: "Science" },
      { period: "3", time: "10:20 – 11:00", subject: "Kannada" },
      { period: "4", time: "11:15 – 11:55", subject: "Social Science" },
      { period: "5", time: "11:55 – 12:35", subject: "English" },
      { period: "6", time: "1:15 – 1:55", subject: "Physical Education" }
    ]
  },

  resultsByStudent: {
    SFS24015: [
      { exam: "Unit Test 1", subject: "Mathematics", marks: "42/50", grade: "A" },
      { exam: "Unit Test 1", subject: "Science", marks: "38/50", grade: "B+" },
      { exam: "Unit Test 1", subject: "English", marks: "45/50", grade: "A+" }
    ]
  }
};
