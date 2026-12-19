export interface ZoomAccount {
  email: string;
  displayName: string;
  connectedAt: string;
}

export interface ZoomStatusResponse {
  message: string;
  isConnected: boolean;
  account?: ZoomAccount | null;
}

export interface ZoomConnectResponse {
  message: string;
  authorizationUrl: string;
}
