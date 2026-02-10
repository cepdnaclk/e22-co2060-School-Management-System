const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors()); // Allows React to talk to this server
app.use(express.json()); // Allows sending JSON data

// 1. Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Your MySQL username
    password: '1234', // REPLACE WITH YOUR MYSQL PASSWORD
    database: 'school_lms_db'
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
    } else {
        console.log('Connected to MySQL Database');
    }
});

// 2. API Endpoints

// GET: Fetch all students
app.get('/students', (req, res) => {
    const sql = "SELECT * FROM students";
    db.query(sql, (err, data) => {
        if (err) return res.json(err);
        return res.json(data);
    });
});

// POST: Add a new student
app.post('/students', (req, res) => {
    const sql = "INSERT INTO students (`name`, `email`, `enrolled_class`, `status`) VALUES (?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.enrolledClass, // Note: Matches React state name
        req.body.status
    ];
    db.query(sql, [values], (err, data) => {
        if (err) return res.json(err);
        return res.json("Student has been created successfully.");
    });
});

// PUT: Update a student
app.put('/students/:id', (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE students SET `name`= ?, `email`= ?, `enrolled_class`= ?, `status`= ? WHERE id = ?";
    const values = [
        req.body.name,
        req.body.email,
        req.body.enrolledClass,
        req.body.status
    ];
    db.query(sql, [...values, id], (err, data) => {
        if (err) return res.json(err);
        return res.json("Student updated successfully.");
    });
});

// DELETE: Remove a student
app.delete('/students/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM students WHERE id = ?";
    db.query(sql, [id], (err, data) => {
        if (err) return res.json(err);
        return res.json("Student deleted successfully.");
    });
});

app.listen(8081, () => {
    console.log("Listening on port 8081");
});
// GET: Fetch Dashboard Data for a specific Student
// DEBUGGING VERSION of the Dashboard Endpoint
// GET: Fetch Dashboard Data (Crash-Proof Version)
app.get('/student-dashboard/:id', (req, res) => {
    const studentId = req.params.id;
    const responseData = {};

    // 1. Get Basic Profile
    db.query("SELECT * FROM students WHERE id = ?", [studentId], (err, result) => {
        if (err) return res.status(500).json(err); // Return immediately on error
        if (result.length === 0) return res.status(404).json("Student not found");
        
        responseData.profile = result[0];
        const studentClass = result[0].enrolled_class || ""; // Handle empty class

        // 2. Get Class Teacher
        db.query("SELECT * FROM teachers WHERE assigned_class = ?", [studentClass], (err, teacherResult) => {
            if (err) {
                console.log("Teacher table error (skipping teacher data):", err.message);
                responseData.teacher = null; // Don't crash, just skip teacher data
            } else {
                responseData.teacher = teacherResult.length > 0 ? teacherResult[0] : null;
            }

            // 3. Get GPA History
            db.query("SELECT semester, gpa FROM student_gpa_history WHERE student_id = ?", [studentId], (err, gpaResult) => {
                if (err) {
                    console.log("GPA table error:", err.message);
                    responseData.gpaHistory = []; 
                } else {
                    responseData.gpaHistory = gpaResult;
                }

                // 4. Get Subject Strengths
                db.query("SELECT subject, score FROM student_subjects WHERE student_id = ?", [studentId], (err, subResult) => {
                    if (err) {
                        console.log("Subjects table error:", err.message);
                        responseData.subjects = [];
                    } else {
                        responseData.subjects = subResult;
                    }

                    // 5. Get Focus Areas
                    db.query("SELECT topic, confidence, priority FROM student_focus_areas WHERE student_id = ?", [studentId], (err, focusResult) => {
                        if (err) {
                            console.log("Focus Areas table error:", err.message);
                            responseData.focusAreas = [];
                        } else {
                            responseData.focusAreas = focusResult;
                        }

                        // Send whatever data we managed to collect
                        res.json(responseData);
                    });
                });
            });
        });
    });
});


// ... existing imports ...

// 1. GET: Fetch Homeroom Data (Students + Today's Attendance + Stats)
app.get('/homeroom/:classId', (req, res) => {
    const classId = req.params.classId; // e.g., "Grade 11-A"
    const date = req.query.date || new Date().toISOString().split('T')[0]; // Default to today

    // Complex Query: Get Students + Their Status for specific Date + Attendance Rate Calculation
    const sql = `
        SELECT 
            s.id, 
            s.name, 
            s.email, 
            s.id as studentId, -- Using DB ID as StudentID for display
            a.status as today_status,
            
            -- Calculate Attendance Rate (Total Present / Total Days Recorded) * 100
            (SELECT COUNT(*) FROM attendance WHERE student_id = s.id AND status = 'present') * 100 / 
            (NULLIF((SELECT COUNT(*) FROM attendance WHERE student_id = s.id), 0)) as attendance_rate,
            
            -- Count Total Absences
            (SELECT COUNT(*) FROM attendance WHERE student_id = s.id AND status = 'absent') as absence_count

        FROM students s
        LEFT JOIN attendance a ON s.id = a.student_id AND a.date = ?
        WHERE s.enrolled_class = ?
    `;

    db.query(sql, [date, classId], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json(err);
        }
        res.json(results);
    });
});

