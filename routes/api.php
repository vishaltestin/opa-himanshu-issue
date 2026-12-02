<?php

use App\Http\Controllers\Frontend\FrontendapiController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LessonPlanController;
use App\Http\Controllers\LessonPlanPdfController;
use App\Http\Controllers\WorksheetController;
use App\Http\Middleware\AuthToken;
use App\Http\Controllers\HomeController;

// WIld Wisdom School Registration
use App\Http\Controllers\Wildwisdom\SchoolController;

Route::group(
    ['namespace' => 'App\Http\Controllers', 'middleware' => 'web'],
    function () {
        Route::get('/test', [LessonPlanController::class, 'test']);

        // Auth login route (no token required)
        Route::post('/auth/login', [LessonPlanController::class, 'login']);
        // Metadata + Lesson Plan routes using inline middleware
    },
);

Route::group(
    ['namespace' => 'App\Http\Controllers', 'middleware' => 'authtoken', 'web'],
    function () {
        // Curriculum
        Route::get('/curriculum/boards', [LessonPlanController::class, 'getBoards']);
        Route::get(
            '/curriculum/boards/{boardId}/grades',
            [LessonPlanController::class, 'getGrades'],
        );
        Route::get(
            '/curriculum/boards/{boardId}/grades/{gradeId}/subjects',
            [LessonPlanController::class, 'getSubjects'],
        );

        // Lesson Plan
        Route::post(
            '/lesson-plans/metadata',
            [LessonPlanController::class, 'saveMetadata'],
        );
        Route::get(
            '/lesson-plans/metadata/{id}',
            [LessonPlanController::class, 'getLessonPlanMetadata'],
        );
        Route::post(
            '/lesson-plans/{id}/finalize',
            [LessonPlanController::class, 'finalize'],
        );
        Route::get(
            '/lesson-plans/{id}/finalize',
            [LessonPlanController::class, 'getFinalizeMetadataStatus'],
        );
        Route::post(
            '/lesson-plans/{id}/framework',
            [LessonPlanController::class, 'finalizeLastPhase'],
        );
        Route::get(
            '/lesson-plans/{id}',
            [LessonPlanController::class, 'getLessonPlan'],
        );
        Route::get(
            '/lesson-plan/{id}/pdf',
            [LessonPlanPdfController::class, 'download']
        );

        // Route::get('/pdf-test', function () {
        //     return Pdf::loadHTML('√2 + π ≥ 3')->stream('test.pdf');
        // });
        // Webhook
        Route::get(
            '/lesson-plans/webhook',
            [LessonPlanController::class, 'webhookReceiver'],
        );

        // Worksheet
        Route::post(
            '/worksheets/metadata',
            [WorksheetController::class, 'saveMetadata'],
        );
        Route::post(
            '/worksheets/{id}/question-config',
            [WorksheetController::class, 'questionConfig'],
        );
        Route::post(
            '/worksheets/{id}/generate',
            [WorksheetController::class, 'generateWorksheet'],
        );
        Route::get('/worksheets/{id}', [WorksheetController::class, 'getWorksheet']);
    },
);

