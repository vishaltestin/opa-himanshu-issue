<?php

namespace App\Http\Controllers\Wildwisdom;

use App\Http\Controllers\Controller;
use App\Models\WsCategory;
use App\Models\WsLevel;
use App\Models\WsLevelProgress;
use App\Models\WsLeaderboard;
use App\Models\WsOption;
use App\Models\WsQuiz;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class GameplayController extends Controller
{
    public function getLevels($category_slug, Request $request)
    {
        $category = WsCategory::where('slug', $category_slug)->first();
        if (!$category) {
            return response()->json(['status' => 'error', 'message' => 'Platform category not found.'], 404);
        }

        $quiz = WsQuiz::where('category_id', $category->id)->where('is_active', true)->first();
        if (!$quiz) {
            return response()->json(['status' => 'error', 'message' => 'No active campaign found for this platform.'], 404);
        }

        $user = auth('ws_api')->user();
        $levels = $quiz->levels()->orderBy('level_number')->get();

        if ($user) {
            $user->load('school');
            if ($user->school && $user->school->category_id !== $category->id) {
                return response()->json(['status' => 'error', 'message' => 'Unauthorized. Your account belongs to a different platform.'], 403);
            }
        }

        if (!$user) {
            $guestLevels = $levels->map(function ($level) {
                $isUnlocked = is_null($level->release_date) || $level->release_date <= now();
                return [
                    'id' => $level->id,
                    'level_number' => $level->level_number,
                    'title' => $level->title,
                    'time_limit' => $level->time_limit,
                    'is_completed' => false,
                    'is_locked' => !$isUnlocked,
                    'unlocks_at' => $isUnlocked ? null : $level->release_date,
                ];
            });

            return response()->json([
                'status' => 'success', 
                'data' => [
                    'quiz' => ['title' => $quiz->title, 'slug' => $quiz->slug, 'description' => $quiz->description ?? null],
                    'levels' => $guestLevels
                ]
            ], 200);
        }

        $completedLevelIds = WsLevelProgress::where('user_id', $user->id)
            ->whereIn('level_id', $levels->pluck('id'))
            ->whereNotNull('time_taken') 
            ->pluck('level_id')
            ->toArray();
        
        $completedLevelNumbers = $levels->whereIn('id', $completedLevelIds)
            ->pluck('level_number')
            ->toArray();

        $mappedLevels = $levels->map(function ($level) use ($completedLevelIds, $completedLevelNumbers) {
            $isTimeUnlocked = is_null($level->release_date) || $level->release_date <= now();
            $isSequentiallyUnlocked = ($level->level_number == 1) || in_array($level->level_number - 1, $completedLevelNumbers);
            $isLocked = !$isTimeUnlocked || !$isSequentiallyUnlocked;

            return [
                'id' => $level->id,
                'level_number' => $level->level_number,
                'title' => $level->title,
                'time_limit' => $level->time_limit,
                'is_completed' => in_array($level->id, $completedLevelIds),
                'is_locked' => $isLocked, 
                'unlocks_at' => $isTimeUnlocked ? null : $level->release_date,
            ];
        });

        return response()->json([
            'status' => 'success', 
            'data' => [
                'quiz' => ['title' => $quiz->title, 'slug' => $quiz->slug, 'description' => $quiz->description ?? null],
                'levels' => $mappedLevels
            ]
        ], 200);
    }

    public function getQuestions($category_slug, WsLevel $level, Request $request)
    {
        $user = auth('ws_api')->user();

        $level->load('quiz.category');
        if ($level->quiz->category->slug !== $category_slug || !$level->quiz->is_active) {
            return response()->json(['status' => 'error', 'message' => 'Invalid level or inactive campaign.'], 403);
        }

        $user->load('school');
        if ($user->school && $user->school->category_id !== $level->quiz->category_id) {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized platform access.'], 403);
        }

        if ($level->release_date && $level->release_date > now()) {
            return response()->json(['status' => 'error', 'message' => 'Level is locked.'], 403);
        }

        $progress = WsLevelProgress::firstOrCreate(
            ['user_id' => $user->id, 'level_id' => $level->id],
            ['started_at' => now(), 'score_achieved' => 0]
        );

        if ($progress->time_taken !== null) {
            return response()->json(['status' => 'error', 'message' => 'Level already completed.'], 403);
        }
        if ($level->level_number > 1) {
            $previousLevel = $level->quiz->levels()->where('level_number', $level->level_number - 1)->first();
            
            if ($previousLevel) {
                $hasCompletedPrevious = WsLevelProgress::where('user_id', $user->id)
                    ->where('level_id', $previousLevel->id)
                    ->whereNotNull('time_taken')
                    ->exists();

                if (!$hasCompletedPrevious) {
                    return response()->json(['status' => 'error', 'message' => 'You must complete the previous stage first.'], 403);
                }
            }
        }

        $timeLeftInSeconds = null;
        if ($level->time_limit) {
            $startedAtTimestamp = \Carbon\Carbon::parse($progress->started_at)->timestamp;
            $nowTimestamp = now()->timestamp;
            $elapsedSeconds = max(0, $nowTimestamp - $startedAtTimestamp);
            $totalAllowedSeconds = $level->time_limit * 60; 
            
            $timeLeftInSeconds = max(0, $totalAllowedSeconds - $elapsedSeconds);

            if ($timeLeftInSeconds === 0) {
                $progress->update(['completed_at' => now(), 'time_taken' => $totalAllowedSeconds]);
                return response()->json(['status' => 'error', 'message' => 'Time expired.'], 403);
            }
        }

        $questions = $level->questions()->with(['options' => function ($query) {
            $query->select('id', 'question_id', 'content');
        }])->get();

        return response()->json([
            'status' => 'success', 
            'data' => ['time_limit_seconds' => $timeLeftInSeconds, 'questions' => $questions]
        ], 200);
    }

    public function submitLevel($category_slug, Request $request, WsLevel $level)
    {
        $user = auth('ws_api')->user();
        
        $level->load('quiz.category');
        if ($level->quiz->category->slug !== $category_slug || !$level->quiz->is_active) {
            return response()->json(['status' => 'error', 'message' => 'Invalid category or inactive campaign.'], 403);
        }

        $user->load('school');
        if ($user->school && $user->school->category_id !== $level->quiz->category_id) {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized platform access.'], 403);
        }
        
        $validated = $request->validate([
            'answers' => 'present|array',
            'answers.*.option_id' => 'required|exists:ws_options,id',
        ]);

        $progress = WsLevelProgress::where('user_id', $user->id)->where('level_id', $level->id)->first();

        if (!$progress || $progress->time_taken !== null) {
            return response()->json(['status' => 'error', 'message' => 'Invalid submission state or already completed.'], 400);
        }

        $startedAtTimestamp = \Carbon\Carbon::parse($progress->started_at)->timestamp;
        $nowTimestamp = now()->timestamp;
        $timeTaken = max(0, $nowTimestamp - $startedAtTimestamp);

        if ($level->time_limit && $timeTaken > (($level->time_limit * 60) + 15)) {
            $timeTaken = $level->time_limit * 60;
        }

        try {
            DB::beginTransaction();

            $score = 0;
            if (!empty($validated['answers'])) {
                $submittedOptionIds = collect($validated['answers'])->pluck('option_id')->toArray();
                $correctOptions = WsOption::whereIn('id', $submittedOptionIds)
                                          ->where('is_correct', true)
                                          ->with('question:id,points')
                                          ->get();
                
                $score = $correctOptions->sum(function ($option) {
                    return $option->question->points ?? 10;
                });
            }

            $progress->update([
                'score_achieved' => $score,
                'time_taken' => $timeTaken,
                'completed_at' => now(),
            ]);

            $leaderboard = WsLeaderboard::firstOrCreate(
                ['user_id' => $user->id, 'school_id' => $user->school_id, 'quiz_id' => $level->quiz_id],
                ['total_score' => 0, 'total_time_taken' => 0, 'levels_completed' => 0]
            );
            
            $leaderboard->increment('total_score', $score);
            $leaderboard->increment('total_time_taken', $timeTaken);
            $leaderboard->increment('levels_completed');

            DB::commit();

            return response()->json([
                'status' => 'success',
                'data' => ['score_achieved' => $score]
            ], 200);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['status' => 'error', 'message' => 'Submission failed.'], 500);
        }
    }
}