// 2. POST: Mark Single Student Attendance (Upsert)
app.post('/attendance', (req, res) => {
    const { studentId, date, status } = req.body;

    // "INSERT ... ON DUPLICATE KEY UPDATE" handles both creating new and updating existing
    const sql = `
        INSERT INTO attendance (student_id, date, status) 
        VALUES (?, ?, ?) 
        ON DUPLICATE KEY UPDATE status = VALUES(status)
    `;

    db.query(sql, [studentId, date, status], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Attendance updated" });
    });
});

// 3. POST: Mark All Present
app.post('/attendance/mark-all', (req, res) => {
    const { studentIds, date } = req.body; // Expects an array of IDs

    if (!studentIds || studentIds.length === 0) return res.json("No students");

    // Build bulk insert query
    const values = studentIds.map(id => [id, date, 'present']);
    
    const sql = `
        INSERT INTO attendance (student_id, date, status) 
        VALUES ? 
        ON DUPLICATE KEY UPDATE status = 'present'
    `;

    db.query(sql, [values], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "All marked present" });
    });
});

// 4. GET: Frequent Absentees (Top 3)
app.get('/homeroom/:classId/absentees', (req, res) => {
    const classId = req.params.classId;
    
    const sql = `
        SELECT s.name, s.id, COUNT(a.id) as absences, MAX(a.date) as lastAbsent
        FROM students s
        JOIN attendance a ON s.id = a.student_id
        WHERE s.enrolled_class = ? AND a.status = 'absent'
        GROUP BY s.id
        ORDER BY absences DESC
        LIMIT 3
    `;

    db.query(sql, [classId], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// --- STUDENT PLACEMENT ENDPOINTS ---

// 1. GET: Fetch Unassigned Students (For the Sidebar)
app.get('/students/unassigned', (req, res) => {
    // Fetches students who don't have a class assigned yet
    const sql = "SELECT * FROM students WHERE enrolled_class IS NULL OR enrolled_class = ''";
    db.query(sql, (err, data) => {
        if (err) return res.status(500).json(err);
        res.json(data);
    });
});

// 2. GET: Fetch Classes WITH current students (For the Buckets)
app.get('/classes/with-students', (req, res) => {
    const sql = `
        SELECT c.id, c.class_name, c.room_number, t.name as teacher_name,
               s.id as student_id, s.name as student_name, s.email
        FROM classes c
        LEFT JOIN teachers t ON c.homeroom_teacher_id = t.id
        LEFT JOIN students s ON c.class_name = s.enrolled_class
        ORDER BY c.class_name
    `;
    
    db.query(sql, (err, data) => {
        if (err) return res.status(500).json(err);
        
        // Group the flat SQL results into nested JSON for the frontend
        const classesMap = new Map();
        
        data.forEach(row => {
            if (!classesMap.has(row.id)) {
                classesMap.set(row.id, {
                    id: row.id,
                    class_name: row.class_name,
                    room_number: row.room_number,
                    teacher_name: row.teacher_name,
                    students: [],
                    capacity: 30 // Hardcoded capacity for now
                });
            }
            
            if (row.student_id) {
                classesMap.get(row.id).students.push({
                    id: row.student_id,
                    name: row.student_name,
                    grade: 'Grade 10', // Dummy grade if not in DB
                    status: 'assigned'
                });
            }
        });
        
        res.json(Array.from(classesMap.values()));
    });
});
// GET: Principal Dashboard Data (Aggregated)
// --- PRINCIPAL DASHBOARD ENDPOINTS ---

// 1. GET: Principal Dashboard Aggregated Data
app.get('/principal/dashboard', async (req, res) => {
    try {
        const settingsQuery = new Promise((resolve) => {
            db.query("SELECT * FROM school_settings WHERE id = 1", (err, data) => {
                resolve(data[0] || { currentSession: '2025-2026', startDate: 'Aug 2025' });
            });
        });

        const facultyQuery = new Promise((resolve) => {
            const sql = `
                SELECT 
                    COUNT(*) as total,
                    SUM(CASE WHEN employment_type = 'Full-Time' THEN 1 ELSE 0 END) as fullTime,
                    SUM(CASE WHEN employment_type = 'Part-Time' THEN 1 ELSE 0 END) as partTime,
                    SUM(CASE WHEN status = 'On Leave' THEN 1 ELSE 0 END) as onLeave
                FROM teachers
            `;
            db.query(sql, (err, data) => resolve(data[0]));
        });

        const studentQuery = new Promise((resolve) => {
            db.query("SELECT COUNT(*) as total FROM students", (err, data) => resolve(data[0].total));
        });

        const activityQuery = new Promise((resolve) => {
            db.query("SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 3", (err, data) => resolve(data));
        });

        const [academicYearSettings, facultyStats, enrolledStudents, recentActivities] = await Promise.all([
            settingsQuery, facultyQuery, studentQuery, activityQuery
        ]);

        res.json({
            academicYearSettings: {
                currentSession: academicYearSettings.academic_year,
                startDate: academicYearSettings.start_date,
                endDate: academicYearSettings.end_date,
                workingDays: academicYearSettings.total_working_days,
                holidays: academicYearSettings.holidays
            },
            facultyStats,
            quickStats: {
                enrolledStudents,
                activeClasses: 12, // Dynamic query can go here
                avgAttendance: 94.5
            },
            recentActivities
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server Error" });
    }
});

// 2. POST: Update Academic Settings
app.post('/settings/academic', (req, res) => {
    const { academicYear, startDate, endDate, workingDays, holidays } = req.body;
    const sql = `
        UPDATE school_settings 
        SET academic_year=?, start_date=?, end_date=?, total_working_days=?, holidays=? 
        WHERE id=1
    `;
    db.query(sql, [academicYear, startDate, endDate, workingDays, holidays], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Settings updated successfully" });
    });
});

// 3. GET: Full Faculty List
app.get('/faculty', (req, res) => {
    db.query("SELECT * FROM teachers ORDER BY name", (err, data) => {
        if (err) return res.status(500).json(err);
        res.json(data);
    });
});

// 4. GET: All Activities
app.get('/activities/recent', (req, res) => {
    const limit = req.query.limit || 20;
    db.query(`SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT ${limit}`, (err, data) => {
        if (err) return res.status(500).json(err);
        res.json(data);
    });
});

// 5. GET: Faculty Attendance (Mocked Data for Demo)
app.get('/faculty/attendance', (req, res) => {
    // In a real app, this would query a 'teacher_attendance' table
    // For now, we return mock data linked to actual teachers
    db.query("SELECT id, name FROM teachers", (err, teachers) => {
        if (err) return res.status(500).json(err);
        
        const attendanceData = teachers.map(t => ({
            id: t.id,
            name: t.name,
            present: Math.floor(Math.random() * 20) + 180, // Random days present
            absent: Math.floor(Math.random() * 5),
            late: Math.floor(Math.random() * 3),
            rate: 95 + Math.floor(Math.random() * 5) // 95-100%
        }));
        res.json(attendanceData);
    });
});

// 6. GET: Faculty Performance (Mocked Data for Demo)
app.get('/faculty/performance', (req, res) => {
    db.query("SELECT id, name, subject_specialty FROM teachers", (err, teachers) => {
        if (err) return res.status(500).json(err);
        
        const performanceData = teachers.map(t => ({
            id: t.id,
            name: t.name,
            subject: t.subject_specialty,
            rating: (Math.random() * (5.0 - 3.8) + 3.8).toFixed(1), // Random rating 3.8 - 5.0
            reviews: Math.floor(Math.random() * 50) + 10,
            lastReview: "Excellent classroom management."
        }));
        res.json(performanceData);
    });
});

// GET: Single Student Performance Data
app.get('/students/:id/performance', (req, res) => {
    const studentId = req.params.id;

    // 1. Fetch Basic Info
    const sqlInfo = "SELECT * FROM students WHERE id = ?";
    
    // 2. Fetch Attendance (Mock calculation for now)
    // You would normally do a JOIN or separate query on attendance table
    
    db.query(sqlInfo, [studentId], (err, results) => {
        if (err) return res.status(500).json(err);
        if (results.length === 0) return res.status(404).json({ error: "Student not found" });

        const student = results[0];

        // Mocking extra data for the dashboard visuals since we might not have full grades table yet
        const responseData = {
            id: student.id,
            name: student.name,
            email: student.email,
            grade: student.enrolled_class || "Grade 11-A",
            attendance: 92, // You can make this dynamic later
            gpa: (Math.random() * (4.0 - 2.5) + 2.5).toFixed(2), // Mock GPA
            missingAssignments: Math.floor(Math.random() * 3),
            status: Math.random() > 0.8 ? "At Risk" : "Good Standing"
        };

        res.json(responseData);
    });
});