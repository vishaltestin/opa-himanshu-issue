@extends('dashboard/layouts.master')
@section('content')

    <!-- DataTables -->
    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">

    @include('dashboard/layouts.action')
    <section class="content-header">
        <h1>
            OTP Management
        </h1>
        <ol class="breadcrumb">
            <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
            <li><a href="#">OTP Management</a></li>
        </ol>
    </section>

    <section class="content">

        <div class="box box-default">
            <div class="box-header with-border">
                <h3 class="box-title">OTP Listing</h3>

                <div class="box-tools pull-right">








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

                            <table  class="table table-bordered table-striped table-hover display nowrap" id="example1">
                                <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email ID</th>
                                    <th>Mobile</th>
                                    <th>OTP </th>
                                    <th>Status </th>
                                </tr>
                                </thead>
                                <tbody>
                                @php $i=1; @endphp
                                @foreach($otps as $order)
                                <tr>
                                    <td>{{$i}}</td>
                                    <td>{{$order['first_name']}} {{$order['last_name']}}</td>
                                    <td>{{$order['email']}}</td>
                                    <td>{{$order['mobile']}}</td>
                                    <td>{{$order['otp']}}</td>
                                    <td>{{$order['status']}}</td>
                                </tr>
                                @php $i++; @endphp
                                @endforeach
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
                "scrollX": true,
                "ajax":{
                    "url": "{{ env('APP_URL') }}/dashboard/orderAjax",
                    "dataType": "json",
                    "type": "POST",
                    "data":{ _token: "{{csrf_token()}}"}
                },
                deferRender: true,
                "initComplete":function( settings, json){
                    //console.log(json);
                    $(".sorting_disabled input").click(function ()
                    {
                        $('input.checkbtn:checkbox').not(this).prop('checked', this.checked);
                    });
                },
                columns: [
                    {data: 'first_name', name: 'registers.first_name'},
                    {data: 'email', name: 'registers.email'},
                    {data: 'mobile', name: 'registers.mobile'},
                    {data: 'type_name', name: 'orders.type_name'},
                    {data: 'order_id', name: 'orders.order_id'},
                    {data: 'price', name: 'price'},
                    {data: 'status', name: 'status', orderable: false, searchable: false},
                    {data: 'created_at', name: 'orders.created_at'},
                    {data: 'paymentdate', name: 'payments.created_at'},
                    {data: 'orderstatus', name: 'orderstatus', orderable: false, searchable: false},
                    {data: 'action', name: 'action', orderable: false, searchable: false}

                ],
                order: [[12, 'DESC']],
                columnDefs: [{
                    targets: [10],
                    orderable: false
                }]
            })
        })
    </script>


    <script>

        function status_rec(id)
        {

           if(id=='')
           {
               //alert("Please select at least one record to Change Status!");
               return false;
           }

            formObj=document.form;
            var flag=0;
            for (var i=0;i < formObj.length;i++)
            {
                fldObj = formObj.elements[i];
                if (fldObj.type == 'checkbox')
                {
                    if(fldObj.checked)
                    {
                        flag=1;
                    }
                }
            }
            if(flag==0)
            {
                alert("Please select at least one record to Change Status!");

            }
            else
            {
                if(confirm("Are you sure you want to Change Status!"))
                {
                    var formobj=document.form;
                    formobj.action="{{ env('APP_URL') }}/dashboard/order/Status/"+id;
                    formobj.submit();
                }
            }

        }

    </script>
@endsection
