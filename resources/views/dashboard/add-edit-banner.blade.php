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
      Banner
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/banner">Banner Management</a></li>
      <li><a href="#">Banner Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Banner Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/admin-dashboard/banner" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>


      @empty($banners)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/banner/add/new" enctype="multipart/form-data">
          @endempty

          @isset($banners)
            <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/banner/edit/{{$banners->id}}" enctype="multipart/form-data">
            @endisset


            {{ csrf_field() }}
      <!-- /.box-header -->
      <div class="box-body">
        <div class="row">
          <div class="col-md-6">


            <div class="form-group {{ $errors->has('name') ? ' has-error' : '' }}">
              <label>Title <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Name of the Banner)</small></label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <input id="name" type="text" class="form-control" name="name" value="{{ isset($banners->name) ? $banners->name : old('name') }}" required autofocus>
              </div>
              @if ($errors->has('name'))
                <span class="help-block"><strong>{{ $errors->first('name') }}</strong></span>
              @endif


            </div>

            <div class="form-group">
              <label>Mobile Image <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Only For Home Banner Mobile Image)</small> <small class="text-muted" style="font-weight:bold; margin-left:5px;">size:- 900 × 1350 px</small></label>
              <div class="input-group">
                <span class="input-group-btn"><a  data-input="imgdata" data-preview="holder" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                <input id="imgdata"  value="{{(isset($banners->icon))?$banners->icon:''}}" class="form-control" type="text" name="icon">
              </div>
              <img id="holder" style="margin-top:15px;max-height:100px;">
            </div>

            <div class="form-group">
              <label>Link <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Link for Banner image)</small></label></label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-link"></i></span>
              <input id="link" type="text" class="form-control" name="link" value="{{ isset($banners->link) ? $banners->link : old('link') }}" >
              </div>
            </div>




            <div class="form-group">
              <label>Video <small class="text-muted" style="font-weight:normal; margin-left:5px;">(If Banner contain video then upload its .mp4 - Only for Home Banner)</small></label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-picture-o"></i></span>
                <input  type="file" class="form-control" name="video" value="{{(isset($articles->video))?$articles->video:''}}" >
              </div>
            </div>



            <div class="form-group" >
              <label>Short Description <small class="text-muted" style="font-weight:normal; margin-left:5px;">(HTML Content for Home Banner if required)</small></label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <textarea id="introtext"  name="introtext" class="form-control">{{ isset($banners->introtext) ? $banners->introtext : old('introtext') }}</textarea>
              </div>
            </div>


          </div>

          <!-- /.col -->
          <div class="col-md-6">

            <div class="form-group">
              <label>Type <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Type of the Banner)</small></label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <select name="type" id="type" class="form-control" required autofocus>
                <option value="Image">Select</option>
                <option value="Home" @isset($banners->type) @if($banners->type=='Home'){{ 'selected' }} @endif @endisset>Home</option>
                <option value="Slider" @isset($banners->type) @if($banners->type=='Slider'){{ 'selected' }} @endif @endisset>Slider</option>

                <option value="AboutSlider" @isset($banners->type) @if($banners->type=='AboutSlider'){{ 'selected' }} @endif @endisset>About Slider</option>
                <option value="EventSlider" @isset($banners->type) @if($banners->type=='EventSlider'){{ 'selected' }} @endif @endisset>Event Slider</option>

                <option value="MobileSlider" @isset($banners->type) @if($banners->type=='MobileSlider'){{ 'selected' }} @endif @endisset>Mobile Slider</option> 
                <option value="Other" @isset($banners->type) @if($banners->type=='Other'){{ 'selected' }} @endif @endisset>Other</option>
              </select>
              </div>
            </div>

            <div class="form-group">
              <label>Banner Formate <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Format of banner - 'Image' or 'Video' select video only for Home banner)</small></label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <select name="banner_formate" id="banner_formate" class="form-control" required autofocus>
                <option value="">Select</option>
                <option value="Image" @isset($banners->banner_formate) @if($banners->banner_formate=='Image'){{ 'selected' }} @endif @endisset>Image</option>
                <option value="Video" @isset($banners->banner_formate) @if($banners->banner_formate=='Video'){{ 'selected' }} @endif @endisset>Video</option>              
              </select>
              </div>
            </div>

            <div class="form-group">
              
              <label>Image <span class="text-danger" style="color:red;">*</span> <small class="text-muted" style="font-weight:normal; margin-left:5px;">(Image of the Banner)</small></label>
              <div class="input-group">
                <span class="input-group-btn"><a  data-input="img1data" data-preview="holder1" class="btn btn-primary" id="lfm1"><i class="fa fa-picture-o"></i> Choose</a></span>
                <input id="img1data"  value="{{(isset($banners->file))?$banners->file:''}}" class="form-control" type="text" name="file">
              </div>
              <img id="holder1" style="margin-top:15px;max-height:100px;">
            </div>

            <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
              <label>Status <span class="text-danger" style="color:red;">*</span></label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <select name="status" id="status" class="form-control" required autofocus>
                <option value="">Select</option>
                <option value="1" @isset($banners->status)  @if($banners->status==1){{ 'selected' }} @endif @endisset>Active</option>
                <option value="0" @isset($banners->status)  @if($banners->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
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



          @empty($banners)
            <button type="submit" class="btn btn-primary">Add Banner</button>
          @endempty

          @isset($banners)
            <button type="submit" class="btn btn-primary">Update Banner</button>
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
