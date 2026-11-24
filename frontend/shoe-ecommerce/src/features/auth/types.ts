export type UserRole = "CUSTOMER" | "ADMIN";

export interface AuthUser {
  id: number;
  fullName: string | null;
  email: string;
  role: UserRole;
  emailVerified: boolean; // email_verified_at != null
  avatarUrl?: string;
}

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
}
