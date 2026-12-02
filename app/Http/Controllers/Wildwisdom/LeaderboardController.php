<?php

namespace App\Http\Controllers\Wildwisdom;

use App\Http\Controllers\Controller;
use App\Models\WsCategory;
use App\Models\WsLeaderboard;
use App\Models\WsLevel;
use App\Models\WsLevelProgress;
use App\Models\WsQuiz;
use Illuminate\Http\Request;

class LeaderboardController extends Controller
{
    private function getActiveQuiz($category_slug)
    {
        $category = WsCategory::where('slug', $category_slug)->first();
        if (!$category) return null;
        
        return WsQuiz::where('category_id', $category->id)->where('is_active', true)->first();
    }

    // public function global($category_slug)
    // {
    //     $activeQuiz = $this->getActiveQuiz($category_slug);

    //     if (!$activeQuiz) {
    //         return response()->json(['status' => 'success', 'data' => []], 200);
    //     }

    //     $leaderboard = WsLeaderboard::with(['user:id,name,grade', 'school:id,school_name'])
    //         ->where('quiz_id', $activeQuiz->id)
    //         ->orderByDesc('total_score')
    //         ->orderBy('total_time_taken')
    //         ->limit(100)
    //         ->get();

    //     $mappedData = $leaderboard->map(function ($entry) use ($activeQuiz) {
    //         $isCompleted = $entry->levels_completed >= $activeQuiz->total_levels;
            
    //         return [
    //             'id' => $entry->id,
    //             'user' => $entry->user,
    //             'school' => $entry->school,
    //             'total_score' => $entry->total_score,
    //             'levels_completed' => $entry->levels_completed,
    //             'status' => $isCompleted ? 'Completed' : 'Active',
    //             'progress_text' => $isCompleted ? 'Finished' : 'Stage ' . ($entry->levels_completed + 1) . '/' . $activeQuiz->total_levels,
    //             'date' => $entry->updated_at->format('M d, Y'),
    //         ];
    //     });

    //     return response()->json(['status' => 'success', 'data' => $mappedData], 200);
    // }
    
      public function global($category_slug)
    {
        $activeQuiz = $this->getActiveQuiz($category_slug);

        if (!$activeQuiz) {
            return response()->json(['status' => 'success', 'data' => []], 200);
        }

        $leaderboard = WsLeaderboard::with(['user:id,name,grade', 'school:id,school_name'])
            ->where('quiz_id', $activeQuiz->id)
            ->where(function ($query) use ($activeQuiz) {
                $query->whereHas('school', function ($q) use ($activeQuiz) {
                    $q->where('category_id', $activeQuiz->category_id);
                })->orWhereNull('school_id');
            })
            ->orderByDesc('total_score')    
            ->orderBy('total_time_taken')
            ->limit(100)
            ->get();

        $mappedData = $leaderboard->map(function ($entry) use ($activeQuiz) {
            $isCompleted = $entry->levels_completed >= $activeQuiz->total_levels;
            
            return [
                'id' => $entry->id,
                'user' => $entry->user,
                'school' => $entry->school,
                'total_score' => $entry->total_score,
                'levels_completed' => $entry->levels_completed,
                'status' => $isCompleted ? 'Completed' : 'Active',
                'progress_text' => $isCompleted ? 'Finished' : 'Stage ' . ($entry->levels_completed + 1) . '/' . $activeQuiz->total_levels,
                'date' => $entry->updated_at->format('M d, Y'),
            ];
        });

        return response()->json(['status' => 'success', 'data' => $mappedData], 200);
    }


    public function school($category_slug, Request $request)
    {
        $user = auth('ws_api')->user();
        $activeQuiz = $this->getActiveQuiz($category_slug);

        if (!$activeQuiz) {
            return response()->json(['status' => 'success', 'data' => []], 200);
        }

        $leaderboard = WsLeaderboard::with(['user:id,name,grade'])
            ->where('school_id', $user->school_id)
            ->where('quiz_id', $activeQuiz->id)
            ->orderByDesc('total_score')
            ->orderBy('total_time_taken')
            ->limit(100)
            ->get();

        $mappedData = $leaderboard->map(function ($entry) use ($activeQuiz) {
            $isCompleted = $entry->levels_completed >= $activeQuiz->total_levels;
            
            return [
                'id' => $entry->id,
                'user' => $entry->user,
                'school' => $entry->school,
                'total_score' => $entry->total_score,
                'levels_completed' => $entry->levels_completed,
                'status' => $isCompleted ? 'Completed' : 'Active',
                'progress_text' => $isCompleted ? 'Finished' : 'Stage ' . ($entry->levels_completed + 1) . '/' . $activeQuiz->total_levels,
                'date' => $entry->updated_at->format('M d, Y'),
            ];
        });
        return response()->json(['status' => 'success', 'data' => $mappedData], 200);

    }
    
