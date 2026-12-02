@extends('dashboard/layouts.master')
@section('content')

<section class="content-header">
    <h1>Entity Profiler <small>Granular Inspection</small></h1>
    <ol class="breadcrumb">
        <li><a href="{{ route('Wildwisdom.School.ListView') }}"><i class="fa fa-institution"></i> Schools</a></li>
        <li class="active">Profiler</li>
    </ol>
</section>

<section class="content">
    <div class="box box-solid">
        <div class="box-body">
            <div class="row">
                <div class="col-md-8">
                    <p class="text-muted text-uppercase" style="letter-spacing: 2px; font-size: 11px;">Entity ID: SCH-{{ str_pad($school->id ?? 0, 3, '0', STR_PAD_LEFT) }}</p>
                    <h2 style="margin-top: 0;"><strong>{{ $school->school_name ?? 'School Name' }}</strong></h2>
                    <ul class="list-inline text-muted">
                        <li><i class="fa fa-map-marker"></i> {{ $school->school_city ?? '' }}, {{ $school->school_state ?? '' }}</li>
                        <li>|</li>
                        <li><i class="fa fa-user"></i> Principal: {{ $school->principal_name ?? '' }}</li>
                        <li>|</li>
                        <li><i class="fa fa-envelope"></i> {{ $school->principal_email ?? '' }}</li>
                    </ul>
                </div>
                <div class="col-md-4 text-right">
                    <div class="well well-sm bg-gray">
                        <p class="text-muted text-uppercase" style="margin: 0; font-size: 11px;">Master Access Key</p>
                        <h3 style="margin: 5px 0; font-family: monospace; font-weight: bold;">{{ $school->unique_code ?? 'XXXXXX' }}</h3>
                        <small class="text-success"><i class="fa fa-shield"></i> Encryption Active</small>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="row">
        <div class="col-md-6">
            <div class="box box-primary">
                <div class="box-header with-border"><h3 class="box-title">Faculty Roster</h3></div>
                <div class="box-body table-responsive no-padding">
                    <table class="table table-hover">
                        <tr><th>Name</th><th>Contact</th></tr>
                        @foreach(($school->users ?? [])->where('role', 'teacher') as $teacher)
                        <tr>
                            <td><strong>{{ $teacher->name }}</strong><br><small class="text-muted">Joined: {{ $teacher->created_at->format('M d, Y') }}</small></td>
                            <td><i class="fa fa-envelope text-muted"></i> {{ $teacher->email }}<br><i class="fa fa-phone text-muted"></i> {{ $teacher->phone_number ?? 'N/A' }}</td>
                        </tr>
                        @endforeach
                    </table>
                </div>
            </div>
        </div>
        <div class="col-md-6">
            <div class="box box-success">
                <div class="box-header with-border"><h3 class="box-title">Student Census</h3></div>
                <div class="box-body table-responsive no-padding">
                    <table class="table table-hover">
                        <tr><th>Learner</th><th>Cohort</th></tr>
                        @foreach(($school->users ?? [])->where('role', 'student') as $student)
                        <tr>
                            <td><strong>{{ $student->name }}</strong><br><small class="text-muted">{{ $student->email }}</small></td>
                            <td><span class="label label-default">Grade {{ $student->grade ?? 'N/A' }}</span></td>
                        </tr>
                        @endforeach
                    </table>
                </div>
            </div>
        </div>
    </div>
</section>
@endsection