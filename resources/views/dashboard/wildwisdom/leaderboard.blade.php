@extends('dashboard/layouts.master')
@section('content')

<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">

<section class="content-header">
    <h1>Global Leaderboard <small>Player Rankings</small></h1>
    <ol class="breadcrumb">
        <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
        <li>WildWisdom</li>
        <li class="active">Leaderboard</li>
    </ol>
</section>

<section class="content">
    <div class="box box-success">
        <div class="box-header with-border">
            <h3 class="box-title"><i class="fa fa-trophy text-yellow"></i> Arena Champions</h3>
        </div>

        <div class="box-body">
            <form action="{{ route('Wildwisdom.Leaderboard') }}" method="GET"
                style="margin-bottom: 20px; background: #f9fafc; padding: 15px; border-radius: 4px; border: 1px solid #f4f4f4;">
                <div class="row">
                    <div class="col-md-4">
                        <label>Filter by Campaign (Module)</label>
                        <select name="quiz_id" class="form-control">
                            <option value="">-- All Campaigns (Mixed Data) --</option>
                            @foreach($quizzes as $quiz)
                            <option value="{{ $quiz->id }}" {{ $selectedQuizId == $quiz->id ? 'selected' : '' }}>
                                {{ $quiz->category ? $quiz->category->name . ' - ' : '' }}{{ $quiz->title }} 
                                {{ $quiz->is_active ? '(ACTIVE)' : '' }}
                            </option>
                            @endforeach
                        </select>
                    </div>

                    <div class="col-md-4">
                        <label>Filter by School</label>
                        <select name="school_id" class="form-control">
                            <option value="">-- All Schools --</option>
                            @foreach($schools as $school)
                            <option value="{{ $school->id }}"
                                {{ request('school_id') == $school->id ? 'selected' : '' }}>
                                {{ $school->school_name }}
                            </option>
                            @endforeach
                        </select>
                    </div>

                    <div class="col-md-4" style="padding-top: 25px;">
                        <button type="submit" class="btn btn-primary"><i class="fa fa-filter"></i> Apply Filters</button>
                        
                        <a href="{{ route('Wildwisdom.Leaderboard') }}" class="btn btn-default">Clear</a>

                        <button type="submit" name="export" value="1" class="btn btn-success pull-right">
                            <i class="fa fa-file-excel-o"></i> Export CSV
                        </button>
                    </div>
                </div>
            </form>
            
            <div class="table-responsive">
                <table id="leaderboardTable" class="table table-bordered table-striped table-hover">
                    <thead>
                        <tr>
                            <th class="text-center" style="width: 80px;">Rank</th>
                            <th>Player Name</th>
                            <th>School Identity</th>
                            <th>Cohort</th>
                            <th class="text-center">Campaign</th>
                            <th class="text-center">Progress</th>
                            <th class="text-right">Total Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($leaderboard ?? [] as $entry)
                        <tr>
                            <td class="text-center" style="font-size: 16px; font-weight: bold;">
                                @if($loop->iteration == 1)
                                <i class="fa fa-trophy" style="color: #FFD700; font-size: 20px;"></i> 1
                                @elseif($loop->iteration == 2)
                                <i class="fa fa-trophy" style="color: #C0C0C0; font-size: 18px;"></i> 2
                                @elseif($loop->iteration == 3)
                                <i class="fa fa-trophy" style="color: #CD7F32; font-size: 18px;"></i> 3
                                @else
                                <span class="text-muted">{{ $loop->iteration }}</span>
                                @endif
                            </td>
                            <td>
                                <strong>{{ $entry->user->name ?? 'Unknown User' }}</strong><br>
                                <small class="text-muted">{{ $entry->user->email ?? '' }}</small>
                            </td>
                            <td>
                                @if($entry->school)
                                <i class="fa fa-institution text-muted"></i> {{ $entry->school->school_name }}
                                @else
                                <span class="text-muted"><em>Independent</em></span>
                                @endif
                            </td>
                            <td>
                                <span class="label label-default">Grade {{ $entry->user->grade ?? 'N/A' }}</span>
                            </td>
                            <td class="text-center">
                                <small class="text-muted">{{ $entry->quiz ? $entry->quiz->title : 'Unknown' }}</small>
                            </td>
                            <td class="text-center">
                                @if($entry->quiz && $entry->levels_completed >= $entry->quiz->total_levels)
                                    <span class="label label-success"><i class="fa fa-check-circle"></i> Finished</span>
                                @else
                                    <span class="label label-info">Stage {{ ($entry->levels_completed ?? 0) + 1 }}</span>
                                @endif
                            </td>
                            <td class="text-right">
                                <span class="text-success" style="font-size: 16px; font-weight: 900;">
                                    {{ number_format($entry->total_score) }} PTS
                                </span>
                            </td>
                        </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</section>
@endsection

@section('javascript')
<script src="{{ env('APP_URL') }}/bower_components/datatables.net/js/jquery.dataTables.min.js"></script>
<script src="{{ env('APP_URL') }}/bower_components/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
<script>
$(function() {
    $('#leaderboardTable').DataTable({
        "order": [],
        "pageLength": 25
    });
});
</script>
@endsection