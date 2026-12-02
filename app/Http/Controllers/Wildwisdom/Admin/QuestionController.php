<?php

namespace App\Http\Controllers\Wildwisdom\Admin;

use App\Http\Controllers\Controller;
use App\Models\WsLevel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class QuestionController extends Controller
{
    public function store(Request $request, $level_id)
    {
        $level = WsLevel::findOrFail($level_id);

        $request->validate([
            'type' => 'required|in:text,text_image,image_text',
            'content' => 'required|string',
            'points' => 'required|integer|min:1', 
            'image' => 'nullable|image|max:2048',
            'options' => 'required|array|min:2|max:5',
        ]);

        try {
            DB::beginTransaction();

            $questionImageUrl = null;
            if ($request->hasFile('image')) {
                $questionImageUrl = $request->file('image')->store('questions', 'public');
            }

            $question = $level->questions()->create([
                'type' => $request->type,
                'content' => $request->content,
                'image_url' => $questionImageUrl,
                'points' => $request->points, 
            ]);

            foreach ($request->options as $index => $optionData) {
                $optionContent = $optionData['content'] ?? '';
                if ($request->hasFile("options.{$index}.image_file")) {
                    $optionContent = $request->file("options.{$index}.image_file")->store('options', 'public');
                }
                
                $question->options()->create([
                    'content' => $optionContent,
                    // Check if the radio button value matches this loop's index
                    'is_correct' => ($request->correct_option == $index) ? true : false,
                ]);
            }

            DB::commit();
            return redirect()->back()->with('success', 'Question added to level.');

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with('error', 'Failed to save question: ' . $e->getMessage());
        }
    }

    // Add this right below your store() method
    public function destroy($id)
    {
        $question = \App\Models\WsQuestion::findOrFail($id);

        // 1. Delete the main question image if it exists
        if ($question->image_url) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($question->image_url);
        }

        // 2. If it's a text_image question, delete the option images!
        if ($question->type === 'text_image') {
            foreach ($question->options as $option) {
                if (\Illuminate\Support\Facades\Storage::disk('public')->exists($option->content)) {
                    \Illuminate\Support\Facades\Storage::disk('public')->delete($option->content);
                }
            }
        }

        // 3. Delete the question (the options will cascade delete if your DB is set up for it, or Laravel handles it)
        $question->options()->delete();
        $question->delete();

        return redirect()->back()->with('success', 'Question deleted successfully.');
    }
}