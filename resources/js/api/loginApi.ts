import axios from "@/lib/api";

export interface LoginPayload {
  userid: string;
  password: string;
  'g-recaptcha-response': string;
}

export const loginApi = async ({ userid, password, 'g-recaptcha-response': recaptchaToken }: LoginPayload) => {
  const basePayload = userid.includes("@")
    ? { userid, email: userid, password }
    : { userid: Number(userid), mobile: Number(userid), password };

  const payload = {
      ...basePayload,
      'g-recaptcha-response': recaptchaToken
  };

  const res = await axios.post("/login", payload);
  return res.data;
};
