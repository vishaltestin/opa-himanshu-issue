<?php

namespace App\Http\Controllers\Wildwisdom\Admin;

use App\Http\Controllers\Controller;
use App\Models\WsLeaderboard;
use App\Models\School; 
use App\Models\WsQuiz;
use Illuminate\Http\Request;

class LeaderboardController extends Controller
{
    public function index(Request $request)
    {
        $schools = School::orderBy('school_name')->get();
        $quizzes = WsQuiz::with('category')->orderBy('created_at', 'desc')->get();

        $selectedQuizId = $request->query('quiz_id');
        if (!$selectedQuizId) {
            $activeQuiz = WsQuiz::where('is_active', true)->first();
            $selectedQuizId = $activeQuiz ? $activeQuiz->id : null;
        }

        $query = WsLeaderboard::with(['user', 'school', 'quiz'])
            ->orderByDesc('total_score')
            ->orderBy('total_time_taken');

        if ($selectedQuizId) {
            $query->where('quiz_id', $selectedQuizId);
        }

        if ($request->filled('school_id')) {
            $query->where('school_id', $request->school_id);
        }

        $leaderboard = $query->get();

        if ($request->has('export')) {
            return $this->exportCsv($leaderboard);
        }

        return view('dashboard.wildwisdom.leaderboard', compact('leaderboard', 'schools', 'quizzes', 'selectedQuizId'));
    }

    private function exportCsv($leaderboard)
    {
        $fileName = 'wildwisdom_leaderboard_' . date('Y-m-d') . '.csv';
        
        $headers = [
            "Content-type"        => "text/csv",
            "Content-Disposition" => "attachment; filename=$fileName",
            "Pragma"              => "no-cache",
            "Cache-Control"       => "must-revalidate, post-check=0, pre-check=0",
            "Expires"             => "0"
        ];

        $columns = ['Rank', 'Player Name', 'Email', 'School', 'Grade', 'Campaign', 'Stages Completed', 'Total Score'];

        $callback = function() use ($leaderboard, $columns) {
            $file = fopen('php://output', 'w');
            fputcsv($file, $columns);

            foreach ($leaderboard as $index => $row) {
                fputcsv($file, [
                    $index + 1,
                    $row->user->name ?? 'Unknown',
                    $row->user->email ?? '',
                    $row->school ? $row->school->school_name : 'Independent',
                    $row->user->grade ?? 'N/A',
                    $row->quiz ? $row->quiz->title : 'Unknown',
                    $row->levels_completed ?? 0,
                    $row->total_score
                ]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}