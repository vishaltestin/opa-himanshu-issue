<?php

namespace App\Http\Controllers\Wildwisdom\Admin;

use App\Http\Controllers\Controller;
use App\Models\WsQuiz;
use App\Models\School; 
use App\Models\WsUser;
use App\Models\WsCategory;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $categoryId = $request->query('category_id');

        $categories = WsCategory::orderBy('name')->get();

        $stats = [
            'total_quizzes' => WsQuiz::when($categoryId, function ($query, $categoryId) {
                return $query->where('category_id', $categoryId);
            })->count(),

            'active_schools' => School::when($categoryId, function ($query, $categoryId) {
                return $query->where('category_id', $categoryId);
            })->count(),

            'registered_students' => WsUser::where('role', 'student')
                ->when($categoryId, function ($query, $categoryId) {
                    return $query->whereHas('school', function ($q) use ($categoryId) {
                        $q->where('category_id', $categoryId);
                    });
                })->count(),
        ];

        return view('dashboard.wildwisdom.dashboard', compact('stats', 'categories', 'categoryId'));
    }
}