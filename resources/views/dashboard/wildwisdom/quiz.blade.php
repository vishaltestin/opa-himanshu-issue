@extends('dashboard/layouts.master')
@section('content')

<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">

<section class="content-header">
    <h1>Curriculum Modules</h1>
    <ol class="breadcrumb">
        <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
        <li class="active">Quizzes</li>
    </ol>
</section>

<section class="content">
    @include('dashboard.wildwisdom.partials.category-filter')
    <div class="box box-default">
        <div class="box-header with-border">
            <h3 class="box-title">Active Quiz Registry</h3>
            <div class="box-tools pull-right">
                <a href="{{ route('Wildwisdom.Quiz.Create') }}" class="btn btn-success btn-sm">
                    <i class="fa fa-plus"></i> Create Module
                </a>
            </div>
        </div>

        <div class="box-body table-responsive">
            @if(session('success')) <div class="alert alert-success">{{ session('success') }}</div> @endif
            @if(session('error')) <div class="alert alert-danger">{{ session('error') }}</div> @endif

            <table id="quizTable" class="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Architecture</th>
                        <th class="text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($quizzes ?? [] as $quiz)
                    <tr>
                        <td>#{{ str_pad($quiz->id, 3, '0', STR_PAD_LEFT) }}</td>
                       <td>
    <strong style="font-size: 16px;">{{ $quiz->title }}</strong><br>
    
    @if($quiz->category)
        <span class="label label-primary" style="margin-top: 5px; display: inline-block;">
            <i class="fa fa-globe"></i> {{ $quiz->category->name }}
        </span>
    @else
        <span class="label label-default" style="margin-top: 5px; display: inline-block;">Unassigned</span>
    @endif

    @if($quiz->is_active)
        <span class="label label-success" style="margin-top: 5px; margin-left: 5px; display: inline-block;">
            <i class="fa fa-check-circle"></i> Active Campaign
        </span>
    @endif
</td>
                        <td>{{ Str::limit($quiz->description, 50) }}</td>
                        <td>
                            <span
                                class="label {{ $quiz->levels_count == $quiz->total_levels ? 'label-success' : 'label-warning' }}">
                                {{ $quiz->levels_count }} / {{ $quiz->total_levels }} Levels
                            </span>
                        </td>
                        <td class="text-right">
                            <a href="{{ route('Wildwisdom.Quiz.Manage', $quiz->id) }}" class="btn btn-info btn-xs"
                                title="Manage Content"><i class="fa fa-cogs"></i> Manage</a>
                            <a href="{{ route('Wildwisdom.Quiz.Edit', $quiz->id) }}" class="btn btn-primary btn-xs"
                                title="Edit"><i class="fa fa-pencil"></i></a>
                            <a href="{{ route('Wildwisdom.Quiz.Destroy', $quiz->id) }}" class="btn btn-danger btn-xs"
                                title="Delete" onclick="return confirm('Permanently delete this module?');"><i
                                    class="fa fa-trash-o"></i></a>
                        </td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>
</section>
@endsection

@section('javascript')
<script src="{{ env('APP_URL') }}/bower_components/datatables.net/js/jquery.dataTables.min.js"></script>
<script src="{{ env('APP_URL') }}/bower_components/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
<script>
$(function() {
    $('#quizTable').DataTable();
});
</script>
@endsection