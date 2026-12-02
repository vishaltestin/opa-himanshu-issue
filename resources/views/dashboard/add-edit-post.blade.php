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
    Media Center
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/post">Media Center Management</a></li>
      <li><a href="#">Media Center Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Media Center Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/admin-dashboard/post" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>


      @empty($post)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/post/add/new" enctype="multipart/form-data">
          @endempty

          @isset($post)
            <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/post/edit/{{$post->id}}" enctype="multipart/form-data">
            @endisset


            {{ csrf_field() }}
      <!-- /.box-header -->
      <div class="box-body">
        <div class="row">
          <div class="col-md-6">


            <div class="form-group {{ $errors->has('title') ? ' has-error' : '' }}">
              <label>Title</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <input id="title" type="text" class="form-control" name="title" value="{{ isset($post->title) ? $post->title : old('title') }}" required autofocus>

              </div>
              @if ($errors->has('title'))
                <span class="help-block"><strong>{{ $errors->first('title') }}</strong></span>
              @endif


            </div>


            
            <div class="form-group {{ $errors->has('slug') ? ' has-error' : '' }}">
              <label>Alias Title</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <input id="slug" type="text" class="form-control" name="slug" value="{{ isset($post->slug) ? $post->slug : old('slug') }}" required>

              </div>
              @if ($errors->has('slug'))
                <span class="help-block"><strong>{{ $errors->first('slug') }}</strong></span>
              @endif


            </div>



            <div class="form-group {{ $errors->has('postdate') ? ' has-error' : '' }}">
              <label>Date</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <input id="postdate" type="date" class="form-control" name="postdate" value="{{ isset($post->postdate) ? $post->postdate : old('postdate') }}" required>

              </div>
              @if ($errors->has('postdate'))
                <span class="help-block"><strong>{{ $errors->first('postdate') }}</strong></span>
              @endif


            </div>









                    <div class="form-group">
                      <label>Thumb Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="image1" data-preview="holder" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="image1"  value="{{(isset($post->image1))?$post->image1 : old('image1')}}" class="form-control" type="text" name="image1">
                      </div>
                      <img id="holder" style="margin-top:15px;max-height:100px;">
                    </div>




                    <div class="form-group">
                      <label>Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="image" data-preview="holder1" class="btn btn-primary" id="lfm1"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="image"  value="{{(isset($post->image))?$post->image : old('image')}}" class="form-control" type="text" name="image">
                      </div>
                      <img id="holder1" style="margin-top:15px;max-height:100px;">
                    </div>



                    <div class="form-group">
                      <label>Banner Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="banner_img" data-preview="holder2" class="btn btn-primary" id="lfm2"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="banner_img"  value="{{(isset($post->banner_img))?$post->banner_img : old('banner_img')}}" class="form-control" type="text" name="banner_img">
                      </div>
                      <img id="holder2" style="margin-top:15px;max-height:100px;">
                    </div>




            <div class="form-group" >
              <label>Short Description</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <textarea id="short"  name="short" class="form-control">{{ isset($post->short) ? $post->short : old('short') }}</textarea>
              </div>
            </div>



            <div class="form-group" >
              <label> Description</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <textarea id="article-ckeditor"  name="body" class="form-control">{{ isset($post->body) ? $post->body : old('body') }}</textarea>
              </div>
            </div>

            <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
              <label>Status</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
              <select name="status" id="status" class="form-control" required autofocus>
                <option value="">Select</option>
                <option value="1" @isset($post->status)  @if($post->status==1){{ 'selected' }} @endif @endisset>Active</option>
                <option value="0" @isset($post->status)  @if($post->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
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
          <div class="col-md-6">

          
       





            <div class="form-group">
                      <label> Category</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>
                        <select class="selectpicker form-control" multiple name="category[]" required data-live-search="true">

@foreach($category as $cat)
<option value="{{$cat->id}}" @if(isset($post->categories)) @foreach($post->categories as $postCategory){{ $postCategory->id == $cat->id ? 'selected' : '' }}@endforeach @endif>{{$cat->name}}</option>
@endforeach

</select>
                      </div>

                    </div>








          




          <div class="form-group {{ $errors->has('metatitle') ? ' has-error' : '' }}">
              <label>Meta Title</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <input id="metatitle" type="text" class="form-control" name="metatitle" value="{{ isset($post->metatitle) ? $post->metatitle : old('metatitle') }}" required autofocus>

              </div>
              @if ($errors->has('metatitle'))
                <span class="help-block"><strong>{{ $errors->first('metatitle') }}</strong></span>
              @endif


            </div>



            <div class="form-group {{ $errors->has('metakeyword') ? ' has-error' : '' }}">
              <label>Meta Keywords</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <input id="metakeyword" type="text" class="form-control" name="metakeyword" value="{{ isset($post->metakeyword) ? $post->metakeyword : old('metakeyword') }}" required autofocus>


              </div>
              @if ($errors->has('metakeyword'))
                <span class="help-block"><strong>{{ $errors->first('metakeyword') }}</strong></span>
              @endif


            </div>



            <div class="form-group {{ $errors->has('metadescription') ? ' has-error' : '' }}">
              <label>Meta Description</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <input id="metadescription" type="text" class="form-control" name="metadescription" value="{{ isset($post->metadescription) ? $post->metadescription : old('metadescription') }}" required autofocus>

              </div>
              @if ($errors->has('metadescription'))
                <span class="help-block"><strong>{{ $errors->first('metadescription') }}</strong></span>
              @endif


            </div>



            <div class="form-group">
                      <label> Tags</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-list-ul"></i></span>
                        <select class="selectpicker form-control" multiple name="tag[]"  data-live-search="true">
                                                    @foreach($tags as $tg)
                                                        <option value="{{$tg->id}}" @if(isset($post->tags)) @foreach($post->tags as $posttag){{ $posttag->id == $tg->id ? 'selected' : '' }}@endforeach @endif >{{$tg->name}}</option>
                                                    @endforeach
                                                </select>
                      </div>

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
                                @if (Sentinel::getUser()->hasAccess(['Post.ImageDestroy']))
                                  <a href="{{ env('APP_URL') }}/dashboard/post/edit/{{ $post->id }}/imagedestroy/{{ $image->id }}" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
                                @endif
                              </td>
                            </tr>
                          @endforeach
                        </table>
                      @endif
                    </div>






           
         


          </div>
          <!-- /.col -->

        </div>
        <!-- /.row -->
        <div class="box-footer">



          @empty($post)
            <button type="submit" class="btn btn-primary">Add Media Center</button>
          @endempty

          @isset($post)
            <button type="submit" class="btn btn-primary">Update Media Center</button>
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
    lfm('lfm2', 'image', {prefix: domains});
</script>
@endsection
