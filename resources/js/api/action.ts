import { AxiosError } from "axios";
import axios from "@/lib/api";

// const api = axios.create({
//     baseURL: "http://localhost:8000/api",
// });

// axios.interceptors.request.use((config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
// });

axios.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        // Standard (future / new server)
        config.headers.Authorization = `Bearer ${token}`;

        // Temporary fallback (current server)
        config.headers["X-Auth-Token"] = token;
    }

    return config;
});

export const pollUntilCompleted = async (
    fetchFn: () => Promise<any>,
    interval = 10000,
    maxRetries = 30
) => {
    let attempts = 0;

    while (attempts < maxRetries) {
        const response = await fetchFn();
        const status = response?.data?.status;

        if (status === "Completed") {
            return response;
        }

        if (status === "Failed") {
            throw new Error("Process failed");
        }

        await new Promise((res) => setTimeout(res, interval));
        attempts++;
    }

    throw new Error("Process did not complete in time");
};


// --------------------
// Lesson Plans
// --------------------

export const createLessonPlanMetadata = async (formData: FormData) => {
    try {
        const response = await axios.post(
            "/lesson-plans/metadata",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response.data;
    } catch (err) {
        const error = err as AxiosError;
        return { status: error.response?.status || 0 };
    }
};

export const getLessonPlanMetadataById = async (lessonPlanId: string) => {
    try {
        const response = await axios.get(
            `/lesson-plans/metadata/${lessonPlanId}`
        );
        return response.data;
    } catch (err) {
        const error = err as AxiosError;
        return {
            status: error.response?.status || 0,
            error: error.response?.data,
        };
    }
};

export const finalizeLessonPlanMetadata = async (
    lessonPlanId: string,
    metadataPayload: any
) => {
    try {
        const response = await axios.post(
            `/lesson-plans/${lessonPlanId}/finalize`,
            metadataPayload,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );
        return response.data;
    } catch (err) {
        const error = err as AxiosError;
        return { status: error.response?.status || 0 };
    }
};

export const buildLessonPlanFramework = async (
    lessonPlanId: string,
    alignmentPayload: any
) => {
    try {
        const response = await axios.post(
            `/lesson-plans/${lessonPlanId}/framework`,
            alignmentPayload,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );
        return response.data;
    } catch (err) {
        const error = err as AxiosError;
        return { status: error.response?.status || 0 };
    }
};

export const getFinalizeLessonPlanMetadataStatus = async (
    lessonPlanId: string
) => {
    try {
        const response = await axios.get(
            `/lesson-plans/${lessonPlanId}/finalize`
        );
        return response.data;
    } catch (err) {
        const error = err as AxiosError;
        return {
            status: error.response?.status || 0,
            error: error.response?.data,
        };
    }
};


export const getLessonPlanById = async (lessonPlanId: string) => {
    try {
        const response = await axios.get(
            `/lesson-plans/${lessonPlanId}`
        );
        return response.data;
    } catch (err) {
        const error = err as AxiosError;
        return { status: error.response?.status || 0 };
    }
};

// --------------------
// Curriculum
// --------------------

export const fetchBoards = async () => {
    const response = await axios.get("/curriculum/boards");
    return response.data;
};

export const fetchGradesByBoard = async (boardId: string) => {
    const response = await axios.get(
        `/curriculum/boards/${boardId}/grades`
    );
    return response.data;
};

export const fetchSubjectsByBoardAndGrade = async (
    boardId: string,
    gradeId: string
) => {
    const response = await axios.get(
        `/curriculum/boards/${boardId}/grades/${gradeId}/subjects`
    );
    return response.data;
};

// --------------------
// Worksheets
// --------------------

export const createWorksheetMetadata = async (payload: any) => {
    try {
        const response = await axios.post(
            "/worksheets/metadata",
            payload
        );
        return response.data;
    } catch (err) {
        const error = err as AxiosError;
        return { status: error.response?.status || 0 };
    }
};

export const configureWorksheetQuestions = async (
    worksheetId: string,
    config: any
) => {
    const response = await axios.post(
        `/worksheets/${worksheetId}/question-config`,
        config
    );
    return response.data;
};

export const generateFinalWorksheet = async (
    worksheetId: string,
    config: any
) => {
    const response = await axios.post(
        `/worksheets/${worksheetId}/generate`,
        config
    );
    return response.data;
};

export const getWorksheetById = async (worksheetId: string) => {
    const response = await axios.get(
        `/worksheets/${worksheetId}`
    );
    return response.data;
};
