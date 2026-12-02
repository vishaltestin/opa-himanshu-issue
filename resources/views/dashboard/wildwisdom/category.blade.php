@extends('dashboard/layouts.master')
@section('content')

<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">

<section class="content-header">
    <h1>Platform Categories <small>Manage Frontend Platforms</small></h1>
    <ol class="breadcrumb">
        <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
        <li class="active">Categories</li>
    </ol>
</section>

<section class="content">
    <div class="box box-primary">
        <div class="box-header with-border">
            <h3 class="box-title">Active Platforms</h3>
            <div class="box-tools pull-right">
                <a href="{{ route('Wildwisdom.Category.Create') }}" class="btn btn-success btn-sm"> 
                    <i class="fa fa-plus"></i> New Category
                </a>
            </div>
        </div>

        <div class="box-body table-responsive">
            @if(session('success')) <div class="alert alert-success">{{ session('success') }}</div> @endif

            <table id="categoryTable" class="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Platform Name</th>
                        <th>API Slug</th>
                        <th class="text-center">Assigned Quizzes</th>
                        <th class="text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($categories ?? [] as $category)
                    <tr>
                        <td>#{{ $category->id }}</td>
                        <td><strong>{{ $category->name }}</strong></td>
                        <td><span class="label label-default">{{ $category->slug }}</span></td>
                        <td class="text-center"><span class="badge bg-blue">{{ $category->quizzes_count }}</span></td>
                        <td class="text-right">
                            <a href="{{ route('Wildwisdom.Category.Edit', $category->id) }}" class="btn btn-primary btn-xs"><i class="fa fa-pencil"></i></a>
                            <a href="{{ route('Wildwisdom.Category.Destroy', $category->id) }}" class="btn btn-danger btn-xs" onclick="return confirm('WARNING: Deleting this will permanently delete ALL quizzes inside it. Proceed?');"><i class="fa fa-trash-o"></i></a>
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
<script> $(function () { $('#categoryTable').DataTable(); }); </script>
@endsection