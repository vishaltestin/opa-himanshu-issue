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
      Topic
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/topic">Topic Management</a></li>
      <li><a href="#">Topic Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Topic Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/admin-dashboard/topic" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>
      @empty($articles)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/topic/add/new" enctype="multipart/form-data">
          @endempty

          @isset($articles)
            <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/topic/edit/{{$articles->id}}" enctype="multipart/form-data">
              @endisset


              {{ csrf_field() }}
              <div class="box-body">
                <div class="row">
                  <div class="col-md-6">


                    <div class="form-group {{ $errors->has('title') ? ' has-error' : '' }}">
                      <label>Title</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="title" type="text" class="form-control" name="title" value="{{ isset($articles->title) ? $articles->title : old('title') }}" required autofocus>
                      </div>
                      @if ($errors->has('title'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('title') }}</strong>
                                    </span>
                      @endif
                    </div>




                     <div class="form-group {{ $errors->has('sub_title') ? ' has-error' : '' }}">
                      <label>Sub Title</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="sub_title" type="text" class="form-control" name="sub_title" value="{{ isset($articles->sub_title) ? $articles->sub_title : old('sub_title') }}" required autofocus>
                      </div>
                      @if ($errors->has('sub_title'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('sub_title') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->

                    <div class="form-group">
                      <label>Course</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>
                      <select name="catid" id="catid" class="form-control" required autofocus onchange="getlesson(this.value);">                     
                   
 <option value="">Select Course</option>
                @foreach($acategorys as $parent)
                  <option value="{{$parent->id}}" @isset($articles->catid) @if($articles->catid==$parent->id){{ 'selected' }} @endif @endisset>{{$parent->title}}</option>

                  @if(count($parent->children))
                    {
                    @foreach ($parent->children as $submn)
                      {
                      <option value="{{$submn->id}}" @isset($articles->catid) @if($articles->catid==$submn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;++ {{$submn->title}}</option>



                      @if(count($submn->children))
                        {
                        @foreach ($submn->children as $sub2mn)
                          {
                          <option value="{{$sub2mn->id}}" @isset($articles->catid) @if($articles->catid==$sub2mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub2mn->title}}</option>


                          @if(count($sub2mn->children))
                            {
                            @foreach ($submn->children as $sub3mn)
                              {
                              <option value="{{$sub3mn->id}}" @isset($articles->catid) @if($articles->catid==$sub3mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub3mn->title}}</option>
                                                       
                            
                              @if(count($sub3mn->children))
                             {
                            @foreach ($submn->children as $sub4mn)
                              {
                             <option value="{{$sub4mn->id}}" @isset($articles->catid) @if($articles->catid==$sub4mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub4mn->title}}</option>
                                                          
                              }
                             @endforeach
                              }
                             @endif   
                            
                            }
                            @endforeach
                            }
                          @endif
                          }
                        @endforeach
                        }
                      @endif
                      }
                    @endforeach
                    }
                  @endif
                @endforeach


                      </select>
                      </div>

                    </div>





