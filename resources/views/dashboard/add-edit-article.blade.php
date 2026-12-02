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
    Article
    <small>Management</small>
  </h1>
  <ol class="breadcrumb">
    <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
    <li><a href="{{ env('APP_URL') }}/admin-dashboard/article">Article Management</a></li>
    <li><a href="#">Article Add / Edit</a></li>
  </ol>
</section>

<section class="content">

  <div class="box box-default">
    <div class="box-header with-border">
      <h3 class="box-title">Article Add / Edit</h3>

      <div class="box-tools pull-right">

        <a href="{{ env('APP_URL') }}/admin-dashboard/article" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

      </div>
    </div>
    @empty($articles)
    <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/article/add/new" enctype="multipart/form-data">
      @endempty

      @isset($articles)
      <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/article/edit/{{$articles->id}}" enctype="multipart/form-data">
        @endisset


        {{ csrf_field() }}
        <div class="box-body">
          <div class="row">
            <div class="col-md-6">

              <div class="form-group {{ $errors->has('title') ? ' has-error' : '' }}">
                <label>Title <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Name of the article or course)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="title" type="text" class="form-control" name="title" value="{{ isset($articles->title) ? $articles->title : old('title') }}" required autofocus>
                </div>
                @if ($errors->has('title'))
                <span class="help-block"><strong>{{ $errors->first('title') }}</strong></span>
                @endif
              </div>

              <div class="form-group {{ $errors->has('sub_title') ? ' has-error' : '' }}">
                <label>Sub Title <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Usually same as Title. For 'Mission Prakriti', enter language e.g., 'English' or 'Hindi' for banner)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="sub_title" type="text" class="form-control" name="sub_title" value="{{ isset($articles->sub_title) ? $articles->sub_title : old('sub_title') }}">
                </div>
                @if ($errors->has('sub_title'))
                <span class="help-block"><strong>{{ $errors->first('sub_title') }}</strong></span>
                @endif
              </div>

              <div class="form-group">
                <label>Article Category <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Optional - For Mission Prakriti, select 'Mission Prakriti Language')</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>
                  <select name="catid" id="catid" class="form-control">
                    <option value="0">Select</option>
                    @foreach($acategorys as $cat)
                    <option value="{{$cat->id}}" @isset($articles->catid) @if($articles->catid==$cat->id){{ 'selected' }} @endif @endisset>{{$cat->category_name}}</option>
                    @endforeach
                  </select>
                </div>
              </div>

              <div class="form-group {{ $errors->has('metakeyword') ? ' has-error' : '' }}">
                <label>Meta Keywords <small class="text-muted" style="font-weight:normal; margin-left:5px;">(SEO Optional - Auto-generates from Title)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="metakeyword" type="text" class="form-control" name="metakeyword" value="{{ isset($articles->metakeyword) ? $articles->metakeyword : old('metakeyword') }}">
                </div>
              </div>

              <div class="form-group">
                <label>
                  Icon <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Thumbnail Image)</small>
                  <i class="fa fa-info-circle text-info" style="cursor: pointer; margin-left: 3px;" data-toggle="tooltip" data-placement="right" title="Recommended Size for Course: 600 × 375 px"></i>
                </label>
                <div class="input-group">
                  <span class="input-group-btn"><a data-input="imgdata" data-preview="holder" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                  <input id="imgdata" value="{{(isset($articles->img))?$articles->img:''}}" class="form-control" type="text" name="img">
                </div>
                <img id="holder" style="margin-top:15px;max-height:100px;">
              </div>

              <div class="form-group">
                <label>Order <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Optional - List ordering)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-sort-numeric-asc"></i></span>
                  <input id="ordering" type="number" class="form-control" name="ordering" value="{{ isset($articles->ordering) ? $articles->ordering : old('ordering') }}">
                </div>
              </div>

              <div class="form-group">
                <label>Short Description - 1 <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Short paragraph displayed on the banner)</small></label>
                <textarea id="introtext" name="introtext" class="form-control" rows="3">{{ isset($articles->introtext) ? $articles->introtext : old('introtext') }}</textarea>
              </div>

              <div class="form-group">
                <label>
                  Short Description - 2 <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Extra card details. Hover for HTML format)</small>
                  <i class="fa fa-info-circle text-info" style="cursor: pointer; margin-left: 3px;" data-toggle="tooltip" data-placement="right" data-html="true" 
                     title="<div style='text-align:left; font-size:12px;'><b>Use this format:</b><br><code style='display:block; margin-top:5px; color:#a6e22e; background:transparent; padding:0;'>&amp;lt;ul&amp;gt;<br>&amp;nbsp;&amp;nbsp;&amp;lt;li&amp;gt;&amp;lt;i class='bi bi-journal-bookmark'&amp;gt;&amp;lt;/i&amp;gt;4 Modules&amp;lt;/li&amp;gt;<br>&amp;nbsp;&amp;nbsp;&amp;lt;li&amp;gt;&amp;lt;i class='bi bi-translate'&amp;gt;&amp;lt;/i&amp;gt;English&amp;lt;/li&amp;gt;<br>&amp;lt;/ul&amp;gt;</code></div>"></i>
                </label>
                <textarea id="introtext1" name="introtext1" class="form-control" rows="3">{{ isset($articles->introtext1) ? $articles->introtext1 : old('introtext1') }}</textarea>
              </div>

              <div class="form-group">
                <label>Description <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Detailed 'Description' section for course or article)</small></label>
                <textarea id="article-ckeditor" name="article_description" class="form-control">{{ isset($articles->article_description) ? $articles->article_description : old('article_description') }}</textarea>
              </div>

            </div>
            <!-- /.col -->
            <div class="col-md-6">

              <div class="form-group {{ $errors->has('alias') ? ' has-error' : '' }}">
                <label>Alias Title <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(URL slug, e.g., my-article-name)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="alias" type="text" class="form-control" name="alias" value="{{ isset($articles->alias) ? $articles->alias : old('alias') }}" required>
                </div>
                @if ($errors->has('alias'))
                <span class="help-block"><strong>{{ $errors->first('alias') }}</strong></span>
                @endif
              </div>

              <div class="form-group {{ $errors->has('metatitle') ? ' has-error' : '' }}">
                <label>Meta Title <small class="text-muted" style="font-weight:normal; margin-left:5px;">(SEO Optional - Auto-generates from Title)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="metatitle" type="text" class="form-control" name="metatitle" value="{{ isset($articles->metatitle) ? $articles->metatitle : old('metatitle') }}">
                </div>
              </div>

              <div class="form-group {{ $errors->has('metadescription') ? ' has-error' : '' }}">
                <label>Meta Description <small class="text-muted" style="font-weight:normal; margin-left:5px;">(SEO Optional - Auto-generates from Title)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                  <input id="metadescription" type="text" class="form-control" name="metadescription" value="{{ isset($articles->metadescription) ? $articles->metadescription : old('metadescription') }}">
                </div>
              </div>

              <div class="form-group">
                <label>Image <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Optional main image)</small></label>
                <div class="input-group">
                  <span class="input-group-btn"><a data-input="img1data" data-preview="holder1" class="btn btn-primary" id="lfm1"><i class="fa fa-picture-o"></i> Choose</a></span>
                  <input id="img1data" value="{{(isset($articles->img1))?$articles->img1:''}}" class="form-control" type="text" name="img1">
                </div>
                <img id="holder1" style="margin-top:15px;max-height:100px;">
              </div>

              <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
                <label>Status <span class="text-danger" style="color:red;">*</span></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-flag"></i></span>
                  <select name="status" id="status" class="form-control" required>
                    <option value="">Select</option>
                    <option value="1" @isset($articles->status) @if($articles->status==1){{ 'selected' }} @endif @endisset>Active</option>
                    <option value="0" @isset($articles->status) @if($articles->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
                  </select>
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
                <label>Video <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Add YouTube embed/link format if applicable)</small></label>
                <textarea id="video" name="video" class="form-control" rows="2">{{ isset($articles->video) ? $articles->video : old('video') }}</textarea>
              </div>

              <div class="form-group">
                <label>
                  Top Description <small class="text-muted" style="font-weight:normal; margin-left:5px;">('What you will learn' section. Hover for HTML format)</small>
                  <i class="fa fa-info-circle text-info" style="cursor: pointer; margin-left: 3px;" data-toggle="tooltip" data-placement="left" data-html="true"
                    title="<div style='text-align:left; font-size:12px;'><b>Use this format:</b><br>&lt;ul class='check_ic'&gt;<br>&nbsp;&nbsp;&lt;li&gt;The foundations of citizen science...&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;How to make accurate observations...&lt;/li&gt;<br>&lt;/ul&gt;</div>"></i>
                </label>
                <textarea id="top_content" name="top_content" class="form-control" rows="4">{{ isset($articles->top_content) ? $articles->top_content : old('top_content') }}</textarea>
              </div>

              <div class="form-group">
                <label>
                  Right Description <small class="text-muted" style="font-weight:normal; margin-left:5px;">('This Course Includes:' section. Hover for HTML format)</small>
                  <i class="fa fa-info-circle text-info" style="cursor: pointer; margin-left: 3px;" data-toggle="tooltip" data-placement="left" data-html="true"
                    title="<div style='text-align:left; font-size:12px;'><b>Use this format:</b><br>&lt;ul&gt;<br>&nbsp;&nbsp;&lt;li&gt;&lt;i class='fa fa-file-text'&gt;&lt;/i&gt; 4 action-packed modules&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;&lt;i class='fa fa-clock-o'&gt;&lt;/i&gt; 6–8 hours of content&lt;/li&gt;<br>&lt;/ul&gt;</div>"></i>
                </label>
                <textarea id="right_content" name="right_content" class="form-control" rows="4">{{ isset($articles->right_content) ? $articles->right_content : old('right_content') }}</textarea>
              </div>

              @isset($articles)
              @php $selectedTags = $articles->tags ? array_map('trim', explode(',', $articles->tags)) : []; @endphp
              @endisset
              <div class="form-group">
                <label>Tags <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Used for filtering)</small></label>
                <div class="input-group">
                  <span class="input-group-addon"><i class="fa fa-tags"></i></span>
                  <select class="selectpicker form-control" multiple name="tag[]" data-live-search="true">
                    @foreach($tags as $tg)
                    <option value="{{$tg->name}}" @isset($articles) @if(in_array($tg->name, $selectedTags)) selected @endif @endisset>{{$tg->name}}</option>
                    @endforeach
                  </select>
                </div>
              </div>

              @isset($articles)
              @php $selectedGrades = $articles->grade ? array_map('trim', explode(',', $articles->grade)) : []; @endphp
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
              @php $selectedDurations = $articles->duration ? array_map('trim', explode(',', $articles->duration)) : []; @endphp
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
              @php $selectedSDGs = $articles->sdg_goals ? array_map('trim', explode(',', $articles->sdg_goals)) : []; @endphp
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

            </div>
            <!-- /.col -->

          </div>
          <!-- /.row -->
          <div class="box-footer">



            @empty($articles)
            <button type="submit" class="btn btn-primary">Add Article</button>
            @endempty

            @isset($articles)
            <button type="submit" class="btn btn-primary">Update Article</button>

            @php
            $showPreview = false;
            $parentSlug = '';
            $menuAlias = '';
            $previewToken = '';

            $linkedMenu = \App\Menu::where('article_id', $articles->id)->first();

            if ($linkedMenu && $linkedMenu->parent_id) {
            $parentMenu = \App\Menu::find($linkedMenu->parent_id);

            if ($parentMenu && in_array($parentMenu->alias, ['learn-for-nature', 'teach-for-nature'])) {
            $showPreview = true;
            $parentSlug = $parentMenu->alias;

            $menuAlias = $linkedMenu->alias;

            $previewToken = hash_hmac('sha256', $menuAlias, env('APP_KEY'));
            }
            }
            @endphp

            @if($showPreview)
            <a href="{{ env('APP_URL') }}/{{ $parentSlug }}/{{ $menuAlias }}?preview_token={{ $previewToken }}" target="_blank" class="btn btn-info" style="margin-left: 10px;">
              <i class="fa fa-eye"></i> Preview Draft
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