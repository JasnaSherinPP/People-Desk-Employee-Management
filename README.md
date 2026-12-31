# PeopleDesk — Employee Management System

**Developer:** Jasna Sherin  
**Project:** Full-stack employee directory and workforce management application  
**Technology:** MongoDB, Express.js, React, Node.js

## Features
- Create, view, update and delete employee records
- Dashboard totals for all employees, active employees, employees on leave and departments
- Search by employee name, employee ID, email, department or job title
- Filter by department and employment status
- Employee profile fields: ID, name, email, phone, department, position, status and joining date
- Export the filtered directory to CSV
- Responsive desktop and mobile interface
- MongoDB persistence through a REST API
- Server-side validation and duplicate ID/email handling

## Requirements
Node.js 18+, MongoDB Community Server or a MongoDB Atlas database, and a code editor.

## Setup
1. Extract the project and open its root folder in VS Code.
2. Open the terminal in the project root and run `npm install`.
3. Run `npm run install:all` to install server and client dependencies.
4. Create `server/.env` by copying `server/.env.example`. Keep the local MongoDB URI or add your own Atlas connection string.
5. Start MongoDB if using a local installation.
6. Run `npm run dev` from the project root.
7. Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | List employees; optional `search`, `department`, `status` query parameters |
| GET | `/api/employees/:id` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |
| GET | `/api/health` | API health check |

## Portfolio description
**PeopleDesk — Employee Management System**

Designed and developed a full-stack employee management application using MongoDB, Express.js, React and Node.js. Implemented RESTful API endpoints for employee record management and connected the React interface to a MongoDB database through an Express backend. Added employee search, department and status filters, dashboard statistics, form validation and CSV export. Built a responsive interface for desktop and mobile devices.

## Resume bullet points
- Developed a full-stack employee directory using React, Node.js, Express.js and MongoDB.
- Implemented REST API endpoints for employee creation, retrieval, updating and deletion.
- Added employee search, department and status filtering, dashboard metrics and CSV export.
- Designed a responsive interface and implemented server-side validation and duplicate-record handling.

## Notes
The interface displays sample records if the API is unavailable. Sample records are preview-only; create, edit and delete require the backend and database. This demo does not include authentication, role-based access control, audit logs or production security hardening. Do not enter real employee personal data into a public deployment without adding appropriate security and privacy controls.
