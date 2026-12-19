export type ActivityAction =
  | 'created'
  | 'modified'
  | 'expired'
  | 'near-to-expire'
  | 'deleted'
  | 'sync'
  | 'new';

export type ActivitySourceType = 'job' | 'applicant' | 'interview';

export type ActivityType = ActivityAction | ActivitySourceType;

export interface ActivitySource {
  type: ActivitySourceType;
  action: ActivityAction;
  id: string;
}

export interface Activity {
  _id: string;
  userId: string;
  source?: ActivitySource;
  type?: ActivityType;
  message: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityQueryParams {
  type?: ActivityType;
  page?: number;
  limit?: number;
}

export interface ActivitiesResponse {
  activities: Activity[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
