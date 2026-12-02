@extends('dashboard/layouts.master')
@section('content')


    <!-- DataTables -->
    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



    @include('dashboard/layouts.action')

    <section class="content-header">
        <h1>
            Partner Management
        </h1>
        <ol class="breadcrumb">
            <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
            <li><a href="#">Partner Management</a></li>
        </ol>
    </section>

    <section class="content">

        <div class="box box-default">
            <div class="box-header with-border">
                <h3 class="box-title">Partner Listing</h3>

                <div class="box-tools pull-right">

                    @if (Sentinel::getUser()->hasAccess(['Partner.AddPartner']))
                        <a href="{{ env('APP_URL') }}/admin-dashboard/partner/add/new"><button class="btn btn-success" title="Add Partner"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Partner.Activate']))
                        <a href="javascript:act_rec('{{ env('APP_URL') }}/admin-dashboard/partner');"><button class="btn btn-info" title="Publish"><i class="ace-icon fa fa-eye icon-only bigger-100"></i> </button></a>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Partner.Deactivate']))
                        <a href="javascript:inact_rec('{{ env('APP_URL') }}/admin-dashboard/partner');"><button class="btn btn-warning" title="Unpublish"><i class="ace-icon fa 	fa-eye-slash  icon-only bigger-100"></i></button></a>
                    @endif


                    @if (Sentinel::getUser()->hasAccess(['Partner.Destroy']))
                        <a href="javascript:del_rec('{{ env('APP_URL') }}/admin-dashboard/partner');"><button class="btn btn-danger" title="Delete"><i class="ace-icon fa fa-trash-o  icon-only bigger-100"></i></button></a>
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
                                <th>Title</th> 
<th>Image</th> 								
                                <th>Create Date</th>
                                <th><input	name="allchk" value="yes" type="checkbox" onClick="Check(document.form.chkid)"  />   All</th>
                            </tr>
                            </thead>
                            <tbody>

                            @foreach($partners as $partner)
                                <tr class="odd gradeX">
                                    <td>{{  $partner->name }}</td>
                                     <td><a href="{{ env('APP_URL') }}/{{  $partner->img }}" target="_blank"><img src="{{ env('APP_URL') }}/{{  $partner->img }}" width="50" height="50"></a></td>
                                    <td class="center">{{  $partner->created_at }}</td>
                                    <td class="center">


                                        <input name="chkid[{{  $partner->id }}]" id="chkid" type="checkbox" value="{{  $partner->id }}" class="checkbtn"  />
                                        @if($partner->status == 1)
                                            @if (Sentinel::getUser()->hasAccess(['Partner.Activate']))
                                                <a id="{{  $partner->id }} active" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/partner/{{$partner->id}}/deactivate" onclick="return confirm('Are you sure you want to Inactivate record!');" ><img src="{{asset('backend/assets/images/tick-circle.gif')}}" width="16" height="16" border="0" title="Make Active"/></a>
                                            @endif
                                        @else
                                            @if (Sentinel::getUser()->hasAccess(['Partner.Deactivate']))
                                                <a id="{{  $partner->id }} inactive" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/partner/{{$partner->id}}/activate" onclick="return confirm('Are you sure you want to Activate record!');"><img src="{{asset('backend/assets/images/unpublish.gif')}}" width="16" height="16" border="0" title="Make Inactive"/></a>
                                            @endif
                                        @endif

                                        @if (Sentinel::getUser()->hasAccess(['Partner.EditPartner']))
                                            <a href="{{ env('APP_URL') }}/admin-dashboard/partner/edit/{{ $partner->id }}"><img src="{{asset('backend/assets/images/pencil.gif')}}" width="16" height="16" border="0" /></a>
                                        @endif


                                        @if (Sentinel::getUser()->hasAccess(['Partner.Destroy']))
                                            <a href="{{ env('APP_URL') }}/admin-dashboard/partner/{{ $partner->id }}/destroy" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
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
