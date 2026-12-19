export interface GoogleAccount {
  isConnected: boolean;
  email: string | null;
  connectedAt: string | null;
}

export interface GoogleStatusResponse {
  message: string;
  google: GoogleAccount;
}

export interface GoogleConnectResponse {
  message: string;
  authorizationUrl: string;
}

export interface GoogleFormDetails {
  formId: string | null;
  formUrl: string | null;
  applicantFieldMappings?: {
    name?: string | null;
    email?: string | null;
    phone?: string | null;
  };
  isCreated: boolean;
  isPublished: boolean;
}

export interface GoogleFormPublishResponse {
  message: string;
  googleForm: GoogleFormDetails;
}
