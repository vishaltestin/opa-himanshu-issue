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
      Quiz
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/quiz">Quiz Management</a></li>
      <li><a href="#">Quiz Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Quiz Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/admin-dashboard/quiz" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>
      @empty($articles)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/quiz/add/new" enctype="multipart/form-data">
          @endempty

          @isset($articles)
            <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/quiz/edit/{{$articles->id}}" enctype="multipart/form-data">
              @endisset


              {{ csrf_field() }}
              <div class="box-body">
                <div class="row">
                  <div class="col-md-6">


                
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







                    <div class="form-group {{ $errors->has('question') ? ' has-error' : '' }}">
                      <label>Question</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="question" type="text" class="form-control" name="question" value="{{ isset($articles->question) ? $articles->question : old('question') }}" required autofocus>
                      </div>
                      @if ($errors->has('question'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('question') }}</strong>
                                    </span>
                      @endif
                    </div>


                    <div class="form-group">
                      <label>Question Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="question_img" data-preview="holder" class="btn btn-primary" id="lfm"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="question_img"  value="{{(isset($articles->question_img))?$articles->question_img:''}}" class="form-control" type="text" name="question_img">
                      </div>
                      <img id="holder" style="margin-top:15px;max-height:100px;">
                    </div>


                  

                  
 <div class="form-group {{ $errors->has('answer') ? ' has-error' : '' }}">
                      <label>Currect Answer</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <select name="answer" id="answer" class="form-control" required autofocus>
                      <option value="">Select</option> 
                      <option value="A"  @isset($articles->answer)  @if($articles->answer=="A"){{ 'selected' }} @endif @endisset>A</option>
                      <option value="B"  @isset($articles->answer)  @if($articles->answer=="B"){{ 'selected' }} @endif @endisset>B</option>
                      <option value="C"  @isset($articles->answer)  @if($articles->answer=="C"){{ 'selected' }} @endif @endisset>C</option>
                      <option value="D"  @isset($articles->answer)  @if($articles->answer=="D"){{ 'selected' }} @endif @endisset>D</option>
                      </select>
                      </div>
                      @if ($errors->has('answer'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('answer') }}</strong>
                                    </span>
                      @endif
                    </div>


                    <div class="form-group" >
                      <label>Hints</label>

                      <textarea id="did_you_know"  name="did_you_know" class="form-control">{{ isset($articles->did_you_know) ? $articles->did_you_know : old('did_you_know') }}</textarea>

                    </div>








                    <div class="form-group {{ $errors->has('option_A') ? ' has-error' : '' }}">
                      <label>Anwer Option A</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="option_A" type="text" class="form-control" name="option_A" value="{{ isset($articles->option_A) ? $articles->option_A : old('option_A') }}" required autofocus>
                      </div>
                      @if ($errors->has('option_A'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('option_A') }}</strong>
                                    </span>
                      @endif
                    </div>

                    <div class="form-group">
                      <label>Anwer Option A Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="option_A_img" data-preview="holder1" class="btn btn-primary" id="lfm1"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="option_A_img"  value="{{(isset($articles->option_A_img))?$articles->option_A_img:''}}" class="form-control" type="text" name="option_A_img">
                      </div>
                      <img id="holder1" style="margin-top:15px;max-height:100px;">
                    </div>







                    <div class="form-group {{ $errors->has('option_B') ? ' has-error' : '' }}">
                      <label>Anwer Option B</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="option_B" type="text" class="form-control" name="option_B" value="{{ isset($articles->option_B) ? $articles->option_B : old('option_B') }}" required autofocus>
                      </div>
                      @if ($errors->has('option_B'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('option_B') }}</strong>
                                    </span>
                      @endif
                    </div>

                    <div class="form-group">
                      <label>Anwer Option B Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="option_B_img" data-preview="holder2" class="btn btn-primary" id="lfm2"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="option_B_img"  value="{{(isset($articles->option_B_img))?$articles->option_B_img:''}}" class="form-control" type="text" name="option_B_img">
                      </div>
                      <img id="holder2" style="margin-top:15px;max-height:100px;">
                    </div>







                  </div>
                  <!-- /.col -->
                  <div class="col-md-6">


                    


                    <div class="form-group {{ $errors->has('option_C') ? ' has-error' : '' }}">
                      <label>Anwer Option C</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="option_C" type="text" class="form-control" name="option_C" value="{{ isset($articles->option_C) ? $articles->option_C : old('option_C') }}"  autofocus>
                      </div>
                      @if ($errors->has('option_C'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('option_C') }}</strong>
                                    </span>
                      @endif
                    </div>

                    <div class="form-group">
                      <label>Anwer Option C Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="option_C_img" data-preview="holder3" class="btn btn-primary" id="lfm3"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="option_C_img"  value="{{(isset($articles->option_C_img))?$articles->option_C_img:''}}" class="form-control" type="text" name="option_C_img">
                      </div>
                      <img id="holder3" style="margin-top:15px;max-height:100px;">
                    </div>






                    <div class="form-group {{ $errors->has('option_D') ? ' has-error' : '' }}">
                      <label>Anwer Option D</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                      <input id="option_D" type="text" class="form-control" name="option_D" value="{{ isset($articles->option_D) ? $articles->option_D : old('option_D') }}"  autofocus>
                      </div>
                      @if ($errors->has('option_D'))
                        <span class="help-block">
                                        <strong>{{ $errors->first('option_D') }}</strong>
                                    </span>
                      @endif
                    </div>

                    <div class="form-group">
                      <label>Anwer Option D Image</label>
                      <div class="input-group">
                        <span class="input-group-btn"><a  data-input="option_D_img" data-preview="holder4" class="btn btn-primary" id="lfm4"><i class="fa fa-picture-o"></i> Choose</a></span>
                        <input id="option_D_img"  value="{{(isset($articles->option_D_img))?$articles->option_D_img:''}}" class="form-control" type="text" name="option_D_img">
                      </div>
                      <img id="holder4" style="margin-top:15px;max-height:100px;">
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




              
















                  </div>
                  <!-- /.col -->

                </div>
                <!-- /.row -->
                <div class="box-footer">



                  @empty($articles)
                    <button type="submit" class="btn btn-primary">Add Quiz</button>
                  @endempty

                  @isset($articles)
                    <button type="submit" class="btn btn-primary">Update Quiz</button>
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
    lfm('lfm2', 'image', {prefix: domains});
    lfm('lfm3', 'image', {prefix: domains});
    lfm('lfm4', 'image', {prefix: domains});
</script>
@endsection
