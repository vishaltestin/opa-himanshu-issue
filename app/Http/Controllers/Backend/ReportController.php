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
use Barryvdh\DomPDF\Facade\Pdf;


class ReportController extends Controller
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


        //Top Pages
        $topPages = ActivityLog::select('url', DB::raw('count(*) as total'))->groupBy('url')->orderByDesc('total')->limit(10)->get();

        //Active Users (Last 5 Minutes)
        $activeUsers = ActivityLog::where('created_at', '>=', now()->subMinutes(5))->distinct('session_id')->count('session_id');

        //Top Countries
        $topCountries = ActivityLog::select('country', DB::raw('count(*) as total'))->groupBy('country')->orderByDesc('total')->get();

        $postCount = Postform::count();
        $preCount = Preform::count();
        $totalFormCount = $postCount + $preCount;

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






        return view('dashboard.report', ['user' => $user, 'todayuser' => $todayuser, 'visitors' => $visitors, 'users' => $users, 'pageViews' => $pageViews, 'topPages' => $topPages, 'activeUsers' => $activeUsers, 'topCountries' => $topCountries, 'topCities' => $topCities, 'liveUsers' => $liveUsers, 'active_session' => $active_session, 'sessionsByCountry' => $sessionsByCountry, 'avgSessionDuration' => $avgSessionDuration, 'topUsersTimeSpent' => $topUsersTimeSpent, 'UserCounts' => $UserCounts, 'stateWiseUsers' => $stateWiseUsers, 'monthlyUsers' => $monthlyUsers, 'courseWiseUsers' => $courseWiseUsers, 'topCourseUsers' => $topUsers, 'genderWiseUsers' => $genderWiseUsers, 'totalEnrolledUsers' => $totalEnrolledUsers,  'postCount' => $postCount, 'preCount' => $preCount, 'totalFormCount' => $totalFormCount, 'uniqueCodeUsage' => $uniqueCodeUsage]);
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

            // Form Counts (Single Date)
            $postCount = Postform::whereDate('created_at', $s)->count();
            $preCount = Preform::whereDate('created_at', $s)->count();
            $totalFormCount = $postCount + $preCount;

            //Top Pages
            $topPages = ActivityLog::select('url', DB::raw('count(*) as total'))->whereDate('created_at', $s)->groupBy('url')->orderByDesc('total')->limit(10)->get();

            //Active Users (Last 5 Minutes)
            $activeUsers = ActivityLog::whereDate('created_at', $s)->where('created_at', '>=', now()->subMinutes(5))->distinct('session_id')->count('session_id');

            //Top Countries
            $topCountries = ActivityLog::select('country', DB::raw('count(*) as total'))->whereDate('created_at', $s)->groupBy('country')->orderByDesc('total')->get();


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

        return view('dashboard.report', ['user' => $user, 'todayuser' => $todayuser, 'start' => $s, 'end' => $e, 'visitors' => $visitors, 'users' => $users, 'pageViews' => $pageViews, 'topPages' => $topPages, 'activeUsers' => $activeUsers, 'topCountries' => $topCountries, 'topCities' => $topCities, 'liveUsers' => $liveUsers, 'active_session' => $active_session, 'sessionsByCountry' => $sessionsByCountry, 'avgSessionDuration' => $avgSessionDuration, 'topUsersTimeSpent' => $topUsersTimeSpent, 'UserCounts' => $UserCounts, 'stateWiseUsers' => $stateWiseUsers, 'monthlyUsers' => $monthlyUsers, 'courseWiseUsers' => $courseWiseUsers, 'topCourseUsers' => $topUsers, 'genderWiseUsers' => $genderWiseUsers, 'totalEnrolledUsers' => $totalEnrolledUsers, 'postCount' => $postCount, 'preCount' => $preCount, 'totalFormCount' => $totalFormCount, 'uniqueCodeUsage' => $uniqueCodeUsage]);
    }

    private function getReportData(Request $request)
    {
        // MOVE your full existing report logic
        // from index() into this method.

        // Example (structure only – keep your real queries):

        // $user = ...
        // $todayuser = ...
        // ...
        // $genderWiseUsers = ...

        return compact(
            'user',
            'todayuser',
            'visitors',
            'users',
            'pageViews',
            'activeUsers',
            'active_session',
            'totalEnrolledUsers',
            'topPages',
            'topCountries',
            'topCities',
            'liveUsers',
            'sessionsByCountry',
            'avgSessionDuration',
            'topUsersTimeSpent',
            'UserCounts',
            'stateWiseUsers',
            'monthlyUsers',
            'courseWiseUsers',
            'topCourseUsers',
            'genderWiseUsers',
            'postCount',
            'preCount',
            'totalFormCount'
        );
    }


    public function downloadPdf(Request $request)
    {
        // For now we reuse the same data as your normal report page
        // (no filters yet – your link currently has empty dates)

        $user = Register::count();
        $todayuser = Register::whereDate('created_at', date('Y-m-d'))->count();

        $visitors = ActivityLog::distinct('session_id')->count('session_id');
        $users = ActivityLog::whereNotNull('user_id')->distinct('user_id')->count('user_id');
        $pageViews = ActivityLog::count();

        $postCount = Postform::count();
        $preCount = Preform::count();
        $totalFormCount = $postCount + $preCount;

        $topPages = ActivityLog::select('url', DB::raw('count(*) as total'))
            ->groupBy('url')->orderByDesc('total')->limit(10)->get();

        $activeUsers = ActivityLog::where('created_at', '>=', now()->subMinutes(5))
            ->distinct('session_id')->count('session_id');

        $topCountries = ActivityLog::select('country', DB::raw('count(*) as total'))
            ->groupBy('country')->orderByDesc('total')->get();

        $topCities = ActivityLog::select('city', DB::raw('count(*) as total'))
            ->groupBy('city')->orderByDesc('total')->limit(10)->get();

        $liveUsers = ActivityLog::where('created_at', '>=', now()->subMinutes(5))
            ->select('country', DB::raw('count(distinct session_id) as total'))
            ->groupBy('country')->get();

        $active_session = UserSession::whereNull('ended_at')->count();

        $sessionsByCountry = UserSession::select('country', DB::raw('count(*) as total'))
            ->groupBy('country')->get();


        $avgSessionDuration = UserSession::select(
            DB::raw('AVG(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as avg_duration')
        )->first();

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

        $dbData = DB::table('users')
            ->whereYear('created_at', $year)
            ->select(
                DB::raw('MONTH(created_at) as month'),
                DB::raw('COUNT(id) as total')
            )
            ->groupBy(DB::raw('MONTH(created_at)'))
            ->pluck('total', 'month');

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
            ->where('enrolls.status', 1)
            ->groupBy('menus.id', 'menus.title', 'menus.alias')
            ->orderBy('total_users', 'DESC')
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

        $topCourseUsers = DB::table('enrolls')
            ->join('users', 'users.id', '=', 'enrolls.user_id')
            ->leftJoin('role_users', 'role_users.user_id', '=', 'users.id')
            ->leftJoin('roles', 'roles.id', '=', 'role_users.role_id')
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
            ->leftJoin('certificates', function ($join) {
                $join->on('certificates.course_id', '=', 'enrolls.course_id')
                    ->where('certificates.status', 1);
            })
            ->where('enrolls.status', 1)
            ->groupBy(
                'users.id',
                'users.first_name',
                'users.last_name',
                'roles.name',
                'enrolls.course_id'
            )
            ->havingRaw('COUNT(DISTINCT topics.id) = COUNT(DISTINCT marksasreads.topic_id)')
            ->havingRaw('COUNT(DISTINCT quizzes.id) = COUNT(DISTINCT answers.question_id)')
            ->select(
                DB::raw("TRIM(CONCAT(users.first_name,' ',users.last_name)) as user_name"),
                DB::raw('COALESCE(roles.name,"No Role") as role_name'),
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

        return Pdf::loadView('pdf.report_pdf', compact(
            'user',
            'todayuser',
            'visitors',
            'users',
            'pageViews',
            'topPages',
            'activeUsers',
            'topCountries',
            'topCities',
            'liveUsers',
            'active_session',
            'sessionsByCountry',
            'avgSessionDuration',
            'topUsersTimeSpent',
            'UserCounts',
            'stateWiseUsers',
            'monthlyUsers',
            'courseWiseUsers',
            'genderWiseUsers',
            'topCourseUsers',
            'totalEnrolledUsers',
            'postCount',
            'preCount',
            'totalFormCount',
            'uniqueCodeUsage'
        ))
            ->setPaper('a4', 'landscape')
            ->download('analytics-report-' . now()->format('Y-m-d') . '.pdf');
    }
}
