@extends('dashboard/layouts.master')
@section('content')

    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">

    @include('dashboard/layouts.action')

    <section class="content-header">
        <h1>Unique Code Management</h1>
        <ol class="breadcrumb">
            <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
            <li><a href="#">Unique Code Management</a></li>
        </ol>
    </section>

    <section class="content">
        <div class="box box-default">
            <div class="box-header with-border">
                <h3 class="box-title">Unique Code Listing</h3>

                <div class="box-tools pull-right">
                    @if (Sentinel::getUser()->hasAccess(['UniqueCode.AddUniqueCode']))
                        <a href="{{ env('APP_URL') }}/admin-dashboard/unique-code/add/new"><button class="btn-success" title="Add Code"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['UniqueCode.Activate']))
                        <a href="javascript:act_rec('{{ env('APP_URL') }}/admin-dashboard/unique-code');"><button class="btn-info" title="Publish"><i class="ace-icon fa fa-eye icon-only bigger-100"></i> </button></a>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['UniqueCode.Deactivate']))
                        <a href="javascript:inact_rec('{{ env('APP_URL') }}/admin-dashboard/unique-code');"><button class="btn-warning" title="Unpublish"><i class="ace-icon fa fa-eye-slash icon-only bigger-100"></i></button></a>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['UniqueCode.Destroy']))
                        <a href="javascript:del_rec('{{ env('APP_URL') }}/admin-dashboard/unique-code');"><button class="btn-danger" title="Delete"><i class="ace-icon fa fa-trash-o icon-only bigger-100"></i></button></a>
                    @endif
                </div>
            </div>
            
            <div class="box-body">
                <div class="panel-body">
                    <form action="" method="post" enctype="multipart/form-data" name="form">
                        @if(session('error'))
                            <div class="alert alert-danger">{{session('error')}}</div>
                        @endif
                        @if(session('success'))
                            <div class="alert alert-success">{{session('success')}}</div>
                        @endif
                        {{ csrf_field() }}

                        <table id="example1" class="table table-bordered table-striped">
                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>Code</th>      
                                <th>Description</th>  
                                <th>Usage Report</th>                              
                                <th>Create Date</th>
                                <th><input name="allchk" value="yes" type="checkbox" onClick="Check(document.form.chkid)" /> All</th>
                            </tr>
                            </thead>
                            <tbody>
                            @foreach($unique_codes as $code)
                                <tr class="odd gradeX">
                                    <td>{{ $code->id }}</td>
                                    <td><strong>{{ $code->code }}</strong></td>          
                                    <td>{{ $code->description }}</td>  
                                    
                                    <td><span class="label label-primary">{{ $code->registrations_count }} Users</span></td> 
                                    
                                    <td class="center">{{ $code->created_at }}</td>
                                    <td class="center">
                                        <input name="chkid[{{ $code->id }}]" id="chkid" type="checkbox" value="{{ $code->id }}" class="checkbtn" />

                                        @if($code->status == 1)
                                            @if (Sentinel::getUser()->hasAccess(['UniqueCode.Activate']))
                                                <a id="{{ $code->id }} active" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/unique-code/{{$code->id}}/deactivate" onclick="return confirm('Are you sure you want to Inactivate record!');" ><img src="{{asset('backend/assets/images/tick-circle.gif')}}" width="16" height="16" border="0" title="Make Active"/></a>
                                            @endif
                                        @else
                                            @if (Sentinel::getUser()->hasAccess(['UniqueCode.Deactivate']))
                                                <a id="{{ $code->id }} inactive" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/unique-code/{{$code->id}}/activate" onclick="return confirm('Are you sure you want to Activate record!');"><img src="{{asset('backend/assets/images/unpublish.gif')}}" width="16" height="16" border="0" title="Make Inactive"/></a>
                                            @endif
                                        @endif

                                        @if (Sentinel::getUser()->hasAccess(['UniqueCode.EditUniqueCode']))
                                            <a href="{{ env('APP_URL') }}/admin-dashboard/unique-code/edit/{{ $code->id }}"><img src="{{asset('backend/assets/images/pencil.gif')}}" width="16" height="16" border="0" /></a>
                                        @endif

                                        @if (Sentinel::getUser()->hasAccess(['UniqueCode.Destroy']))
                                            <a href="{{ env('APP_URL') }}/admin-dashboard/unique-code/{{ $code->id }}/destroy" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
                                        @endif
                                    </td>
                                </tr>
                            @endforeach
                            </tbody>
                        </table>
                    </form>
                </div>
            </div>
        </div>
    </section>
@endsection

@section('javascript')
    <script src="{{ env('APP_URL') }}/bower_components/datatables.net/js/jquery.dataTables.min.js"></script>
    <script src="{{ env('APP_URL') }}/bower_components/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
    <script src="{{ env('APP_URL') }}/bower_components/jquery-slimscroll/jquery.slimscroll.min.js"></script>
    <script>
        $(function () {
            $('#example1').DataTable({
                'lengthMenu': [[10, 25, 50, 100, 250, 500, -1], [10, 25, 50, 100, 250, 500, 'All']]
            })
        })
    </script>
@endsection