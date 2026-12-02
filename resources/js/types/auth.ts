// src/types/auth.ts

export type OtpMethod = "sms" | "whatsapp";

export interface SendOtpPayload {
  email: string;
  mobile: number;
  'g-recaptcha-response': string;
}

export interface VerifyOtpPayload {
  email: string;
  mobile: number | string;
  otp: number | string;
  'g-recaptcha-response': string;
}

export interface SignupPayload {
  // first_name: string;
  email: string;
  country_code: string;
  mobile: string;
  password: string;
  password_confirmation: string;
  role: string;
  status: number;
  'g-recaptcha-response': string;
}

// NEW LOGIN TYPE
export type LoginPayload = {
  userid: string;      // email OR phone
  email: string;      // email OR phone
  password: string;
};

export interface ForgotPasswordPayload {
  user: string | number; // dynamic type
  'g-recaptcha-response': string;
}