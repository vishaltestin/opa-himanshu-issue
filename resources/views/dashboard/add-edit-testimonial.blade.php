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

  <section class="content-header">
    <h1>
        Testimonial
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/testimonial">Testimonial Management</a></li>
      <li><a href="#">Testimonial Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Testimonial Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/admin-dashboard/testimonial" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>


      @empty($testimonials)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/testimonial/add/new" enctype="multipart/form-data">
          @endempty

          @isset($testimonials)
            <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/testimonial/edit/{{$testimonials->id}}" enctype="multipart/form-data">
            @endisset


            {{ csrf_field() }}
      <!-- /.box-header -->
      <div class="box-body">
        <div class="row">
          <div class="col-md-6">


            <div class="form-group {{ $errors->has('test_title') ? ' has-error' : '' }}">
              <label>Title</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <input id="test_title" type="text" class="form-control" name="test_title" value="{{ isset($testimonials->test_title) ? $testimonials->test_title : old('test_title') }}" required autofocus>
              </div>
              @if ($errors->has('test_title'))
                <span class="help-block"><strong>{{ $errors->first('test_title') }}</strong></span>
              @endif


            </div>

            <div class="form-group">
              <label>Icon</label>
              <div class="input-group">
                <span class="input-group-btn"><a  data-input="imgdata" data-preview="holder" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                <input id="imgdata"  value="{{(isset($testimonials->test_thumb))?$testimonials->test_thumb:''}}" class="form-control" type="text" name="test_thumb">
              </div>
              <img id="holder" style="margin-top:15px;max-height:100px;">
            </div>


            

            <div class="form-group" >
              <label>Designation</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <textarea id="designation"  name="designation" class="form-control">{{ isset($testimonials->designation) ? $testimonials->designation : old('designation') }}</textarea>
              </div>
            </div>


            <div class="form-group" >
              <label>Description</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <textarea id="test_longdesc"  name="test_longdesc" class="form-control">{{ isset($testimonials->test_longdesc) ? $testimonials->test_longdesc : old('test_longdesc') }}</textarea>
              </div>
            </div>


          </div>

          <!-- /.col -->
          <div class="col-md-6">



<div class="form-group">
              <label>Type</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>                
                <select name="type" id="type" class="form-control"  required>
                <option value="">Select</option>            
                  <option value="student" @isset($testimonials->type) @if($testimonials->type == 'student') selected @endif @endisset>Student</option>
                  <option value="teacher" @isset($testimonials->type) @if($testimonials->type == 'teacher') selected @endif   @endisset>Teacher</option>
                  <option value="citizen" @isset($testimonials->type)  @if($testimonials->type == 'citizen') selected @endif   @endisset> Citizen / Parent</option>
              </select>
              </div>
            </div>


            

 <div class="form-group">
              <label>Category</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-sitemap"></i></span>
              <select class="form-control select2" style="width: 100%;" name="category" id="category">
                <option value="">Select Category</option>
                @foreach($parents as $parent)
                  <option value="{{$parent->id}}" @isset($testimonials->category) @if($testimonials->category==$parent->id){{ 'selected' }} @endif @endisset>{{$parent->title}}</option>

                  @if(count($parent->children))
                    {
                    @foreach ($parent->children as $submn)
                      {
                      <option value="{{$submn->id}}" @isset($testimonials->category) @if($testimonials->category==$submn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;++ {{$submn->title}}</option>



                      @if(count($submn->children))
                        {
                        @foreach ($submn->children as $sub2mn)
                          {
                          <option value="{{$sub2mn->id}}" @isset($testimonials->category) @if($testimonials->category==$sub2mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub2mn->title}}</option>


                          @if(count($sub2mn->children))
                            {
                            @foreach ($submn->children as $sub3mn)
                              {
                              <option value="{{$sub3mn->id}}" @isset($testimonials->category) @if($testimonials->category==$sub3mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub3mn->title}}</option>
                                                       
                            
                              @if(count($sub3mn->children))
                             {
                            @foreach ($submn->children as $sub4mn)
                              {
                             <option value="{{$sub4mn->id}}" @isset($testimonials->category) @if($testimonials->category==$sub4mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub4mn->title}}</option>
                                                          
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
            <!-- /.form-group -->







              <div class="form-group {{ $errors->has('test_position') ? ' has-error' : '' }}">
                  <label>Ordring</label>
                  <div class="input-group">
                      <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="test_position" type="text" class="form-control" name="test_position" value="{{ isset($testimonials->test_position) ? $testimonials->test_position : old('test_position') }}" required autofocus>
                  </div>
                  @if ($errors->has('test_position'))
                      <span class="help-block"><strong>{{ $errors->first('test_position') }}</strong></span>
                  @endif


              </div>




            <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
              <label>Status</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <select name="status" id="status" class="form-control" required autofocus>
                <option value="">Select</option>
                <option value="1" @isset($testimonials->status)  @if($testimonials->status==1){{ 'selected' }} @endif @endisset>Active</option>
                <option value="0" @isset($testimonials->status)  @if($testimonials->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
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



          @empty($testimonials)
            <button type="submit" class="btn btn-primary">Add Testimonial</button>
          @endempty

          @isset($testimonials)
            <button type="submit" class="btn btn-primary">Update Testimonial</button>
          @endisset


        </div>


      </div>
      <!-- /.box-body -->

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
    lfm('lfm1', 'image', {prefix: domains});
</script>
@endsection
