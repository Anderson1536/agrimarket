export interface Producer {
  id: string;
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  location: string;
  createdAt: string;
}

export interface ProducerAccount extends Producer {
  passwordHash: string;
  passwordSalt: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  password: string;
  confirmPassword: string;
}

export type LoginFormErrors = Partial<
  Record<keyof LoginFormData, string>
>;

export type RegisterFormErrors = Partial<
  Record<keyof RegisterFormData, string>
>;

export interface ProducerSession {
  producerId: string;
  startedAt: string;
}