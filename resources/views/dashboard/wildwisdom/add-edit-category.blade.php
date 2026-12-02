@extends('dashboard/layouts.master')
@section('content')

<section class="content-header">
    <h1>{{ isset($category) ? 'Edit Category' : 'New Category' }}</h1>
    <ol class="breadcrumb">
        <li><a href="{{ route('Wildwisdom.Category.ListView') }}"><i class="fa fa-folder"></i> Categories</a></li>
        <li class="active">{{ isset($category) ? 'Edit' : 'Create' }}</li>
    </ol>
</section>

<section class="content">
    <div class="box box-primary">
        <div class="box-header with-border">
            <h3 class="box-title"><i class="fa fa-folder-open"></i> Category Details</h3>
        </div>
        
        <form action="{{ isset($category) ? route('Wildwisdom.Category.Update', $category->id) : route('Wildwisdom.Category.Store') }}" method="POST">
            {{ csrf_field() }}
            @if(isset($category)) {{ method_field('POST') }} @endif

            <div class="box-body">
                @if ($errors->any())
                    <div class="alert alert-danger">
                        <ul style="margin-bottom: 0;">
                            @foreach ($errors->all() as $error) <li>{{ $error }}</li> @endforeach
                        </ul>
                    </div>
                @endif

                <div class="form-group">
                    <label>Platform Name</label>
                    <input type="text" name="name" class="form-control" placeholder="e.g., WildWisdom 2026" value="{{ old('name', $category->name ?? '') }}" required>
                </div>

                <div class="form-group">
                    <label>API Slug (Optional)</label>
                    <input type="text" name="slug" class="form-control" placeholder="Leave blank to auto-generate" value="{{ old('slug', $category->slug ?? '') }}">
                    <p class="help-block text-info"><i class="fa fa-info-circle"></i> This is the exact slug your frontend will use (e.g., <code>wildwisdom</code>). Do not change this if the frontend is already live.</p>
                </div>
            </div>

            <div class="box-footer">
                <a href="{{ route('Wildwisdom.Category.ListView') }}" class="btn btn-default">Cancel</a>
                <button type="submit" class="btn btn-primary pull-right">{{ isset($category) ? 'Update Category' : 'Create Category' }}</button>
            </div>
        </form>
    </div>
</section>
@endsection