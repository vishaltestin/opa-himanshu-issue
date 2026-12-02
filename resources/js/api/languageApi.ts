import axios from '@/lib/api';

export interface Language {
  id: number;
  name: string;
  code: string;
  icon: string | null;
  status: number;
  created_at: string;
  updated_at: string;
}

export interface LanguageApiResponse {
  success: boolean;
  Language: Language[]; 
}

// 1. Fetch all languages
export const fetchLanguagesAPI = async (): Promise<Language[]> => {
  const response = await axios.get<LanguageApiResponse>('/language');
  return response.data.Language;
};

// 2. Change Language (NEW)
// The backend expects { code: 'en' } in the body
export const changeLanguageAPI = async (code: string): Promise<Language> => {
  const response = await axios.post('/change_language', { code });
  
  // Handle backend logic errors (like "Language Not Found")
  if (response.data.error) {
    throw new Error(response.data.message);
  }

  return response.data.Language;
};