@extends('dashboard/layouts.master')
@section('content')

<section class="content-header">
    <h1>Content Architect <small>{{ $quiz->title ?? 'Module Name' }}</small></h1>
    <ol class="breadcrumb">
        <li><a href="{{ route('Wildwisdom.Quiz.ListView') }}"><i class="fa fa-book"></i> Quizzes</a></li>
        <li class="active">Manage</li>
    </ol>
</section>

<section class="content">
    @if(session('success')) <div class="alert alert-success">{{ session('success') }}</div> @endif
    @if(session('error')) <div class="alert alert-danger">{{ session('error') }}</div> @endif

    <div class="row">
        <div class="col-md-4">
            <div class="box box-solid">
                <div class="box-header with-border">
                    <h3 class="box-title">Curriculum Levels</h3>
                    <div class="box-tools">
                        <button type="button" class="btn btn-success btn-xs" data-toggle="modal"
                            data-target="#addLevelModal">
                            <i class="fa fa-plus"></i> Add Level
                        </button>
                    </div>
                </div>
                <div class="box-body no-padding">
                    <ul class="nav nav-pills nav-stacked">
                        @forelse($quiz->levels ?? [] as $level)
                        <li
                            class="{{ (request('level_id') == $level->id || ($loop->first && !request('level_id'))) ? 'active' : '' }}">
                            <a href="?level_id={{ $level->id }}">
                                <span class="text-uppercase text-muted" style="font-size: 10px;">Level
                                    {{ $level->level_number }}</span><br>
                                <strong>{{ $level->title }}</strong>
                                @if((request('level_id') == $level->id || ($loop->first && !request('level_id'))))
                                <i class="fa fa-chevron-right pull-right" style="margin-top: -15px;"></i>
                                @endif
                            </a>
                        </li>
                        @empty
                        <li class="text-center" style="padding: 20px;"><i class="fa fa-layers text-muted"></i> No levels
                            built</li>
                        @endforelse
                    </ul>
                </div>
            </div>
        </div>

        <div class="col-md-8">
            @php
            $activeLevel = null;
            if(isset($quiz) && $quiz->levels->count() > 0) {
            $activeLevel = request('level_id') ? $quiz->levels->where('id', request('level_id'))->first() :
            $quiz->levels->first();
            }
            @endphp

            @if($activeLevel)
            <div class="box box-primary">
                <div class="box-header with-border">
                    <h3 class="box-title">
                        <span class="label label-primary">Lvl-{{ $activeLevel->level_number }}</span>
                        {{ $activeLevel->title }}
                    </h3>
                    <div class="box-tools pull-right">
                        <button type="button" class="btn btn-warning btn-sm" data-toggle="modal" style="margin-left: 10px;"
                            data-target="#editLevelModal">
                            <i class="fa fa-pencil"></i> Edit Level
                        </button>
                        <a href="{{ route('Wildwisdom.Level.Destroy', $activeLevel->id) }}"
                            class="btn btn-danger btn-sm" style="margin-left: 10px;"
                            onclick="return confirm('WARNING: This will permanently delete this Level AND all questions/images inside it! Are you sure?');">
                            <i class="fa fa-trash"></i> Delete Level
                        </a>
                        <button type="button" class="btn btn-primary btn-sm" data-toggle="modal"
                            data-target="#addQuestionModal" style="margin-left: 10px;">
                            <i class="fa fa-plus"></i> Add Question
                        </button>
                    </div>
                </div>
                <div class="box-body">
                    @forelse($activeLevel->questions ?? [] as $index => $q)
                    <div class="well well-sm bg-white" style="border-left: 3px solid #3c8dbc;">
                        <div class="row">
                            <div class="col-md-8">
                                <span class="label label-default">Q-{{ $index + 1 }}</span>
                                <span class="label label-info">{{ str_replace('_', ' ', $q->type) }}</span>
                                <a href="{{ route('Wildwisdom.Question.Destroy', $q->id) }}"
                                    class="btn btn-xs btn-danger pull-right" style="margin-left: 15px;"
                                    onclick="return confirm('Are you sure you want to delete this question? This will also remove associated images.');">
                                    <i class="fa fa-trash"></i> Delete
                                </a>
                                <span class="text-success pull-right"><strong>{{ $q->points }} PTS</strong></span>
                                <h4 style="margin-top: 10px;">{{ $q->content }}</h4>
                                @if($q->image_url)
                                <img src="{{ asset($q->image_url) }}"
                                    style="max-height: 100px; border: 1px solid #ddd; padding: 3px; margin-top:10px;">
                                @endif
                            </div>
                            <div class="col-md-4">
                                <strong>Answer Key</strong>
                                <ul class="list-unstyled" style="margin-top: 5px;">
                                    @foreach($q->options ?? [] as $optIdx => $opt)
                                    <li
                                        style="padding: 5px; border-radius: 4px; margin-bottom: 3px; {{ $opt->is_correct ? 'background: #dff0d8; border: 1px solid #d6e9c6;' : 'background: #f9f9f9; border: 1px solid #eee;' }}">
                                        <strong>{{ ['A','B','C','D'][$optIdx] }}:</strong>
                                        @if($q->type == 'text_image')
                                        <img src="{{ asset($opt->content) }}" style="height: 30px;">
                                        @else
                                        {{ Str::limit($opt->content, 30) }}
                                        @endif
                                        @if($opt->is_correct) <i class="fa fa-check-circle text-success pull-right"
                                            style="margin-top: 3px;"></i> @endif
                                    </li>
                                    @endforeach
                                </ul>
                            </div>
                        </div>
                    </div>
                    @empty
                    <div class="text-center text-muted" style="padding: 40px;">
                        <i class="fa fa-file-text-o fa-2x"></i>
                        <p>No questions added to this level yet.</p>
                    </div>
                    @endforelse
                </div>
            </div>

            <div class="modal fade" id="addQuestionModal" tabindex="-1" role="dialog">
                <div class="modal-dialog modal-lg" role="document">
                    <form action="{{ url('admin-dashboard/wildwisdom/levels/'.$activeLevel->id.'/questions/store') }}"
                        method="POST" enctype="multipart/form-data">
                        {{ csrf_field() }}
                        <div class="modal-content">
                            <div class="modal-header">
                                <button type="button" class="close" data-dismiss="modal">&times;</button>
                                <h4 class="modal-title">Add Question to Level {{ $activeLevel->level_number }}</h4>
                            </div>
                            <div class="modal-body">
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <label>Question Type</label>
                                            <select name="type" class="form-control" required>
                                                <option value="text">Standard Text</option>
                                                <option value="text_image">Text + Image Options</option>
                                                <option value="image_text">Image + Text Options</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <label>Points</label>
                                            <input type="number" name="points" class="form-control" value="10" required>
                                        </div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Question Prompt</label>
                                    <textarea name="content" class="form-control" rows="2" required></textarea>
                                </div>
                                <div class="form-group">
                                    <label>Question Reference Image (Optional)</label>
                                    <input type="file" name="image" class="form-control">
                                </div>
                                <hr>
                                <p><strong>Answer Options</strong> (Mark the correct answer using the radio buttons)</p>
                                @foreach(['A','B','C','D'] as $idx => $letter)
                                <div class="input-group" style="margin-bottom: 10px;">
                                    <span class="input-group-addon">
                                        <input type="radio" name="correct_option" value="{{ $idx }}"
                                            {{ $idx == 0 ? 'checked' : '' }}> {{ $letter }}
                                    </span>
                                    <input type="text" name="options[{{ $idx }}][content]" class="form-control"
                                        placeholder="Text option here...">
                                    <span class="input-group-addon" style="background: #eee;">OR File:</span>
                                    <input type="file" name="options[{{ $idx }}][image_file]" class="form-control">
                                </div>
                                @endforeach
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                                <button type="submit" class="btn btn-primary">Save Question</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            @else
            <div class="text-center text-muted" style="padding: 100px 0;">
                <i class="fa fa-hand-o-left fa-3x"></i>
                <h4>Select or Create a level to manage questions</h4>
            </div>
            @endif
        </div>
    </div>

    <div class="modal fade" id="addLevelModal" tabindex="-1" role="dialog">
        <div class="modal-dialog" role="document">
            <form action="{{ route('Wildwisdom.Level.Store', $quiz->id ?? 0) }}" method="POST">
                {{ csrf_field() }}
                <div class="modal-content">
                    <div class="modal-header">
                        <button type="button" class="close" data-dismiss="modal">&times;</button>
                        <h4 class="modal-title">Create Level</h4>
                    </div>
                    <div class="modal-body">
                        <div class="form-group">
                            <label>Level Number</label>
                            <input type="number" name="level_number" class="form-control"
                                value="{{ ($quiz->levels->count() ?? 0) + 1 }}" required>
                        </div>
                        <div class="form-group">
                            <label>Level Title</label>
                            <input type="text" name="title" class="form-control" placeholder="e.g., Foundations"
                                required>
                        </div>
                        <div class="form-group">
                            <label>Time Limit (Minutes)</label>
                            <input type="number" name="time_limit" class="form-control"
                                placeholder="Leave empty for no limit">
                        </div>
                        <div class="form-group">
                            <label><i class="fa fa-calendar"></i> Unlock Schedule (Release Date)</label>
                            <input type="datetime-local" name="release_date" class="form-control">
                            <p class="help-block" style="font-size: 11px;">Leave blank for immediate access.</p>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                        <button type="submit" class="btn btn-success">Save Level</button>
                    </div>
                </div>
            </form>
        </div>
    </div>


    @if($activeLevel)
    <div class="modal fade" id="editLevelModal" tabindex="-1" role="dialog">
        <div class="modal-dialog" role="document">
            <form action="{{ route('Wildwisdom.Level.Update', $activeLevel->id) }}" method="POST">
                {{ csrf_field() }}
                <div class="modal-content">
                    <div class="modal-header">
                        <button type="button" class="close" data-dismiss="modal">&times;</button>
                        <h4 class="modal-title">Edit Level {{ $activeLevel->level_number }}</h4>
                    </div>
                    <div class="modal-body">
                        <div class="form-group">
                            <label>Level Number</label>
                            <input type="number" name="level_number" class="form-control" value="{{ $activeLevel->level_number }}" required>
                        </div>
                        <div class="form-group">
                            <label>Level Title</label>
                            <input type="text" name="title" class="form-control" value="{{ $activeLevel->title }}" required>
                        </div>
                        <div class="form-group">
                            <label>Time Limit (Minutes)</label>
                            <input type="number" name="time_limit" class="form-control" value="{{ $activeLevel->time_limit }}" placeholder="Leave empty for no limit">
                        </div>
                        <div class="form-group">
                            <label><i class="fa fa-calendar"></i> Unlock Schedule (Release Date)</label>
                            <input type="datetime-local" name="release_date" class="form-control" 
                                value="{{ $activeLevel->release_date ? \Carbon\Carbon::parse($activeLevel->release_date)->format('Y-m-d\TH:i') : '' }}">
                            <p class="help-block" style="font-size: 11px;">Leave blank for immediate access.</p>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                        <button type="submit" class="btn btn-warning">Update Level</button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    @endif
</section>
@endsection