Route::group(
    ['namespace' => 'App\Http\Controllers\Frontend', 'middleware' => 'web'],
    function () {
        // Route::post('/login', array('uses' => 'LoginController@postLogin'));
        Route::post(
            '/login',
            [\App\Http\Controllers\Frontend\LoginController::class, 'postLogin'],
        );
        Route::post('/signup', ['uses' => 'UserController@postSignup']);
        Route::post('/sms-otp', ['uses' => 'UserController@SMSOTP']);
        Route::post('/whatsapp-otp', ['uses' => 'UserController@WhatsAppOTP']);
        Route::post('/otpcheck', ['uses' => 'UserController@OTPCheck']);


        Route::post('/sms-otp-login', ['uses' => 'UserController@SMSOTPLogin']);
         Route::post('/sms-otp-login-email', ['uses' => 'UserController@SMSOTPLoginWithEmail']);
        Route::post('/whatsapp-otp-login', ['uses' => 'UserController@WhatsAppOTPLogin']);

        Route::post('/otpcheckandlogin', ['uses' => 'UserController@OTPCheckandLogin']);

        Route::post('/changepassword', ['uses' => 'UserController@ChangePassword']);

        Route::post('/phone-change', ['uses' => 'UserController@PhoneChange']);
        Route::post('/email-change', ['uses' => 'UserController@ChangeEmail']);


        Route::get('/get-user', ['uses' => 'UserController@GetUserData']);

        Route::post('/profile', 'UserController@postProfile');
        Route::post('/welcome-profile', 'UserController@EditProfile');
        Route::post('/citizen-profile', 'UserController@EditProfileCitizen');

        Route::post('/profile-img', 'UserController@postProfileImg');

        Route::get('/completion_percentage', 'UserController@getCompletionPercentage');



        Route::post('/total-score', 'FrontendapiController@getTotalScore');

        //Route::get('/get-user', [\App\Http\Controllers\Frontend\UserController::class, 'GetUserData']);
        // Inside your Route::group
        Route::post(
            '/logout',
            [\App\Http\Controllers\Frontend\LoginController::class, 'logout'],
        );
        Route::post(
            '/forgot-password',
            ['uses' => 'ForgotPasswordController@postForgotPassword'],
        );


        Route::get('/language', ['uses' => 'LanguageController@GetLanguage']);


        Route::post(
            '/change_language',
            ['uses' => 'LanguageController@ChangeLanguage'],
        );



        Route::post('/check-email', ['uses' => 'UserController@CheckEmail']);
        Route::post('/check-mobile', ['uses' => 'UserController@CheckMobile']);
        Route::post('/change_mode', ['uses' => 'LanguageController@ChangeMode']);
        Route::get('/menu', ['uses' => 'FrontendapiController@Menu']);
        Route::get('/right-menu', ['uses' => 'FrontendapiController@RightMenu']);
        Route::get('/footer-menu', ['uses' => 'FrontendapiController@FooterMenu']);
        Route::post('/subscribe', ['uses' => 'FrontendapiController@Subscribe']);
        // Route::post('/sub-menu', ['uses' => 'FrontendapiController@SumMenu']);

        //Blog Control
        Route::get('/blog', 'FrontendapiController@Blog');
        // Route::POST('/blogbyid', 'FrontendapiController@BlogDetails');
        // Route::POST('/blogbyslug', 'FrontendapiController@BlogDetailsBySlug');



        // Route::POST('/bannerbytype', 'FrontendapiController@BannerByType');

        // Route::post('/contentbycategory', ['uses' => 'FrontendapiController@GetContentByCategory']);
        // Route::post('/contentbyid', ['uses' => 'FrontendapiController@GetContentById']);
        // Route::post('/contentbyalias', ['uses' => 'FrontendapiController@GetContentByAlias']);

        // Route::post('/get-resource', ['uses' => 'FrontendapiController@GetResource']);
        // Route::post('/resourcebyid', ['uses' => 'FrontendapiController@ResourceById']);
        // Route::post('/resourcebyalias', ['uses' => 'FrontendapiController@ResourceByAlias']);
        Route::post('/topic/getlesson', array('uses' => 'FrontendapiController@GetLesson'));
    },
);

