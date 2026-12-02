@extends('dashboard/layouts.master')
@section('content')


    <!-- DataTables -->
    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



    @include('dashboard/layouts.action')

    <section class="content-header">
        <h1>
            Coupons Management
        </h1>
        <ol class="breadcrumb">
            <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
            <li><a href="#">Coupons Management</a></li>
        </ol>
    </section>

    <section class="content">

        <div class="box box-default">
            <div class="box-header with-border">
                <h3 class="box-title">Coupons Listing</h3>

                <div class="box-tools pull-right">


                    @if (Sentinel::getUser()->hasAccess(['Coupons.AddCoupons']))
                        <a href="{{ env('APP_URL') }}/dashboard/coupons/add/new"><button class="btn-success" title="Add Category"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Coupons.Activate']))
                        <a href="javascript:act_rec('{{ env('APP_URL') }}/dashboard/coupons');"><button class="btn-info" title="Publish"><i class="ace-icon fa fa-eye icon-only bigger-100"></i> </button></a>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Coupons.Deactivate']))
                        <a href="javascript:inact_rec('{{ env('APP_URL') }}/dashboard/coupons');"><button class="btn-warning" title="Unpublish"><i class="ace-icon fa 	fa-eye-slash  icon-only bigger-100"></i></button></a>
                    @endif



                    @if (Sentinel::getUser()->hasAccess(['Coupons.Destroy']))
                        <a href="javascript:del_rec('{{ env('APP_URL') }}/dashboard/coupons');"><button class="btn-danger" title="Delete"><i class="ace-icon fa fa-trash-o  icon-only bigger-100"></i></button></a>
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
                            <thead>
                            <tr>
                                <th>Name</th>
                                <th>Business Name</th>
                                <th>Reward Type</th>
                                <th>Code</th>
                                <th>Type</th>
                                <th>Discount % / Points</th>
                                <th>Create Date</th>
                                <th><input	name="allchk" value="yes" type="checkbox" onClick="Check(document.form.chkid)"  />   All</th>
                            </tr>
                            </thead>
                            <tbody>

                            @foreach($sizes as $size)
                                <tr class="odd gradeX">
                                    <td>{{  $size->name }}</td>
                                     <td>{{  Business($size->business_id) }}</td>
                                      <td>{{  $size->reward_type }}</td>
                                    <td class="center">{{  $size->code }} </td>
                                    <td class="center">{{  $size->type }} </td>
                                    <td class="center">{{  $size->discount }} </td>
                                    <td class="center">{{  $size->created_at }}</td>
                                    <td class="center">


                                        <input name="chkid[{{  $size->id }}]" id="chkid" type="checkbox" value="{{  $size->id }}" class="checkbtn"  />

                                        @if($size->status == 1)
                                            @if (Sentinel::getUser()->hasAccess(['Coupons.Activate']))
                                                <a id="{{  $size->id }} active" class="pub_unpub" href="{{ env('APP_URL') }}/dashboard/coupons/{{$size->id}}/deactivate" onclick="return confirm('Are you sure you want to Inactivate record!');" ><img src="{{asset('backend/assets/images/tick-circle.gif')}}" width="16" height="16" border="0" title="Make Active"/></a>
                                            @endif
                                        @else
                                            @if (Sentinel::getUser()->hasAccess(['Coupons.Deactivate']))
                                                <a id="{{  $size->id }} inactive" class="pub_unpub" href="{{ env('APP_URL') }}/dashboard/coupons/{{$size->id}}/activate" onclick="return confirm('Are you sure you want to Activate record!');"><img src="{{asset('backend/assets/images/unpublish.gif')}}" width="16" height="16" border="0" title="Make Inactive"/></a>
                                            @endif
                                        @endif

                                        @if (Sentinel::getUser()->hasAccess(['Coupons.EditCoupons']))
                                            <a href="{{ env('APP_URL') }}/dashboard/coupons/edit/{{ $size->id }}"><img src="{{asset('backend/assets/images/pencil.gif')}}" width="16" height="16" border="0" /></a>
                                        @endif

                                        @if (Sentinel::getUser()->hasAccess(['Coupons.Destroy']))
                                            <a href="{{ env('APP_URL') }}/dashboard/coupons/{{ $size->id }}/destroy" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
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
