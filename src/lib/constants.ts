export const API_ROUTES = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
  },
  JOBS: {
    LIST: '/api/jobs',
    CREATE: '/api/jobs',
    UPDATE: (id: string) => `/api/jobs/${id}`,
    DELETE: (id: string) => `/api/jobs/${id}`,
    GET: (id: string) => `/api/jobs/${id}`,
  },
  APPLICATIONS: {
    LIST: '/api/applications',
    CREATE: '/api/applications',
    UPDATE: (id: string) => `/api/applications/${id}`,
    DELETE: (id: string) => `/api/applications/${id}`,
    GET: (id: string) => `/api/applications/${id}`,
  },
  APPLICANTS: {
    LIST: '/api/applicants',
    GET: (id: string) => `/api/applicants/${id}`,
    UPDATE: (id: string) => `/api/applicants/${id}`,
  },
  HR: {
    LIST: '/api/hr',
    CREATE: '/api/hr',
    UPDATE: (id: string) => `/api/hr/${id}`,
    DELETE: (id: string) => `/api/hr/${id}`,
  },
  ANALYTICS: {
    OVERVIEW: '/api/analytics/overview',
    JOBS: '/api/analytics/jobs',
    APPLICATIONS: '/api/analytics/applications',
  },
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  HR: 'hr',
  APPLICANT: 'user',
} as const;

export const APPLICATION_STATUS = {
  PENDING: 'pending',
  REVIEWED: 'reviewed',
  SHORTLISTED: 'shortlisted',
  REJECTED: 'rejected',
  HIRED: 'hired',
} as const;

export const JOB_STATUS = {
  DRAFT: 'draft',
  ACTIVE: 'active',
  CLOSED: 'closed',
  ARCHIVED: 'archived',
} as const;
