# Front Desk Office Management System

## Project Overview

The Front Desk Office Management System is a full-stack web application built to digitize **and** automate common front desk office operations. It replaces manual paper-based processes with a centralized system for managing visitors, appointments, customer inquiries, records, dashboard summaries, and administrative reports.

This project is suitable for a final year academic project, project defense, software engineering demonstration, and portfolio presentation.

## Problem Statement

Many front desk offices still depend on manual registers, paper files, phone calls, and informal record keeping. This can cause:

- Poor record keeping
- Slow service delivery
- Difficulty retrieving past records
- Human error during registration and scheduling
- Loss of visitor, appointment, and inquiry information
- Limited reporting for management decisions

This system solves the problem by providing a responsive web-based platform where front desk officers can register visitors, schedule appointments, handle inquiries, search records, and view operational summaries from one interface.

## Aim

To develop a web-based system for automating front desk office management operations.

## Objectives

- To digitize visitor registration processes
- To automate appointment scheduling
- To manage customer inquiries and complaints efficiently
- To improve records management and information retrieval
- To generate dashboard reports and summaries for administrators
- To reduce manual paperwork and human errors
- To demonstrate authentication, authorization, CRUD operations, API development, database management, and responsive UI design

## Scope

The system covers:

- User authentication and role management
- Visitor registration and tracking
- Visitor check-in and check-out
- Appointment scheduling and status updates
- Customer inquiry logging and resolution
- Records search and archive support
- Dashboard statistics and chart visualization
- CSV report export

The system does not include:

- Payment processing
- AI integration
- Complex enterprise microservices
- Advanced third-party integrations

## Technology Stack

Frontend:

- React.js
- Tailwind CSS
- React Router DOM
- Axios
- Recharts
- Lucide React icons

Backend:

- Node.js
- Express.js
- JWT authentication
- bcrypt password hashing
- Zod validation
- CORS, Helmet, Morgan, and rate limiting

Database and ORM:

- Supabase PostgreSQL
- Prisma ORM

## Project Structure

```text
frontend/
  src/
    api/
      client.js
    components/
      layout/
      ui/
    hooks/
      useAuth.jsx
    pages/
    utils/
    App.jsx
    main.jsx

backend/
  prisma/
    schema.prisma
    seed.js
  src/
    controllers/
    middleware/
    routes/
    services/
    utils/
    index.js

docs/
  er-diagram.mmd
  use-case-diagram.mmd
  system-flowchart.mmd
```

## System Modules

### 1. Authentication and Authorization

The system uses login-based authentication. A user enters an email and password on the login page. The backend checks the email in the database and compares the submitted password with the bcrypt-hashed password stored in PostgreSQL.

If the login is successful, the backend returns a JWT token. The frontend stores this token in browser local storage and attaches it to future API requests through Axios.

Protected API routes require this token before users can access visitors, appointments, inquiries, records, and dashboard data.

Roles included:

- `ADMIN`
- `FRONT_DESK_OFFICER`

### 2. Visitor Registration Module

This module allows front desk staff to register visitors digitally.

Visitor fields:

- Full name
- Phone number
- Email
- Purpose of visit
- Host or person to see
- Badge number
- Status
- Check-in time
- Check-out time

Main operations:

- Register a visitor
- Automatically generate a badge number
- View visitor list
- View visitor details
- Search visitors
- Check out visitors
- Archive visitors using soft delete

Visitor statuses:

- `PENDING`
- `CHECKED_IN`
- `CHECKED_OUT`
- `ARCHIVED`

### 3. Appointment Scheduling Module

This module manages office appointments.

Appointment fields:

- Visitor name
- Visitor phone
- Staff assigned
- Date
- Time
- Purpose
- Status
- Notes

Main operations:

- Create appointment
- List appointments
- Search appointments
- Mark appointment as completed
- Cancel appointment
- Detect conflict when the same staff member already has an appointment on the same date and time

Appointment statuses:

- `SCHEDULED`
- `COMPLETED`
- `CANCELLED`
- `NO_SHOW`
- `ARCHIVED`

### 4. Customer Inquiry Module

This module records customer inquiries and complaints.

Inquiry fields:

- Customer name
- Customer phone
- Subject
- Description
- Assigned staff or department
- Status
- Response
- Resolved date

Main operations:

- Log inquiry
- List inquiries
- Search inquiries
- Assign inquiry to staff or department
- Add response when resolving inquiry
- Track unresolved and resolved inquiries

