export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role: "user" | "admin";
  createdAt: string;
  lastLoginAt?: string;
  subscription?: {
    plan: string;
    status: string;
    startDate: string;
    endDate: string;
  };
}
