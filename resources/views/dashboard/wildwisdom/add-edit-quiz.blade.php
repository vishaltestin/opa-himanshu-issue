@extends('dashboard/layouts.master')
@section('content')

<section class="content-header">
    <h1>{{ isset($quiz) ? 'Edit Module' : 'New Module' }}</h1>
    <ol class="breadcrumb">
        <li><a href="{{ route('Wildwisdom.Quiz.ListView') }}"><i class="fa fa-book"></i> Quizzes</a></li>
        <li class="active">{{ isset($quiz) ? 'Edit' : 'Create' }}</li>
    </ol>
</section>

<section class="content">
    <div class="box box-primary">
        <div class="box-header with-border">
            <h3 class="box-title"><i class="fa fa-file-text-o"></i> Module Metadata</h3>
        </div>

        <form action="{{ isset($quiz) ? route('Wildwisdom.Quiz.Update', $quiz->id) : route('Wildwisdom.Quiz.Store') }}"
            method="POST">
            {{ csrf_field() }}
            @if(isset($quiz)) {{ method_field('PUT') }} @endif

            <div class="box-body">
                @if ($errors->any())
                <div class="alert alert-danger">
                    <ul style="margin-bottom: 0;">
                        @foreach ($errors->all() as $error) <li>{{ $error }}</li> @endforeach
                    </ul>
                </div>
                @endif

                <div class="form-group">
                    <label>Identification (Title)</label>
                    <input type="text" name="title" class="form-control"
                        placeholder="e.g., Biology: The Cellular Matrix" value="{{ old('title', $quiz->title ?? '') }}"
                        required>
                </div>

                <div class="form-group">
                    <label>Overview (Description)</label>
                    <textarea name="description" class="form-control" rows="4"
                        placeholder="Define the scope of this quiz..."
                        required>{{ old('description', $quiz->description ?? '') }}</textarea>
                </div>

                <div class="form-group">
                    <label>Architecture (Total Levels)</label>
                    <input type="number" name="total_levels" class="form-control" min="1" max="20"
                        value="{{ old('total_levels', $quiz->total_levels ?? 1) }}" required>
                    <p class="help-block text-info"><i class="fa fa-info-circle"></i> Setting the level count reserves
                        database records for future question assignment.</p>
                </div>
                <div class="form-group">
                    <label>Platform Category</label>
                    <select name="category_id" class="form-control" required>
                        <option value="">-- Select Platform --</option>
                        @foreach($categories as $category)
                        <option value="{{ $category->id }}"
                            {{ (old('category_id', $quiz->category_id ?? '') == $category->id) ? 'selected' : '' }}>
                            {{ $category->name }}
                        </option>
                        @endforeach
                    </select>
                </div>

                <div class="form-group">
                    <div class="checkbox">
                        <label>
                            <input type="hidden" name="is_active" value="0">
                            <input type="checkbox" name="is_active" value="1"
                                {{ old('is_active', $quiz->is_active ?? false) ? 'checked' : '' }}>
                            <strong>Set as Active Campaign</strong> <span class="text-danger">(Warning: This will
                                deactivate the current active campaign for this platform)</span>
                        </label>
                    </div>
                </div>
            </div>




            <div class="box-footer">
                <a href="{{ route('Wildwisdom.Quiz.ListView') }}" class="btn btn-default">Cancel</a>
                <button type="submit"
                    class="btn btn-primary pull-right">{{ isset($quiz) ? 'Update Module' : 'Create Module' }}</button>
            </div>
        </form>
    </div>
</section>
@endsection