@extends('dashboard/layouts.master')
@section('content')

<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">

<section class="content-header">
    <h1>Institutional Directory <small>Registered Schools</small></h1>
    <ol class="breadcrumb">
        <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
        <li class="active">Schools</li>
    </ol>
</section>

<section class="content">
    @include('dashboard.wildwisdom.partials.category-filter')
    <div class="box box-primary">
        <div class="box-header with-border">
            <h3 class="box-title">Master Registry</h3>
        </div>
        <div class="box-body table-responsive">
            <table id="schoolsTable" class="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>School Specification</th>
                        <th>Location</th>
                        <th>Access Key</th>
                        <th class="text-center">Faculty</th>
                        <th class="text-center">Learners</th>
                        <th class="text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($schools ?? [] as $school)
                    <tr>
                        <td>
                            <strong>{{ $school->school_name }}</strong><br>
                            <small class="text-muted">Principal: {{ $school->principal_name }}</small><br>

                            @if($school->category)
                            <span class="label label-info" style="margin-top: 5px; display: inline-block;">
                                {{ $school->category->name }}
                            </span>
                            @else
                            <span class="label label-default"
                                style="margin-top: 5px; display: inline-block;">Unassigned</span>
                            @endif
                        </td>
                        <td><i class="fa fa-map-marker text-muted"></i> {{ $school->school_city }},
                            {{ $school->school_state }}</td>
                        <td><span class="label label-default"
                                style="font-family: monospace; font-size: 14px;">{{ $school->unique_code }}</span></td>
                        <td class="text-center"><strong>{{ $school->users->where('role', 'teacher')->count() }}</strong>
                        </td>
                        <td class="text-center"><strong>{{ $school->users->where('role', 'student')->count() }}</strong>
                        </td>
                        <td class="text-right">
                            <a href="{{ route('Wildwisdom.School.View', $school->id) }}" class="btn btn-default btn-sm">
                                <i class="fa fa-eye"></i> Inspect
                            </a>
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
    $('#schoolsTable').DataTable();
});
</script>
@endsection