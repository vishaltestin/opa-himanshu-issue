<?php

namespace App\Http\Controllers\Wildwisdom\Admin;

use App\Http\Controllers\Controller;
use App\Models\WsQuiz;
use App\Models\WsCategory;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    public function index(Request $request)
    {
        $categoryId = $request->query('category_id');
        $categories = \App\Models\WsCategory::orderBy('name')->get();

        $quizzes = \App\Models\WsQuiz::with('category')
            ->withCount('levels')
            ->when($categoryId, function ($query, $categoryId) {
                return $query->where('category_id', $categoryId);
            })
            ->latest()
            ->get();
            
        return view('dashboard.wildwisdom.quiz', compact('quizzes', 'categories', 'categoryId'));
    }

    public function create()
    {
        $categories = WsCategory::all();
        return view('dashboard.wildwisdom.add-edit-quiz', compact('categories'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'total_levels' => 'required|integer|min:1|max:20',
            'category_id' => 'required|exists:ws_categories,id', 
            'is_active' => 'boolean' 
        ]);

        if ($request->is_active) {
            WsQuiz::where('category_id', $validated['category_id'])->update(['is_active' => false]);
        }

        $quiz = WsQuiz::create($validated);
        
        return redirect()->route('Wildwisdom.Quiz.Manage', $quiz->id)
                         ->with('success', 'Module created successfully. You can now add levels.');
    }

    public function edit($id)
    {
        $quiz = WsQuiz::findOrFail($id);
        $categories = WsCategory::all(); 
        
        return view('dashboard.wildwisdom.add-edit-quiz', compact('quiz', 'categories'));
    }

    public function update(Request $request, $id)
    {
        $quiz = WsQuiz::findOrFail($id);
        
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'total_levels' => 'required|integer|min:1|max:20',
            'category_id' => 'required|exists:ws_categories,id',
            'is_active' => 'boolean'
        ]);

        if ($request->is_active) {
            WsQuiz::where('category_id', $validated['category_id'])
                  ->where('id', '!=', $quiz->id)
                  ->update(['is_active' => false]);
        }

        $quiz->update($validated);
        
        return redirect()->route('Wildwisdom.Quiz.ListView')
                         ->with('success', 'Module metadata updated.');
    }

    public function destroy($id)
    {
        $quiz = WsQuiz::findOrFail($id);
        $quiz->delete();
        
        return redirect()->route('Wildwisdom.Quiz.ListView')
                         ->with('success', 'Module permanently deleted.');
    }

    public function manage($id)
    {
        $quiz = WsQuiz::with(['levels' => function($q) {
            $q->orderBy('level_number');
        }, 'levels.questions.options'])->findOrFail($id);

        return view('dashboard.wildwisdom.quiz-manage', compact('quiz'));
    }
}