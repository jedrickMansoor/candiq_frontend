# Candiq Frontend

Candiq is a role-based recruitment and interview management frontend built with Next.js. It supports admin and HR workflows for jobs, candidates, interviews, employees, notifications, and account settings.

## Tech stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- TanStack React Query
- Zustand
- Axios
- Socket.IO
- Base UI
- React Day Picker
- Recharts
- Zod

## Main features

- Role-based admin and HR dashboards
- Job creation, editing, publishing, status management, and filtering
- Candidate management and applicant status updates
- Interview scheduling and status management
- HR employee management
- Google Form publishing for jobs
- Notifications with real-time Socket.IO updates
- Profile, CV, password, and account settings
- Shared breadcrumbs, date picker, floating inputs, dialogs, and no-data illustrations
- Responsive admin and HR layouts

## Getting started

### Requirements

- Node.js 20 or newer
- npm
- A running Candiq backend API

### Installation

```bash
npm install
```

### Environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/
NEXT_PUBLIC_SOCKET_API_URL=http://localhost:3000
BACKEND_URL=http://localhost:3000/api/
```

- `NEXT_PUBLIC_API_URL` is the REST API base URL.
- `NEXT_PUBLIC_SOCKET_API_URL` is the Socket.IO server URL.
- `BACKEND_URL` is used by server-side/backend integrations.

For production, replace the localhost URLs with your deployed backend URLs.

### Run locally

```bash
npm run dev
```

The development server runs on:

```text
http://localhost:5173
```

### Production

```bash
npm run build
npm run start
```

The production server also uses port `5173`.

## Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port 5173 |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server on port 5173 |
| `npm run lint` | Run ESLint |

## Application routes

### Authentication

- `/login`
- `/register`
- `/password`
- `/password/otp`
- `/password/new`
- `/auth/callback`

### Admin

- `/admin/dashboard`
- `/admin/jobs`
- `/admin/jobs/addJob`
- `/admin/jobs/[id]/edit`
- `/admin/candidates`
- `/admin/interviews`
- `/admin/interviews/schedule/[applicantId]/[jobId]`
- `/admin/hrEmployees`
- `/admin/hrEmployees/addEmployee`
- `/admin/hrEmployees/[id]/edit`

### HR

- `/hr/dashboard`
- `/hr/jobs`
- `/hr/jobs/addJob`
- `/hr/candidates`
- `/hr/interviews`
- `/hr/interviews/schedule/[applicantId]/[jobId]`

### Shared pages

- `/jobs/[id]`
- `/jobs/[id]/edit`
- `/jobs/addJob`
- `/interviews/[id]`
- `/notifications`
- `/activities`
- `/profile`
- `/settings`
- `/settings/basic-details`
- `/settings/change-password`
- `/settings/profile-picture`

The global job routes select the appropriate admin or HR shell based on the authenticated user's role.

## Project structure

```text
src/
├── app/                 # App Router pages and layouts
├── components/          # Shared, admin, HR, and feature components
├── contexts/            # React contexts
├── features/            # Feature-specific modules
├── hooks/               # React Query, mutation, and socket hooks
├── lib/                 # Axios and shared utilities
├── services/            # API service modules
├── stores/              # Zustand stores
├── types/               # Shared TypeScript types
├── utils/               # Utility functions
└── validations/         # Validation schemas
```

## Authentication and authorization

Authentication state is stored in Zustand and persisted through browser storage. `AuthInitializer` hydrates the session and validates protected routes.

The app recognizes these roles:

- `admin`
- `hr`
- `user`

Admin and HR users can access their respective dashboards and management pages. Regular users are redirected to the applicant dashboard.

## API and realtime services

REST requests are handled through `src/lib/axios.ts`.

The API base URL is configured by `NEXT_PUBLIC_API_URL`. Socket.IO connections use `NEXT_PUBLIC_SOCKET_API_URL`.

React Query is used for server-state caching, loading, mutation, and invalidation behavior.

## Development notes

- Use the shared components in `src/components/common` and `src/components/ui` for consistent UI.
- Keep role-specific navigation and redirects aligned across admin and HR pages.
- Run `npm run lint` before opening a pull request.
- Run `npm run build` to verify the production build.

## License

Private project.
