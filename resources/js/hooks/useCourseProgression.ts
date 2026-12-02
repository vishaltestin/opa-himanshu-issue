// src/hooks/useCourseProgression.ts
import { useMemo } from 'react';

export function useCourseProgression(courseDetailsData: any) {
  return useMemo(() => {
    const unlockedTopics = new Set<number>();
    const unlockedQuizzes = new Set<number>();
    
    // If no data, everything is locked
    if (!courseDetailsData?.course?.[0]?.lessons) {
      return { unlockedTopics, unlockedQuizzes, isLoaded: false };
    }

    const lessons = courseDetailsData.course[0].lessons;
    let isPreviousCompleted = true; // The very first item is always unlocked

    lessons.forEach((lesson: any) => {
      // 1. Check Topics
      lesson.topics.forEach((topic: any) => {
        // If previous step is done, unlock this topic
        if (isPreviousCompleted) {
          unlockedTopics.add(topic.id);
        }
        
        // Update the flag for the NEXT item based on THIS topic's completion
        // (Assuming read_status means it's complete)
        isPreviousCompleted = topic.read_status === true; 
      });

      // 2. Check Quiz (if the lesson has one)
      // We know it has a quiz if the backend returns questions
      const hasQuiz = lesson.quiz && lesson.quiz.total_question > 0;
      
      if (hasQuiz) {
        if (isPreviousCompleted) {
          unlockedQuizzes.add(lesson.lesson_id);
        }
        
        // Update the flag for the NEXT lesson based on THIS quiz's completion
        // Assuming > 0 answered questions means they finished it
        const hasFinishedQuiz = lesson.quiz.answered_question?.length > 0;
        isPreviousCompleted = hasFinishedQuiz;
      }
    });

    return { 
      unlockedTopics, 
      unlockedQuizzes, 
      isLoaded: true 
    };
  }, [courseDetailsData]);
}