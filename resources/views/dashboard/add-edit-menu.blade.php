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
      Menu
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/menu">Menu Management</a></li>
      <li><a href="#">Menu Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Menu Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/admin-dashboard/menu" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>
      <!-- /.box-header -->

      @empty($menus)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/menu/add/new" enctype="multipart/form-data">
          @endempty

          @isset($menus)
            <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/menu/edit/{{$menus->id}}" enctype="multipart/form-data">
              @endisset


              {{ csrf_field() }}

      <div class="box-body">


        <div class="row">
          <div class="col-md-6">





            <div class="form-group {{ $errors->has('title') ? ' has-error' : '' }}">
              <label>Menu Title</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <input id="title" type="text" class="form-control" name="title" value="{{ isset($menus->title) ? $menus->title : old('title') }}" required autofocus>
              </div>
              @if ($errors->has('title'))
                <span class="help-block">
                <strong>{{ $errors->first('title') }}</strong>
                </span>
              @endif
            </div>



            <div class="form-group">
              <label>Hint</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <input id="hint" type="text" class="form-control" name="hint" value="{{ isset($menus->hint) ? $menus->hint : old('hint') }}" >
              </div>
            </div>





            <div class="form-group">
              <label>Parent Menu</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-sitemap"></i></span>
              <select class="form-control select2" style="width: 100%;" name="parent_id" id="parent_id">
                <option value="">Select Parent Menu</option>
                @foreach($parents as $parent)
                  <option value="{{$parent->id}}" @isset($menus->parent_id) @if($menus->parent_id==$parent->id){{ 'selected' }} @endif @endisset>{{$parent->title}}</option>

                  @if(count($parent->children))
                    {
                    @foreach ($parent->children as $submn)
                      {
                      <option value="{{$submn->id}}" @isset($menus->id) @if($menus->parent_id==$submn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;++ {{$submn->title}}</option>



                      @if(count($submn->children))
                        {
                        @foreach ($submn->children as $sub2mn)
                          {
                          <option value="{{$sub2mn->id}}" @isset($menus->parent_id) @if($menus->id==$sub2mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub2mn->title}}</option>


                          @if(count($sub2mn->children))
                            {
                            @foreach ($submn->children as $sub3mn)
                              {
                              <option value="{{$sub3mn->id}}" @isset($menus->parent_id) @if($menus->id==$sub3mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub3mn->title}}</option>
                              
                              @if(count($sub3mn->children))
                             {
                            @foreach ($submn->children as $sub4mn)
                              {
                             <option value="{{$sub4mn->id}}" @isset($menus->parent_id) @if($menus->id==$sub4mn->id){{ 'selected' }} @endif @endisset>    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;++ {{$sub4mn->title}}</option>
                              
                            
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

            <div class="form-group">
              <label>Banner Link</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-link"></i></span>
                <select  name="banner_id" id="banner_id"  class="form-control select2" style="width: 100%;" data-placeholder="Select Banner">
                  <option value="">Select</option>
                  @foreach($banners as $banner)
                    <option value="{{$banner->id}}" @isset($menus->banner_id) @if($menus->banner_id==$banner->id){{ 'selected' }} @endif @endisset>{{$banner->name}}</option>
                  @endforeach
                </select>
              </div>
            </div>
            <!-- /.form-group -->


            <div class="form-group">
              <label>Left Section</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-align-left"></i></span>
              <select name="left_block" id="left_block" class="form-control" >
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
              </div>
            </div>


            <div class="form-group">
              <label>File</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-picture-o"></i></span>
                <input  type="file" class="form-control" name="file" value="{{(isset($menus->file))?$menus->file:''}}" >
              </div>
            </div>



            <div class="form-group">
              <label>Order</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-sort-numeric-asc"></i></span>
              <input id="ordering" type="number" class="form-control" name="ordering" value="{{ isset($menus->ordering) ? $menus->ordering : old('ordering') }}" >
              </div>
            </div>



            <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
              <label>Status</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <select name="status" id="status" class="form-control" required autofocus>
                <option value="">Select</option>
                <option value="1" @isset($menus->status)  @if($menus->status==1){{ 'selected' }} @endif @endisset>Active</option>
                <option value="0" @isset($menus->status)  @if($menus->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
              </select>
              </div>
              @if ($errors->has('status'))
                <span class="help-block"><strong>{{ $errors->first('status') }}</strong></span>
              @endif
            </div>


            <!-- /.form-group -->



          </div>
          <!-- /.col -->
          <div class="col-md-6">




            <div class="form-group {{ $errors->has('alias') ? ' has-error' : '' }}">
              <label>Alias Title</label>
              <div class="input-group">
              <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <input id="alias" type="text" class="form-control" name="alias" value="{{ isset($menus->alias) ? $menus->alias : old('alias') }}" required autofocus>
              </div>
              @if ($errors->has('alias'))
                <span class="help-block"><strong>{{ $errors->first('alias') }}</strong></span>
              @endif
            </div>


            <div class="form-group">
              <label>Menu Position</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>
              <select name="menutype" id="menutype" class="form-control select2" style="width: 100%;" data-placeholder="Select Menu Position" required>
                <option value="">Select</option>
                @foreach($positions as $position)
                  <option value="{{$position->id}}" @isset($menus->menutype) @if($menus->menutype==$position->id){{ 'selected' }} @endif @endisset>{{$position->name}}</option>
                @endforeach
              </select>
              </div>
            </div>
            <!-- /.form-group -->



       <div class="form-group">
              <label>Role Type</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>
             
              @php
                              if(isset($menus->type))
                              {
                                  $ctid = $menus->type;
                                  $varct=explode(',',$ctid);
                              }
                          @endphp
             
                <select name="type[]" id="type" class="form-control select2" style="width: 100%;" data-placeholder="Select Type" multiple required>
                <option value="">Select</option>
            
                  <option value="student" @isset($menus->type) @foreach($varct as $cats){{ $cats == 'student' ? 'selected' : '' }}@endforeach @endisset>Student</option>
                  <option value="teacher" @isset($menus->type)  @foreach($varct as $cats){{ $cats == 'teacher' ? 'selected' : '' }}@endforeach  @endisset>Teacher</option>
                  <option value="citizen" @isset($menus->type)  @foreach($varct as $cats){{ $cats == 'citizen' ? 'selected' : '' }}@endforeach  @endisset> Citizen / Parent</option>

              </select>
              </div>
            </div>









            <div class="form-group">
              <label>Article Link</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-link"></i></span>
                <select name="article_id" id="article_id" class="form-control select2" style="width: 100%;" data-placeholder="Select Article">
                  <option value="">Select</option>
                  @foreach($articles as $article)
                    <option value="{{$article->id}}" @isset($menus->article_id) @if($menus->article_id==$article->id){{ 'selected' }} @endif @endisset>{{$article->title}}</option>
                  @endforeach
                </select>
              </div>
            </div>
            <!-- /.form-group -->




            <div class="form-group">
              <label>Right Section</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-align-right"></i></span>
              <select name="right_block" id="right_block" class="form-control" >
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
              </div>
            </div>

            <!-- /.form-group -->


            <div class="form-group">
              <label>Image / Icon</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-picture-o"></i></span>
              <input  type="file" class="form-control" name="imgdata" value="{{(isset($menus->imgdata))?$menus->imgdata:''}}" >
              </div>
            </div>



            <div class="form-group">
              <label>External Url</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-link"></i></span>
              <input id="url" type="text" class="form-control" name="url" value="{{ isset($menus->url) ? $menus->url : old('url') }}" >
              </div>
            </div>


            <div class="form-group">
              <label>Footer Order</label>
              <div class="input-group">
              <span class="input-group-addon"><i class="fa fa-sort-numeric-asc"></i></span>
              <input id="footer_ordering" type="number" class="form-control" name="footer_ordering" value="{{ isset($menus->footer_ordering) ? $menus->footer_ordering : old('footer_ordering') }}" >
              </div>
              </div>


          </div>
          <!-- /.col -->

        </div>
        <!-- /.row -->
        <div class="box-footer">


          @empty($menus)
            @if (Sentinel::getUser()->hasAccess(['Menu.AddMenu']))
          <button type="submit" class="btn btn-primary">Submit</button>
            @endif
          @endempty

          @isset($menus)
            @if (Sentinel::getUser()->hasAccess(['Menu.EditMenu']))
                <button type="submit" class="btn btn-primary">Update</button>
            @endif
          @endisset



        </div>


      </div>

            </form>

      <!-- /.box-body -->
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
@endsection