Inquiry statuses:

- `OPEN`
- `IN_PROGRESS`
- `RESOLVED`
- `ARCHIVED`

### 5. Records Management Module

The records module provides a global search interface for retrieving information from visitors, appointments, and inquiries.

It helps staff quickly locate past records without checking manual books or paper files.

Features:

- Search visitors
- Search appointments
- Search inquiries
- View record status
- View record creation date
- Support soft archive through module-specific archive actions

### 6. Dashboard and Reports Module

The dashboard gives administrators and front desk officers a quick summary of office activity.

Dashboard cards:

- Total visitors today
- Pending appointments
- Open inquiries
- Completed appointments

Dashboard visualizations:

- Visitor status chart
- Inquiry status chart
- Recent activities list

Reports:

- Export visitor records to CSV

## User Interface Design

The frontend uses Tailwind CSS and follows the required color palette:

```js
colors: {
  primary: '#1E3A5F',
  accent: '#2E86AB',
  success: '#28A745',
  warning: '#FFC107',
  danger: '#DC3545',
  background: '#F4F6F9',
  card: '#FFFFFF',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  borderColor: '#E5E7EB',
}
```

Responsive behavior:

- Desktop uses a fixed sidebar
- Tablet and mobile use a collapsible drawer sidebar
- Mobile includes a bottom navigation bar
- Dashboard cards display in 4 columns on desktop, 2 columns on tablet, and 1 column on mobile
- Tables become stacked cards on mobile
- Forms are touch-friendly and responsive

## Database Design

The database is managed with Prisma ORM and Supabase PostgreSQL.

Main models:

- `User`
- `Visitor`
- `Appointment`
- `Inquiry`

The Prisma schema is located at:

```text
backend/prisma/schema.prisma
```

Seed data is located at:

```text
backend/prisma/seed.js
```

## API Endpoints

Authentication:

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Visitors:

- `GET /api/visitors`
- `POST /api/visitors`
- `GET /api/visitors/:id`
- `PUT /api/visitors/:id`
- `DELETE /api/visitors/:id`
- `PATCH /api/visitors/:id/checkout`

Appointments:

- `GET /api/appointments`
- `POST /api/appointments`
- `PUT /api/appointments/:id`
- `PATCH /api/appointments/:id/status`

Inquiries:

- `GET /api/inquiries`
- `POST /api/inquiries`
- `PUT /api/inquiries/:id`
- `PATCH /api/inquiries/:id/resolve`

Dashboard:

- `GET /api/dashboard/summary`
- `GET /api/dashboard/records`
- `GET /api/dashboard/export/visitors`

## Authentication: Why Users Cannot Create Accounts

This system currently does not allow public account creation from the frontend. That is intentional for this type of application.

A front desk management system is an internal office system, not a public social platform. Only authorized staff should access office records, visitor data, appointments, complaints, and reports. If any person could create an account, it would create a security risk because unauthorized users could access sensitive office information.

For this academic version, users are created through the seed file:

```text
backend/prisma/seed.js
```

Default accounts after seeding:

```text
Admin:
Email: admin@frontdesk.local
Password: password123

Front Desk Officer:
Email: officer@frontdesk.local
Password: password123
```

So users can log in, but they cannot self-register.

In a real production version, account creation should be handled by an administrator through a secure User Management page. The admin would create staff accounts, assign roles, reset passwords, and deactivate users when needed.

For final year demonstration, seeded accounts are enough because they prove:

- Password hashing with bcrypt
- Login authentication
- JWT session management
- Protected frontend routes
- Protected backend routes
- Role-based user records

Possible future improvement:

- Add an Admin-only User Management module for creating, editing, and disabling staff accounts.

## Setup Instructions

### 1. Install root dependencies

```bash
npm install
```

### 2. Install frontend and backend dependencies

```bash
npm run install:all
```

### 3. Configure backend environment

