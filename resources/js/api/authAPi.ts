// src/api/authApi.ts
// import axios from "@/lib/api";
import axios from '@/lib/api';
import { SendOtpPayload, SignupPayload, VerifyOtpPayload } from '@/types/auth';

export const sendSmsOtp = async (data: SendOtpPayload) => {
    const res = await axios.post('/sms-otp', data);
    return res.data;
};

export const sendWhatsappOtp = async (data: SendOtpPayload) => {
    const res = await axios.post('/whatsapp-otp', data);
    return res.data;
};

export const verifyOtp = async (data: VerifyOtpPayload) => {
    const res = await axios.post('/otpcheck', data);
    return res.data;
};

export const signup = async (data: SignupPayload) => {
    const res = await axios.post('/signup', data);
    return res.data;
};

export const getUser = async () => {
    const { data } = await axios.get('/get-user');
    return data;
};

export const logoutUser = async () => {
    const res = await axios.post('/logout');
    return res.data;
};

export const checkEmail = (email: string) =>
  axios.post("/check-email", { email }).then(res => res.data);

export const checkMobile = (mobile: string) =>
  axios.post("/check-mobile", { mobile }).then(res => res.data);


export const changeModeApi = async (mode: "student" | "teacher") => {
  const res = await axios.post("/change_mode", { mode });
  return res.data;
};