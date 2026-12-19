export type AdminAnalyticsDateRange =
  | 'last 4 years'
  | 'last 6 Months'
  | 'this Month'
  | 'this week';

export type ApplicantStatus =
  | 'pending'
  | 'under_review'
  | 'shortlisted'
  | 'interview_scheduled'
  | 'interviewed'
  | 'selected'
  | 'rejected'
  | 'withdrawn';

export interface AnalyticsMetric {
  value: number;
  increase: number;
}

export interface AdminAnalyticsResponse {
  totalJobs: AnalyticsMetric;
  totalApplicants: AnalyticsMetric;
  totalInterviews: AnalyticsMetric;
  totalHrEmployees: AnalyticsMetric;
  draftJobCount?: number;
  todayInterviewsCount?: number;
  applicantOverview: Record<string, number>;
  applicantStatusReview: Record<ApplicantStatus, number>;
}

export interface HrAnalyticsResponse {
  totalJobs: AnalyticsMetric;
  draftJobCount?: number;
  totalApplicants: AnalyticsMetric;
  totalInterviews: AnalyticsMetric;
  todayInterviewsCount?: number;
  applicantOverview: Record<string, number>;
  applicantStatusReview: Record<ApplicantStatus, number>;
}
