import { useState, useMemo } from 'react';

export function useResourceFilters(initialData: any[]) {
  const [filters, setFilters] = useState({
    query: "",
    tag: "",
    grade: "",
    sdg: "",
  });

  const filteredData = useMemo(() => {
    if (!initialData) return [];

    return initialData.filter((item: any) => {
      // 1. Search Query Match
      const matchesQuery = !filters.query || 
        item.title?.toLowerCase().includes(filters.query.toLowerCase()) ||
        item.introtext?.toLowerCase().includes(filters.query.toLowerCase());

      // 2. Grade Match (handles comma or pipe separated strings)
      const matchesGrade = !filters.grade || 
        filters.grade === "all" || 
        item.grade?.includes(filters.grade);

      // 3. Tag Match (supports your existing split logic)
      const matchesTag = !filters.tag || 
        filters.tag === "all" || 
        item.tags?.includes(filters.tag);

      // 4. SDG Match
      const matchesSDG = !filters.sdg || 
        filters.sdg === "all" || 
        item.sdg_goals?.includes(filters.sdg);

      return matchesQuery && matchesGrade && matchesTag && matchesSDG;
    });
  }, [initialData, filters]);

  return {
    filters,
    setFilters,
    filteredData,
  };
}

export function useVideoFilters(initialData: any[]) {
  const [filters, setFilters] = useState({
    query: "",
    tag: "",
    grade: "",
    sdg: "",
    language: "",
  });

  const filteredData = useMemo(() => {
    if (!initialData) return [];

    return initialData.filter((item: any) => {
      // 1. Search Query Match
      const matchesQuery = !filters.query || 
        item.title?.toLowerCase().includes(filters.query.toLowerCase()) ||
        item.introtext?.toLowerCase().includes(filters.query.toLowerCase());

      // 2. Grade Match (handles comma or pipe separated strings)
      const matchesGrade = !filters.grade || 
        filters.grade === "all" || 
        item.grade?.includes(filters.grade);

      // 3. Tag Match (supports your existing split logic)
      const matchesTag = !filters.tag || 
        filters.tag === "all" || 
        item.tags?.includes(filters.tag);

      // 4. SDG Match
      const matchesSDG = !filters.sdg || 
        filters.sdg === "all" || 
        item.sdg_goals?.includes(filters.sdg);
      
      // 5. Language Match
      const matchesLanguage = !filters.language || 
        filters.language === "all" || 
        item.language?.includes(filters.language);

      return matchesQuery && matchesGrade && matchesTag && matchesSDG && matchesLanguage;
    });
  }, [initialData, filters]);

  return {
    filters,
    setFilters,
    filteredData,
  };
}

export function useLessonFilters(initialData: any[]) {
  const [filters, setFilters] = useState({
    query: "",
    type: "",
    class: "",
    goal: "",
  });

  const filteredData = useMemo(() => {
    if (!initialData) return [];

    return initialData.filter((item: any) => {
      // 1. Search Query Match
      const matchesQuery = !filters.query || 
        item.title?.toLowerCase().includes(filters.query.toLowerCase()) ||
        item.introtext?.toLowerCase().includes(filters.query.toLowerCase());

      // 2. Class Match (Case-insensitive)
      const matchesGrade = !filters.class || 
        filters.class === "all" || 
        item.class?.toLowerCase().includes(filters.class.toLowerCase());

      // 3. Type Match (FIXED: checking item.type instead of item.tags)
      const matchesType = !filters.type || 
        filters.type === "all" || 
        item.type?.toLowerCase().includes(filters.type.toLowerCase());

      // 4. SDG Match (Case-insensitive)
      const matchesSDG = !filters.goal || 
        filters.goal === "all" || 
        item.goal?.toLowerCase().includes(filters.goal.toLowerCase());

      // If you actually wanted to filter by tags, you should add a 5th check for item.tags

      return matchesQuery && matchesGrade && matchesType && matchesSDG;
    });
  }, [initialData, filters]);

  return {
    filters,
    setFilters,
    filteredData,
  };
}


export function useLessonWorksheetFilters(initialData: any[]) {
  const [filters, setFilters] = useState({
    query: "",
    class: "",
    goal: "",
    duration_time: "",
  });

  const filteredData = useMemo(() => {
    if (!initialData) return [];

    return initialData.filter((item: any) => {
      // 1. Search Query Match
      const matchesQuery = !filters.query || 
        item.title?.toLowerCase().includes(filters.query.toLowerCase()) ||
        item.introtext?.toLowerCase().includes(filters.query.toLowerCase());

      // 2. Class Match
      const matchesGrade = !filters.class || 
        filters.class === "all" || 
        item.class?.toLowerCase().includes(filters.class.toLowerCase());

      // 4. SDG Match
      const matchesSDG = !filters.goal || 
        filters.goal === "all" || 
        item.goal?.toLowerCase().includes(filters.goal.toLowerCase());

      // 5. Duration Match (Checking item.duration_time_time)
      const matchesDuration = !filters.duration_time || 
        filters.duration_time === "all" || 
        item.duration_time?.toLowerCase().includes(filters.duration_time.toLowerCase());

      // Return true only if ALL selected filters match
      return matchesQuery && matchesGrade && matchesSDG && matchesDuration;
    });
  }, [initialData, filters]);

  return {
    filters,
    setFilters,
    filteredData,
  };
}