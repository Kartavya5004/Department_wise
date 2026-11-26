export const DEPARTMENTS = [
  { id: 'cse', name: 'Computer Science', code: 'CSE' },
  { id: 'it', name: 'Information Technology', code: 'IT' },
  { id: 'ece', name: 'Electronics', code: 'ECE' },
  { id: 'me', name: 'Mechanical', code: 'ME' },
]

export const CATEGORIES = ['Academic', 'Exam', 'Placement', 'Events', 'General']
export const PRIORITIES = ['normal', 'important', 'urgent']
export const YEARS = [1, 2, 3, 4]
export const SECTIONS = ['A', 'B', 'C']

export const USERS = [
  { id: 'u-admin', name: 'Kartavya Gupta', role: 'admin', dept: null },
  { id: 'u-fac-cse', name: 'Ashish Bajpai', role: 'faculty', dept: 'CSE' },
  { id: 'u-stu-cse', name: 'Gauurav Kumar', role: 'student', dept: 'cse', year: 3, section: 'A' },
]

const base = {
  targetDepartments: [], targetYears: [], targetSections: [],
  approvedBy: null, remarks: '', pinned: false, publishAt: null, expiresAt: '2027-03-31',
}

export const SEED_NOTICES = [
  { ...base, id: 'n1', title: 'End-semester exam timetable released',
    description: 'The final timetable for all Year 3 sections is out. Check your slot and report any clash to the exam cell by Friday.',
    category: 'Exam', priority: 'urgent', targetDepartments: ['cse'], targetYears: [3],
    status: 'published', createdBy: 'u-hod-cse', approvedBy: 'u-hod-cse', pinned: true, createdAt: '2026-11-26T09:15:00' },
  { ...base, id: 'n2', title: 'Campus drive registration closes this week',
    description: 'Eligible CSE and IT students can register on the placement portal. Keep your updated resume ready.',
    category: 'Placement', priority: 'important', targetDepartments: ['cse', 'it'],
    status: 'published', createdBy: 'u-admin', createdAt: '2026-11-25T16:40:00' },
  { ...base, id: 'n3', title: 'Lab schedule change for Section A',
    description: 'The Database Systems lab on Thursday moves from the morning slot to the afternoon slot in Lab 2.',
    category: 'Academic', priority: 'normal', targetDepartments: ['cse'], targetYears: [3], targetSections: ['A'],
    status: 'published', createdBy: 'u-fac-cse', approvedBy: 'u-hod-cse', createdAt: '2026-11-24T11:00:00' },
  { ...base, id: 'n4', title: 'Annual tech fest volunteers wanted',
    description: 'Students from all departments can sign up as volunteers at the student council office.',
    category: 'Events', priority: 'normal',
    status: 'published', createdBy: 'u-admin', createdAt: '2026-11-23T10:00:00' },
  { ...base, id: 'n5', title: 'Mini project Review-1 schedule',
    description: 'Review-1 presentations for Year 2 will be held next week. Teams should submit the synopsis one day before.',
    category: 'Academic', priority: 'important', targetDepartments: ['it'], targetYears: [2],
    status: 'published', createdBy: 'u-admin', createdAt: '2026-11-22T14:30:00' },
  { ...base, id: 'n6', title: 'Extra class for Operating Systems',
    description: 'An extra class is planned on Saturday at 10 AM for Year 3 Section A to finish the syllabus.',
    category: 'Academic', priority: 'normal', targetDepartments: ['cse'], targetYears: [3], targetSections: ['A'],
    status: 'pending', createdBy: 'u-fac-cse', createdAt: '2026-11-26T08:00:00' },
]