Route::middleware('api')
    ->controller(FrontendapiController::class)
    ->group(function () {

        Route::post('/sub-menu', 'SumMenu');
        Route::get('/courses', 'Courses');

        Route::post('/testimonial', 'Testimonial');
        Route::post('/testimonialbycategory', 'TestimonialByCategory');

        Route::post('/blogbyid', 'BlogDetails');
        Route::post('/blogbyslug', 'BlogDetailsBySlug');
        Route::post('/bannerbytype', 'BannerByType');

        Route::post('/get-content', 'GetContent');
        Route::post('/contentbycategory', 'GetContentByCategory');
        Route::post('/contentbyid', 'GetContentById');
        Route::post('/contentbyalias', 'GetContentByAlias');

        Route::post('/get-resource', 'GetResource');
        Route::post('/resourcebyid', 'ResourceById');
        Route::post('/resourcebyalias', 'ResourceByAlias');

        Route::post('/get-event-category', 'GetEventCategory');
        Route::post('/get-event-by-category', 'GetEventByCategory');
        Route::post('/get-event-details', 'GetEventDetails');
        Route::post('/get-event-detail-by-alias', 'GetEventDetailsByAlias');
        Route::post('/get-event', 'GetEvent');
        Route::post('/get-lesson', 'GetLessons');
        Route::post('/get-topic', 'GetTopic');
        Route::post('/get-all-topics-for-course', 'GetAllTopicsForCourse');
        Route::post('/get-quiz', 'GetQuiz');
        Route::post('/get-topic-details', 'GetTopicDetails');

        Route::post('/get-worksheet', 'GetWorksheet');
        Route::post('/get-lessonplan', 'GetLessonplan');
        Route::post('/get-lesson-details', 'GetLessonsDetails');
        Route::post('/submit-lessonplan', 'SubmitLessonplan');

        Route::post('/get-lessonplan-by-userid', 'GetLessonplanByUserId');
        Route::post('/delete-lessonplan', 'DeleteLessonplan');

        Route::post('/back-to-course-topic', 'BackToCourseTopic');
        Route::post('/back-to-course-quize', 'BackToCourseQuize');
        Route::post('/enroll-to-course', 'EnrollCourse');
        Route::post('/total-enroll-to-course', 'TotalEnrollCourse');
        Route::post('/enroll-to-course-details', 'EnrollCourseDetails');
        Route::post('/check-enroll-to-course', 'CheckEnrollCourse');
        Route::post('/submit-quiz', 'SubmitQuiz');
        Route::post('/submit-assignment', 'SubmitAssignment');
        Route::post('/mark-as-read', 'MarkAsRead');
        Route::post('/check-marked-as-read', 'CheckMarkedAsRead');
        Route::post('/lesson-complete', 'LessonComplete');
        Route::post('/check-quize', 'CheckQuize');
        Route::post('/recommended-for-you', 'RecommendedForYou');
        Route::post('/badge', 'Badge');
        Route::post('/certificates', 'Certificates');
        Route::post('/certificates-by-course', 'CertificatesByCourse');
        Route::post('/hours-learned', 'HoursLearned');
        Route::post('/reattampt-quize', 'ReattamptQuize');
        Route::post('/enquiry', 'PostEnquiry');
        Route::post('/save-for-later-resource', 'SaveForLaterResource');
        Route::post('/get-my-saved-resource', 'GetMySavedResource');
        Route::post('/delete-my-saved-resource', 'DeleteMySavedResource');


        Route::post('/save-like', 'SaveLike');
        Route::post('/get-like', 'GetLikebyResourceId');
        Route::post('/get-like-by-user-id', 'GetLikebyUserId');

        Route::post('/save-postform', 'SavePostform');
        Route::post('/save-preform', 'SavePreform');

        Route::get('/carbon-schools', 'getCarbonSchools');
        Route::get('/carbon-school-events', 'getCarbonSchoolEvents');

        Route::get('/form-counts', 'getFormCounts');

        Route::post('/score', 'postScore');
        Route::post('/download', 'postDownload');
        Route::post('/get-download-by-userid', 'GetDownloadByUserId');
        Route::post('/get-download-by-topicid', 'GetDownloadByTopicId');
        Route::post('/search', 'PostSearch');

        Route::post('/track-event', 'TrackEvent');

        Route::post('/leaderboard', 'Leaderboard');

        Route::post('/role-leaderboard', 'LeaderboardByRole');
        Route::get('/opa-notification', 'OpaNotification');
        
        Route::get('/import-user-data', 'importUserData'); 
        
        
        
    });

Route::middleware('api')
    ->controller(HomeController::class)
    ->group(function () {

        Route::get('/home-data', 'getHome');
        Route::get('/navigation-menu', 'getNavigationMenu');
    });

Route::group(
    ['namespace' => 'App\Http\Controllers\Frontend', 'middleware' => 'student', 'web'],
    function () {},
);

Route::group(
    ['namespace' => 'App\Http\Controllers\Frontend', 'middleware' => 'teacher', 'web'],
    function () {},
);

Route::group(
    ['namespace' => 'App\Http\Controllers\Frontend', 'middleware' => 'citizen', 'web'],
    function () {},
);



// --- WildWisdom V2 Controllers ---

use App\Http\Controllers\Wildwisdom\AuthController;
use App\Http\Controllers\Wildwisdom\GameplayController;
use App\Http\Controllers\Wildwisdom\LeaderboardController;

use App\Http\Controllers\Wildwisdom\Teacher\DashboardController as TeacherDashboardController;

