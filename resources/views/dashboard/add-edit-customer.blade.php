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
      Customer
      <small>Management</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/dashboard/customer">Customer Management</a></li>
      <li><a href="#">Customer Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Customer Add / Edit</h3>

        <div class="box-tools pull-right">

          <a href="{{ env('APP_URL') }}/dashboard/customer" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>

        </div>
      </div>
      <!-- /.box-header -->
      <div class="box-body">


        @empty($customers)
          <form role="form" method="POST" action="{{ env('APP_URL') }}/dashboard/customer/add/new">
            @endempty

            @isset($customers)
              <form role="form" method="POST" action="{{ env('APP_URL') }}/dashboard/customer/edit/{{$customers->id}}">
                @endisset

                {{ csrf_field() }}
                <div class="row">
                  <div class="col-md-6">

                    <div class="form-group {{ $errors->has('First_Name') ? ' has-error' : '' }}">
                      <label>First Name</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                        <input id="First_Name" type="text" class="form-control"  placeholder="First Name *" name="First_Name" value="{{ isset($customers->First_Name) ? $customers->First_Name : old('First_Name') }}" required autofocus>
                      </div>

                      @if ($errors->has('First_Name'))
                        <span class="help-block"><strong>{{ $errors->first('First_Name') }}</strong></span>
                      @endif

                    </div>




                    <div class="form-group {{ $errors->has('email') ? ' has-error' : '' }}">
                      <label>Email ID</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-envelope"></i></span>
                        <input id="email" type="email" class="form-control" name="email" placeholder="Email *" value="{{ isset($customers->email) ? $customers->email : old('email') }}" required autofocus>
                      </div>
                      @if ($errors->has('email'))
                        <span class="help-block"><strong>{{ $errors->first('email') }}</strong></span>
                      @endif
                    </div>


                    <div class="form-group {{ $errors->has('Mobile') ? ' has-error' : '' }}">
                      <label>Mobile</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-envelope"></i></span>
                        <input id="Mobile" type="tel" class="form-control" name="Mobile" placeholder="Mobile *" value="{{ isset($customers->Mobile) ? $customers->Mobile : old('Mobile') }}" required autofocus>
                      </div>
                      @if ($errors->has('Mobile'))
                        <span class="help-block"><strong>{{ $errors->first('Mobile') }}</strong></span>
                      @endif
                    </div>


                    <div class="form-group {{ $errors->has('Gender') ? ' has-error' : '' }}">
                      <label>Gender</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-envelope"></i></span>


                        <select name="Gender" id="Gender" class="form-control">
                          <option value=""> Select</option>

                          @if(old('Gender')!='') <option value="{{old('Gender')}}" selected>{{ucfirst(old('Gender'))}}</option>  @endif

                          <option value="male" @isset($customers->Gender)  @if($customers->Gender=='male'){{ 'selected' }} @endif @endisset>Male</option>
                          <option value="female" @isset($customers->Gender)  @if($customers->Gender=='female'){{ 'selected' }} @endif @endisset>Female</option>
                        </select>
                            </div>
                      @if ($errors->has('Gender'))
                        <span class="help-block"><strong>{{ $errors->first('Gender') }}</strong></span>
                      @endif
                    </div>



                    <div class="form-group {{ $errors->has('Address') ? ' has-error' : '' }}">
                      <label>Address</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-envelope"></i></span>
                        <input id="Address" type="text" class="form-control" name="Address" placeholder="Address *" value="{{ isset($customers->Address) ? $customers->Address : old('Address') }}" required autofocus>
                      </div>
                      @if ($errors->has('Address'))
                        <span class="help-block"><strong>{{ $errors->first('Address') }}</strong></span>
                      @endif
                    </div>



                    <div class="form-group {{ $errors->has('State') ? ' has-error' : '' }}">
                      <label>State</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-envelope"></i></span>


                        <select name="State" id="State" class="form-control">
                          <option value=""> Select</option>
                          @if(old('State')!='') <option value="{{old('State')}}" selected >{{old('State')}}</option>  @endif

                          <option value="Andaman and Nicobar Islands" @isset($customers->State)  @if($customers->State=='Andaman and Nicobar Islands'){{ 'selected' }} @endif @endisset>Andaman and Nicobar Islands</option>
                          <option value="Andhra Pradesh" @isset($customers->State)  @if($customers->State=='Andhra Pradesh'){{ 'selected' }} @endif @endisset>Andhra Pradesh</option>
                          <option value="Arunachal Pradesh" @isset($customers->State)  @if($customers->State=='Arunachal Pradesh'){{ 'selected' }} @endif @endisset>Arunachal Pradesh</option>
                          <option value="Assam" @isset($customers->State)  @if($customers->State=='Assam'){{ 'selected' }} @endif @endisset>Assam</option>
                          <option value="Bihar" @isset($customers->State)  @if($customers->State=='Bihar'){{ 'selected' }} @endif @endisset>Bihar</option>
                          <option value="Chandigarh" @isset($customers->State)  @if($customers->State=='Chandigarh'){{ 'selected' }} @endif @endisset>Chandigarh</option>
                          <option value="Chhattisgarh" @isset($customers->State)  @if($customers->State=='Chhattisgarh'){{ 'selected' }} @endif @endisset>Chhattisgarh</option>
                          <option value="Dadra and Nagar Haveli" @isset($customers->State)  @if($customers->State=='Dadra and Nagar Haveli'){{ 'selected' }} @endif @endisset>Dadra and Nagar Haveli</option>
                          <option value="Daman and Diu" @isset($customers->State)  @if($customers->State=='Daman and Diu'){{ 'selected' }} @endif @endisset>Daman and Diu</option>
                          <option value="Delhi" @isset($customers->State)  @if($customers->State=='Delhi'){{ 'selected' }} @endif @endisset>Delhi</option>
                          <option value="Goa" @isset($customers->State)  @if($customers->State=='Goa'){{ 'selected' }} @endif @endisset>Goa</option>
                          <option value="Gujarat" @isset($customers->State)  @if($customers->State=='Gujarat'){{ 'selected' }} @endif @endisset>Gujarat</option>
                          <option value="Haryana" @isset($customers->State)  @if($customers->State=='Haryana'){{ 'selected' }} @endif @endisset>Haryana</option>
                          <option value="Himachal Pradesh" @isset($customers->State)  @if($customers->State=='Himachal Pradesh'){{ 'selected' }} @endif @endisset>Himachal Pradesh</option>
                          <option value="Jammu and Kashmir" @isset($customers->State)  @if($customers->State=='Jammu and Kashmir'){{ 'selected' }} @endif @endisset>Jammu and Kashmir</option>
                          <option value="Jharkhand" @isset($customers->State)  @if($customers->State=='Jharkhand'){{ 'selected' }} @endif @endisset>Jharkhand</option>
                          <option value="Karnataka" @isset($customers->State)  @if($customers->State=='Karnataka'){{ 'selected' }} @endif @endisset>Karnataka</option>
                          <option value="Kerala" @isset($customers->State)  @if($customers->State=='Kerala'){{ 'selected' }} @endif @endisset>Kerala</option>
                          <option value="Lakshadweep" @isset($customers->State)  @if($customers->State=='Lakshadweep'){{ 'selected' }} @endif @endisset>Lakshadweep</option>
                          <option value="Madhya Pradesh" @isset($customers->State)  @if($customers->State=='Madhya Pradesh'){{ 'selected' }} @endif @endisset>Madhya Pradesh</option>
                          <option value="Maharashtra" @isset($customers->State)  @if($customers->State=='Maharashtra'){{ 'selected' }} @endif @endisset>Maharashtra</option>
                          <option value="Manipur" @isset($customers->State)  @if($customers->State=='Manipur'){{ 'selected' }} @endif @endisset>Manipur</option>
                          <option value="Meghalaya" @isset($customers->State)  @if($customers->State=='Meghalaya'){{ 'selected' }} @endif @endisset>Meghalaya</option>
                          <option value="Mizoram" @isset($customers->State)  @if($customers->State=='Mizoram'){{ 'selected' }} @endif @endisset>Mizoram</option>
                          <option value="Nagaland" @isset($customers->State)  @if($customers->State=='Nagaland'){{ 'selected' }} @endif @endisset>Nagaland</option>
                          <option value="Orissa" @isset($customers->State)  @if($customers->State=='Orissa'){{ 'selected' }} @endif @endisset>Orissa</option>
                          <option value="Pondicherry" @isset($customers->State)  @if($customers->State=='Pondicherry'){{ 'selected' }} @endif @endisset>Pondicherry</option>
                          <option value="Punjab" @isset($customers->State)  @if($customers->State=='Punjab'){{ 'selected' }} @endif @endisset>Punjab</option>
                          <option value="Rajasthan" @isset($customers->State)  @if($customers->State=='Rajasthan'){{ 'selected' }} @endif @endisset>Rajasthan</option>
                          <option value="Sikkim" @isset($customers->State)  @if($customers->State=='Sikkim'){{ 'selected' }} @endif @endisset>Sikkim</option>
                          <option value="Tamil Nadu" @isset($customers->State)  @if($customers->State=='Tamil Nadu'){{ 'selected' }} @endif @endisset>Tamil Nadu</option>
                          <option value="Telangana" @isset($customers->State)  @if($customers->State=='Telangana'){{ 'selected' }} @endif @endisset>Telangana</option>
                          <option value="Tripura" @isset($customers->State)  @if($customers->State=='Tripura'){{ 'selected' }} @endif @endisset>Tripura</option>
                          <option value="Uttaranchal" @isset($customers->State)  @if($customers->State=='Uttaranchal'){{ 'selected' }} @endif @endisset>Uttaranchal</option>
                          <option value="Uttar Pradesh" @isset($customers->State)  @if($customers->State=='Uttar Pradesh'){{ 'selected' }} @endif @endisset>Uttar Pradesh</option>
                          <option value="West Bengal" @isset($customers->State)  @if($customers->State=='West Bengal'){{ 'selected' }} @endif @endisset>West Bengal</option>

                        </select>



                      </div>
                      @if ($errors->has('State'))
                        <span class="help-block"><strong>{{ $errors->first('State') }}</strong></span>
                      @endif
                    </div>


                    <div class="form-group {{ $errors->has('City') ? ' has-error' : '' }}">
                      <label>City</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-envelope"></i></span>
                        <input id="City" type="text" class="form-control" name="City" placeholder="City *" value="{{ isset($customers->City) ? $customers->City : old('City') }}" required autofocus>
                      </div>
                      @if ($errors->has('City'))
                        <span class="help-block"><strong>{{ $errors->first('City') }}</strong></span>
                      @endif
                    </div>

                    <div class="form-group">

                      <div class="input-group">
                        <input type="checkbox" name="TermsConditions" id="TermsConditions" value="Yes"   @isset($customers->term)  @if($customers->term=='Yes'){{ 'checked' }} @endif @endisset class="{{ $errors->has('TermsConditions') ? 'input-error' : '' }}"> Clicking on submit means you agree with our <a href="{{url('term-and-conditions')}}" target="_blank"> Terms & Conditions </a> and <a href="{{url('privacy-policy')}}"> Privacy Policy.</a>
                      </div>

                      @if ($errors->has('TermsConditions'))
                        <span class="help-block"><strong>{{ $errors->first('TermsConditions') }}</strong></span>
                      @endif
                    </div>

                  </div>
                  <!-- /.col -->
                  <div class="col-md-6">

                    <div class="form-group {{ $errors->has('Last_Name') ? ' has-error' : '' }}">
                      <label>Last Name</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                        <input id="Last_Name" type="text" class="form-control" placeholder="Last Name *" name="Last_Name" value="{{ isset($customers->Last_Name) ? $customers->Last_Name : old('Last_Name') }}" required autofocus>
                      </div>
                      @if ($errors->has('Last_Name'))
                        <span class="help-block"><strong>{{ $errors->first('Last_Name') }}</strong></span>
                      @endif
                    </div>

                    <!-- /.form-group -->


                    <div class="form-group {{ $errors->has('password') ? ' has-error' : '' }}">
                      <label>Password</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-lock"></i></span>
                        <input id="password" type="password" class="form-control" placeholder="Password *" name="password" value="" required autofocus>
                      </div>
                      @if ($errors->has('password'))
                        <span class="help-block"><strong>{{ $errors->first('password') }}</strong></span>
                      @endif
                    </div>



                    <div class="form-group {{ $errors->has('password') ? ' has-error' : '' }}">
                      <label>Confirm Password</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-lock"></i></span>
                        <input id="password-confirm" type="password" class="form-control" placeholder="Confirm Password *" name="password_confirmation" value="" required autofocus>
                      </div>
                      @if ($errors->has('password-confirm'))
                        <span class="help-block"><strong>{{ $errors->first('password-confirm') }}</strong></span>
                      @endif
                    </div>



                    <div class="form-group">
                      <label>Date of Birth</label>
                      <div class="input-group">

                        <select name="Day" id="Day"  class="{{ $errors->has('Day') ? 'input-error' : '' }} form-control" style="width: 150px;"  required autofocus>
                          <option value=""> Select</option>

                          @if(old('Day')!='') <option value="{{old('Day')}}" selected>{{old('Day')}}</option>  @endif

                          @for ($d = 1; $d < 32; $d++)
                            <option value="{{ $d }}"  @isset($customers->Day)  @if($customers->Day==$d){{ 'selected' }} @endif @endisset>{{ $d }}</option>
                          @endfor

                        </select>


                        <select name="Month" id="Month"   class="{{ $errors->has('Month') ? 'input-error' : '' }} form-control" style="width: 150px;"  required autofocus>
                          <option value=""> Select</option>

                          @if(old('Month')!='') <option value="{{old('Month')}}" selected>{{old('Month')}}</option>  @endif

                          <option value="January" @isset($customers->Month)  @if($customers->Month=='January'){{ 'selected' }} @endif @endisset>January</option>
                          <option value="February" @isset($customers->Month)  @if($customers->Month=='February'){{ 'selected' }} @endif @endisset>February</option>
                          <option value="March" @isset($customers->Month)  @if($customers->Month=='March'){{ 'selected' }} @endif @endisset>March</option>
                          <option value="April" @isset($customers->Month)  @if($customers->Month=='April'){{ 'selected' }} @endif @endisset>April</option>
                          <option value="May" @isset($customers->Month)  @if($customers->Month=='May'){{ 'selected' }} @endif @endisset>May</option>
                          <option value="June" @isset($customers->Month)  @if($customers->Month=='June'){{ 'selected' }} @endif @endisset>June</option>
                          <option value="July" @isset($customers->Month)  @if($customers->Month=='July'){{ 'selected' }} @endif @endisset>July</option>
                          <option value="August" @isset($customers->Month)  @if($customers->Month=='August'){{ 'selected' }} @endif @endisset>August</option>
                          <option value="September" @isset($customers->Month)  @if($customers->Month=='September'){{ 'selected' }} @endif @endisset>September</option>
                          <option value="October" @isset($customers->Month)  @if($customers->Month=='October'){{ 'selected' }} @endif @endisset>October</option>
                          <option value="November" @isset($customers->Month)  @if($customers->Month=='November'){{ 'selected' }} @endif @endisset>November</option>
                          <option value="December" @isset($customers->Month)  @if($customers->Month=='December'){{ 'selected' }} @endif @endisset>December</option>
                        </select>



                        <select name="Year" id="Year" class="{{ $errors->has('Year') ? 'input-error' : '' }} form-control" style="width: 150px;"  required autofocus>
                          <option value=""> Select</option>
                          @if(old('Year')!='') <option value="{{old('Year')}}" selected>{{old('Year')}}</option>  @endif
                          @for ($y = date('Y'); $y > 1950; $y--)
                            <option value="{{$y}}" @isset($customers->Year)  @if($customers->Year==$y){{ 'selected' }} @endif @endisset>{{$y}}</option>
                          @endfor
                        </select>

                      </div>

                    </div>



                    <div class="form-group {{ $errors->has('Landmark') ? ' has-error' : '' }}">
                      <label>Landmark</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-lock"></i></span>
                        <input id="Landmark" type="text" class="form-control" placeholder="Landmark *" name="Landmark" value="{{ isset($customers->Landmark) ? $customers->Landmark : old('Landmark') }}" required autofocus>
                      </div>
                      @if ($errors->has('Landmark'))
                        <span class="help-block"><strong>{{ $errors->first('Landmark') }}</strong></span>
                      @endif
                    </div>


                    <div class="form-group {{ $errors->has('PinCode') ? ' has-error' : '' }}">
                      <label>Pin code</label>
                      <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-lock"></i></span>
                        <input id="PinCode" type="text" class="form-control" placeholder="Pin Code *" name="PinCode" value="{{ isset($customers->PinCode) ? $customers->PinCode : old('PinCode') }}" required autofocus>
                      </div>
                      @if ($errors->has('PinCode'))
                        <span class="help-block"><strong>{{ $errors->first('PinCode') }}</strong></span>
                      @endif
                    </div>

                    <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
                      <label>Status</label>
                      <select class="form-control select2" style="width: 100%;" name="status" id="status" required autofocus>
                        <option value="">Select Status</option>
                        <option value="1" @isset($customers->status)  @if($customers->status==1){{ 'selected' }} @endif @endisset>Active</option>
                        <option value="0" @isset($customers->status)  @if($customers->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
                      </select>
                      @if ($errors->has('status'))
                        <span class="help-block"><strong>{{ $errors->first('status') }}</strong></span>
                      @endif
                    </div>
                    <!-- /.form-group -->


                </div>
                <!-- /.row -->








                <div class="box-footer">

                  @empty($customers)
                    @if (Sentinel::getUser()->hasAccess(['Customer.AddCustomer']))
                      <button type="submit" class="btn btn-primary">Add Customer</button>
                    @endif
                  @endempty

                  @isset($customers)
                    @if (Sentinel::getUser()->hasAccess(['Customer.EditCustomer']))
                      <button type="submit" class="btn btn-primary">Update Customer</button>
                    @endif

                  @endisset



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

<script>
      $(document).ready(function(){
          $('.form-control2').each(function(){
              var $services = $(this).find('.hidden-field-checkbox2');
              var $selectServices = $(this).find('.selectServices');
              $selectServices.change(function(){
                  var allVals = [];
                  $(this).parents('.form-control2').find('.selectServices:checked').each(function() {
                      allVals.push($(this).val());
                  });
                  $services.val(allVals);
              });
          })
      })
</script>
@endsection
