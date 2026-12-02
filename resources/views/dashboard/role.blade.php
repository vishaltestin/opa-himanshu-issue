@extends('dashboard/layouts.master')
@section('content')


    <!-- DataTables -->
    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">


    @include('dashboard/layouts.action')

    <section class="content-header">
        <h1>
            Role Management
        </h1>
        <ol class="breadcrumb">
            <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
            <li><a href="#">Role Management</a></li>
        </ol>
    </section>

    <section class="content">

        <div class="box box-default">
            <div class="box-header with-border">
                <h3 class="box-title">Role Listing</h3>

                <div class="box-tools pull-right">

                    @if (Sentinel::getUser()->hasAccess(['Role.AddRole']))
                        <a href="{{ env('APP_URL') }}/admin-dashboard/role/add/new"><button class="btn-success" title="Add Role"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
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

                        <table id="example1" class="table table-bordered table-striped">
                            <thead class="thead-light">
                            <tr>
                                <th>Role Name</th>
                                <th>Create Date</th>
                                <th>Action</th>
                            </tr>
                            </thead>
                            <tbody>

                            @foreach($roles as $user)
                                <tr>
                                    <td>{{  $user->name }}</td>
                                    <td class="center">{{  $user->created_at }}</td>
                                    <td class="center">

                                        @if (Sentinel::getUser()->hasAccess(['Role.EditRole']))
                                             <a href="{{ env('APP_URL') }}/admin-dashboard/role/edit/{{ $user->id }}"><i class="fa fa-edit fa-fw"></i></a>
                                        @endif

                                        @if (Sentinel::getUser()->hasAccess(['Role.Permission']))
                                            <a href="{{ env('APP_URL') }}/admin-dashboard/role/{{ $user->id }}/rolepermission"><i class="fa fa-lock fa-fw"></i>Permissions</a>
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