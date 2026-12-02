<?php

namespace App\Http\Controllers\Wildwisdom\Admin;

use App\Http\Controllers\Controller;
use App\Models\School; 
use App\Models\WsCategory;
use Illuminate\Http\Request;

class SchoolController extends Controller
{
    public function index(Request $request)
    {
        $categoryId = $request->query('category_id');
        $categories = WsCategory::orderBy('name')->get();

        $schools = School::with(['users', 'category'])
            ->when($categoryId, function ($query, $categoryId) {
                return $query->where('category_id', $categoryId);
            })
            ->orderBy('created_at', 'desc')
            ->get();

        return view('dashboard.wildwisdom.school', compact('schools', 'categories', 'categoryId'));
    }

    public function show($id)
    {
        $school = School::with(['category', 'users' => function ($query) {
            $query->orderBy('role')->orderBy('name');
        }])->findOrFail($id);

        return view('dashboard.wildwisdom.school-view', compact('school'));
    }
}