<div class="form-group {{ $errors->has('lesson_id') ? ' has-error' : '' }}">
                      <label>Lesson </label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      
                    <span id="ls">
                     <select name="lesson_id" id="lesson_id" class="form-control" required autofocus>
                     <option value="">Select Lesson</option>
 @foreach($lessons as $lesson)
                     <option value="{{$lesson->id}}" @isset($articles->lesson_id) @if($articles->lesson_id==$lesson->id){{ 'selected' }} @endif @endisset>{{$lesson->title}}</option>
 @endforeach
                     </select>
                    </span>
                    
                    </div>
                      @if ($errors->has('lesson_id'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('lesson_id') }}</strong>
                                    </span>
                      @endif
                    </div>







                    <div class="form-group {{ $errors->has('metakeyword') ? ' has-error' : '' }}">
                      <label>Meta Keywords</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="metakeyword" type="text" class="form-control" name="metakeyword" value="{{ isset($articles->metakeyword) ? $articles->metakeyword : old('metakeyword') }}" required autofocus>
                      </div>
                      @if ($errors->has('metakeyword'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('metakeyword') }}</strong>
                                    </span>
                      @endif
                    </div>


                    <div class="form-group">
                      <label>Icon</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="imgdata" data-preview="holder" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="imgdata"  value="{{(isset($articles->img))?$articles->img:''}}" class="form-control" type="text" name="img">
                      </div>
                      <img id="holder" style="margin-top:15px;max-height:100px;">
                    </div>


                    <div class="form-group">
                      <label>Order</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-sort-numeric-asc"></i></span>
                      <input id="ordering" type="number" class="form-control" name="ordering" value="{{ isset($articles->ordering) ? $articles->ordering : old('ordering') }}" >
                      </div>
                      </div>



                    <div class="form-group" >
                      <label>Short Description</label>

                      <textarea id="introtext"  name="introtext" class="form-control">{{ isset($articles->introtext) ? $articles->introtext : old('introtext') }}</textarea>

                    </div>


                    <div class="form-group" >
                      <label>Description</label>
                      <textarea id="article-ckeditor"  name="article_description" class="form-control">{{ isset($articles->article_description) ? $articles->article_description : old('article_description') }}</textarea>
                    </div>






                  </div>
                  <!-- /.col -->
                  <div class="col-md-6">


                    <div class="form-group {{ $errors->has('alias') ? ' has-error' : '' }}">
                      <label>Alias Title</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="alias" type="text" class="form-control" name="alias" value="{{ isset($articles->alias) ? $articles->alias : old('alias') }}" required autofocus>
                      </div>
                      @if ($errors->has('alias'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('alias') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->

                    <div class="form-group {{ $errors->has('metatitle') ? ' has-error' : '' }}">
                      <label>Meta Title</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="metatitle" type="text" class="form-control" name="metatitle" value="{{ isset($articles->metatitle) ? $articles->metatitle : old('metatitle') }}" required autofocus>
                      </div>
                      @if ($errors->has('metatitle'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('metatitle') }}</strong>
                                    </span>
                      @endif
                    </div>


                    <div class="form-group {{ $errors->has('metadescription') ? ' has-error' : '' }}">
                      <label>Meta Description</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="metadescription" type="text" class="form-control" name="metadescription" value="{{ isset($articles->metadescription) ? $articles->metadescription : old('metadescription') }}" required autofocus>
                      </div>
                      @if ($errors->has('metadescription'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('metadescription') }}</strong>
                                    </span>
                      @endif
                    </div>

                    <div class="form-group">
                      <label>Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="img1data" data-preview="holder1" class="btn btn-primary" id="lfm1"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="img1data"  value="{{(isset($articles->img1))?$articles->img1:''}}" class="form-control" type="text" name="img1">
                      </div>
                      <img id="holder1" style="margin-top:15px;max-height:100px;">
                    </div>



                      <div class="form-group">
              <label>File</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-picture-o"></i></span>
                <input  type="file" class="form-control" name="file" value="{{(isset($articles->file))?$articles->file:''}}" >
              </div>
            </div>

 <div class="form-group">
              <label>External Url</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-link"></i></span>
              <input id="url" type="text" class="form-control" name="url" value="{{ isset($articles->url) ? $articles->url : old('url') }}" >
              </div>
            </div>


                  <div class="form-group" >
                      <label>Canonical url</label>
                      <input id="canonical_url" type="text" class="form-control" name="canonical_url" value="{{ isset($articles->canonical_url) ? $articles->canonical_url : old('canonical_url') }}"  autofocus>
                     </div>


                    <div class="form-group" >
                      <label>Schema Tags</label>
                        <textarea id="schema_tags"  name="schema_tags" class="form-control">{{ isset($articles->schema_tags) ? $articles->schema_tags : old('schema_tags') }}</textarea>

                      </div>

                      


 <div class="form-group">
              <label>Date</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-link"></i></span>
              <input id="dates" type="date" class="form-control" name="dates" value="{{ isset($articles->dates) ? $articles->dates : old('dates') }}" >
              </div>
            </div>

                              @isset($articles)
                                  @php
                                      $p=$articles->tags;
                                      $p1 = explode(',' , $p);
                                  @endphp
                              @endisset


      <div class="form-group">
                      <label> Tags</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>
                        <select class="selectpicker form-control" multiple name="tag[]"  data-live-search="true">
                                                    @foreach($tags as $tg)
                                                        <option value="{{$tg->name}}"   @isset($articles) @foreach($p1 as $val_rcg3) @if($val_rcg3==$tg->name) selected @endif @endforeach @endisset>{{$tg->name}}</option>
                                                    @endforeach
                                                </select>
                      </div>

                    </div>


                       <div class="form-group" >
                      <label>Video</label>
                        <textarea id="video"  name="video" class="form-control">{{ isset($articles->video) ? $articles->video : old('video') }}</textarea>
                      </div>


                    <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
                      <label>Status</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <select name="status" id="status" class="form-control" required autofocus>
                        <option value="">Select</option>
                        <option value="1" @isset($articles->status)  @if($articles->status==1){{ 'selected' }} @endif @endisset>Active</option>
                        <option value="0" @isset($articles->status)  @if($articles->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
                      </select>
                      </div>
                      @if ($errors->has('status'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('status') }}</strong>
                                    </span>
                      @endif
                    </div>




              

  <div class="form-group {{ $errors->has('assignments') ? ' has-error' : '' }}">
                      <label>Assignments</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <select name="assignments" id="assignments" class="form-control" required autofocus>
                        <option value="">Select</option>
                        <option value="1" @isset($articles->assignments)  @if($articles->assignments==1){{ 'selected' }} @endif @endisset>Yes</option>
                        <option value="0" @isset($articles->assignments)  @if($articles->assignments==0){{ 'selected' }} @endif @endisset>No</option>
                      </select>
                      </div>
                      @if ($errors->has('assignments'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('assignments') }}</strong>
                                    </span>
                      @endif
                    </div>


                      <div class="form-group {{ $errors->has('auto_approved') ? ' has-error' : '' }}">
                      <label>Auto Approved</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <select name="auto_approved" id="auto_approved" class="form-control" required autofocus>
                        <option value="">Select</option>
                        <option value="1" @isset($articles->auto_approved)  @if($articles->auto_approved==1){{ 'selected' }} @endif @endisset>Yes</option>
                        <option value="0" @isset($articles->auto_approved)  @if($articles->auto_approved==0){{ 'selected' }} @endif @endisset>No</option>
                      </select>
                      </div>
                      @if ($errors->has('status'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('status') }}</strong>
                                    </span>
                      @endif
                    </div>















                  </div>
                  <!-- /.col -->

                </div>
                <!-- /.row -->
                <div class="box-footer">



                  @empty($articles)
                    <button type="submit" class="btn btn-primary">Add Topic</button>
                  @endempty

                  @isset($articles)
                    <button type="submit" class="btn btn-primary">Update Topic</button>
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
    $(function () {
        //Initialize Select2 Elements
        $('.select2').select2()

        //Datemask dd/mm/yyyy
        $('#datemask').inputmask('dd/mm/yyyy', { 'placeholder': 'dd/mm/yyyy' })
        //Datemask2 mm/dd/yyyy
        $('#datemask2').inputmask('mm/dd/yyyy', { 'placeholder': 'mm/dd/yyyy' })
        //Money Euro
        $('[data-mask]').inputmask()

        //Date range picker
        $('#reservation').daterangepicker()
        //Date range picker with time picker
        $('#reservationtime').daterangepicker({ timePicker: true, timePickerIncrement: 30, format: 'MM/DD/YYYY h:mm A' })
        //Date range as a button
        $('#daterange-btn').daterangepicker(
            {
                ranges   : {
                    'Today'       : [moment(), moment()],
                    'Yesterday'   : [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
                    'Last 7 Days' : [moment().subtract(6, 'days'), moment()],
                    'Last 30 Days': [moment().subtract(29, 'days'), moment()],
                    'This Month'  : [moment().startOf('month'), moment().endOf('month')],
                    'Last Month'  : [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
                },
                startDate: moment().subtract(29, 'days'),
                endDate  : moment()
            },
            function (start, end) {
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
            radioClass   : 'iradio_minimal-blue'
        })
        //Red color scheme for iCheck
        $('input[type="checkbox"].minimal-red, input[type="radio"].minimal-red').iCheck({
            checkboxClass: 'icheckbox_minimal-red',
            radioClass   : 'iradio_minimal-red'
        })
        //Flat red color scheme for iCheck
        $('input[type="checkbox"].flat-red, input[type="radio"].flat-red').iCheck({
            checkboxClass: 'icheckbox_flat-green',
            radioClass   : 'iradio_flat-green'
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


function getlesson(val)
{
    $.ajax({
        type: "POST",
        url: "{{ env('APP_URL') }}/api/topic/getlesson",
        data: {catid: val,_token:'{{ csrf_token() }}'},
        success: function(data){
            //alert(data);
            $("#ls").html(data);
        }
    });
}







</script>


<script src="//cdn.ckeditor.com/4.6.2/standard/ckeditor.js"></script>
<script>
    var domain = "{{url('/')}}";
    var options = {
        filebrowserImageBrowseUrl: domain+'/laravel-filemanager?type=Images',
        filebrowserImageUploadUrl: domain+'/laravel-filemanager/upload?type=Images&_token=',
        filebrowserBrowseUrl: domain+'/laravel-filemanager?type=Files',
        filebrowserUploadUrl: domain+'/laravel-filemanager/upload?type=Files&_token='
    };
</script>
<script>
    CKEDITOR.replace( 'article-ckeditor',options );
    //CKEDITOR.replace( 'article-statistics',options );
    //CKEDITOR.replace( 'article-process',options );
    CKEDITOR.config.allowedContent = true;
</script>
<script src="{{ asset('vendor/laravel-filemanager/js/lfm.js') }}"></script>
<script type="text/javascript">
    var domains = "{{url('/laravel-filemanager/')}}";
    lfm('lfm', 'image', {prefix: domains});
    lfm('lfm1', 'image', {prefix: domains});
</script>
@endsection
