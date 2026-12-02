@extends('dashboard/layouts.master')
@section('content')

<!-- daterange picker -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/bootstrap-daterangepicker/daterangepicker.css">
<!-- bootstrap datepicker -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css">
<!-- iCheck for checkboxes and radio inputs -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/plugins/iCheck/all.css">
<!-- Bootstrap Color Picker -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/bootstrap-colorpicker/dist/css/bootstrap-colorpicker.min.css">
<!-- Bootstrap time Picker -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/plugins/timepicker/bootstrap-timepicker.min.css">
<!-- Select2 -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/select2/dist/css/select2.min.css">

<!-- Theme style -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/dist/css/AdminLTE.min.css">
<!-- AdminLTE Skins. Choose a skin from the css/skins
       folder instead of downloading all of them to reduce the load. -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/dist/css/skins/_all-skins.min.css">



<!-- Latest compiled and minified CSS -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-select/1.13.1/css/bootstrap-select.min.css">

<!-- Latest compiled and minified JavaScript -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-select/1.13.1/js/bootstrap-select.min.js"></script>

<!-- (Optional) Latest compiled and minified JavaScript translation files -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-select/1.13.1/js/i18n/defaults-*.min.js"></script>


<section class="content-header">
  <h1>
    Resource
    <small>Management</small>
  </h1>
  <ol class="breadcrumb">
    <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
    <li><a href="{{ env('APP_URL') }}/admin-dashboard/resource">Resource Management</a></li>
    <li><a href="#">Resource Add / Edit</a></li>
  </ol>
</section>

