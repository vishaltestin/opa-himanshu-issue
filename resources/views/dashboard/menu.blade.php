@extends('dashboard/layouts.master')
@section('content')


    <!-- DataTables -->
    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



  @include('dashboard/layouts.action')

  <section class="content-header">
    <h1>
        Menu Management
    </h1>
    <ol class="breadcrumb">
      <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="#">Menu Management</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Menu Listing</h3>

        <div class="box-tools pull-right">


            @if (Sentinel::getUser()->hasAccess(['Menu.AddMenu']))
                <a href="{{ env('APP_URL') }}/admin-dashboard/menu/add/new"><button class="btn-success" title="Add Banner"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
            @endif

            @if (Sentinel::getUser()->hasAccess(['Menu.Activate']))
                <a href="javascript:act_rec('{{ env('APP_URL') }}/admin-dashboard/menu');"><button class="btn-info" title="Publish"><i class="ace-icon fa fa-eye icon-only bigger-100"></i> </button></a>
            @endif

            @if (Sentinel::getUser()->hasAccess(['Menu.Deactivate']))
                <a href="javascript:inact_rec('{{ env('APP_URL') }}/admin-dashboard/menu');"><button class="btn-warning" title="Unpublish"><i class="ace-icon fa 	fa-eye-slash  icon-only bigger-100"></i></button></a>
            @endif



            @if (Sentinel::getUser()->hasAccess(['Menu.Destroy']))
                <a href="javascript:del_rec('{{ env('APP_URL') }}/admin-dashboard/menu');"><button class="btn-danger" title="Delete"><i class="ace-icon fa fa-trash-o  icon-only bigger-100"></i></button></a>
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
                        <th>Menu Title</th>
                        <th>Menu ID</th>
                        <th>Menu Type</th>
                        <th>Article ID</th>
                        <th>Banner ID</th>
                        <th>Ordering</th>
                        <th>Footer Ordering</th>
                        <th>Create Date</th>
                        <th><input	name="allchk" value="yes" type="checkbox" onClick="Check(document.form.chkid)"  />   All</th>
                    </tr>
                    </thead>
                    <tbody>


                    @foreach($menus as $menu)
                        <tr class="odd gradeX">
                            <td>{!! $menu->title !!} </td>
                            <td class="center">{{  $menu->id }} </td>
                            <td >{{  $menu->name }} </td>
                            <td class="center"> {{  $menu->article_id }}</td>
                            <td class="center">{{  $menu->banner_id }} </td>
                            <td class="center"> {{  $menu->ordering }}</td>
                            <td class="center"> {{  $menu->footer_ordering }}</td>
                            <td class="center">{{  $menu->created_at }}</td>
                            <td class="center">


                                <input name="chkid[{{  $menu->id }}]" id="chkid" type="checkbox" value="{{  $menu->id }}" class="checkbtn"  />

                                @if($menu->status == 1)
                                    @if (Sentinel::getUser()->hasAccess(['Menu.Activate']))
                                        <a id="{{  $menu->id }} active" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/menu/{{$menu->id}}/deactivate" onclick="return confirm('Are you sure you want to Inactivate record!');" ><img src="{{asset('backend/assets/images/tick-circle.gif')}}" width="16" height="16" border="0" title="Make Active"/></a>
                                    @endif
                                @else
                                    @if (Sentinel::getUser()->hasAccess(['Menu.Deactivate']))
                                        <a id="{{  $menu->id }} inactive" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/menu/{{$menu->id}}/activate" onclick="return confirm('Are you sure you want to Activate record!');"><img src="{{asset('backend/assets/images/unpublish.gif')}}" width="16" height="16" border="0" title="Make Inactive"/></a>
                                    @endif
                                @endif

                                @if (Sentinel::getUser()->hasAccess(['Menu.EditMenu']))
                                    <a href="{{ env('APP_URL') }}/admin-dashboard/menu/edit/{{ $menu->id }}"><img src="{{asset('backend/assets/images/pencil.gif')}}" width="16" height="16" border="0" /></a>
                                @endif

                                @if (Sentinel::getUser()->hasAccess(['Menu.Destroy']))
                                    <a href="{{ env('APP_URL') }}/admin-dashboard/menu/{{ $menu->id }}/destroy" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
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