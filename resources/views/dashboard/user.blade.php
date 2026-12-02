@extends('dashboard/layouts.master')
@section('content')


<!-- DataTables -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



@include('dashboard/layouts.action')

<section class="content-header">
  <h1>
    User Management
  </h1>
  <ol class="breadcrumb">
    <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
    <li><a href="#">User Management</a></li>
  </ol>
</section>

<section class="content">

  <div class="box box-default">
    <div class="box-header with-border">
      <h3 class="box-title">User Listing</h3>

      <div class="box-tools pull-right">

        <form action="" method="post" enctype="multipart/form-data" name="searchFltr" class="searchFltr" style="margin-right: 16px;">
          {{ csrf_field() }}
          Start Date <input type="date" data-inputmask="'alias': 'yyyy-mm-dd'" data-mask name="start_date" id="start_date" value="" required>
          End Date <input type="date" data-inputmask="'alias': 'yyyy-mm-dd'" data-mask name="end_date" id="end_date" value="" required>
          <button class="btn-primary" title="ExportToExcel"><i class="ace-icon fa 	fa-file-excel-o  icon-only bigger-100"></i></button>
        </form>

        @if (Sentinel::getUser()->hasAccess(['User.AddUser']))
        <a href="{{ env('APP_URL') }}/admin-dashboard/user/add/new"><button class="btn-success" title="Add User"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
        @endif

        @if (Sentinel::getUser()->hasAccess(['User.Activate']))
        <a href="javascript:act_rec('{{ env('APP_URL') }}/admin-dashboard/user');"><button class="btn-info" title="Publish"><i class="ace-icon fa fa-eye icon-only bigger-100"></i> </button></a>
        @endif

        @if (Sentinel::getUser()->hasAccess(['User.Deactivate']))
        <a href="javascript:inact_rec('{{ env('APP_URL') }}/admin-dashboard/user');"><button class="btn-warning" title="Unpublish"><i class="ace-icon fa 	fa-eye-slash  icon-only bigger-100"></i></button></a>
        @endif

        @if (Sentinel::getUser()->hasAccess(['User.Destroy']))
        <a href="javascript:del_rec('{{ env('APP_URL') }}/admin-dashboard/user');"><button class="btn-danger" title="Delete"><i class="ace-icon fa fa-trash-o  icon-only bigger-100"></i></button></a>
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

          <table id="example2" class="table table-bordered table-striped">
            <thead class="thead-light">
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email ID</th>
                <th>Mobile</th>
                <th>Role</th>
                <th>Last Login</th>
                <th>Create Date</th>
                <th><input name="allchk" value="yes" type="checkbox" onClick="Check(document.form.chkid)" /> All</th>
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
<!-- DataTables -->
<script src="{{ env('APP_URL') }}/bower_components/datatables.net/js/jquery.dataTables.min.js"></script>
<script src="{{ env('APP_URL') }}/bower_components/datatables.net-bs/js/dataTables.bootstrap.min.js"></script>
<!-- SlimScroll -->
<script src="{{ env('APP_URL') }}/bower_components/jquery-slimscroll/jquery.slimscroll.min.js"></script>
<!-- page script -->
<script>
  $(function() {
    $('#example1').DataTable()
    $('#example2').DataTable({
      "processing": true,
      "serverSide": true,
      'paging': true,
      'lengthChange': true,
      'searching': true,
      'info': true,
      'autoWidth': true,
      "ajax": {
        "url": "{{ env('APP_URL') }}/admin-dashboard/userAjax",
        "dataType": "json",
        "type": "POST",
        "data": {
          _token: "{{csrf_token()}}"
        }

      },
      columns: [{
          data: 'first_name',
          name: 'users.first_name'
        },
        {
          data: 'last_name',
          name: 'users.last_name'
        },
        {
          data: 'email',
          name: 'users.email'
        },
        {
          data: 'mobile',
          name: 'registers.mobile'
        },
        {
          data: 'name',
          name: 'roles.name'
        },
        {
          data: 'last_login',
          name: 'users.last_login'
        },
        {
          data: 'created_at',
          name: 'users.created_at'
        },
        {
          data: 'action',
          name: 'action',
          orderable: false,
          searchable: false
        }

      ],
      order: [
        [5, 'DESC']
      ],
      columnDefs: [{
        targets: [6],
        orderable: false
      }]
    })
  })
</script>
@endsection