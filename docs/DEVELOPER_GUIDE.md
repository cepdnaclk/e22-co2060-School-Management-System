# School LMS Developer Guide

This guide describes the current development workflow for the School LMS repository. It documents the implementation as it exists today, including the separate timetable solver service and a few important integration caveats.

## 1. System Overview

The project has three runtime services:

| Service | Technology | Default address | Source |
| --- | --- | --- | --- |
| Web client | React, Vite, TypeScript, Tailwind CSS | `http://localhost:5173` | `src/` |
| Application API | Node.js, Express 5, MySQL 8 | `http://localhost:8081` | `student-server/server.js` |
| Timetable solver | FastAPI, OR-Tools CP-SAT | `http://localhost:8000` | `student-server/server.py` |

The browser calls the Express API for authentication, CRUD operations, dashboards, attendance, grading, leave, announcements, and saved timetables. `TimetableBuilder` calls the FastAPI service to generate a schedule, then calls the Express API to save it.

## 2. Prerequisites

Install the following locally:

- Node.js 18 or newer. `bcrypt` in the server dependencies requires Node 18+.
- MySQL 8.x.
- Python 3.10 or newer with `pip`.
- Git and a terminal.

Create a MySQL database named `school_lms`. The Express server can create missing tables on startup, but importing the supplied data dumps is recommended for a useful development dataset.

## 3. First-Time Setup

From the repository root:

```powershell
npm install
```

Install the Express API dependencies:

```powershell
Push-Location student-server
npm install
Pop-Location
```

Install the Python solver dependencies:

```powershell
python -m pip install fastapi uvicorn pydantic ortools
```

Import the SQL files into MySQL. The files are in `Sql_db/` and contain schema plus sample data. Import them into the `school_lms` database using MySQL Workbench or the MySQL client. If importing the dumps, import the referenced parent tables before child tables and review the individual dump files because they contain `DROP TABLE IF EXISTS` statements.

The Express server currently connects with these defaults:

```text
host: localhost
user: root
password: 1234
database: school_lms
port: 3306 (or DB_PORT)
```

These values are hard-coded in `student-server/server.js`; update that file locally or move them to environment variables before deploying.

## 4. Running the Project

Use three terminals from the repository root.

Terminal 1, frontend:

```powershell
npm run dev
```

Terminal 2, Express API:

```powershell
Push-Location student-server
node server.js
Pop-Location
```

Terminal 3, timetable solver:

```powershell
Push-Location student-server
python server.py
Pop-Location
```

Open `http://localhost:5173`. The API should be reachable at `http://localhost:8081`; the solver endpoint is `POST http://localhost:8000/generate-schedule`.

To create a production frontend bundle:

```powershell
npm run build
```

There is currently no configured frontend test, lint, or typecheck script. The `student-server` `test` script is a placeholder that exits with an error.

## 5. Frontend Structure

The browser entry point is `src/main.tsx`. It installs `BrowserRouter`, imports the global styles, and renders `App`.

`src/app/App.tsx` owns the current login state and top-level route table. Login state is persisted in `localStorage` under `user`. Main role views and feature pages live in `src/app/components/`:

- `LoginPage.tsx`: login form and API login request.
- `PrincipalDashboard.tsx`: principal overview and school-level statistics.
- `AdminUserManagement.tsx` and `ManageAccounts.tsx`: users and account administration.
- `TeacherDashboard.tsx`, `TeacherGrading.tsx`, and `StudentMarksEnter.tsx`: teacher workflows.
- `HomeroomManagement.tsx`: class roster, attendance, and student performance access.
- `StudentDashboard.tsx` and `EnhancedStudentDashboard.tsx`: student data and analytics.
- `StudentPlacement.tsx`: assigning students to classes.
- `TimetableBuilder.tsx`: manual timetable editing, solver integration, and schedule persistence.
- `LeaveForm.tsx`, `PendingLeaves.tsx`, and `ReliefAllocation.tsx`: staff absence workflows.
- `AnnouncementsManager.tsx`: announcement management.
- `ui/`: reusable Radix/shadcn-style UI primitives.

Use the `@/` alias for imports from `src`, as configured in `vite.config.ts`. Keep reusable visual primitives in `src/app/components/ui/`; keep feature-specific data fetching and state in the owning feature component unless an existing shared abstraction applies.

## 6. API Configuration

The current API constants are:

- `src/apiConfig.js`: Express API at `http://localhost:8081`.
- `src/config.js`: timetable solver at `http://localhost:8000`.

When adding a new request, use the correct service constant instead of duplicating a URL. The Express server allows CORS requests from the local Vite/React development ports and the deployed Netlify frontend.

## 7. Backend Responsibilities

`student-server/server.js` contains the Express app, MySQL pool, schema bootstrap, and route handlers in one file. Important API groups include:

- `/login`, `/users`, `/students`, and `/teachers`: identity and account/profile management.
- `/classes`, `/classes/with-students`, and `/students/placement/finalize`: class and placement management.
- `/homeroom/:classId`, `/attendance`, and `/attendance/mark-all`: attendance.
- `/api/student-marks`, `/api/subjects`, and `/students/:id/performance`: grading and performance.
- `/principal/dashboard`, `/faculty`, and `/activities/recent`: principal dashboard data.
- `/leave-request`, `/leave-requests`, and `/leave-availability`: leave workflows.
- `/api/announcements`: announcements.
- `/schedules` and `/api/timetable/:teacherId`: saved master and teacher timetables.

Passwords are hashed with `bcrypt` when users are created and compared during login. Student marks are checked against the assigned homeroom teacher before being saved. GPA and focus areas are recalculated after marks are updated.

`student-server/server.py` exposes only `/generate-schedule`. The solver validates teacher specialties, assigns classes, and applies teacher, room, section, daily, and workload constraints before returning a nested timetable.

## 8. Database Notes

The main tables are `users`, `students`, `teachers`, `classes`, `attendance`, `curriculum_subjects`, `student_subjects`, `student_gpa_history`, `student_focus_areas`, `timetables`, `teacher_timetable`, `leave_requests`, `announcements`, and `activity_logs`.

Prefer parameterized MySQL queries for values, as used by most existing handlers. When a change spans related tables, follow the transaction pattern already used by account and schedule updates. Update the matching SQL dump when a schema change is intended to be reproducible for another developer.

## 9. Typical Change Workflow

1. Identify the owning feature component and the matching Express route.
2. Confirm which API base constant the component should use.
3. Change the database dump and server schema/bootstrap logic together when the schema changes.
4. Keep request and response field names aligned across the component, route, and SQL query.
5. Run `npm run build` after frontend changes.
6. Start the required service and exercise the affected workflow manually when changing API or database behavior.

## 10. Current Caveats

- Database credentials are hard-coded in `student-server/server.js`; do not use these defaults in production.
- Authentication state is stored in browser `localStorage`; there is no server session or token middleware currently protecting API routes.
- Some dashboard endpoints intentionally return mock or random values, including faculty attendance/performance and parts of student performance data.
- `server.js` contains duplicate curriculum-subject route definitions and code that expects timetable columns such as `teacher_id`; verify the active SQL schema before extending those routes.
- The root and `student-server` package lockfiles are not aligned with their package manifests. Use `npm install` rather than `npm ci` until the lockfiles are cleaned up.
- `server.py` enables permissive CORS for development and runs with reload enabled. Tighten both settings for deployment.

## 11. Useful Test Accounts

The repository README contains development login accounts. Use them only with a local development database and never reuse their passwords outside this project.
