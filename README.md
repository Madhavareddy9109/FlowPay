# FlowPay

FlowPay is a full-stack expense-management system rebuilt from an Odoo x
Amalthea Hackathon prototype. It provides authenticated, role-based workflows
for employees, managers and administrators.

## Implemented

- JWT login with bcrypt password hashing
- Employee expense submission with server-side validation
- Manager/admin approval and rejection workflow
- SQLite persistence with WAL journaling and relational constraints
- Role-scoped expense lists and aggregate dashboards
- Responsive React + TypeScript interface
- Seeded demo accounts and API health endpoint

## Start

```bash
cp .env.example .env
npm install
npm run db:setup
npm run dev
```

Open `http://localhost:3000`.

For a single-service production deployment, run `npm run build` followed by
`npm start`; Express serves the generated React application and the `/api`
routes from the same origin.

Demo users:

- `admin@flowpay.dev`
- `manager@flowpay.dev`
- `employee@flowpay.dev`

Password: `demo123`

## Quality checks

```bash
npm test
npm run build
```

## Stack

React, TypeScript, Vite, Express, SQLite, JWT, Zod and Recharts.
