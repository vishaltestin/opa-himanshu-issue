@extends('dashboard/layouts.master')
@section('content')


<!-- DataTables -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



@include('dashboard/layouts.action')

<section class="content-header">
  <h1>
    Article Management
  </h1>
  <ol class="breadcrumb">
    <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
    <li><a href="#">Article Management</a></li>
  </ol>
</section>

<section class="content">

  <div class="box box-default">
    <div class="box-header with-border">
      <h3 class="box-title">Article Listing</h3>

      <div class="box-tools pull-right">

        @if (Sentinel::getUser()->hasAccess(['Article.AddArticle']))
        <a href="{{ env('APP_URL') }}/admin-dashboard/article/add/new"><button class="btn-success" title="Add Article"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
        @endif

        @if (Sentinel::getUser()->hasAccess(['Article.Activate']))
        <a href="javascript:act_rec('{{ env('APP_URL') }}/admin-dashboard/article');"><button class="btn-info" title="Publish"><i class="ace-icon fa fa-eye icon-only bigger-100"></i> </button></a>
        @endif

        @if (Sentinel::getUser()->hasAccess(['Article.Deactivate']))
        <a href="javascript:inact_rec('{{ env('APP_URL') }}/admin-dashboard/article');"><button class="btn-warning" title="Unpublish"><i class="ace-icon fa 	fa-eye-slash  icon-only bigger-100"></i></button></a>
        @endif



        @if (Sentinel::getUser()->hasAccess(['Article.Destroy']))
        <a href="javascript:del_rec('{{ env('APP_URL') }}/admin-dashboard/article');"><button class="btn-danger" title="Delete"><i class="ace-icon fa fa-trash-o  icon-only bigger-100"></i></button></a>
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
                <th>Category</th>
                <th>Order</th>
                <th>Create Date</th>
                <th><input name="allchk" value="yes" type="checkbox" onClick="Check(document.form.chkid)" /> All</th>
              </tr>
            </thead>
            <tbody>

              @foreach($articles as $article)
              <tr class="odd gradeX">
                <td>{{ $article->title }}</td>
                <td class="center">{{ $article->catid }} </td>
                <td>{{ $article->ordering }} </td>
                <td class="center">{{ $article->created_at }}</td>
                <td class="center">


                  <input name="chkid[{{  $article->id }}]" id="chkid" type="checkbox" value="{{  $article->id }}" class="checkbtn" />

                  @if($article->status == 1)
                  @if (Sentinel::getUser()->hasAccess(['Article.Activate']))
                  <a id="{{  $article->id }} active" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/article/{{$article->id}}/deactivate" onclick="return confirm('Are you sure you want to Inactivate record!');"><img src="{{asset('backend/assets/images/tick-circle.gif')}}" width="16" height="16" border="0" title="Make Active" /></a>
                  @endif
                  @elseif($article->status == 2)
                  <i class="ace-icon fa fa-file-text" style="color: #f0ad4e; font-size: 16px; margin: 0 4px;" title="Draft Mode"></i>
                  @else
                  @if (Sentinel::getUser()->hasAccess(['Article.Deactivate']))
                  <a id="{{  $article->id }} inactive" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/article/{{$article->id}}/activate" onclick="return confirm('Are you sure you want to Activate record!');"><img src="{{asset('backend/assets/images/unpublish.gif')}}" width="16" height="16" border="0" title="Make Inactive" /></a>
                  @endif
                  @endif

                  @if (Sentinel::getUser()->hasAccess(['Article.EditArticle']))
                  <a href="{{ env('APP_URL') }}/admin-dashboard/article/edit/{{ $article->id }}"><img src="{{asset('backend/assets/images/pencil.gif')}}" width="16" height="16" border="0" /></a>
                  @endif

                  @if (Sentinel::getUser()->hasAccess(['Article.Destroy']))
                  <a href="{{ env('APP_URL') }}/admin-dashboard/article/{{ $article->id }}/destroy" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
                  @endif

                  @if($article->status == 2)
                  @php
                  $showPreview = false;
                  $parentSlug = '';
                  $menuAlias = '';
                  $previewToken = '';

                  // Find the Menu linked to this specific article in the loop
                  $linkedMenu = \App\Menu::where('article_id', $article->id)->first();

                  if ($linkedMenu && $linkedMenu->parent_id) {
                  $parentMenu = \App\Menu::find($linkedMenu->parent_id);

                  if ($parentMenu && in_array($parentMenu->alias, ['learn-for-nature', 'teach-for-nature'])) {
                  $showPreview = true;
                  $parentSlug = $parentMenu->alias;
                  $menuAlias = $linkedMenu->alias;
                  // Hash using the Menu Alias, just like the backend API expects
                  $previewToken = hash_hmac('sha256', $menuAlias, env('APP_KEY'));
                  }
                  }
                  @endphp

                  @if($showPreview)
                  <a href="{{ env('APP_URL') }}/{{ $parentSlug }}/{{ $menuAlias }}?preview_token={{ $previewToken }}" target="_blank" title="Preview Draft">
                    <i class="ace-icon fa fa-desktop icon-only bigger-110" style="margin-left: 8px; color: #5bc0de;"></i>
                  </a>
                  @endif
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
  $(function() {
    $('#example1').DataTable()
    $('#example2').DataTable({
      'paging': true,
      'lengthChange': false,
      'searching': false,
      'ordering': true,
      'info': true,
      'autoWidth': false
    })
  })
</script>
@endsection