<section class="content">

  <div class="box box-default">
    <div class="box-header with-border">
      <h3 class="box-title">Resource Add / Edit</h3>

      <div class="box-tools pull-right">

        <a href="{{ env('APP_URL') }}/admin-dashboard/resource" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

      </div>
    </div>
    @empty($articles)
    <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/resource/add/new" enctype="multipart/form-data">
      @endempty

      @isset($articles)
      <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/resource/edit/{{$articles->id}}" enctype="multipart/form-data">
        @endisset


        {{ csrf_field() }}
        <div class="box-body">
          <div class="row">
            <div class="col-md-6">

              <div class="form-group {{ $errors->has('title') ? ' has-error' : '' }}">
                <label>Title <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Title of the resource)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="title" type="text" class="form-control" name="title" value="{{ isset($articles->title) ? $articles->title : old('title') }}" required autofocus>
                </div>
                @if ($errors->has('title'))
                <span class="help-block"><strong>{{ $errors->first('title') }}</strong></span>
                @endif
              </div>

              <div class="form-group {{ $errors->has('sub_title') ? ' has-error' : '' }}">
                <label>Sub Title <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Typically the same as Title)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="sub_title" type="text" class="form-control" name="sub_title" value="{{ isset($articles->sub_title) ? $articles->sub_title : old('sub_title') }}" required>
                </div>
                @if ($errors->has('sub_title'))
                <span class="help-block"><strong>{{ $errors->first('sub_title') }}</strong></span>
                @endif
              </div>

              <div class="form-group">
                <label>Category <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Type/category of resource)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>
                  <select name="catid" id="catid" class="form-control" required>
                    <option value="">Select Category</option>
                    @foreach($acategorys as $parent)
                    <option value="{{$parent->id}}" @isset($articles->catid) @if($articles->catid==$parent->id){{ 'selected' }} @endif @endisset>{{$parent->title}}</option>
                    @if(count($parent->children))
                    @foreach ($parent->children as $submn)
                    <option value="{{$submn->id}}" @isset($articles->catid) @if($articles->catid==$submn->id){{ 'selected' }} @endif @endisset> &nbsp;&nbsp;++ {{$submn->title}}</option>
                    @if(count($submn->children))
                    @foreach ($submn->children as $sub2mn)
                    <option value="{{$sub2mn->id}}" @isset($articles->catid) @if($articles->catid==$sub2mn->id){{ 'selected' }} @endif @endisset> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub2mn->title}}</option>
                    @if(count($sub2mn->children))
                    @foreach ($submn->children as $sub3mn)
                    <option value="{{$sub3mn->id}}" @isset($articles->catid) @if($articles->catid==$sub3mn->id){{ 'selected' }} @endif @endisset> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub3mn->title}}</option>
                    @if(count($sub3mn->children))
                    @foreach ($submn->children as $sub4mn)
                    <option value="{{$sub4mn->id}}" @isset($articles->catid) @if($articles->catid==$sub4mn->id){{ 'selected' }} @endif @endisset> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub4mn->title}}</option>
                    @endforeach
                    @endif
                    @endforeach
                    @endif
                    @endforeach
                    @endif
                    @endforeach
                    @endif
                    @endforeach
                  </select>
                </div>
              </div>

              <div class="form-group {{ $errors->has('metakeyword') ? ' has-error' : '' }}">
                <label>Meta Keywords <small class="text-muted" style="font-weight:normal; margin-left:5px;">(SEO Optional - Auto-generates from Title if empty)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="metakeyword" type="text" class="form-control" name="metakeyword" value="{{ isset($articles->metakeyword) ? $articles->metakeyword : old('metakeyword') }}">
                </div>
              </div>

              <div class="form-group">
                <label>
                  Icon
                  <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Listing card thumbnail. Hover for sizes)</small>
                  <i class="fa fa-info-circle text-info"
                    style="cursor: pointer; margin-left: 3px;"
                    data-toggle="tooltip"
                    data-placement="right"
                    data-html="true"
                    title="<div style='text-align:left; font-size:12px;'>
                              <b>Recommended Sizes:</b><br>
                              • Interactives: 600 × 330 px<br>
                              • Stories: 660 × 975 px<br>
                              • Comics: 400 × 400 px<br>
                              • Nature Nuggets: 540 × 300 px<br>
                              • Biodiversity Maps: 400 × 400 px<br>
                              • Videos: 600 × 338 px<br>
                              • Podcasts: 400 × 400 px<br>
                              • Games: 400 × 600 px<br>
                              • Bio Explorer Kit: 360 × 520 px<br>
                              • Green Day Guides: 400 × 400 px<br>
                              • What's New: 600 × 354 px<br>
                              <b>Note:- Video can use youtube thumbnail by default if image not proved<br>
                            </div>">
                  </i>
                </label>
                <div class="input-group">
                  <span class="input-group-btn"><a data-input="imgdata" data-preview="holder" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                  <input id="imgdata" value="{{(isset($articles->img))?$articles->img:''}}" class="form-control" type="text" name="img">
                </div>
                <img id="holder" style="margin-top:15px;max-height:100px;">
              </div>

              <div class="form-group">
                <label>Order <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Optional - List ordering. Leave empty for default)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-sort-numeric-asc"></i></span>
                  <input id="ordering" type="number" class="form-control" name="ordering" value="{{ isset($articles->ordering) ? $articles->ordering : old('ordering') }}">
                </div>
              </div>

              <div class="form-group {{ $errors->has('language') ? ' has-error' : '' }}">
                <label>Language <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Used for filtering)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <select name="language" id="language" class="form-control" required>
                    <option value="">Select</option>
                    <option value="English" @isset($articles->language) @if($articles->language=='English'){{ 'selected' }} @endif @endisset>English</option>
                    <option value="Hindi" @isset($articles->language) @if($articles->language=='Hindi'){{ 'selected' }} @endif @endisset>Hindi</option>
                    <option value="Assamese" @isset($articles->language) @if($articles->language=='Assamese'){{ 'selected' }} @endif @endisset>Assamese</option>
                    <option value="Tamil" @isset($articles->language) @if($articles->language=='Tamil'){{ 'selected' }} @endif @endisset>Tamil</option>
                    <option value="Marathi" @isset($articles->language) @if($articles->language=='Marathi'){{ 'selected' }} @endif @endisset>Marathi</option>
                  </select>
                </div>
                @if ($errors->has('language'))
                <span class="help-block"><strong>{{ $errors->first('language') }}</strong></span>
                @endif
              </div>

              <div class="form-group">
                <label>Short Description <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Used for listing cards like 'Nature Nuggets' & 'What's New')</small></label>
                <textarea id="introtext" name="introtext" class="form-control" rows="3">{{ isset($articles->introtext) ? $articles->introtext : old('introtext') }}</textarea>
              </div>

              <div class="form-group">
                <label>Description 
                  <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Main text area - Format depends on resource type)</small>
                  <i class="fa fa-info-circle text-info"
                    style="cursor: pointer; margin-left: 3px;"
                    data-toggle="tooltip"
                    data-placement="right"
                    data-html="true"
                    title="Format depends on resource type like iframe for ('stories', 'comics') and paragraph for ('nature nuggets', 'whats new')">
                  </i>
                </label>

                <textarea id="article-ckeditor" name="article_description" class="form-control">{{ isset($articles->article_description) ? $articles->article_description : old('article_description') }}</textarea>
              </div>

            </div>
            <!-- /.col -->
            <div class="col-md-6">

              <div class="form-group {{ $errors->has('alias') ? ' has-error' : '' }}">
                <label>Alias Title <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(URL slug, e.g., my-resource-name)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="alias" type="text" class="form-control" name="alias" value="{{ isset($articles->alias) ? $articles->alias : old('alias') }}" required>
                </div>
                @if ($errors->has('alias'))
                <span class="help-block"><strong>{{ $errors->first('alias') }}</strong></span>
                @endif
              </div>

              <div class="form-group {{ $errors->has('metatitle') ? ' has-error' : '' }}">
                <label>Meta Title <small class="text-muted" style="font-weight:normal; margin-left:5px;">(SEO Optional - Auto-generates from Title if empty)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="metatitle" type="text" class="form-control" name="metatitle" value="{{ isset($articles->metatitle) ? $articles->metatitle : old('metatitle') }}">
                </div>
              </div>

              <div class="form-group {{ $errors->has('metadescription') ? ' has-error' : '' }}">
                <label>Meta Description <small class="text-muted" style="font-weight:normal; margin-left:5px;">(SEO Optional - Auto-generates from Title if empty)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="metadescription" type="text" class="form-control" name="metadescription" value="{{ isset($articles->metadescription) ? $articles->metadescription : old('metadescription') }}">
                </div>
              </div>

              <div class="form-group">
                <label>Image <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Optional - Generally not needed for resources)</small></label>
                <div class="input-group">
                  <span class="input-group-btn"><a data-input="img1data" data-preview="holder1" class="btn btn-primary" id="lfm1"><i class="fa fa-picture-o"></i> Choose</a></span>
                  <input id="img1data" value="{{(isset($articles->img1))?$articles->img1:''}}" class="form-control" type="text" name="img1">
                </div>
                <img id="holder1" style="margin-top:15px;max-height:100px;">
              </div>

              <div class="form-group">
                <label>File <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Upload PDF/Doc for downloadable resources)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-pdf-o"></i></span>
                  <input type="file" class="form-control" name="file" value="{{(isset($articles->file))?$articles->file:''}}">

                  @if(isset($articles->file) && $articles->file != '')
                  <span class="input-group-btn">
                    <a href="{{ env('APP_URL') }}/{{ $articles->file }}" target="_blank" class="btn btn-info btn-flat" title="Preview Current File">
                      <i class="fa fa-eye"></i> Preview
                    </a>
                  </span>
                  @endif
                </div>
                @if(isset($articles->file) && $articles->file != '')
                <p class="help-block" style="color: #00a65a; margin-top: 5px; font-size: 13px;">
                  <i class="fa fa-check-circle"></i> Currently uploaded: <strong>{{ basename($articles->file) }}</strong>
                </p>
                @endif
              </div>

              <div class="form-group">
                <label>External Url <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Primarily used for 'Interactives' to open new tabs)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-link"></i></span>
                  <input id="url" type="text" class="form-control" name="url" value="{{ isset($articles->url) ? $articles->url : old('url') }}">
                </div>
              </div>

              <div class="form-group">
                <label>Canonical url <small class="text-muted" style="font-weight:normal; margin-left:5px;">(SEO Optional - Leave empty)</small></label>
                <input id="canonical_url" type="text" class="form-control" name="canonical_url" value="{{ isset($articles->canonical_url) ? $articles->canonical_url : old('canonical_url') }}">
              </div>

              <div class="form-group">
                <label>Schema Tags <small class="text-muted" style="font-weight:normal; margin-left:5px;">(SEO Optional - Leave empty)</small></label>
                <textarea id="schema_tags" name="schema_tags" class="form-control" rows="2">{{ isset($articles->schema_tags) ? $articles->schema_tags : old('schema_tags') }}</textarea>
              </div>

              <div class="form-group">
                <label>Date <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Specific to 'Nature Nuggets' & 'What's New')</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-calendar"></i></span>
                  <input id="dates" type="date" class="form-control" name="dates" value="{{ isset($articles->dates) ? $articles->dates : old('dates') }}">
                </div>
              </div>

              @isset($articles)
              @php
              $selectedTags = $articles->tags ? array_map('trim', explode(',', $articles->tags)) : [];
              @endphp
              @endisset

              <div class="form-group">
                <label>Tags <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Used for filtering)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-tags"></i></span>
                  <select class="selectpicker form-control" multiple name="tag[]" data-live-search="true">
                    @foreach($tags as $tg)
                    <option value="{{ $tg->name }}"
                      @isset($articles) @if(in_array($tg->name, $selectedTags)) selected @endif @endisset>
                      {{ $tg->name }}
                    </option>
                    @endforeach
                  </select>
                </div>
              </div>

              @isset($articles)
              @php
              $selectedGrades = $articles->grade ? array_map('trim', explode(',', $articles->grade)) : [];
              @endphp
              @endisset

              <div class="form-group">
                <label>Grade Level <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Used for filtering)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-graduation-cap"></i></span>
                  <select class="selectpicker form-control" multiple name="grade[]" data-live-search="true">
                    <option value="">Select</option>
                    @foreach(['Grade 1-5', 'Grade 6-8', 'Grade 9-12', 'Undergraduate', 'Postgraduate', 'Educators', 'Others'] as $grade)
                    <option value="{{ $grade }}" @isset($articles) @if(in_array($grade, $selectedGrades)) selected @endif @endisset>{{ $grade }}</option>
                    @endforeach
                  </select>
                </div>
              </div>

              @isset($articles)
              @php
              $selectedDurations = $articles->duration ? array_map('trim', explode(',', $articles->duration)) : [];
              @endphp
              @endisset

              <div class="form-group">
                <label>Duration <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Used for filtering)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-clock-o"></i></span>
                  <select class="selectpicker form-control" multiple name="duration[]" data-live-search="true">
                    <option value="">Select</option>
                    @foreach(['5-10 minutes', '10-15 minutes', '15-30 minutes', '30-45 minutes', '45-60 minutes', '1-2 hours', '2-3 hours', '3-4 hours', '4-5 hours', 'Flexible'] as $duration)
                    <option value="{{ $duration }}" @isset($articles) @if(in_array($duration, $selectedDurations)) selected @endif @endisset>{{ $duration }}</option>
                    @endforeach
                  </select>
                </div>
              </div>

              @isset($articles)
              @php
              $selectedSDGs = $articles->sdg_goals ? array_map('trim', explode(',', $articles->sdg_goals)) : [];
              @endphp
              @endisset

              <div class="form-group">
                <label>SDG Goals <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Used for filtering)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-globe"></i></span>
                  <select class="selectpicker form-control" multiple name="sdg_goals[]" data-live-search="true">
                    <option value="">Select</option>
                    @foreach(['SDG 2', 'SDG 3', 'SDG 4', 'SDG 5', 'SDG 6', 'SDG 7', 'SDG 8', 'SDG 9', 'SDG 10', 'SDG 11', 'SDG 12', 'SDG 13', 'SDG 14', 'SDG 15', 'SDG 16', 'SDG 17'] as $sdg)
                    <option value="{{ $sdg }}" @isset($articles) @if(in_array($sdg, $selectedSDGs)) selected @endif @endisset>{{ $sdg }}</option>
                    @endforeach
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label>Video <small class="text-muted" style="font-weight:normal; margin-left:5px;">(For 'Videos' category - Add YouTube embed/link format)</small></label>
                <textarea id="video" name="video" class="form-control" rows="2">{{ isset($articles->video) ? $articles->video : old('video') }}</textarea>
              </div>

              <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
                <label>Status <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Set to 'Draft' to use preview feature)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-flag"></i></span>
                  <select name="status" id="status" class="form-control" required>
                    <option value="">Select</option>
                    <option value="1" @isset($articles->status) @if($articles->status==1){{ 'selected' }} @endif @endisset>Active</option>
                    <option value="0" @isset($articles->status) @if($articles->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
                    <option value="2" @isset($articles->status) @if($articles->status==2){{ 'selected' }} @endif @endisset>Draft</option>
                  </select>
                </div>
                @if ($errors->has('status'))
                <span class="help-block"><strong>{{ $errors->first('status') }}</strong></span>
                @endif
              </div>

            </div>
            <!-- /.col -->

          </div>
          <!-- /.row -->
          <div class="box-footer">



            @empty($articles)
            <button type="submit" class="btn btn-primary">Add Resource</button>
            @endempty

            @isset($articles)
            <button type="submit" class="btn btn-primary">Update Resource</button>

            @php
            $previewToken = hash_hmac('sha256', $articles->alias, env('APP_KEY'));

            $categoryMap = [
            43 => '360-degree-experience',
            47 => 'interactives',
            38 => 'stories',
            39 => 'comics',
            41 => 'nature-nuggets',
            44 => 'biodiversity-maps',
            46 => 'videos',
            40 => 'podcasts',
            45 => 'games',
            42 => 'biodiversity-explorer',
            48 => 'green-day-guides',
            49 => 'whats-new',
            ];

            $catId = $articles->catid;
            $frontendSlug = $categoryMap[$catId] ?? null;

            if (!$frontendSlug && isset($acategorys)) {
            foreach($acategorys as $parent) {
            if (isset($parent->children) && count($parent->children)) {
            foreach($parent->children as $sub) {
            if ($sub->id == $catId) {
            $frontendSlug = $categoryMap[$parent->id] ?? null;
            break 2;
            }

            if (isset($sub->children) && count($sub->children)) {
            foreach($sub->children as $sub2) {
            if ($sub2->id == $catId) {
            $frontendSlug = $categoryMap[$parent->id] ?? null;
            break 3;
            }
            }
            }
            }
            }
            }
            }

            if (!$frontendSlug) {
            $frontendSlug = 'resource';
            }

            $noDetailPages = [
            'biodiversity-explorer',
            'green-day-guides'
            ];

            $showPreview = !in_array($frontendSlug, $noDetailPages);

            $previewUrl = env('APP_URL') . "/resource/" . $frontendSlug . "/" . $articles->alias . "?preview_token=" . $previewToken;
            $btnText = "Preview Draft";
            $btnIcon = "fa-eye";

            if ($frontendSlug == 'interactives') {
            $previewUrl = $articles->url ?? '#';
            $btnText = "Test Link";
            $btnIcon = "fa-external-link";

            if (empty($articles->url)) {
            $showPreview = false;
            }
            }
            @endphp

            @if($showPreview)
            <a href="{{ $previewUrl }}" target="_blank" class="btn btn-info" style="margin-left: 10px;">
              <i class="fa {{ $btnIcon }}"></i> {{ $btnText }}
            </a>
            @endif

            @endisset







          </div>


        </div>

      </form>
  </div>
</section>

@endsection


@section('javascript')
<!-- Select2 -->
<script src="{{ env('APP_URL') }}/bower_components/select2/dist/js/select2.full.min.js"></script>
<!-- InputMask -->
<script src="{{ env('APP_URL') }}/plugins/input-mask/jquery.inputmask.js"></script>
<script src="{{ env('APP_URL') }}/plugins/input-mask/jquery.inputmask.date.extensions.js"></script>
<script src="{{ env('APP_URL') }}/plugins/input-mask/jquery.inputmask.extensions.js"></script>
<!-- date-range-picker -->
<script src="{{ env('APP_URL') }}/bower_components/moment/min/moment.min.js"></script>
<script src="{{ env('APP_URL') }}/bower_components/bootstrap-daterangepicker/daterangepicker.js"></script>
<!-- bootstrap datepicker -->
<script src="{{ env('APP_URL') }}/bower_components/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
<!-- bootstrap color picker -->
<script src="{{ env('APP_URL') }}/bower_components/bootstrap-colorpicker/dist/js/bootstrap-colorpicker.min.js"></script>
<!-- bootstrap time picker -->
<script src="{{ env('APP_URL') }}/plugins/timepicker/bootstrap-timepicker.min.js"></script>
<!-- SlimScroll -->
<script src="{{ env('APP_URL') }}/bower_components/jquery-slimscroll/jquery.slimscroll.min.js"></script>
<!-- iCheck 1.0.1 -->
<script src="{{ env('APP_URL') }}/plugins/iCheck/icheck.min.js"></script>
<!-- Page script -->
<script>
  $(function() {
    //Initialize Select2 Elements
    $('.select2').select2()

    //Datemask dd/mm/yyyy
    $('#datemask').inputmask('dd/mm/yyyy', {
      'placeholder': 'dd/mm/yyyy'
    })
    //Datemask2 mm/dd/yyyy
    $('#datemask2').inputmask('mm/dd/yyyy', {
      'placeholder': 'mm/dd/yyyy'
    })
    //Money Euro
    $('[data-mask]').inputmask()

    //Date range picker
    $('#reservation').daterangepicker()
    //Date range picker with time picker
    $('#reservationtime').daterangepicker({
      timePicker: true,
      timePickerIncrement: 30,
      format: 'MM/DD/YYYY h:mm A'
    })
    //Date range as a button
    $('#daterange-btn').daterangepicker({
        ranges: {
          'Today': [moment(), moment()],
          'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
          'Last 7 Days': [moment().subtract(6, 'days'), moment()],
          'Last 30 Days': [moment().subtract(29, 'days'), moment()],
          'This Month': [moment().startOf('month'), moment().endOf('month')],
          'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
        },
        startDate: moment().subtract(29, 'days'),
        endDate: moment()
      },
      function(start, end) {
        $('#daterange-btn span').html(start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY'))
      }
    )

    //Date picker
    $('#datepicker').datepicker({
      autoclose: true,
      format: 'dd-mm-yyyy'
    })

    //iCheck for checkbox and radio inputs
    $('input[type="checkbox"].minimal, input[type="radio"].minimal').iCheck({
      checkboxClass: 'icheckbox_minimal-blue',
      radioClass: 'iradio_minimal-blue'
    })
    //Red color scheme for iCheck
    $('input[type="checkbox"].minimal-red, input[type="radio"].minimal-red').iCheck({
      checkboxClass: 'icheckbox_minimal-red',
      radioClass: 'iradio_minimal-red'
    })
    //Flat red color scheme for iCheck
    $('input[type="checkbox"].flat-red, input[type="radio"].flat-red').iCheck({
      checkboxClass: 'icheckbox_flat-green',
      radioClass: 'iradio_flat-green'
    })

    //Colorpicker
    $('.my-colorpicker1').colorpicker()
    //color picker with addon
    $('.my-colorpicker2').colorpicker()

    //Timepicker
    $('.timepicker').timepicker({
      showInputs: false
    })
  })
</script>


<script src="//cdn.ckeditor.com/4.6.2/standard/ckeditor.js"></script>
<script>
  var domain = "{{url('/')}}";
  var options = {
    filebrowserImageBrowseUrl: domain + '/laravel-filemanager?type=Images',
    filebrowserImageUploadUrl: domain + '/laravel-filemanager/upload?type=Images&_token=',
    filebrowserBrowseUrl: domain + '/laravel-filemanager?type=Files',
    filebrowserUploadUrl: domain + '/laravel-filemanager/upload?type=Files&_token='
  };
</script>
<script>
  CKEDITOR.replace('article-ckeditor', options);
  //CKEDITOR.replace( 'article-statistics',options );
  //CKEDITOR.replace( 'article-process',options );
  CKEDITOR.config.allowedContent = true;
</script>
<script src="{{ asset('vendor/laravel-filemanager/js/lfm.js') }}"></script>
<script type="text/javascript">
  var domains = "{{url('/laravel-filemanager/')}}";
  lfm('lfm', 'image', {
    prefix: domains
  });
  lfm('lfm1', 'image', {
    prefix: domains
  });
</script>
@endsection