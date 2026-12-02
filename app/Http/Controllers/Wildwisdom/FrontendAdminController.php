<?php

namespace App\Http\Controllers\Wildwisdom;

use App\Http\Controllers\Controller;
use App\Models\School;
use App\Models\WsUser;
use App\Models\WsQuiz;
use App\Models\WsCategory;
use Illuminate\Http\Request;

class FrontendAdminController extends Controller
{
    private function getCategoryOrFail($slug)
    {
        $category = WsCategory::where('slug', $slug)->first();
        if (!$category) {
            abort(response()->json(['status' => 'error', 'message' => 'Platform category not found'], 404));
        }
        return $category;
    }

    private function getActiveQuiz($categoryId)
    {
        return WsQuiz::where('category_id', $categoryId)->where('is_active', true)->first();
    }

    public function getStats($category_slug)
    {
        $category = $this->getCategoryOrFail($category_slug);
        $activeQuiz = $this->getActiveQuiz($category->id);
        
        $schoolIdsForThisCategory = School::where('category_id', $category->id)->pluck('id');

        return response()->json([
            'status' => 'success',
            'data' => [
                'total_schools' => $schoolIdsForThisCategory->count(),
                
                'total_students' => WsUser::where('role', 'student')->whereIn('school_id', $schoolIdsForThisCategory)->count(),
                'total_teachers' => WsUser::where('role', 'teacher')->whereIn('school_id', $schoolIdsForThisCategory)->count(),
                
                'active_campaign' => $activeQuiz ? $activeQuiz->title : 'No Active Campaign',
            ]
        ], 200);
    }

    public function getSchools($category_slug)
    {
        $category = $this->getCategoryOrFail($category_slug);

        $schools = School::where('category_id', $category->id)
            ->withCount([
                'users as students_count' => function ($query) {
                    $query->where('role', 'student');
                }, 
                'users as teachers_count' => function ($query) {
                    $query->where('role', 'teacher');
                }
            ])->orderBy('created_at', 'desc')->get()->map(function ($school) {
                return [
                    'id' => $school->id,
                    'school_name' => $school->school_name,
                    'school_city' => $school->school_city ?? 'Unknown',
                    'school_state' => $school->school_state ?? 'Unknown',
                    'unique_code' => $school->unique_code,
                    'principal_email' => $school->principal_email ?? 'Unknown',
                    'students_count' => $school->students_count,
                    'teachers_count' => $school->teachers_count,
                    'created_at' => $school->created_at->format('Y-m-d'),
                ];
            });

        return response()->json(['status' => 'success', 'data' => $schools], 200);
    }

    public function getStudents($category_slug, Request $request)
    {
        $category = $this->getCategoryOrFail($category_slug);
        $activeQuiz = $this->getActiveQuiz($category->id);
        
        $activeQuizId = $activeQuiz ? $activeQuiz->id : 0;
        $totalLevels = $activeQuiz ? $activeQuiz->total_levels : 1;

        $query = WsUser::with('school:id,school_name')
            ->where('role', 'student')
            ->whereHas('school', function ($q) use ($category) {
                $q->where('category_id', $category->id);
            })
            ->with(['leaderboards' => function ($q) use ($activeQuizId) {
                $q->where('quiz_id', $activeQuizId)
                  ->select('user_id', 'total_score', 'levels_completed');
            }]);

        if ($request->filled('school_id')) {
            $query->where('school_id', $request->school_id);
        }

        $students = $query->orderBy('created_at', 'desc')->get()->map(function ($student) use ($totalLevels) {
            $leaderboard = $student->leaderboards->first();
            
            $status = 'Pending';
            if ($leaderboard) {
                $status = ($leaderboard->levels_completed >= $totalLevels) ? 'Completed' : 'Active';
            }

            return [
                'id' => $student->id,
                'name' => $student->name,
                'email' => $student->email,
                'school_name' => $student->school->school_name ?? 'Independent',
                'grade' => $student->grade,
                'status' => $status,
                'points' => $leaderboard ? $leaderboard->total_score : 0,
                'joined_at' => $student->created_at->format('Y-m-d'),
            ];
        });

        return response()->json(['status' => 'success', 'data' => $students], 200);
    }

    public function getTeachers($category_slug, Request $request)
    {
        $category = $this->getCategoryOrFail($category_slug);

        $query = WsUser::with('school:id,school_name')
            ->where('role', 'teacher')
            ->whereHas('school', function ($q) use ($category) {
                $q->where('category_id', $category->id);
            });

        if ($request->filled('school_id')) {
            $query->where('school_id', $request->school_id);
        }

        $teachers = $query->orderBy('created_at', 'desc')->get()->map(function ($teacher) {
            return [
                'id' => $teacher->id,
                'name' => $teacher->name,
                'email' => $teacher->email,
                'school_name' => $teacher->school->school_name ?? 'Independent',
                'phone' => $teacher->phone_number,
                'joined_at' => $teacher->created_at->format('Y-m-d'),
            ];
        });

        return response()->json(['status' => 'success', 'data' => $teachers], 200);
    }
    public function resetStudentProgress($category_slug, $student_id)
    {
        $category = $this->getCategoryOrFail($category_slug);
        $activeQuiz = $this->getActiveQuiz($category->id);

        if (!$activeQuiz) {
            return response()->json(['status' => 'error', 'message' => 'No active campaign found.'], 400);
        }


        $deleted = \App\Models\WsLevelProgress::where('user_id', $student_id)
            ->whereHas('level', function($q) use ($activeQuiz) {
                $q->where('quiz_id', $activeQuiz->id);
            })
            ->whereNull('time_taken') 
            ->delete();

        if ($deleted) {
            return response()->json([
                'status' => 'success', 
                'message' => 'Stuck session cleared! The student can now restart their stage.'
            ]);
        }

        return response()->json([
            'status' => 'error', 
            'message' => 'No stuck/incomplete sessions found for this student.'
        ], 404);
    }
}