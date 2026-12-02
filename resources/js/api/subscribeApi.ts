// api/subscribe.ts
import axios from "@/lib/api";

export interface SubscribePayload {
  email: string;
  'g-recaptcha-response': string;
}

export const subscribeApi = async (payload: SubscribePayload) => {
  const { data } = await axios.post(
    "/subscribe",
    payload
  );

  return data; // { success, message, ... }
};
