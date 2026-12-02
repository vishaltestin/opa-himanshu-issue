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
    Event
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/event">Event Management</a></li>
      <li><a href="#">Event Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Event Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/admin-dashboard/event" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>
      @empty($events)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/event/add/new" enctype="multipart/form-data">
          @endempty

          @isset($events)
            <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/event/edit/{{$events->id}}" enctype="multipart/form-data">
              @endisset


              {{ csrf_field() }}
              <div class="box-body">
                <div class="row">
                  <div class="col-md-6">


                    <div class="form-group {{ $errors->has('title') ? ' has-error' : '' }}">
                      <label>Title</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="title" type="text" class="form-control" name="title" value="{{ isset($events->title) ? $events->title : old('title') }}" required autofocus>
                      </div>
                      @if ($errors->has('title'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('title') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->

                    <div class="form-group {{ $errors->has('subtitle') ? ' has-error' : '' }}">
                                            <label>Sub Title</label>

                                            <input id="subtitle" type="text" class="form-control" name="subtitle" value="{{ isset($events->subtitle) ? $events->subtitle : old('subtitle') }}"  autofocus>

                                            @if ($errors->has('subtitle'))
                                                <span class="help-block">
                                        <strong>{{ $errors->first('subtitle') }}</strong>
                                    </span>
                                            @endif
                                        </div>


                                        <div class="form-group {{ $errors->has('alias') ? ' has-error' : '' }}">
                      <label>Alias Title</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="alias" type="text" class="form-control" name="alias" value="{{ isset($events->alias) ? $events->alias : old('alias') }}" required autofocus>
                      </div>
                      @if ($errors->has('alias'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('alias') }}</strong>
                                    </span>
                      @endif
                    </div>
                    <!-- /.form-group -->






 <div class="form-group">
                                            <label> Category</label>
                                            <div class="input-group">
                                                <span class="input-group-addon"><i class="fa fa-sitemap"></i></span>
                                                <select class="form-control select2" style="width: 100%;" name="category" id="category" required>
                                                    <option value="">Select Category</option>
                                                    @foreach($parents as $parent)
                                                        <option value="{{$parent->id}}" @isset($events->category) @if($events->category==$parent->id){{ 'selected' }} @endif @endisset>{{$parent->category_name}}</option>

                                                        @if(count($parent->children))
                                                            {
                                                            @foreach ($parent->children as $submn)
                                                                {
                                                                <option value="{{$submn->id}}" @isset($events->category) @if($events->category==$submn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;++ {{$submn->category_name}}</option>



                                                                @if(count($submn->children))
                                                                    {
                                                                    @foreach ($submn->children as $sub2mn)
                                                                        {
                                                                        <option value="{{$sub2mn->id}}" @isset($events->category) @if($events->category==$sub2mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub2mn->category_name}}</option>


                                                                        @if(count($sub2mn->children))
                                                                            {
                                                                            @foreach ($submn->children as $sub3mn)
                                                                                {
                                                                                <option value="{{$sub3mn->id}}" @isset($events->category) @if($events->category==$sub3mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub3mn->category_name}}</option>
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










                    <div class="form-group {{ $errors->has('metatitle') ? ' has-error' : '' }}">
                      <label>Meta Title</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="metatitle" type="text" class="form-control" name="metatitle" value="{{ isset($events->metatitle) ? $events->metatitle : old('metatitle') }}" required autofocus>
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
                      <input id="metadescription" type="text" class="form-control" name="metadescription" value="{{ isset($events->metadescription) ? $events->metadescription : old('metadescription') }}" required autofocus>
                      </div>
                      @if ($errors->has('metadescription'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('metadescription') }}</strong>
                                    </span>
                      @endif
                    </div>

                    <div class="form-group {{ $errors->has('metakeyword') ? ' has-error' : '' }}">
                      <label>Meta Keywords</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="metakeyword" type="text" class="form-control" name="metakeyword" value="{{ isset($events->metakeyword) ? $events->metakeyword : old('metakeyword') }}" required autofocus>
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
                        <input id="imgdata"  value="{{(isset($events->img))?$events->img:''}}" class="form-control" type="text" name="img">
                      </div>
                      <img id="holder" style="margin-top:15px;max-height:100px;">
                    </div>


                    <div class="form-group">
                      <label>Order</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-sort-numeric-asc"></i></span>
                      <input id="ordering" type="number" class="form-control" name="ordering" value="{{ isset($events->ordering) ? $events->ordering : old('ordering') }}" >
                      </div>
                      </div>



                    <div class="form-group" >
                      <label>Short Description</label>

                      <textarea id="introtext"  name="introtext" class="form-control">{{ isset($events->introtext) ? $events->introtext : old('introtext') }}</textarea>

                    </div>


                    <div class="form-group" >
                      <label>Description</label>
                      <textarea id="article-ckeditor"  name="article_description" class="form-control">{{ isset($events->article_description) ? $events->article_description : old('article_description') }}</textarea>
                    </div>






                  </div>
                  <!-- /.col -->
                  <div class="col-md-6">



                  <div class="form-group {{ $errors->has('location') ? ' has-error' : '' }}">
                      <label>Location</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="location" type="text" class="form-control" name="location" value="{{ isset($events->location) ? $events->location : old('location') }}"  autofocus>
                      </div>
                      @if ($errors->has('location'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('location') }}</strong>
                                    </span>
                      @endif
                    </div>



                    <div class="form-group {{ $errors->has('to_date') ? ' has-error' : '' }}">
                                            <label>To Date</label>
                                            <input id="to_date" type="text" class="form-control" name="to_date" value="{{ isset($events->to_date) ? $events->to_date : old('to_date') }}" >

                                            @if ($errors->has('to_date'))
                                                <span class="help-block">
                                        <strong>{{ $errors->first('to_date') }}</strong>
                                    </span>
                                            @endif
                                        </div>


                                        <div class="form-group {{ $errors->has('from_date') ? ' has-error' : '' }}">
                                            <label>From Date</label>
                                            <input id="from_date" type="text" class="form-control" name="from_date" value="{{ isset($events->from_date) ? $events->from_date : old('from_date') }}" >

                                            @if ($errors->has('from_date'))
                                                <span class="help-block">
                                        <strong>{{ $errors->first('from_date') }}</strong>
                                    </span>
                                            @endif
                                        </div>



                                        <div class="form-group {{ $errors->has('timing') ? ' has-error' : '' }}">
                      <label>Timing</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="timing" type="text" class="form-control" name="timing" value="{{ isset($events->timing) ? $events->timing : old('timing') }}"  autofocus>
                      </div>
                      @if ($errors->has('timing'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('timing') }}</strong>
                                    </span>
                      @endif
                    </div>


                    <div class="form-group {{ $errors->has('validity') ? ' has-error' : '' }}">
                      <label>Validity</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="validity" type="text" class="form-control" name="validity" value="{{ isset($events->validity) ? $events->validity : old('validity') }}"  autofocus>
                      </div>
                      @if ($errors->has('validity'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('validity') }}</strong>
                                    </span>
                      @endif
                    </div>




  <div class="form-group {{ $errors->has('register_url') ? ' has-error' : '' }}">
                      <label>Register URL</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="register_url" type="text" class="form-control" name="register_url" value="{{ isset($events->register_url) ? $events->register_url : old('register_url') }}"  autofocus>
                      </div>
                      @if ($errors->has('register_url'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('register_url') }}</strong>
                                    </span>
                      @endif
                    </div>


                 <div class="form-group">
              <label>External Url</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-link"></i></span>
              <input id="url" type="text" class="form-control" name="url" value="{{ isset($events->url) ? $events->url : old('url') }}" >
              </div>
            </div>


                    <div class="form-group">
                      <label>Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="img1data" data-preview="holder1" class="btn btn-primary" id="lfm1"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="img1data"  value="{{(isset($events->img1))?$events->img1:''}}" class="form-control" type="text" name="img1">
                      </div>
                      <img id="holder1" style="margin-top:15px;max-height:100px;">
                    </div>


                    <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
                      <label>Status</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <select name="status" id="status" class="form-control" required autofocus>
                        <option value="">Select</option>
                        <option value="1" @isset($events->status)  @if($events->status==1){{ 'selected' }} @endif @endisset>Active</option>
                        <option value="0" @isset($events->status)  @if($events->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
                      </select>
                      </div>
                      @if ($errors->has('status'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('status') }}</strong>
                                    </span>
                      @endif
                    </div>

<div class="form-group {{ $errors->has('show_on_event_page') ? ' has-error' : '' }}">
    <label>Show on Event Page</label>
    <div class="input-group">
        <span class="input-group-addon"><i class="fa fa-eye"></i></span>
        <select name="show_on_event_page" id="show_on_event_page" class="form-control" required>
            <option value="Yes" @isset($events->show_on_event_page)  @if($events->show_on_event_page=='Yes'){{ 'selected' }} @endif @endisset>Yes</option>
            <option value="No" @isset($events->show_on_event_page)  @if($events->show_on_event_page=='No'){{ 'selected' }} @endif @endisset>No</option>
        </select>
    </div>
    @if ($errors->has('show_on_event_page'))
        <span class="help-block">
            <strong>{{ $errors->first('show_on_event_page') }}</strong>
        </span>
    @endif
</div>


                    <div class="form-group">
                      <label>Multiple Image</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-picture-o"></i></span>
                        <input id="img2"  class="form-control" type="file" name="img2[]" multiple>
                      </div>
                    </div>


                    <div class="form-group" style="{{(!isset($images[0]['filename']))?'display:none;' :''}}">
                      @if(isset($images)&& $images!='')
                        <table class="table">
                          <thead>
                          <tr>
                              <th scope="col">Image</td>                             
                              <th scope="col">Delete</th>
                          </tr>
                          </thead>
                          <tbody>
                          @foreach($images as $image)
                            <tr>
                              <td><img src="{{asset($image->filename)}}" width="100" height="100"></td>
                                
                              <td>
                                @if (Sentinel::getUser()->hasAccess(['Event.ImageDestroy']))
                                  <a href="{{ env('APP_URL') }}/admin-dashboard/event/edit/{{ $events->id }}/imagedestroy/{{ $image->id }}" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
                                @endif
                              </td>
                            </tr>
                          @endforeach
                        </table>
                      @endif
                    </div>


                      <!-- /.form-group -->
















                  </div>
                  <!-- /.col -->

                </div>
                <!-- /.row -->
                <div class="box-footer">



                  @empty($events)
                    <button type="submit" class="btn btn-primary">Add Event</button>
                  @endempty

                  @isset($events)
                    <button type="submit" class="btn btn-primary">Update Event</button>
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



    <!-- /.row -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-datepicker/1.5.0/js/bootstrap-datepicker.js"></script>
    <script type="text/javascript">
        $(function() {
            $( "#to_date" ).datepicker({
                changeMonth: true,
                changeYear: true,
                format: 'yyyy-mm-dd'
            });


            $( "#from_date" ).datepicker({
                changeMonth: true,
                changeYear: true,
                format: 'yyyy-mm-dd'
            });

        });
    </script>







@endsection
