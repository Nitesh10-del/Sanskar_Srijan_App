/**
 * SANSKAR SRIJAN PLAY SCHOOL - MASTER DATA ENGINE
 * Stores records for Students, Teachers, Homework, and Announcements.
 */

const SCHOOL_DATA = {
    // 1. TEACHER RECORDS
    teachers: [
        { id: "T001", name: "Ms. Anita Roy", role: "Class Teacher", email: "teacher@sanskarsrijan.com", password: "123", class: "Class 1" },
        { id: "T002", name: "Ms. Suman Singh", role: "Senior Teacher", email: "suman@test.com", password: "123", class: "Nursery" },
        { id: "T003", name: "Administrator", role: "Principal", email: "nk424353@gmail.com", password: "123", class: "All Classes" }
    ],

    // 2. ENROLLED STUDENTS (Parent View)
    students: [
        {
            id: "S101",
            name: "Vihaan Kumar",
            roll: "101",
            class: "Class 1",
            parentName: "Mr. Sanjay Kumar",
            parentEmail: "vihaan@parent.com",
            password: "123",
            attendance: { present: 45, total: 48, rate: "93%" },
            performance: {
                "Mathematics": 98,
                "English": 92,
                "Hindi": 88,
                "General Knowledge": 95,
                "Art & Craft": 100
            },
            bestField: "Drawing & Sketching",
            needFocus: "Mental Mathematics & Speed",
            teacherRemarks: "Vihaan is a joy to have in class. He is exceptionally creative and highly disciplined.",
            parentGuidance: [
                "Encourage more storytelling through his drawings.",
                "Practice 2-digit addition at home using toys.",
                "Read one English picture book every night together."
            ],
            homework: [
                { id: 1, subject: "Mathematics", task: "Solve Page 45 of Textbook. Practice addition with carry-over.", status: "Pending", date: "2026-01-30" },
                { id: 2, subject: "Drawing", task: "Sketch a scenery showing a sunrise and color it.", status: "Completed", date: "2026-01-29" }
            ],
            progressReport: "Vihaan has shown significant improvement in his handwriting and social interaction with peers."
        },
        {
            id: "S201",
            name: "Kavya Goel",
            roll: "N01",
            class: "Nursery",
            parentName: "Mr. Deepak Goel",
            parentEmail: "kavya@parent.com",
            password: "123",
            attendance: { present: 42, total: 45, rate: "93%" },
            performance: {
                "Recitation": 95,
                "Coloring": 92,
                "Manners": 98,
                "Physical Activities": 90
            },
            bestField: "Public Speaking & Recitation",
            needFocus: "Writing basic strokes & straight lines",
            teacherRemarks: "Kavya is very expressive and loves reciting rhymes. She is a social leader in her group.",
            parentGuidance: [
                "Ask her to recite new rhymes in front of family members.",
                "Use coloring books to improve motor skills.",
                "Encourage sharing toys during play dates."
            ],
            homework: [
                { id: 3, subject: "Rhyme", task: "Learn 'Johny Johny Yes Papa' for tomorrow's class.", status: "Pending", date: "2026-01-30" }
            ],
            progressReport: "Kavya is very fast at grasping new concepts and is very helpful to her classmates."
        }
    ],

    // 3. ANNOUNCEMENTS & EVENTS (For Parents)
    announcements: [
        { id: 1, type: "Notice", title: "Winter Vacation Extended", date: "2026-02-01", content: "Due to cold wave, school will remain closed until Feb 5th." },
        { id: 2, type: "Event", title: "Annual Sports Day", date: "2026-02-15", content: "Get ready for a day of fun and games! Wear your tracksuits." },
        { id: 3, type: "Update", title: "New Uniform Pattern", date: "2026-01-25", content: "Please check the notice board for the new uniform specifications." }
    ],

    // 4. CLASS REGISTRY (For Teachers)
    classes: {
        "Pre-Nursery": [],
        "Nursery": [
            { id: "S201", name: "Kavya Goel", roll: "N01" },
            { id: "S202", name: "Advik Raj", roll: "N02" },
            { id: "S203", name: "Sonu Gupta", roll: "N03" },
            { id: "S204", name: "Priya Das", roll: "N04" }
        ],
        "Class 1": [
            { id: "S101", name: "Vihaan Kumar", roll: "101" },
            { id: "S102", name: "Aarav Verma", roll: "102" },
            { id: "S103", name: "Ishita Singh", roll: "103" },
            { id: "S104", name: "Rohan Jha", roll: "104" }
        ],
        "LKG": [{ id: "S301", name: "Monu", roll: "L01" }, { id: "S302", name: "Tiku", roll: "L02" }],
        "UKG": [{ id: "S401", name: "Aryan", roll: "U01" }, { id: "S402", name: "Sana", roll: "U02" }],
        "Class 2": []
    }
};

window.SCHOOL_DATA = SCHOOL_DATA;
