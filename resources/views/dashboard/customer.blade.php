@extends('dashboard/layouts.master')
@section('content')


    <!-- DataTables -->
    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



  @include('dashboard/layouts.action')

  <section class="content-header">
    <h1>
        Customer Management
    </h1>
    <ol class="breadcrumb">
      <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="#">Customer Management</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Customer Listing</h3>



        <div class="box-tools pull-right">


            <form action="" method="post" enctype="multipart/form-data" name="searchFltr" class="searchFltr">
            {{ csrf_field() }}
            Start Date <input type="text" data-inputmask="'alias': 'yyyy-mm-dd'" data-mask name="start_date" id="start_date" value="" required>
            End Date <input type="text"  data-inputmask="'alias': 'yyyy-mm-dd'" data-mask name="end_date" id="end_date" value="" required>
            @if (Sentinel::getUser()->hasAccess(['Customer.ExportToExcel']))
                <button class="btn-primary" title="ExportToExcel"><i class="ace-icon fa 	fa-file-excel-o  icon-only bigger-100"></i></button>
            @endif
            </form>



            &nbsp;&nbsp;

        @if (Sentinel::getUser()->hasAccess(['Customer.AddCustomer']))
            <a href="{{ env('APP_URL') }}/dashboard/customer/add/new"><button class="btn-success" title="Add Customer"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
          @endif

          @if (Sentinel::getUser()->hasAccess(['Customer.Activate']))
            <a href="javascript:act_rec('{{ env('APP_URL') }}/dashboard/customer');"><button class="btn-info" title="Publish"><i class="ace-icon fa fa-eye icon-only bigger-100"></i> </button></a>
          @endif

          @if (Sentinel::getUser()->hasAccess(['Customer.Deactivate']))
            <a href="javascript:inact_rec('{{ env('APP_URL') }}/dashboard/customer');"><button class="btn-warning" title="Unpublish"><i class="ace-icon fa 	fa-eye-slash  icon-only bigger-100"></i></button></a>
          @endif




          @if (Sentinel::getUser()->hasAccess(['Customer.Destroy']))
            <a href="javascript:del_rec('{{ env('APP_URL') }}/dashboard/customer');"><button class="btn-danger" title="Delete"><i class="ace-icon fa fa-trash-o  icon-only bigger-100"></i></button></a>
          @endif







        </div>

      </div>
      <!-- /.box-header -->
      <div class="box-body">

        <div class="panel-body">

          <form action="" method="post" enctype="multipart/form-data" name="form">

            @if(session('error'))
              <div class="alert alert-danger">
                {{session('error')}}
              </div>
            @endif

            @if(session('success'))
              <div class="alert alert-success">
                {{session('success')}}
              </div>
            @endif

            {{ csrf_field() }}




                <table id="example2" class="table table-bordered table-striped table-hover">
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>State</th>
                        <th>City</th>
                        <th>Type</th>
                        <th>Create Date</th>
                        <th><input	name="allchk" value="yes" type="checkbox" onClick="Check(document.form.chkid)"  />   All</th>
                    </tr>
                    </thead>
                    <tbody>





                    </tbody>
                </table>




          </form>
          <!-- /.table-responsive -->

        </div>




      </div>
      <!-- /.box-body -->
    </div>
  </section>

@endsection

@section('javascript')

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

    <!-- DataTables -->
<script src="{{ env('APP_URL') }}/bower_components/datatables.net/js/jquery.dataTables.min.js"></script>
<script src="{{ env('APP_URL') }}/bower_components/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
<!-- SlimScroll -->
<script src="{{ env('APP_URL') }}/bower_components/jquery-slimscroll/jquery.slimscroll.min.js"></script>
<!-- page script -->
<script>
    $(function () {
        $('#example1').DataTable()
        $('#example2').DataTable({
            "processing": true,
            "serverSide": true,
            'paging'      : true,
            'lengthChange': true,
            'searching'   : true,
            'info'        : true,
            'autoWidth'   : true,
            "ajax":{
                "url": "{{ env('APP_URL') }}/dashboard/customerAjax",
                "dataType": "json",
                "type": "POST",
                "data":{ _token: "{{csrf_token()}}"}

            },
            aoColumns: [
                { mData: "first_name" },
                { mData: "email" },
                { mData: "Mobile" },
                { mData: "State" },
                { mData: "City" },
                { mData: "user_type" },
                { mData: "created_at" },
                {mData: 'action', name: 'action', orderable: false, searchable: false}
            ],
            order: [[6, 'DESC']],
            columnDefs: [{
                targets: [6],
                orderable: false
            }]
        })
    })
</script>
@endsection
