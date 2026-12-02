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
            Gallery
            <small>Management</small>
        </h1>
        <ol class="breadcrumb">
            <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
            <li><a href="{{ env('APP_URL') }}/admin-dashboard/gallery">Gallery  Management</a></li>
            <li><a href="#">Gallery Add / Edit</a></li>
        </ol>
    </section>

    <section class="content">

        <div class="box box-default">
            <div class="box-header with-border">
                <h3 class="box-title">Gallery Add / Edit</h3>

                <div class="box-tools pull-right">

                    <a href="{{ env('APP_URL') }}/admin-dashboard/gallery" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

                </div>
            </div>
            @empty($gallery)
                <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/gallery/add/new" enctype="multipart/form-data">
                    @endempty

                    @isset($gallery)
                        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/gallery/edit/{{$gallery->id}}" enctype="multipart/form-data">
                            @endisset


                            {{ csrf_field() }}
                            <div class="box-body">
                                <div class="row">
                                    <div class="col-md-6">


                                        <div class="form-group {{ $errors->has('title') ? ' has-error' : '' }}">
                                            <label>Title</label>

                                            <input id="title" type="text" class="form-control" name="title" value="{{ isset($gallery->title) ? $gallery->title : old('title') }}" required autofocus>

                                            @if ($errors->has('title'))
                                                <span class="help-block">
                                        <strong>{{ $errors->first('title') }}</strong>
                                    </span>
                                            @endif
                                        </div>

                                        <div class="form-group {{ $errors->has('alias') ? ' has-error' : '' }}">
                                            <label>Alias Title</label>
                                            <input id="alias" type="text" class="form-control" name="alias" value="{{ isset($gallery->alias) ? $gallery->alias : old('alias') }}" required>

                                            @if ($errors->has('alias'))
                                                <span class="help-block">
                                            <strong>{{ $errors->first('alias') }}</strong>
                                                    </span>
                                            @endif
                                        </div>



                                        <div class="form-group" >
                                            <label>Short Description</label>

                                            <textarea id="intro"  name="intro" class="form-control">{{ isset($gallery->intro) ? $gallery->intro : old('intro') }}</textarea>

                                        </div>




                                        <div class="form-group {{ $errors->has('ordered') ? ' has-error' : '' }}">
                                            <label>Ordered</label>
                                            <input id="ordered" type="text" class="form-control" name="ordered" value="{{ isset($gallery->ordered) ? $gallery->ordered : old('ordered') }}" required>

                                            @if ($errors->has('ordered'))
                                                <span class="help-block">
                                            <strong>{{ $errors->first('ordered') }}</strong>
                                                    </span>
                                            @endif
                                        </div>









                                    </div>
                                    <!-- /.col -->
                                    <div class="col-md-6">





                                       

                                        <div class="form-group">
                                            <label>Category</label>
                                            <div class="input-group">
                                                <span class="input-group-addon"><i class="fa fa-sitemap"></i></span>
                                                <select class="form-control select2" style="width: 100%;" name="category" id="category">
                                                    <option value="">Select  Category</option>
                                                    @foreach($parents as $parent)
                                                        <option value="{{$parent->id}}" @isset($gallery->category) @if($gallery->category==$parent->id){{ 'selected' }} @endif @endisset>{{$parent->category_name}}</option>

                                                        @if(count($parent->children))
                                                          
                                                            @foreach ($parent->children as $submn)
                                                            
                                                                <option value="{{$submn->id}}" @isset($gallery->category) @if($gallery->category==$submn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;++ {{$submn->category_name}}</option>



                                                                @if(count($submn->children))
                                                                 
                                                                    @foreach ($submn->children as $sub2mn)
                                                                      
                                                                        <option value="{{$sub2mn->id}}" @isset($gallery->category) @if($gallery->category==$sub2mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub2mn->category_name}}</option>


                                                                        @if(count($sub2mn->children))
                                                                          
                                                                            @foreach ($submn->children as $sub3mn)
                                                                              
                                                                                <option value="{{$sub3mn->id}}" @isset($gallery->category) @if($gallery->category==$sub3mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub3mn->category_name}}</option>
                                                                               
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







                                        <div class="form-group">
                                            <label>Image</label>
                                            <div class="input-group">
                                                <span class="input-group-btn"><a  data-input="imgdata" data-preview="holder" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                                                <input id="imgdata"  value="{{(isset($gallery->img))?$gallery->img:''}}" class="form-control" type="text" name="img">
                                            </div>
                                            <img id="holder" style="margin-top:15px;max-height:100px;">

                                        </div>








                                        <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
                                            <label>Status</label>
                                            <select name="status" id="status" class="form-control" required autofocus>
                                                <option value="">Select</option>
                                                <option value="1" @isset($gallery->status)  @if($gallery->status==1){{ 'selected' }} @endif @endisset>Active</option>
                                                <option value="0" @isset($gallery->status)  @if($gallery->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
                                            </select>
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



                                    @empty($gallery)
                                        <button type="submit" class="btn btn-primary">Add Gallery </button>
                                    @endempty

                                    @isset($gallery)
                                        <button type="submit" class="btn btn-primary">Update Gallery </button>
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
    lfm('lfm1', 'image', {prefix: domains});
</script>
@endsection
