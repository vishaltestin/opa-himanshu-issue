<?php

namespace App\Http\Controllers\Wildwisdom\Teacher;

use App\Http\Controllers\Controller;
use App\Models\WsCategory;
use App\Models\WsUser;
use App\Models\WsLeaderboard;
use App\Models\School; 
use App\Models\WsQuiz;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    private function getActiveQuiz($categoryId)
    {
        return WsQuiz::where('category_id', $categoryId)->where('is_active', true)->first();
    }
    private function verifyPlatformAccess($user, $category_slug)
    {
        $category = WsCategory::where('slug', $category_slug)->first();
        $user->load('school');

        if (!$category || !$user->school || $user->school->category_id !== $category->id) {
            abort(response()->json(['status' => 'error', 'message' => 'Unauthorized platform access.'], 403));
        }

        return $category;
    }

    public function getSchoolInfo($category_slug, Request $request)
    {
        $user = auth('ws_api')->user();
        $this->verifyPlatformAccess($user, $category_slug); 

        $school = School::find($user->school_id);
        return response()->json(['status' => 'success', 'data' => $school], 200);
    }

    public function getStats($category_slug, Request $request)
    {
        $user = auth('ws_api')->user();
        $category = $this->verifyPlatformAccess($user, $category_slug); 

        $schoolId = $user->school_id;
        $activeQuiz = $this->getActiveQuiz($category->id);
        $activeQuizId = $activeQuiz ? $activeQuiz->id : 0;

        $totalRegisteredStudents = WsUser::where('school_id', $schoolId)->where('role', 'student')->count();
        
        $activePlayingStudents = WsLeaderboard::where('school_id', $schoolId)
            ->where('quiz_id', $activeQuizId)
            ->count();
            
        $schoolTotalScore = WsLeaderboard::where('school_id', $schoolId)
            ->where('quiz_id', $activeQuizId)
            ->sum('total_score');

        return response()->json([
            'status' => 'success',
            'data' => [
                'total_registered' => $totalRegisteredStudents,
                'active_playing' => $activePlayingStudents,
                'school_total_score' => $schoolTotalScore
            ]
        ], 200);
    }

    public function getStudentsList($category_slug, Request $request)
    {
        $user = auth('ws_api')->user();
        $category = $this->verifyPlatformAccess($user, $category_slug);

        $schoolId = $user->school_id;
        $activeQuiz = $this->getActiveQuiz($category->id);
        $totalLevels = $activeQuiz ? $activeQuiz->total_levels : 1;
        $activeQuizId = $activeQuiz ? $activeQuiz->id : 0;

        $query = WsUser::where('ws_users.school_id', $schoolId)
            ->where('ws_users.role', 'student')
            ->select('ws_users.id', 'ws_users.name', 'ws_users.email', 'ws_users.grade', 'ws_users.phone_number', 'ws_users.created_at');

        $query->with(['leaderboard' => function ($q) use ($activeQuizId) {
            $q->where('quiz_id', $activeQuizId)
              ->select('user_id', 'total_score', 'levels_completed');
        }]);

        if ($request->filled('grade')) {
            $query->where('ws_users.grade', $request->query('grade'));
        }

        if ($request->filled('status')) {
            $status = $request->query('status');
            
            if ($status === 'pending') {
                $query->whereDoesntHave('leaderboard', function($q) use ($activeQuizId) {
                    $q->where('quiz_id', $activeQuizId);
                });
            } elseif ($status === 'active') {
                $query->whereHas('leaderboard', function($q) use ($activeQuizId, $totalLevels) {
                    $q->where('quiz_id', $activeQuizId)
                      ->where('levels_completed', '<', $totalLevels);
                });
            } elseif ($status === 'completed') {
                $query->whereHas('leaderboard', function($q) use ($activeQuizId, $totalLevels) {
                    $q->where('quiz_id', $activeQuizId)
                      ->where('levels_completed', '>=', $totalLevels);
                });
            }
        }

        if ($request->query('sort_by') === 'total_score') {
            $sortDir = strtolower($request->query('sort_dir')) === 'asc' ? 'asc' : 'desc';
            
            $query->leftJoin('ws_leaderboards', function($join) use ($activeQuizId) {
                $join->on('ws_users.id', '=', 'ws_leaderboards.user_id')
                     ->where('ws_leaderboards.quiz_id', '=', $activeQuizId);
            })
            ->orderByRaw("COALESCE(ws_leaderboards.total_score, 0) $sortDir")
            ->orderBy('ws_users.name', 'asc');
        } else {
            $query->orderBy('ws_users.name', 'asc');
        }

        $students = $query->paginate(50);

        $students->getCollection()->transform(function ($student) use ($totalLevels) {
            $leaderboard = $student->leaderboard;
            
            $status = 'Pending';
            if ($leaderboard) {
                $status = ($leaderboard->levels_completed >= $totalLevels) ? 'Completed' : 'Active';
            }

            return [
                'id' => $student->id,
                'name' => $student->name,
                'email' => $student->email,
                'grade' => $student->grade,
                'phone_number' => $student->phone_number,
                'joined_at' => $student->created_at->format('Y-m-d'),
                'total_score' => $leaderboard ? $leaderboard->total_score : 0,
                'levels_completed' => $leaderboard ? $leaderboard->levels_completed : 0,
                'status' => $status,
                'has_started_playing' => $leaderboard ? true : false, 
            ];
        });

        return response()->json(['status' => 'success', 'data' => $students], 200);
    }
    public function resetStudentPassword($category_slug, $student_id)
{
    $user = auth('ws_api')->user();
    $this->verifyPlatformAccess($user, $category_slug);

    $student = WsUser::where('id', $student_id)
        ->where('school_id', $user->school_id)
        ->where('role', 'student')
        ->first();

    if (!$student) {
        return response()->json(['status' => 'error', 'message' => 'Student not found in your roster.'], 404);
    }

    $student->update([
        'password' => \Illuminate\Support\Facades\Hash::make('WildWisdom123')
    ]);

    return response()->json([
        'status' => 'success', 
        'message' => "Password reset to: WildWisdom123"
    ]);
}
}