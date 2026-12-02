@extends('dashboard/layouts.master')
@section('content')


    <!-- DataTables -->
    <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



  @include('dashboard/layouts.action')

  <section class="content-header">
    <h1>
        Article Category Management
    </h1>
    <ol class="breadcrumb">
      <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="#">Article Category Management</a></li>
    </ol>
  </section>

  <section class="content">

    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Article Category Listing</h3>

        <div class="box-tools pull-right">

          @if (Sentinel::getUser()->hasAccess(['Article.AddArticleCategory']))
            <a href="{{ env('APP_URL') }}/admin-dashboard/article/category/add"><button class="btn-success" title="Add Article Category"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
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
                        <th>Create Date</th>
                        <th>  All</th>
                    </tr>
                    </thead>
                    <tbody>

                    @foreach($categorys as $category)
                        <tr class="odd gradeX">
                            <td>{{  $category->category_name }}</td>
                            <td class="center">{{  $category->created_at }}</td>
                            <td class="center">

                                @if (Sentinel::getUser()->hasAccess(['Article.EditArticleCategory']))
                                    <a href="{{ env('APP_URL') }}/admin-dashboard/article/category/edit/{{ $category->id }}"><img src="{{asset('backend/assets/images/pencil.gif')}}" width="16" height="16" border="0" /></a>
                                @endif

                                @if (Sentinel::getUser()->hasAccess(['Article.CategoryDestroy']))
                                    <a href="{{ env('APP_URL') }}/admin-dashboard/article/category/{{ $category->id }}/destroy" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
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