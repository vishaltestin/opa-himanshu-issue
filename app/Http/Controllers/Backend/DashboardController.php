<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Sentinel;
use App\User;
use App\Register;
use Carbon\Carbon;
use Jenssegers\Agent\Agent;
use App\ActivityLog;
use App\Postform;
use App\Preform;
use Torann\GeoIP\Facades\GeoIP;
use App\UserSession;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class DashboardController extends Controller
{
    public function index()
    {


        $user = Register::count();
        $todayuser = Register::whereDate('created_at', date('Y-m-d'))->count();

        //Total Visitors
        $visitors = ActivityLog::distinct('session_id')->count('session_id');

        //Logged-in Users Count
        $users = ActivityLog::whereNotNull('user_id')->distinct('user_id')->count('user_id');

        //Page Views
        $pageViews = ActivityLog::count();

        // Form Counts (All Time)
        $postCount = Postform::count();
        $preCount = Preform::count();
        $totalFormCount = $postCount + $preCount;

        //Top Pages
        $topPages = ActivityLog::select('url', DB::raw('count(*) as total'))->groupBy('url')->orderByDesc('total')->limit(10)->get();

        //Active Users (Last 5 Minutes)
        $activeUsers = ActivityLog::where('created_at', '>=', now()->subMinutes(5))->distinct('session_id')->count('session_id');

        //Top Countries
        $topCountries = ActivityLog::select('country', DB::raw('count(*) as total'))->groupBy('country')->orderByDesc('total')->get();


        //Top Cities
        $topCities = ActivityLog::select('city', DB::raw('count(*) as total'))->groupBy('city')->orderByDesc('total')->limit(10)->get();

        //Real-Time Users by Country
        $liveUsers = ActivityLog::where('created_at', '>=', now()->subMinutes(5))->select('country', DB::raw('count(distinct session_id) as total'))->groupBy('country')->get();

        //Active Sessions
        $active_session = UserSession::whereNull('ended_at')->count();

        //Sessions by Country
        $sessionsByCountry = UserSession::select('country', DB::raw('count(*) as total'))->groupBy('country')->get();

        //Avg Session Duration
        $avgSessionDuration = UserSession::select(DB::raw('AVG(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as avg_duration'))->first();


        //Top Users by Time Spent

        $topUsersTimeSpent = UserSession::with('user')
            ->select(
                'user_id',
                DB::raw('SUM(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as total_seconds')
            )
            ->whereNotNull('user_id')
            ->whereNotNull('ended_at')
            ->whereColumn('ended_at', '>=', 'started_at')
            ->groupBy('user_id')
            ->orderByDesc('total_seconds')
            ->limit(10)
            ->get();


        $UserCounts = DB::table('roles')
            ->leftJoin('role_users', 'roles.id', '=', 'role_users.role_id')
            ->whereIn('roles.slug', ['student', 'teacher', 'citizen'])
            ->select(
                'roles.slug',
                DB::raw('COUNT(role_users.user_id) as total')
            )
            ->groupBy('roles.slug')
            ->pluck('total', 'slug');


        $stateWiseUsers = DB::table('users')
            ->join('registers', 'registers.user_id', '=', 'users.id')
            ->whereNotNull('registers.State')
            ->where('registers.State', '!=', '')
            ->select(
                DB::raw('TRIM(registers.State) as state'),
                DB::raw('COUNT(users.id) as total_users'),
                DB::raw(
                    'ROUND(
                COUNT(users.id) * 100 
                / SUM(COUNT(users.id)) OVER (), 
            2) as percentage'
                )
            )
            ->groupBy(DB::raw('TRIM(registers.State)'))
            ->orderByDesc('total_users')
            ->get();




        $year = now()->year;

        /* Step-1: Fetch DB counts */
        $dbData = DB::table('users')
            ->whereYear('created_at', $year)
            ->select(
                DB::raw('MONTH(created_at) as month'),
                DB::raw('COUNT(id) as total')
            )
            ->groupBy(DB::raw('MONTH(created_at)'))
            ->pluck('total', 'month'); // [month => count]

        /* Step-2: Prepare full 12-month data */
        $monthlyUsers = collect(range(1, 12))->map(function ($month) use ($dbData, $year) {
            return [
                'month_number' => $month,
                'month_name'   => Carbon::create($year, $month, 1)->format('M'),
                'total_users'  => $dbData[$month] ?? 0
            ];
        });


        $courseWiseUsers = DB::table('menus')
            ->leftJoin('enrolls', 'enrolls.course_id', '=', 'menus.id')
            ->leftJoin('users', 'users.id', '=', 'enrolls.user_id')
            ->select(
                'menus.id',
                'menus.title',
                'menus.alias',
                DB::raw('COUNT(DISTINCT enrolls.user_id) as total_users')
            )
            ->where('enrolls.status', 1) // optional
            ->groupBy('menus.id', 'menus.title', 'menus.alias')
            ->orderBy('total_users', 'DESC')
            ->get();



        $topUsers = DB::table('enrolls')

            /* USERS */
            ->join('users', 'users.id', '=', 'enrolls.user_id')

            /* ROLES (Custom Pivot) */
            ->leftJoin('role_users', 'role_users.user_id', '=', 'users.id')
            ->leftJoin('roles', 'roles.id', '=', 'role_users.role_id')

            /* LESSONS & TOPICS */
            ->join('lessons', 'lessons.catid', '=', 'enrolls.course_id')
            ->join('topics', 'topics.lesson_id', '=', 'lessons.id')

            /* TOPIC READ */
            ->leftJoin('marksasreads', function ($join) {
                $join->on('marksasreads.topic_id', '=', 'topics.id')
                    ->on('marksasreads.user_id', '=', 'enrolls.user_id')
                    ->where('marksasreads.read', 1);
            })

            /* QUIZZES */
            ->leftJoin('quizzes', function ($join) {
                $join->on('quizzes.catid', '=', 'enrolls.course_id')
                    ->where('quizzes.status', 1);
            })

            /* QUIZ ANSWERS */
            ->leftJoin('answers', function ($join) {
                $join->on('answers.question_id', '=', 'quizzes.id')
                    ->on('answers.user_id', '=', 'enrolls.user_id')
                    ->where('answers.status', 1);
            })

            /* CERTIFICATES */
            ->leftJoin('certificates', function ($join) {
                $join->on('certificates.course_id', '=', 'enrolls.course_id')
                    ->where('certificates.status', 1);
            })

            ->where('enrolls.status', 1)

            /*
     |----------------------------------------------------------
     | COURSE LEVEL GROUP (Completion Validation)
     |----------------------------------------------------------
     */
            ->groupBy(
                'users.id',
                'users.first_name',
                'users.last_name',
                'roles.name',
                'enrolls.course_id'
            )

            ->havingRaw('COUNT(DISTINCT topics.id) = COUNT(DISTINCT marksasreads.topic_id)')
            ->havingRaw('COUNT(DISTINCT quizzes.id) = COUNT(DISTINCT answers.question_id)')

            /*
     |----------------------------------------------------------
     | FINAL USER LEVEL AGGREGATION
     |----------------------------------------------------------
     */
            ->select(
                'users.id as user_id',
                DB::raw("TRIM(CONCAT(users.first_name, ' ', users.last_name)) as user_name"),
                DB::raw('COALESCE(roles.name, "No Role") as role_name'),
                DB::raw('COUNT(DISTINCT enrolls.course_id) as courses_completed'),
                DB::raw('COUNT(DISTINCT certificates.course_id) as certificates_earned')
            )

            ->groupBy(
                'users.id',
                'users.first_name',
                'users.last_name',
                'roles.name'
            )

            ->orderByDesc('courses_completed')
            ->orderByDesc('certificates_earned')
            ->limit(10)

            ->get();



        $genderWiseUsers = DB::table('users')
            ->join('registers', 'registers.user_id', '=', 'users.id')
            ->whereNotNull('registers.Gender')
            ->where('registers.Gender', '!=', '')
            ->select(
                'registers.Gender',
                DB::raw('COUNT(DISTINCT users.id) as total_users')
            )
            ->groupBy('registers.Gender')
            ->orderByDesc('total_users')
            ->get();



        $totalEnrolledUsers = DB::table('enrolls')
            ->distinct()
            ->count('user_id');




        $uniqueCodeUsage = DB::table('unique_codes')
            ->leftJoin('registers', 'unique_codes.code', '=', 'registers.code')
            ->select(
                'unique_codes.code',
                'unique_codes.description',
                DB::raw('COUNT(registers.id) as total_users')
            )
            ->groupBy('unique_codes.code', 'unique_codes.description')
            ->orderByDesc('total_users')
            ->get();


        // 1. THIS STAYS: Fetch the raw data from the database
        $resourceLogs = ActivityLog::select('url', DB::raw('count(*) as total'))
            ->where('url', 'LIKE', '%/resource/%')
            ->groupBy('url')
            ->get();

        // 2. Define your 14 actual category slugs here
        $validCategorySlugs = [
            '360-degree-experience',
            'interactives',
            'stories',
            'comics',
            'nature-nuggets',
            'biodiversity-maps',
            'videos',
            'podcasts',
            'games',
            'field-guides-and-toolkits',
            'biodiversity-explorer',
            'build-your-own-lepi-garden',
            'green-day-guides',
            'whats-new',
            'lessons',
            'worksheets',
        ];

        $resourceCategoryCounts = [];

        // 3. Pre-fill the array so ALL 14 boxes always render (even with 0 views)
        foreach ($validCategorySlugs as $slug) {
            $categoryName = ucwords(str_replace('-', ' ', $slug));
            $resourceCategoryCounts[$categoryName] = 0;
        }

        // 4. Process and filter the database logs
        foreach ($resourceLogs as $log) {
            $path = parse_url($log->url, PHP_URL_PATH);
            $segments = explode('/', trim($path, '/'));

            $resourceIndex = array_search('resource', $segments);

            if ($resourceIndex !== false && isset($segments[$resourceIndex + 1])) {
                $categorySlug = strtolower($segments[$resourceIndex + 1]);

                // Only count it if the slug exactly matches your predefined list
                if (in_array($categorySlug, $validCategorySlugs)) {
                    $categoryName = ucwords(str_replace('-', ' ', $categorySlug));
                    $resourceCategoryCounts[$categoryName] += $log->total;
                }
            }
        }

        // 5. Sort from highest views to lowest
        arsort($resourceCategoryCounts);

        // --- Video Engagement Stats (All Time) ---
        $videoLikesCount = DB::table('resourcelikes')
            ->where('second_alias', 'videos')
            ->count();

        $videoBookmarksCount = DB::table('resourcebookmarks')
            ->where('second_alias', 'videos')
            ->count();

        // --- Download Stats (All Time) ---
        $totalDownloads = DB::table('downloads')->count();

        $downloadsByType = DB::table('downloads')
            ->select('type', DB::raw('count(*) as total'))
            ->groupBy('type')
            ->orderByDesc('total')
            ->get();

        $topDownloadedItems = DB::table('downloads')
            ->select('title', 'type', DB::raw('count(*) as total'))
            ->groupBy('title', 'type')
            ->orderByDesc('total')
            ->limit(10)
            ->get();

        $wildWisdomData = $this->fetchWildWisdomStats();

        // Define your hidden/private course aliases
        $hiddenCourses = [
            'mission-prakriti-hindi',
            'mission-prakriti-tamil',
            'mission-prakriti-assamese',
            'child-safeguarding-policy'
        ];

        // Fetch active courses + specific hidden courses
        $coursesDropdown = DB::table('menus')
            ->join('lessons', 'menus.id', '=', 'lessons.catid')
            ->select('menus.id', 'menus.title', 'menus.alias')
            ->distinct()
            ->where(function ($query) use ($hiddenCourses) {
                $query->where('menus.status', 1)
                    ->orWhereIn('menus.alias', $hiddenCourses);
            })
            ->orderBy('menus.title')
            ->get();

        return view('dashboard.home', ['user' => $user, 'todayuser' => $todayuser, 'visitors' => $visitors, 'users' => $users, 'pageViews' => $pageViews, 'topPages' => $topPages, 'activeUsers' => $activeUsers, 'topCountries' => $topCountries, 'topCities' => $topCities, 'liveUsers' => $liveUsers, 'active_session' => $active_session, 'sessionsByCountry' => $sessionsByCountry, 'avgSessionDuration' => $avgSessionDuration, 'topUsersTimeSpent' => $topUsersTimeSpent, 'UserCounts' => $UserCounts, 'stateWiseUsers' => $stateWiseUsers, 'monthlyUsers' => $monthlyUsers, 'courseWiseUsers' => $courseWiseUsers, 'topCourseUsers' => $topUsers, 'genderWiseUsers' => $genderWiseUsers, 'totalEnrolledUsers' => $totalEnrolledUsers, 'postCount' => $postCount, 'preCount' => $preCount, 'totalFormCount' => $totalFormCount, 'uniqueCodeUsage' => $uniqueCodeUsage, 'resourceCategoryCounts' => $resourceCategoryCounts, 'videoLikesCount' => $videoLikesCount, 'videoBookmarksCount' => $videoBookmarksCount, 'totalDownloads' => $totalDownloads, 'downloadsByType' => $downloadsByType, 'topDownloadedItems' => $topDownloadedItems, 'wildWisdomData' => $wildWisdomData, 'coursesDropdown' => $coursesDropdown]);
    }


    public function indexPost(Request $request)
    {
        $s = $request->start_date;
        $e = $request->end_date;


        if ($s == $e) {
            $user = Register::whereDate('created_at', $s)->count();

            //Total Visitors
            $visitors = ActivityLog::whereDate('created_at', $s)->distinct('session_id')->count('session_id');

            //Logged-in Users Count
            $users = ActivityLog::whereDate('created_at', $s)->whereNotNull('user_id')->distinct('user_id')->count('user_id');

            //Page Views
            $pageViews = ActivityLog::whereDate('created_at', $s)->count();


            //Top Pages
            $topPages = ActivityLog::select('url', DB::raw('count(*) as total'))->whereDate('created_at', $s)->groupBy('url')->orderByDesc('total')->limit(10)->get();

            //Active Users (Last 5 Minutes)
            $activeUsers = ActivityLog::whereDate('created_at', $s)->where('created_at', '>=', now()->subMinutes(5))->distinct('session_id')->count('session_id');

            //Top Countries
            $topCountries = ActivityLog::select('country', DB::raw('count(*) as total'))->whereDate('created_at', $s)->groupBy('country')->orderByDesc('total')->get();

            // Form Counts (Single Date)
            $postCount = Postform::whereDate('created_at', $s)->count();
            $preCount = Preform::whereDate('created_at', $s)->count();
            $totalFormCount = $postCount + $preCount;

            //Top Cities
            $topCities = ActivityLog::select('city', DB::raw('count(*) as total'))->whereDate('created_at', $s)->groupBy('city')->orderByDesc('total')->limit(10)->get();
            //Real-Time Users by Country
            $liveUsers = ActivityLog::whereDate('created_at', $s)->where('created_at', '>=', now()->subMinutes(5))->select('country', DB::raw('count(distinct session_id) as total'))->groupBy('country')->get();

            //Active Sessions
            $active_session = UserSession::whereDate('created_at', $s)->whereNull('ended_at')->count();

            //Sessions by Country
            $sessionsByCountry = UserSession::select('country', DB::raw('count(*) as total'))->whereDate('created_at', $s)->groupBy('country')->get();

            //Avg Session Duration
            $avgSessionDuration = UserSession::select(DB::raw('AVG(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as avg_duration'))->whereDate('created_at', $s)->first();


            //Top Users by Time Spent

            $topUsersTimeSpent = UserSession::with('user')
                ->select(
                    'user_id',
                    DB::raw('SUM(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as total_seconds')
                )
                ->whereNotNull('user_id')
                ->whereNotNull('ended_at')
                ->whereColumn('ended_at', '>=', 'started_at')
                ->whereDate('created_at', $s)
                ->groupBy('user_id')
                ->orderByDesc('total_seconds')
                ->limit(10)
                ->get();








            $UserCounts = DB::table('roles')
                ->leftJoin('role_users', 'roles.id', '=', 'role_users.role_id')
                ->whereIn('roles.slug', ['student', 'teacher', 'citizen'])
                ->whereDate('role_users.created_at', $s)
                ->select(
                    'roles.slug',
                    DB::raw('COUNT(role_users.user_id) as total')
                )
                ->groupBy('roles.slug')
                ->pluck('total', 'slug');



            $stateWiseUsers = DB::table('users')
                ->join('registers', 'registers.user_id', '=', 'users.id')
                ->whereNotNull('registers.State')
                ->where('registers.State', '!=', '')
                ->whereDate('registers.created_at', $s)
                ->select(
                    DB::raw('TRIM(registers.State) as state'),
                    DB::raw('COUNT(users.id) as total_users'),
                    DB::raw(
                        'ROUND(
                COUNT(users.id) * 100 
                / SUM(COUNT(users.id)) OVER (), 
            2) as percentage'
                    )
                )
                ->groupBy(DB::raw('TRIM(registers.State)'))
                ->orderByDesc('total_users')
                ->get();




            $year = now()->year;

            /* Step-1: Fetch DB counts */
            $dbData = DB::table('users')
                ->whereYear('created_at', $year)
                ->whereDate('users.created_at', $s)
                ->select(
                    DB::raw('MONTH(created_at) as month'),
                    DB::raw('COUNT(id) as total')
                )
                ->groupBy(DB::raw('MONTH(created_at)'))
                ->pluck('total', 'month'); // [month => count]

            /* Step-2: Prepare full 12-month data */
            $monthlyUsers = collect(range(1, 12))->map(function ($month) use ($dbData, $year) {
                return [
                    'month_number' => $month,
                    'month_name'   => Carbon::create($year, $month, 1)->format('M'),
                    'total_users'  => $dbData[$month] ?? 0
                ];
            });



            $courseWiseUsers = DB::table('menus')
                ->leftJoin('enrolls', 'enrolls.course_id', '=', 'menus.id')
                ->leftJoin('users', 'users.id', '=', 'enrolls.user_id')
                ->select(
                    'menus.id',
                    'menus.title',
                    'menus.alias',
                    DB::raw('COUNT(DISTINCT enrolls.user_id) as total_users')
                )
                ->where('enrolls.status', 1) // optional
                ->whereDate('enrolls.created_at', $s)
                ->groupBy('menus.id', 'menus.title', 'menus.alias')
                ->orderBy('total_users', 'DESC')
                ->get();



            $topUsers = DB::table('enrolls')

                /* USERS */
                ->join('users', 'users.id', '=', 'enrolls.user_id')

                /* ROLES (Custom Pivot) */
                ->leftJoin('role_users', 'role_users.user_id', '=', 'users.id')
                ->leftJoin('roles', 'roles.id', '=', 'role_users.role_id')

                /* LESSONS & TOPICS */
                ->join('lessons', 'lessons.catid', '=', 'enrolls.course_id')
                ->join('topics', 'topics.lesson_id', '=', 'lessons.id')

                /* TOPIC READ */
                ->leftJoin('marksasreads', function ($join) {
                    $join->on('marksasreads.topic_id', '=', 'topics.id')
                        ->on('marksasreads.user_id', '=', 'enrolls.user_id')
                        ->where('marksasreads.read', 1);
                })

                /* QUIZZES */
                ->leftJoin('quizzes', function ($join) {
                    $join->on('quizzes.catid', '=', 'enrolls.course_id')
                        ->where('quizzes.status', 1);
                })

                /* QUIZ ANSWERS */
                ->leftJoin('answers', function ($join) {
                    $join->on('answers.question_id', '=', 'quizzes.id')
                        ->on('answers.user_id', '=', 'enrolls.user_id')
                        ->where('answers.status', 1);
                })

                /* CERTIFICATES */
                ->leftJoin('certificates', function ($join) {
                    $join->on('certificates.course_id', '=', 'enrolls.course_id')
                        ->where('certificates.status', 1);
                })

                ->where('enrolls.status', 1)
                ->whereDate('enrolls.created_at', $s)
                /*
     |----------------------------------------------------------
     | COURSE LEVEL GROUP (Completion Validation)
     |----------------------------------------------------------
     */
                ->groupBy(
                    'users.id',
                    'users.first_name',
                    'users.last_name',
                    'roles.name',
                    'enrolls.course_id'
                )

                ->havingRaw('COUNT(DISTINCT topics.id) = COUNT(DISTINCT marksasreads.topic_id)')
                ->havingRaw('COUNT(DISTINCT quizzes.id) = COUNT(DISTINCT answers.question_id)')

                /*
     |----------------------------------------------------------
     | FINAL USER LEVEL AGGREGATION
     |----------------------------------------------------------
     */
                ->select(
                    'users.id as user_id',
                    DB::raw("TRIM(CONCAT(users.first_name, ' ', users.last_name)) as user_name"),
                    DB::raw('COALESCE(roles.name, "No Role") as role_name'),
                    DB::raw('COUNT(DISTINCT enrolls.course_id) as courses_completed'),
                    DB::raw('COUNT(DISTINCT certificates.course_id) as certificates_earned')
                )

                ->groupBy(
                    'users.id',
                    'users.first_name',
                    'users.last_name',
                    'roles.name'
                )

                ->orderByDesc('courses_completed')
                ->orderByDesc('certificates_earned')
                ->limit(10)
                ->get();


            $genderWiseUsers = DB::table('users')
                ->join('registers', 'registers.user_id', '=', 'users.id')
                ->whereNotNull('registers.Gender')
                ->where('registers.Gender', '!=', '')
                ->whereDate('registers.created_at', $s)
                ->select(
                    'registers.Gender',
                    DB::raw('COUNT(DISTINCT users.id) as total_users')
                )
                ->groupBy('registers.Gender')
                ->orderByDesc('total_users')
                ->get();


            $totalEnrolledUsers = DB::table('enrolls')
                ->distinct()->whereDate('enrolls.created_at', $s)
                ->count('user_id');

            // 1. THIS STAYS: Fetch the raw data from the database
            $resourceLogs = ActivityLog::select('url', DB::raw('count(*) as total'))
                ->whereDate('created_at', $s)
                ->where('url', 'LIKE', '%/resource/%')
                ->groupBy('url')
                ->get();

            // 2. Define your 14 actual category slugs here
            $validCategorySlugs = [
                '360-degree-experience',
                'interactives',
                'stories',
                'comics',
                'nature-nuggets',
                'biodiversity-maps',
                'videos',
                'podcasts',
                'games',
                'field-guides-and-toolkits',
                'biodiversity-explorer',
                'build-your-own-lepi-garden',
                'green-day-guides',
                'whats-new',
                'lessons',
                'worksheets',
            ];

            $resourceCategoryCounts = [];

            // 3. Pre-fill the array so ALL 14 boxes always render (even with 0 views)
            foreach ($validCategorySlugs as $slug) {
                $categoryName = ucwords(str_replace('-', ' ', $slug));
                $resourceCategoryCounts[$categoryName] = 0;
            }

            // 4. Process and filter the database logs
            foreach ($resourceLogs as $log) {
                $path = parse_url($log->url, PHP_URL_PATH);
                $segments = explode('/', trim($path, '/'));

                $resourceIndex = array_search('resource', $segments);

                if ($resourceIndex !== false && isset($segments[$resourceIndex + 1])) {
                    $categorySlug = strtolower($segments[$resourceIndex + 1]);

                    // Only count it if the slug exactly matches your predefined list
                    if (in_array($categorySlug, $validCategorySlugs)) {
                        $categoryName = ucwords(str_replace('-', ' ', $categorySlug));
                        $resourceCategoryCounts[$categoryName] += $log->total;
                    }
                }
            }

            // 5. Sort from highest views to lowest
            arsort($resourceCategoryCounts);

            // --- Video Engagement Stats (Single Date) ---
            $videoLikesCount = DB::table('resourcelikes')
                ->where('second_alias', 'videos')
                ->whereDate('created_at', $s)
                ->count();

            $videoBookmarksCount = DB::table('resourcebookmarks')
                ->where('second_alias', 'videos')
                ->whereDate('created_at', $s)
                ->count();

            // --- Download Stats (Single Date) ---
            $totalDownloads = DB::table('downloads')
                ->whereDate('created_at', $s)
                ->count();

            $downloadsByType = DB::table('downloads')
                ->whereDate('created_at', $s)
                ->select('type', DB::raw('count(*) as total'))
                ->groupBy('type')
                ->orderByDesc('total')
                ->get();

            $topDownloadedItems = DB::table('downloads')
                ->whereDate('created_at', $s)
                ->select('title', 'type', DB::raw('count(*) as total'))
                ->groupBy('title', 'type')
                ->orderByDesc('total')
                ->limit(10)
                ->get();

            $wildWisdomData = $this->fetchWildWisdomStats();
        } else {

            $user = Register::whereBetween('created_at', [$s, $e])->count();


            //Total Visitors
            $visitors = ActivityLog::whereBetween('created_at', [$s, $e])->distinct('session_id')->count('session_id');

            //Logged-in Users Count
            $users = ActivityLog::whereBetween('created_at', [$s, $e])->whereNotNull('user_id')->distinct('user_id')->count('user_id');

            //Page Views
            $pageViews = ActivityLog::whereBetween('created_at', [$s, $e])->count();

            // Form Counts (Date Range)
            $postCount = Postform::whereBetween('created_at', [$s, $e])->count();
            $preCount = Preform::whereBetween('created_at', [$s, $e])->count();
            $totalFormCount = $postCount + $preCount;

            //Top Pages
            $topPages = ActivityLog::select('url', DB::raw('count(*) as total'))->whereBetween('created_at', [$s, $e])->groupBy('url')->orderByDesc('total')->limit(10)->get();

            //Active Users (Last 5 Minutes)
            $activeUsers = ActivityLog::whereBetween('created_at', [$s, $e])->where('created_at', '>=', now()->subMinutes(5))->distinct('session_id')->count('session_id');

            //Top Countries
            $topCountries = ActivityLog::select('country', DB::raw('count(*) as total'))->whereBetween('created_at', [$s, $e])->groupBy('country')->orderByDesc('total')->get();

            //Top Cities
            $topCities = ActivityLog::select('city', DB::raw('count(*) as total'))->whereBetween('created_at', [$s, $e])->groupBy('city')->orderByDesc('total')->limit(10)->get();

            //Real-Time Users by Country
            $liveUsers = ActivityLog::whereBetween('created_at', [$s, $e])->where('created_at', '>=', now()->subMinutes(5))->select('country', DB::raw('count(distinct session_id) as total'))->groupBy('country')->get();

            //Active Sessions
            $active_session = UserSession::whereDate('created_at', $s)->whereNull('ended_at')->count();

            //Sessions by Country
            $sessionsByCountry = UserSession::select('country', DB::raw('count(*) as total'))->whereDate('created_at', $s)->groupBy('country')->get();

            //Avg Session Duration
            $avgSessionDuration = UserSession::select(DB::raw('AVG(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as avg_duration'))->whereBetween('created_at', [$s, $e])->first();


            //Top Users by Time Spent


            $topUsersTimeSpent = UserSession::with('user')
                ->select(
                    'user_id',
                    DB::raw('SUM(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as total_seconds')
                )
                ->whereNotNull('user_id')
                ->whereNotNull('ended_at')
                ->whereColumn('ended_at', '>=', 'started_at')
                ->whereBetween('created_at', [$s, $e])
                ->groupBy('user_id')
                ->orderByDesc('total_seconds')
                ->limit(10)
                ->get();

            $UserCounts = DB::table('roles')
                ->leftJoin('role_users', 'roles.id', '=', 'role_users.role_id')
                ->whereIn('roles.slug', ['student', 'teacher', 'citizen'])
                ->whereBetween('role_users.created_at', [$s, $e])
                ->select(
                    'roles.slug',
                    DB::raw('COUNT(role_users.user_id) as total')
                )
                ->groupBy('roles.slug')
                ->pluck('total', 'slug');



            $stateWiseUsers = DB::table('users')
                ->join('registers', 'registers.user_id', '=', 'users.id')
                ->whereNotNull('registers.State')
                ->where('registers.State', '!=', '')
                ->whereBetween('registers.created_at', [$s, $e])
                ->select(
                    DB::raw('TRIM(registers.State) as state'),
                    DB::raw('COUNT(users.id) as total_users'),
                    DB::raw(
                        'ROUND(
                COUNT(users.id) * 100 
                / SUM(COUNT(users.id)) OVER (), 
            2) as percentage'
                    )
                )
                ->groupBy(DB::raw('TRIM(registers.State)'))
                ->orderByDesc('total_users')
                ->get();



            $year = now()->year;

            /* Step-1: Fetch DB counts */
            $dbData = DB::table('users')
                ->whereYear('created_at', $year)
                ->whereBetween('users.created_at', [$s, $e])
                ->select(
                    DB::raw('MONTH(created_at) as month'),
                    DB::raw('COUNT(id) as total')
                )
                ->groupBy(DB::raw('MONTH(created_at)'))
                ->pluck('total', 'month'); // [month => count]

            /* Step-2: Prepare full 12-month data */
            $monthlyUsers = collect(range(1, 12))->map(function ($month) use ($dbData, $year) {
                return [
                    'month_number' => $month,
                    'month_name'   => Carbon::create($year, $month, 1)->format('M'),
                    'total_users'  => $dbData[$month] ?? 0
                ];
            });



            $courseWiseUsers = DB::table('menus')
                ->leftJoin('enrolls', 'enrolls.course_id', '=', 'menus.id')
                ->leftJoin('users', 'users.id', '=', 'enrolls.user_id')
                ->select(
                    'menus.id',
                    'menus.title',
                    'menus.alias',
                    DB::raw('COUNT(DISTINCT enrolls.user_id) as total_users')
                )
                ->where('enrolls.status', 1) // optional
                ->whereBetween('enrolls.created_at', [$s, $e])
                ->groupBy('menus.id', 'menus.title', 'menus.alias')
                ->orderBy('total_users', 'DESC')
                ->get();


            $topUsers = DB::table('enrolls')

                /* USERS */
                ->join('users', 'users.id', '=', 'enrolls.user_id')

                /* ROLES (Custom Pivot) */
                ->leftJoin('role_users', 'role_users.user_id', '=', 'users.id')
                ->leftJoin('roles', 'roles.id', '=', 'role_users.role_id')

                /* LESSONS & TOPICS */
                ->join('lessons', 'lessons.catid', '=', 'enrolls.course_id')
                ->join('topics', 'topics.lesson_id', '=', 'lessons.id')

                /* TOPIC READ */
                ->leftJoin('marksasreads', function ($join) {
                    $join->on('marksasreads.topic_id', '=', 'topics.id')
                        ->on('marksasreads.user_id', '=', 'enrolls.user_id')
                        ->where('marksasreads.read', 1);
                })

                /* QUIZZES */
                ->leftJoin('quizzes', function ($join) {
                    $join->on('quizzes.catid', '=', 'enrolls.course_id')
                        ->where('quizzes.status', 1);
                })

                /* QUIZ ANSWERS */
                ->leftJoin('answers', function ($join) {
                    $join->on('answers.question_id', '=', 'quizzes.id')
                        ->on('answers.user_id', '=', 'enrolls.user_id')
                        ->where('answers.status', 1);
                })

                /* CERTIFICATES */
                ->leftJoin('certificates', function ($join) {
                    $join->on('certificates.course_id', '=', 'enrolls.course_id')
                        ->where('certificates.status', 1);
                })

                ->where('enrolls.status', 1)
                ->whereBetween('enrolls.created_at', [$s, $e])
                /*
     |----------------------------------------------------------
     | COURSE LEVEL GROUP (Completion Validation)
     |----------------------------------------------------------
     */
                ->groupBy(
                    'users.id',
                    'users.first_name',
                    'users.last_name',
                    'roles.name',
                    'enrolls.course_id'
                )

                ->havingRaw('COUNT(DISTINCT topics.id) = COUNT(DISTINCT marksasreads.topic_id)')
                ->havingRaw('COUNT(DISTINCT quizzes.id) = COUNT(DISTINCT answers.question_id)')

                /*
     |----------------------------------------------------------
     | FINAL USER LEVEL AGGREGATION
     |----------------------------------------------------------
     */
                ->select(
                    'users.id as user_id',
                    DB::raw("TRIM(CONCAT(users.first_name, ' ', users.last_name)) as user_name"),
                    DB::raw('COALESCE(roles.name, "No Role") as role_name'),
                    DB::raw('COUNT(DISTINCT enrolls.course_id) as courses_completed'),
                    DB::raw('COUNT(DISTINCT certificates.course_id) as certificates_earned')
                )

                ->groupBy(
                    'users.id',
                    'users.first_name',
                    'users.last_name',
                    'roles.name'
                )

                ->orderByDesc('courses_completed')
                ->orderByDesc('certificates_earned')
                ->limit(10)

                ->get();


            $genderWiseUsers = DB::table('users')
                ->join('registers', 'registers.user_id', '=', 'users.id')
                ->whereNotNull('registers.Gender')
                ->where('registers.Gender', '!=', '')
                ->whereBetween('registers.created_at', [$s, $e])
                ->select(
                    'registers.Gender',
                    DB::raw('COUNT(DISTINCT users.id) as total_users')
                )
                ->groupBy('registers.Gender')
                ->orderByDesc('total_users')
                ->get();


            $totalEnrolledUsers = DB::table('enrolls')
                ->distinct()->whereBetween('enrolls.created_at', [$s, $e])
                ->count('user_id');

            // 1. THIS STAYS: Fetch the raw data from the database
            $resourceLogs = ActivityLog::select('url', DB::raw('count(*) as total'))
                ->whereBetween('created_at', [$s, $e])
                ->where('url', 'LIKE', '%/resource/%')
                ->groupBy('url')
                ->get();

            // 2. Define your 14 actual category slugs here
            $validCategorySlugs = [
                '360-degree-experience',
                'interactives',
                'stories',
                'comics',
                'nature-nuggets',
                'biodiversity-maps',
                'videos',
                'podcasts',
                'games',
                'field-guides-and-toolkits',
                'biodiversity-explorer',
                'build-your-own-lepi-garden',
                'green-day-guides',
                'whats-new',
                'lessons',
                'worksheets',
            ];

            $resourceCategoryCounts = [];

            // 3. Pre-fill the array so ALL 14 boxes always render (even with 0 views)
            foreach ($validCategorySlugs as $slug) {
                $categoryName = ucwords(str_replace('-', ' ', $slug));
                $resourceCategoryCounts[$categoryName] = 0;
            }

            // 4. Process and filter the database logs
            foreach ($resourceLogs as $log) {
                $path = parse_url($log->url, PHP_URL_PATH);
                $segments = explode('/', trim($path, '/'));

                $resourceIndex = array_search('resource', $segments);

                if ($resourceIndex !== false && isset($segments[$resourceIndex + 1])) {
                    $categorySlug = strtolower($segments[$resourceIndex + 1]);

                    // Only count it if the slug exactly matches your predefined list
                    if (in_array($categorySlug, $validCategorySlugs)) {
                        $categoryName = ucwords(str_replace('-', ' ', $categorySlug));
                        $resourceCategoryCounts[$categoryName] += $log->total;
                    }
                }
            }

            // 5. Sort from highest views to lowest
            arsort($resourceCategoryCounts);

            // --- Video Engagement Stats (Date Range) ---
            $videoLikesCount = DB::table('resourcelikes')
                ->where('second_alias', 'videos')
                ->whereBetween('created_at', [$s, $e])
                ->count();

            $videoBookmarksCount = DB::table('resourcebookmarks')
                ->where('second_alias', 'videos')
                ->whereBetween('created_at', [$s, $e])
                ->count();

            // --- Download Stats (Date Range) ---
            $totalDownloads = DB::table('downloads')
                ->whereBetween('created_at', [$s, $e])
                ->count();

            $downloadsByType = DB::table('downloads')
                ->whereBetween('created_at', [$s, $e])
                ->select('type', DB::raw('count(*) as total'))
                ->groupBy('type')
                ->orderByDesc('total')
                ->get();

            $topDownloadedItems = DB::table('downloads')
                ->whereBetween('created_at', [$s, $e])
                ->select('title', 'type', DB::raw('count(*) as total'))
                ->groupBy('title', 'type')
                ->orderByDesc('total')
                ->limit(10)
                ->get();

            $wildWisdomData = $this->fetchWildWisdomStats();
        }

        $todayuser = Register::whereDate('created_at', date('Y-m-d'))->count();

        // Single Date Unique Code Usage
        $uniqueCodeUsage = DB::table('unique_codes')
            ->leftJoin('registers', function ($join) use ($s) {
                $join->on('unique_codes.code', '=', 'registers.code')
                    ->whereDate('registers.created_at', $s);
            })
            ->select(
                'unique_codes.code',
                'unique_codes.description',
                DB::raw('COUNT(registers.id) as total_users')
            )
            ->groupBy('unique_codes.code', 'unique_codes.description')
            ->orderByDesc('total_users')
            ->get();

        // Define your hidden/private course aliases
        $hiddenCourses = [
            'mission-prakriti-hindi',
            'mission-prakriti-tamil',
            'mission-prakriti-assamese',
            'child-safeguarding-policy'
        ];

        // Fetch active courses + specific hidden courses
        $coursesDropdown = DB::table('menus')
            ->join('lessons', 'menus.id', '=', 'lessons.catid')
            ->select('menus.id', 'menus.title', 'menus.alias')
            ->distinct()
            ->where(function ($query) use ($hiddenCourses) {
                $query->where('menus.status', 1)
                    ->orWhereIn('menus.alias', $hiddenCourses);
            })
            ->orderBy('menus.title')
            ->get();

        return view('dashboard.home', ['user' => $user, 'todayuser' => $todayuser, 'start' => $s, 'end' => $e, 'visitors' => $visitors, 'users' => $users, 'pageViews' => $pageViews, 'topPages' => $topPages, 'activeUsers' => $activeUsers, 'topCountries' => $topCountries, 'topCities' => $topCities, 'liveUsers' => $liveUsers, 'active_session' => $active_session, 'sessionsByCountry' => $sessionsByCountry, 'avgSessionDuration' => $avgSessionDuration, 'topUsersTimeSpent' => $topUsersTimeSpent, 'UserCounts' => $UserCounts, 'stateWiseUsers' => $stateWiseUsers, 'monthlyUsers' => $monthlyUsers, 'courseWiseUsers' => $courseWiseUsers, 'topCourseUsers' => $topUsers, 'genderWiseUsers' => $genderWiseUsers, 'totalEnrolledUsers' => $totalEnrolledUsers, 'postCount' => $postCount, 'preCount' => $preCount, 'totalFormCount' => $totalFormCount, 'uniqueCodeUsage' => $uniqueCodeUsage, 'resourceCategoryCounts' => $resourceCategoryCounts, 'videoLikesCount' => $videoLikesCount, 'videoBookmarksCount' => $videoBookmarksCount, 'totalDownloads' => $totalDownloads, 'downloadsByType' => $downloadsByType, 'topDownloadedItems' => $topDownloadedItems, 'wildWisdomData' => $wildWisdomData, 'coursesDropdown' => $coursesDropdown]);
    }

    private function fetchWildWisdomStats()
    {
        $defaultData = [
            'school_count' => 0,
            'total_expected_students' => 0,
            'total_registered_students' => 0,
        ];

        try {
            $response = Http::timeout(5)->get('https://wildwisdom.wwfindia.org/backend/public/api/v2/public-stats/wildwisdom');

            if ($response->successful()) {
                $apiData = $response->json();
                if (isset($apiData['status']) && $apiData['status'] === 'success') {
                    return $apiData['data'];
                }
            }
        } catch (\Exception $e) {
        }

        return $defaultData;
    }

    public function getCourseAnalytics(Request $request)
    {
        $s = $request->start_date;
        $e = $request->end_date;
        $course_id = $request->course_id;

        // 1. Base Query: Total Enrollments
        $enrollsQuery = DB::table('enrolls')->where('status', 1);

        // 2. Base Query: Total Certificate Downloads 
        $certificatesQuery = DB::table('scores')->where('score_type', 'LIKE', '%-certificate');

        // 3. Date Tracker Query (To find actual start/end dates before filtering)
        $dateTracker = DB::table('enrolls')->where('status', 1);

        // 4. Base Query: Course Completions
        $completionsQuery = DB::table('enrolls')
            ->select('enrolls.user_id', 'enrolls.course_id')
            ->join('lessons', 'lessons.catid', '=', 'enrolls.course_id')
            ->join('topics', 'topics.lesson_id', '=', 'lessons.id')
            ->leftJoin('marksasreads', function ($join) {
                $join->on('marksasreads.topic_id', '=', 'topics.id')
                    ->on('marksasreads.user_id', '=', 'enrolls.user_id')
                    ->where('marksasreads.read', 1);
            })
            ->leftJoin('quizzes', function ($join) {
                $join->on('quizzes.catid', '=', 'enrolls.course_id')
                    ->where('quizzes.status', 1);
            })
            ->leftJoin('answers', function ($join) {
                $join->on('answers.question_id', '=', 'quizzes.id')
                    ->on('answers.user_id', '=', 'enrolls.user_id')
                    ->where('answers.status', 1);
            })
            ->where('enrolls.status', 1)
            ->groupBy('enrolls.user_id', 'enrolls.course_id')
            ->havingRaw('COUNT(DISTINCT topics.id) = COUNT(DISTINCT marksasreads.topic_id)')
            ->havingRaw('COUNT(DISTINCT quizzes.id) = COUNT(DISTINCT answers.question_id)');

        // Apply Specific Course Filter First
        if ($course_id && $course_id !== 'all') {
            $enrollsQuery->where('course_id', $course_id);
            $completionsQuery->where('enrolls.course_id', $course_id);
            $dateTracker->where('course_id', $course_id); // Filter the date tracker too

            $course = DB::table('menus')->where('id', $course_id)->first();
            if ($course) {
                $certificatesQuery->where('score_type', $course->alias . '-certificate');
            }
        }

        // Fetch the actual start and end dates from the database for the selected course
        $actualStartDate = $dateTracker->min('created_at');
        $actualEndDate = $dateTracker->max('created_at') ?? now();

        // Apply Date Filters if the user selected them
        if ($s && $e) {
            $enrollsQuery->whereBetween('created_at', [$s, $e]);
            $certificatesQuery->whereBetween('created_at', [$s, $e]);
            $completionsQuery->whereBetween('enrolls.created_at', [$s, $e]);
        }

        $totalCompletions = $completionsQuery->get()->count();

        return response()->json([
            'enrollments' => number_format($enrollsQuery->count()),
            'certificates' => number_format($certificatesQuery->count()),
            'completions' => number_format($totalCompletions),
            // Pass the actual dates to the frontend
            'actual_start' => $actualStartDate,
            'actual_end' => $actualEndDate
        ]);
    }

    public function getTableAnalytics(Request $request)
    {
        $s = $request->start_date;
        $e = $request->end_date;

        $hiddenCourses = [
            'mission-prakriti-hindi',
            'mission-prakriti-tamil',
            'mission-prakriti-assamese',
            'child-safeguarding-policy'
        ];

        $courses = DB::table('menus')
            ->join('lessons', 'menus.id', '=', 'lessons.catid')
            ->select('menus.id', 'menus.title', 'menus.alias')
            ->distinct()
            ->where(function ($query) use ($hiddenCourses) {
                $query->where('menus.status', 1)->orWhereIn('menus.alias', $hiddenCourses);
            })->orderBy('menus.title')->get();

        $enrollsQuery = DB::table('enrolls')->where('status', 1);
        $certsQuery = DB::table('scores')->where('score_type', 'LIKE', '%-certificate');

        if ($s && $e) {
            $enrollsQuery->whereBetween('created_at', [$s, $e]);
            $certsQuery->whereBetween('created_at', [$s, $e]);
        }

        $enrollsData = $enrollsQuery->select('course_id', DB::raw('COUNT(DISTINCT user_id) as total'))
            ->groupBy('course_id')->pluck('total', 'course_id')->toArray();
        $certsData = $certsQuery->select('score_type', DB::raw('COUNT(*) as total'))
            ->groupBy('score_type')->pluck('total', 'score_type')->toArray();

        $dateTracker = DB::table('enrolls')->where('status', 1);
        $actualStartDate = $dateTracker->min('created_at');
        $actualEndDate = $dateTracker->max('created_at') ?? now();

        $tableData = [];

        foreach ($courses as $course) {
            $completionsQuery = DB::table('enrolls')
                ->select('enrolls.user_id', 'enrolls.course_id')
                ->join('lessons', 'lessons.catid', '=', 'enrolls.course_id')
                ->join('topics', 'topics.lesson_id', '=', 'lessons.id')
                ->leftJoin('marksasreads', function ($join) {
                    $join->on('marksasreads.topic_id', '=', 'topics.id')
                        ->on('marksasreads.user_id', '=', 'enrolls.user_id')
                        ->where('marksasreads.read', 1);
                })
                ->leftJoin('quizzes', function ($join) {
                    $join->on('quizzes.catid', '=', 'enrolls.course_id')
                        ->where('quizzes.status', 1);
                })
                ->leftJoin('answers', function ($join) {
                    $join->on('answers.question_id', '=', 'quizzes.id')
                        ->on('answers.user_id', '=', 'enrolls.user_id')
                        ->where('answers.status', 1);
                })
                ->where('enrolls.status', 1)
                ->where('enrolls.course_id', $course->id)
                ->groupBy('enrolls.user_id', 'enrolls.course_id')
                ->havingRaw('COUNT(DISTINCT topics.id) = COUNT(DISTINCT marksasreads.topic_id)')
                ->havingRaw('COUNT(DISTINCT quizzes.id) = COUNT(DISTINCT answers.question_id)');

            if ($s && $e) {
                $completionsQuery->whereBetween('enrolls.created_at', [$s, $e]);
            }

            $tableData[] = [
                'title' => $course->title,
                'enrollments' => number_format($enrollsData[$course->id] ?? 0),
                'completions' => number_format($completionsQuery->get()->count()),
                'certificates' => number_format($certsData[$course->alias . '-certificate'] ?? 0)
            ];
        }

        return response()->json([
            'courses' => $tableData,
            'actual_start' => $actualStartDate,
            'actual_end' => $actualEndDate
        ]);
    }
}
