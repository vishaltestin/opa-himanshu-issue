<?php

namespace App\Http\Controllers\Wildwisdom\Admin;

use App\Http\Controllers\Controller;
use App\Models\WsLevel;
use App\Models\WsQuiz;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class LevelController extends Controller
{
    public function store(Request $request, $quiz_id)
    {
        $quiz = WsQuiz::findOrFail($quiz_id);

        $validated = $request->validate([
            'level_number' => 'required|integer|min:1',
            'title'        => 'required|string|max:255',
            'time_limit'   => 'nullable|integer|min:1',
            'release_date' => 'nullable|date', 
        ]);

        if ($quiz->levels()->where('level_number', $validated['level_number'])->exists()) {
            return redirect()->back()->with('error', 'Level number already exists.');
        }

        $quiz->levels()->create($validated);

        return redirect()->back()->with('success', 'Level added successfully.');
    }

    public function update(Request $request, $id)
    {
        $level = WsLevel::findOrFail($id);

        $validated = $request->validate([
            'level_number' => 'required|integer|min:1',
            'title'        => 'required|string|max:255',
            'time_limit'   => 'nullable|integer|min:1',
        ]);

        $exists = WsLevel::where('quiz_id', $level->quiz_id)
                         ->where('level_number', $validated['level_number'])
                         ->where('id', '!=', $level->id)
                         ->exists();

        if ($exists) {
            return redirect()->back()->with('error', 'Level number already in use by another level.');
        }

        $level->update($validated);

        return redirect()->back()->with('success', 'Level updated successfully.');
    }

    public function destroy($id)
    {
        $level = WsLevel::with('questions.options')->findOrFail($id);
        $quizId = $level->quiz_id;

        foreach ($level->questions as $question) {
            if ($question->image_url) {
                Storage::disk('public')->delete($question->image_url);
            }
            if ($question->type === 'text_image') {
                foreach ($question->options as $option) {
                    if (Storage::disk('public')->exists($option->content)) {
                        Storage::disk('public')->delete($option->content);
                    }
                }
            }
        }

        $level->delete();

        return redirect()->route('Wildwisdom.Quiz.Manage', $quizId)->with('success', 'Level and all associated questions deleted.');
    }
}