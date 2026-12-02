// api/subscribe.ts
import axios from "@/lib/api";

export interface contentPayload {
  alias: string;
  preview_token?: string | null;
}
export interface contentByIdPayload {
  id: string;
}
export interface contentByAliasPayload {
  alias: string;
}
export interface contentByCategoryPayload {
  category_id: string;
}

// export interface resourcePayload {
//   category_id: string;
// }
export interface resourcePayload {
  category_id: string;
  page: number;
}
export interface resourceByIdPayload {
  id: string;
}
export interface resourceByAliasPayload {
  alias: string;
  preview_token?: string | null;
}

export interface eventDetailPayload {
  id: string;
}

export interface lessonPayload {
  category: string;
}

export interface topicPayload {
  lesson_id: string;
  category: string;
}

export interface quizPayload {
  lesson_id: string;
  category: string;
}

export const contentApi = async (payload: contentPayload) => {
  const { data } = await axios.post(
    "/get-content",
    payload
  );

  return data;
};
export const contentByIdApi = async (payload: contentByIdPayload) => {
  const { data } = await axios.post(
    "/contentbyid",
    payload
  );

  return data;
};
export const contentByAliasApi = async (payload: contentByAliasPayload) => {
  const { data } = await axios.post(
    "/contentbyalias",
    payload
  );

  return data;
};
export const contentByCategoryApi = async (payload: contentByCategoryPayload) => {
  const { data } = await axios.post(
    "/contentbycategory",
    payload
  );

  return data;
};



export const resourceApi = async (payload: resourcePayload) => {
  const { data } = await axios.post(
    "/get-resource",
    payload
  );

  return data;
};
export const resourceByIdApi = async (payload: resourceByIdPayload) => {
  const { data } = await axios.post(
    "/resourcebyid",
    payload
  );

  return data;
};
export const resourceByAliasApi = async (payload: resourceByAliasPayload) => {
  const { data } = await axios.post(
    "/resourcebyalias",
    payload
  );

  return data;
};


export const eventApi = async () => {
  const { data } = await axios.post("/get-event");
  return data;
}

export const eventDetailApi = async (payload: eventDetailPayload) => {
  const { data } = await axios.post("/get-event-details", payload);
  return data;
}

export const lessonApi = async (payload: lessonPayload) => {
  const { data } = await axios.post("/get-lesson", payload);
  return data;
}

export const topicApi = async (payload: topicPayload) => {
  const { data } = await axios.post("/get-topic", payload);
  return data;
}

export const quizApi = async (payload: quizPayload) => {
  const { data } = await axios.post("/get-quiz", payload);
  return data;
}

