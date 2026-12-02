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
      Worksheet
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/worksheet">Worksheet Management</a></li>
      <li><a href="#">Worksheet Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Worksheet Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/admin-dashboard/worksheet" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>
      @empty($articles)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/worksheet/add/new" enctype="multipart/form-data">
          @endempty

          @isset($articles)
            <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/worksheet/edit/{{$articles->id}}" enctype="multipart/form-data">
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


                    




                    <div class="form-group">
                      <label>Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="img1data" data-preview="holder1" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="img1data"  value="{{(isset($articles->image))?$articles->image:''}}" class="form-control" type="text" name="image">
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

 
                    

               <div class="form-group {{ $errors->has('class') ? ' has-error' : '' }}">
                      <label>Class</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                     <select name="class" id="class" class="form-control"  autofocus>
                        <option value="">Select Grade</option>
                        <option value="Grade 1-5" @isset($articles->class)  @if($articles->class=="Grade 1-5"){{ 'selected' }} @endif @endisset>Grade 1-5</option>
                        <option value="Grade 6-8" @isset($articles->class)  @if($articles->class=="Grade 6-8"){{ 'selected' }} @endif @endisset>Grade 6-8</option>
                        <option value="Grade 9-12" @isset($articles->class)  @if($articles->class=="Grade 9-12"){{ 'selected' }} @endif @endisset>Grade 9-12</option>
                        <option value="Undergraduate" @isset($articles->class)  @if($articles->class=="Undergraduate"){{ 'selected' }} @endif @endisset>Undergraduate</option>
                        <option value="Postgraduate" @isset($articles->class)  @if($articles->class=="Postgraduate"){{ 'selected' }} @endif @endisset>Postgraduate</option>
                        <option value="Educators" @isset($articles->class)  @if($articles->class=="Educators"){{ 'selected' }} @endif @endisset>Educators</option>
                        <option value="Others" @isset($articles->class)  @if($articles->class=="Others"){{ 'selected' }} @endif @endisset>Others</option>
                      </select> 
                     </div>
                      @if ($errors->has('class'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('class') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->

  <div class="form-group {{ $errors->has('duration_time') ? ' has-error' : '' }}">
                      <label>Duration Time</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="duration_time" type="text" class="form-control" name="duration_time" value="{{ isset($articles->duration_time) ? $articles->duration_time : old('duration_time') }}" required autofocus>
                      </div>
                      @if ($errors->has('duration_time'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('duration_time') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->

                      <div class="form-group {{ $errors->has('tags') ? ' has-error' : '' }}">
                      <label>Tags</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="tags" type="text" class="form-control" name="tags" value="{{ isset($articles->tags) ? $articles->tags : old('tags') }}" required autofocus>
                      </div>
                      @if ($errors->has('tags'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('tags') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->


                      <div class="form-group {{ $errors->has('subject') ? ' has-error' : '' }}">
                      <label>Subject</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="subject" type="text" class="form-control" name="subject" value="{{ isset($articles->subject) ? $articles->subject : old('subject') }}"  autofocus>
                      </div>
                      @if ($errors->has('subject'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('subject') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->


                      <div class="form-group {{ $errors->has('topic') ? ' has-error' : '' }}">
                      <label>Topic</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="topic" type="text" class="form-control" name="topic" value="{{ isset($articles->topic) ? $articles->topic : old('topic') }}"  autofocus>
                      </div>
                      @if ($errors->has('topic'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('topic') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->

                       <div class="form-group {{ $errors->has('goal') ? ' has-error' : '' }}">
                      <label>Goal</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="goal" type="text" class="form-control" name="goal" value="{{ isset($articles->goal) ? $articles->goal : old('goal') }}"  autofocus>
                      </div>
                      @if ($errors->has('goal'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('goal') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->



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




              
















                  </div>
                  <!-- /.col -->

                </div>
                <!-- /.row -->
                <div class="box-footer">



                  @empty($articles)
                    <button type="submit" class="btn btn-primary">Add Worksheet</button>
                  @endempty

                  @isset($articles)
                    <button type="submit" class="btn btn-primary">Update Worksheet</button>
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

</script>
@endsection