Route::prefix('v2')->group(
    function () {
        // ==========================================
        // 1. PUBLIC ROUTES (No Login Required)
        // ==========================================
        Route::post('/register-school/{category_slug}', [SchoolController::class, 'registerSchool']);
        Route::post('/register-student', [AuthController::class, 'registerStudent']);
        Route::get('/schools/verify/{category_slug}/{code}', [SchoolController::class, 'verifyCode']);
        Route::post('/register-teacher', [AuthController::class, 'registerTeacher']);
        Route::post('/login', [AuthController::class, 'login']);

        Route::prefix('play/{category_slug}')->group(function () {
            Route::get('/levels', [GameplayController::class, 'getLevels']);
            
            Route::prefix('leaderboards')->group(function () {
                Route::get('/global', [LeaderboardController::class, 'global']);
                Route::get('/levels/{level}', [LeaderboardController::class, 'level']);
            });
        });
        
         Route::post('/recovery/send-code', [\App\Http\Controllers\Wildwisdom\PasswordRecoveryController::class, 'sendVerificationCode']);
        Route::post('/recovery/reset', [\App\Http\Controllers\Wildwisdom\PasswordRecoveryController::class, 'resetPassword']);
        Route::post('/recovery/verify-code', [\App\Http\Controllers\Wildwisdom\PasswordRecoveryController::class, 'verifyCode']);

        // ==========================================
        // 2. PROTECTED ROUTES (Requires Sanctum Token)
        // ==========================================
        Route::middleware('auth:ws_api')->group(
            function () {
                Route::post('/logout', [AuthController::class, 'logout']);
                Route::put('/user/profile', [\App\Http\Controllers\Wildwisdom\ProfileController::class, 'update']);
                Route::get(
                    '/user',
                    function (\Illuminate\Http\Request $request) {
                        $user = auth('ws_api')->user();
                        if (! $user) {
                            return response()->json(['message' => 'Unauthenticated.'], 401);
                        }
                        return $user->load('school');
                    },
                );

                Route::prefix('play/{category_slug}')->group(
                    function () {
                        // Gameplay
                        Route::get('/levels/{level}/questions', [GameplayController::class, 'getQuestions']);
                        Route::post('/levels/{level}/submit', [GameplayController::class, 'submitLevel']);

                        // Private Leaderboards
                        Route::prefix('leaderboards')->group(function () {
                            Route::get('/school', [LeaderboardController::class, 'school']);
                            Route::get('/me', [LeaderboardController::class, 'me']);
                        });
                    },
                );

                // ------------------------------------------
                // TEACHER ROUTES
                // ------------------------------------------
                Route::middleware('role:teacher')->prefix('teacher/{category_slug}')->group(
                    function () {
                        Route::get('/me', function (\Illuminate\Http\Request $request) {
                            $user = auth('ws_api')->user();
                            if (! $user) {
                                return response()->json(['message' => 'Unauthenticated.'], 401);
                            }
                            return response()->json(['status' => 'success', 'data' => $user], 200);
                        });

                        Route::get('/school-info', [TeacherDashboardController::class, 'getSchoolInfo']);
                        Route::get('/stats', [TeacherDashboardController::class, 'getStats']);
                        Route::get('/students', [TeacherDashboardController::class, 'getStudentsList']);
                        Route::post('/students/{student_id}/reset-password', [TeacherDashboardController::class, 'resetStudentPassword']);
                    }
                );

                // ------------------------------------------
                // FRONTEND ADMIN ROUTES
                // ------------------------------------------
                Route::middleware('role:admin')->prefix('admin/{category_slug}')->group(
                    function () {
                        Route::get('/stats', [\App\Http\Controllers\Wildwisdom\FrontendAdminController::class, 'getStats']);
                        Route::get('/schools', [\App\Http\Controllers\Wildwisdom\FrontendAdminController::class, 'getSchools']);
                        Route::get('/students', [\App\Http\Controllers\Wildwisdom\FrontendAdminController::class, 'getStudents']);
                        Route::get('/teachers', [\App\Http\Controllers\Wildwisdom\FrontendAdminController::class, 'getTeachers']);
                        Route::post('/students/{student_id}/reset-progress', [\App\Http\Controllers\Wildwisdom\FrontendAdminController::class, 'resetStudentProgress']);
                    }
                );
            }
        );
    }
);