import React, { useEffect } from 'react';
import { router, usePage } from '@inertiajs/react';
import { useAuthStore } from '@/store/authStore';
import HeaderStudent from '@/components/HeaderStudent'; // Adjust path
import HeaderTeacher from '@/components/HeaderTeacher'; // Adjust path
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import SimpleHeader from '@/components/SimpleHeader';
import RecommendationPopup from '@/components/RecommendationPopup';
import PandaChatbot from '@/components/PandaChatbot';
import PwaInstallButton from '@/components/PwaInstallButton';
import { resetGoogleTranslate } from '@/lib/googleTranslateReset';
import AppleInstallPrompt from '@/components/IOSInstallPrompt';

export default function AppLayout({ children }: { children: React.ReactNode }) {

  useCurrentUser();

  // 1. Get auth state
  const { user, activeMode } = useAuthStore();

  // 2. Get current URL for guest logic
  const { url } = usePage();


  const teacherRoutes = [
    '/teacher',
    '/ai-lesson-plan-generator',
    '/ai-lesson-plan-generator-result'
  ];

  const isPolicyPage = url.includes("child-safeguarding-policy");

  // 3. Determine which header to show
  const renderHeader = () => {

    if (isPolicyPage) {
      return <SimpleHeader />;
    }

    // SCENARIO A: User is Logged In
    if (user) {
      return activeMode === 'teacher' ? <HeaderTeacher  key="teacher" /> : <HeaderStudent  key="student" />;
    }

    // SCENARIO B: User is Guest (Not Logged In)
    // If accessing any /teacher page, show teacher header
    if (teacherRoutes.some((route) => url.startsWith(route))) {
      return <HeaderTeacher />;
    }

    // Default for guests (Home, About, etc.)
    return <HeaderStudent />;
  };

  useEffect(() => {
        // Inertia fires this on every successful page navigation
        const unsubscribe = router.on('navigate', () => {
            resetGoogleTranslate();
        });

        return unsubscribe; // cleans up the listener on unmount
    }, []);

  return (
    <div className="min-h-screen">
      {/* Dynamic Header */}
      {renderHeader()}

      <main>
        {children}
        <ScrollToTopButton />
        <PandaChatbot />
        <RecommendationPopup />
        <PwaInstallButton />
        <AppleInstallPrompt />
      </main>
    </div>
  );
}