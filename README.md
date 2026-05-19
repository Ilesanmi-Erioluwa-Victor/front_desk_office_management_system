# Front Desk Office Management System

A full-stack web-based front desk office management system for final year academic project presentation, defense, demonstration, and portfolio use.

## Features

- JWT authentication and role-aware user records
- Visitor registration, badge generation, check-in/check-out, and archive support
- Appointment scheduling with staff/date/time conflict detection
- Customer inquiry logging, assignment, response notes, and resolution tracking
- Records management with global search
- Dashboard cards, Recharts visualizations, recent activities, and CSV export
- Responsive React/Tailwind interface with desktop sidebar, mobile drawer, and bottom navigation

## Tech Stack

- Frontend: React.js, Tailwind CSS, React Router DOM, Axios, Recharts
- Backend: Node.js, Express.js
- Database: Supabase PostgreSQL
- ORM: Prisma ORM
- Authentication: JWT and bcrypt

## Setup

1. Install dependencies:

```bash
npm install
npm run install:all
```

2. Configure backend environment:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` with your Supabase PostgreSQL `DATABASE_URL` and `JWT_SECRET`.

If `db.[PROJECT_REF].supabase.co:5432` fails with `P1001`, your network likely cannot reach Supabase's IPv6 direct database host. Use the Supabase **Session pooler** connection string instead:

```env
DATABASE_URL="postgresql://postgres.[PROJECT_REF]:[PASSWORD]@[REGION].pooler.supabase.com:5432/postgres?schema=public"
```

3. Configure frontend environment:

```bash
cp frontend/.env.example frontend/.env
```

4. Run Prisma migration and seed sample data:

```bash
npm run prisma:migrate --prefix backend -- --name init
npm run seed
```

5. Start the full application:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

Demo login:

- Email: `admin@frontdesk.local`
- Password: `password123`

## Academic Diagrams

Mermaid diagram source files are included for project report use:

- `docs/er-diagram.mmd`
- `docs/use-case-diagram.mmd`
- `docs/system-flowchart.mmd`

These can be rendered with Mermaid Live Editor or supported Markdown tools.

## API Summary

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/visitors`
- `POST /api/visitors`
- `GET /api/visitors/:id`
- `PUT /api/visitors/:id`
- `DELETE /api/visitors/:id`
- `PATCH /api/visitors/:id/checkout`
- `GET /api/appointments`
- `POST /api/appointments`
- `PUT /api/appointments/:id`
- `PATCH /api/appointments/:id/status`
- `GET /api/inquiries`
- `POST /api/inquiries`
- `PUT /api/inquiries/:id`
- `PATCH /api/inquiries/:id/resolve`
- `GET /api/dashboard/summary`

## Notes for Defense

The project follows a modular architecture: routes delegate to controllers, controllers use Prisma for database access, middleware handles authentication and validation, and the frontend separates layout, reusable UI, hooks, API client, and pages.
