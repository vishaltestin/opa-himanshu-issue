@extends('dashboard/layouts.master')
@section('content')


    <!-- DataTables -->
    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



    @include('dashboard/layouts.action')

    <section class="content-header">
        <h1>
            Postform Management
        </h1>
        <ol class="breadcrumb">
            <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
            <li><a href="#">Postform Management</a></li>
        </ol>
    </section>

    <section class="content">

        <div class="box box-default">
            <div class="box-header with-border">
                <h3 class="box-title">Postform Listing</h3>

                <div class="box-tools pull-right">

  <form action="" method="post" enctype="multipart/form-data" name="searchFltr" class="searchFltr">
            {{ csrf_field() }}
            Start Date <input type="date" data-inputmask="'alias': 'yyyy-mm-dd'" data-mask name="start_date" id="start_date" value="" required>
            End Date <input type="date"  data-inputmask="'alias': 'yyyy-mm-dd'" data-mask name="end_date" id="end_date" value="" required>
            @if (Sentinel::getUser()->hasAccess(['Postform.ExportToExcel']))
                <button class="btn-primary" title="ExportToExcel"><i class="ace-icon fa 	fa-file-excel-o  icon-only bigger-100"></i></button>
            @endif
            </form>



            &nbsp;&nbsp;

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


                        <table id="example1" class="table table-bordered table-striped">
                            <thead>
                            <tr>
                                <th>schoolName</th>
                                <th>eventName</th>
                                <th>eventStage</th>
                                <th>contactName</th>
                                <th>contactMobile</th>
                                <th>contactEmail</th>
                                <th>eventDate</th>
                                <th><input	name="allchk" value="yes" type="checkbox" onClick="Check(document.form.chkid)"  />   All</th>
                            </tr>
                            </thead>
                            <tbody>

                            @foreach($postform as $postform)
                                <tr class="odd gradeX">
                                    <td>{{  $postform->schoolName }}</td>
                                    <td >{{  $postform->eventName }} </td>
                                    <td >{{  $postform->eventStage }} </td>
                                    <td >{{  $postform->contactName }} </td>
                                    <td >{{  $postform->contactMobile }} </td>
                                    <td >{{  $postform->contactEmail }} </td>
                                    <td class="center">{{  $postform->eventDate }}</td>
                                    <td class="center">

                                        @if (Sentinel::getUser()->hasAccess(['Postform.Destroy']))
                                            <a href="{{ env('APP_URL') }}/admin-dashboard/postform/{{ $postform->id }}/destroy" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
                                        @endif

                                    </td>
                                </tr>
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
                'paging'      : true,
                'lengthChange': false,
                'searching'   : false,
                'ordering'    : true,
                'info'        : true,
                'autoWidth'   : false
            })
        })
    </script>
@endsection
