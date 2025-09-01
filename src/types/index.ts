export interface FormSubmissionData {
  name: string;
  email: string;
  phone: string;
  company: string;
  newsletter: boolean;
  timestamp: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: {
    email: string;
    name: string;
  } | null;
}

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
}