    public function me($category_slug, Request $request)
    {
        $user = auth('ws_api')->user();
        $activeQuiz = $this->getActiveQuiz($category_slug);

        if (!$activeQuiz) {
            return response()->json([
                'status' => 'success', 
                'data' => ['total_score' => 0, 'global_rank' => '-']
            ], 200);
        }
        
        $myRank = WsLeaderboard::where('user_id', $user->id)
            ->where('quiz_id', $activeQuiz->id)
            ->first();
        
        $globalRankPosition = WsLeaderboard::where('quiz_id', $activeQuiz->id)
            ->where('total_score', '>', $myRank ? $myRank->total_score : 0)
            ->count() + 1;

        return response()->json([
            'status' => 'success', 
            'data' => [
                'total_score' => $myRank ? $myRank->total_score : 0,
                'global_rank' => $globalRankPosition
            ]
        ], 200);
    }

    // public function level($category_slug, WsLevel $level)
    // {
    //     $level->load('quiz.category');
    //     if ($level->quiz->category->slug !== $category_slug || !$level->quiz->is_active) {
    //         return response()->json(['status' => 'error', 'message' => 'Invalid category or inactive campaign.'], 403);
    //     }

    //     $leaderboard = WsLevelProgress::with(['user:id,name,grade,school_id', 'user.school:id,school_name'])
    //         ->where('level_id', $level->id)
    //         ->whereNotNull('time_taken')
    //         ->orderByDesc('score_achieved')
    //         ->orderBy('time_taken')
    //         ->limit(100)
    //         ->get();

    //     $mappedData = $leaderboard->map(function ($progress) {
    //         return [
    //             'id' => $progress->id,
    //             'user' => $progress->user,
    //             'school' => $progress->user->school,
    //             'total_score' => $progress->score_achieved, 
    //             'status' => 'Completed',
    //             'progress_text' => 'Stage Cleared',
    //             'date' => $progress->completed_at ? \Carbon\Carbon::parse($progress->completed_at)->format('M d, Y') : '-',
    //         ];
    //     });

    //     return response()->json(['status' => 'success', 'data' => $mappedData], 200);
    // }
    
    
     public function level($category_slug, WsLevel $level)
    {
        $level->load('quiz.category');
        if ($level->quiz->category->slug !== $category_slug || !$level->quiz->is_active) {
            return response()->json(['status' => 'error', 'message' => 'Invalid category or inactive campaign.'], 403);
        }

        $categoryId = $level->quiz->category_id;

        $leaderboard = WsLevelProgress::with(['user:id,name,grade,school_id', 'user.school:id,school_name'])
            ->where('level_id', $level->id)
            ->whereNotNull('time_taken')
            ->whereHas('user', function ($query) use ($categoryId) {
                $query->whereHas('school', function ($q) use ($categoryId) {
                    $q->where('category_id', $categoryId);
                })->orWhereNull('school_id'); 
            })
            ->orderByDesc('score_achieved')
            ->orderBy('time_taken')
            ->limit(100)
            ->get();

        $mappedData = $leaderboard->map(function ($progress) {
            return [
                'id' => $progress->id,
                'user' => $progress->user,
                'school' => $progress->user->school,
                'total_score' => $progress->score_achieved, 
                'status' => 'Completed',
                'progress_text' => 'Stage Cleared',
                'date' => $progress->completed_at 
                ? \Carbon\Carbon::parse($progress->completed_at)->format('M d, Y') 
                : $progress->updated_at->format('M d, Y'),
            ];
        });

        return response()->json(['status' => 'success', 'data' => $mappedData], 200);
    }
}