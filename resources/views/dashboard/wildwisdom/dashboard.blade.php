@extends('dashboard/layouts.master')
@section('content')

<section class="content-header">
    <h1>WildWisdom Overview <small>Platform Statistics</small></h1>
    <ol class="breadcrumb">
        <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
        <li class="active">WildWisdom</li>
    </ol>
</section>

<section class="content">
    @include('dashboard.wildwisdom.partials.category-filter')
    <div class="row">
        <div class="col-lg-4 col-xs-6">
            <div class="small-box bg-aqua">
                <div class="inner">
                    <h3>{{ $stats['total_quizzes'] ?? 0 }}</h3>
                    <p>Learning Modules</p>
                </div>
                <div class="icon"><i class="fa fa-book"></i></div>
                <a href="{{ route('Wildwisdom.Quiz.ListView') }}" class="small-box-footer">Manage Modules <i class="fa fa-arrow-circle-right"></i></a>
            </div>
        </div>

        <div class="col-lg-4 col-xs-6">
            <div class="small-box bg-green">
                <div class="inner">
                    <h3>{{ $stats['active_schools'] ?? 0 }}</h3>
                    <p>Institutional Partners</p>
                </div>
                <div class="icon"><i class="fa fa-institution"></i></div>
                <a href="{{ route('Wildwisdom.School.ListView') }}" class="small-box-footer">View Directory <i class="fa fa-arrow-circle-right"></i></a>
            </div>
        </div>

        <div class="col-lg-4 col-xs-6">
            <div class="small-box bg-yellow">
                <div class="inner">
                    <h3>{{ number_format($stats['registered_students'] ?? 0) }}</h3>
                    <p>Verified Students</p>
                </div>
                <div class="icon"><i class="fa fa-users"></i></div>
                <a href="#" class="small-box-footer">More info <i class="fa fa-arrow-circle-right"></i></a>
            </div>
        </div>
    </div>
</section>
@endsection