Create the backend environment file:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` with your Supabase database connection string and JWT secret.

For Supabase transaction pooler, use this format:

```env
DATABASE_URL="postgresql://postgres.[PROJECT_REF]:[PASSWORD]@[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=5&pool_timeout=30&sslmode=require&connect_timeout=30"
JWT_SECRET="replace-with-a-long-random-secret"
JWT_EXPIRES_IN="1d"
PORT=5000
FRONTEND_URL="http://localhost:5173"
```

Important Supabase notes:

- `pgbouncer=true` prevents prepared statement errors.
- `connection_limit=5` gives Prisma enough connections for dashboard queries.
- `pool_timeout=30` gives Prisma more time to fetch a connection.
- `sslmode=require` ensures SSL is used.
- `connect_timeout=30` helps with slow network connections.

### 4. Configure frontend environment

```bash
cp frontend/.env.example frontend/.env
```

Default frontend API URL:

```env
VITE_API_URL="http://localhost:5000/api"
```

### 5. Run Prisma migration

```bash
npm run prisma:migrate --prefix backend -- --name init
```

### 6. Seed the database

```bash
npm run seed
```

### 7. Start the application

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:5000/api
```

## How to Use the System

### Login

1. Open `http://localhost:5173`.
2. Enter the admin email and password.
3. After successful login, the system redirects to the dashboard.

### Register a Visitor

1. Go to `Visitors`.
2. Click `New Visitor`.
3. Enter visitor details.
4. Submit the form.
5. The system creates a visitor record and generates a badge number.

### Check Out a Visitor

1. Go to `Visitors`.
2. Find the visitor.
3. Click the checkout action.
4. The system updates the visitor status to `CHECKED_OUT` and records checkout time.

### Create an Appointment

1. Go to `Appointments`.
2. Click `New Appointment`.
3. Enter visitor, staff, date, time, purpose, and notes.
4. Submit the form.
5. If the selected staff already has an appointment at that date and time, the backend returns a conflict error.

### Resolve an Inquiry

1. Go to `Inquiries`.
2. Find an open inquiry.
3. Click `Resolve`.
4. Enter the response or resolution note.
5. The system updates the inquiry status to `RESOLVED`.

### Search Records

1. Go to `Records`.
2. Enter a keyword.
3. The system searches visitor, appointment, and inquiry records.

### Export CSV Report

1. Go to `Dashboard`.
2. Click `Export CSV`.
3. The system downloads visitor records as a CSV file.

## Software Engineering Principles Demonstrated

Authentication:

- JWT login system
- bcrypt password hashing
- Protected frontend routes
- Protected backend APIs

Authorization:

- User roles are stored in the database
- The system supports `ADMIN` and `FRONT_DESK_OFFICER`

CRUD operations:

- Visitors can be created, read, updated, checked out, and archived
- Appointments can be created, read, updated, and have status changed
- Inquiries can be created, read, updated, and resolved

Database management:

- Prisma schema defines the database structure
- Prisma migration creates database tables
- Supabase PostgreSQL stores project data
- Seed file creates sample data

RESTful API:

- Express routes expose clear API endpoints
- Controllers handle business logic
- Middleware handles authentication and validation

Data validation:

- Backend uses Zod validation
- Frontend uses required form fields and appropriate input types

Responsive design:

- Tailwind CSS handles mobile, tablet, and desktop layout
- Mobile table views become stacked cards

Reporting:

- Dashboard cards summarize system data
- Recharts displays visual reports
- CSV export supports report generation

Modular architecture:

- Frontend separates pages, components, hooks, API client, and utilities
- Backend separates routes, controllers, middleware, utilities, and Prisma access

## Testing and Validation

Recommended checks:

```bash
npm run prisma:generate --prefix backend
npm run build --prefix frontend
```

Manual test cases:

- Login with valid credentials
- Try login with invalid credentials
- Register a visitor
- Check out a visitor
- Create an appointment
- Try creating a conflicting appointment
- Log an inquiry
- Resolve an inquiry
- Search records
- Export visitor CSV
- Test layout on desktop and mobile screen sizes

## Academic Diagrams

Diagram source files are included:

- `docs/er-diagram.mmd`
- `docs/use-case-diagram.mmd`
- `docs/system-flowchart.mmd`

These files can be rendered using Mermaid Live Editor or any Mermaid-compatible Markdown viewer.

## Defense Explanation Summary

This project automates front desk operations by replacing manual visitor books, appointment logs, and inquiry records with a centralized web application. The frontend provides a responsive interface for office staff, while the backend provides protected REST APIs. Prisma ORM manages the PostgreSQL database hosted on Supabase. Authentication is implemented using JWT and bcrypt, while reports are generated through dashboard summaries, charts, and CSV export.

The system is intentionally designed without public self-registration because it is an internal office management system. Users should be created and controlled by the organization to protect sensitive records.
