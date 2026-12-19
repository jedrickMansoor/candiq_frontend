export type InterviewStatus = 'scheduled' | 'completed' | 'cancelled' | 'no_show';

export interface InterviewPerson {
  _id?: string;
  applicantName?: string | null;
  name?: string | null;
  fullName?: string | null;
  email?: string | null;
  status?: string;
  profile?: {
    fullName?: string | null;
    email?: string | null;
  } | null;
}

export interface InterviewJob {
  _id?: string;
  title?: string | null;
}

export interface Interview {
  _id: string;
  applicantId?: InterviewPerson | string | null;
  applicant?: InterviewPerson | string | null;
  candidate?: InterviewPerson | string | null;
  applicantName?: string | null;
  candidateName?: string | null;
  email?: string | null;
  job?: InterviewJob | string | null;
  jobId?: InterviewJob | string | null;
  interview?: {
    scheduledAt?: string | null;
    location?: string | null;
    meetingLink?: string | null;
    notes?: string | null;
  } | null;
  duration?: number;
  timezone?: string;
  zoomMeeting?: {
    meetingId?: string | null;
    hostEmail?: string | null;
    joinUrl?: string | null;
    timezone?: string | null;
  } | null;
  googleCalendar?: {
    eventId?: string | null;
    calendarId?: string | null;
    syncStatus?: string | null;
  } | null;
  scheduledAt?: string | null;
  scheduledDate?: string | null;
  interviewDate?: string | null;
  date?: string | null;
  scheduledTime?: string | null;
  status: InterviewStatus;
  createdAt?: string;
}

export interface InterviewQueryParams {
  jobId?: string;
  status?: InterviewStatus;
  search?: string;
  page?: number;
  limit?: number;
}

export interface CreateInterviewPayload {
  applicantId: string;
  jobId: string;
  scheduledAt: string;
  duration: number;
  timezone: string;
  interview: {
    location: string;
    meetingLink: string;
    notes: string;
  };
}

export interface InterviewsResponse {
  interviews: Interview[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface InterviewDetailsResponse {
  interview: Interview;
}

export interface InterviewStartUrlResponse {
  message: string;
  startUrl: string;
}

export interface InterviewCountsResponse {
  today: number;
  tomorrow: number;
}
