---
layout: home
permalink: index.html
repository-name: e22-co2060-School-LMS
title: STEP School Management System
---

# STEP School Management System

The STEP School Management System is a web-based platform for coordinating school administration and academic workflows. It gives principals, administrators, teachers, and students a shared system for managing classes, users, attendance, marks, timetables, leave requests, announcements, and student progress.

## Project Goals

The system is designed to reduce fragmented, paper-based administration and make academic information available to the people who need it. Its main goals are:

- Centralize student, teacher, class, and academic records.
- Provide role-specific dashboards and workflows.
- Support attendance, grading, GPA tracking, and student intervention.
- Reduce timetable conflicts through constraint-based schedule generation.
- Simplify class placement and teacher relief management.

## Main Features

### Role-Based Workspaces

The application supports separate workflows for:

- **Principals:** school overview, faculty statistics, academic settings, class placement, timetable management, and leave review.
- **Administrators:** user and account management.
- **Teachers:** dashboards, homeroom management, attendance, grading, leave requests, and timetable access.
- **Students:** personal dashboard, marks, GPA history, attendance, timetable, and performance insights.

### Academic Management

- Student placement into classes using drag-and-drop class buckets.
- Manual timetable editing with day and time-slot scheduling.
- Automatic timetable generation using teacher, room, section, daily-load, and workload constraints.
- Marks entry with automatic GPA calculation.
- Automatically generated focus areas for students who need additional support.

### Operational Management

- User account creation and role assignment.
- Teacher and class management.
- Attendance marking for individual students or whole classes.
- Teacher leave requests and pending-leave review.
- Relief allocation workflows.
- School announcements and activity data.

## Architecture

The system uses three services:

```mermaid
flowchart LR
    Browser[React and Vite frontend] -->|REST requests| API[Express application API]
    API --> DB[(MySQL school_lms database)]
    Browser -->|Schedule generation| Solver[FastAPI and OR-Tools solver]
    Solver --> Browser
```

| Layer | Technology | Default address | Source |
| --- | --- | --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS | `http://localhost:5173` | `src/` |
| Application API | Node.js, Express, MySQL2, bcrypt | `http://localhost:8081` | `student-server/server.js` |
| Timetable solver | Python, FastAPI, OR-Tools CP-SAT | `http://localhost:8000` | `student-server/server.py` |
| Database | MySQL 8 | `localhost:3306` | `Sql_db/` |

The frontend entry point is `src/main.tsx`. Routing and persisted login state are managed in `src/app/App.tsx`. Feature pages and reusable UI primitives are under `src/app/components/`.

## Development Setup

### Requirements

- Node.js 18 or newer
- MySQL 8.x
- Python 3.10 or newer
- `pip`

### Install Dependencies

From the repository root:

```powershell
npm install
Push-Location student-server
npm install
Pop-Location
python -m pip install fastapi uvicorn pydantic ortools
```

Create a MySQL database named `school_lms`, then import the SQL files in `Sql_db/` if you need the supplied development data. The Express server also creates its core tables when it starts.

### Start the Services

Run each command in a separate terminal:

```powershell
# Frontend
npm run dev
```

```powershell
# Express API
Push-Location student-server
node server.js
Pop-Location
```

```powershell
# Timetable solver
Push-Location student-server
python server.py
Pop-Location
```

Then open `http://localhost:5173`.

For a production frontend build:

```powershell
npm run build
```

Detailed setup and contribution notes are available in [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md).

## Data Model

The main database entities are:

- `users`: login accounts and roles.
- `students`: student profiles and class assignments.
- `teachers`: faculty profiles and homeroom assignments.
- `classes`: class names, rooms, and homeroom teachers.
- `attendance`: daily student attendance.
- `curriculum_subjects`: subjects, grade categories, and weekly periods.
- `student_subjects`: student marks by subject and semester.
- `student_gpa_history`: calculated GPA history.
- `student_focus_areas`: generated learning support areas.
- `timetables` and `teacher_timetable`: master and teacher timetable views.
- `leave_requests`, `announcements`, and `activity_logs`: operational records.

## Testing Status

The current repository does not yet contain configured automated frontend or backend test commands. The frontend production build can be checked with `npm run build`, and API workflows should be verified with the Express and MySQL services running.

Known demo data includes sample login accounts documented in the root [README.md](../README.md). These accounts and the default local database credentials are for development only.

## Team

- E/22/303, Malindu Dinal Rajapaksha, [e22303@eng.pdn.ac.lk](mailto:e22303@eng.pdn.ac.lk)
- E/22/296, Miyuru Priyashanka, [e22296@eng.pdn.ac.lk](mailto:e22296@eng.pdn.ac.lk)
- E/22/301, Janith Rajakaruna, [e22301@eng.pdn.ac.lk](mailto:e22301@eng.pdn.ac.lk)
- E/22/328, Anidu Rathnayaka, [e22328@eng.pdn.ac.lk](mailto:e22328@eng.pdn.ac.lk)

## Links

- [Live Project Site](https://2yp-project.netlify.app/){:target="_blank"}
- [Repository](https://github.com/cepdnaclk/e22-co2060-School-Management-System){:target="_blank"}
- [Department of Computer Engineering](http://www.ce.pdn.ac.lk/){:target="_blank"}
- [University of Peradeniya](https://eng.pdn.ac.lk/){:target="_blank"}
