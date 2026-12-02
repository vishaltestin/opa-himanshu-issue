@extends('dashboard/layouts.master')
@section('content')


<!-- DataTables -->
<link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/datatables.net-bs/css/dataTables.bootstrap.min.css">



@include('dashboard/layouts.action')

<section class="content-header">
  <h1>
    Resource Management
  </h1>
  <ol class="breadcrumb">
    <li><a href="#"><i class="fa fa-dashboard"></i> Home</a></li>
    <li><a href="#">Resource Management</a></li>
  </ol>
</section>

<section class="content">

  <div class="box box-default">
    <div class="box-header with-border">
      <h3 class="box-title">Resource Listing</h3>

      <div class="box-tools pull-right">

        @if (Sentinel::getUser()->hasAccess(['Resource.AddResource']))
        <a href="{{ env('APP_URL') }}/admin-dashboard/resource/add/new"><button class="btn-success" title="Add Resource"> <i class="ace-icon fa fa-plus icon-only bigger-100"></i></button></a>
        @endif

        @if (Sentinel::getUser()->hasAccess(['Resource.Activate']))
        <a href="javascript:act_rec('{{ env('APP_URL') }}/admin-dashboard/resource');"><button class="btn-info" title="Publish"><i class="ace-icon fa fa-eye icon-only bigger-100"></i> </button></a>
        @endif

        @if (Sentinel::getUser()->hasAccess(['Resource.Deactivate']))
        <a href="javascript:inact_rec('{{ env('APP_URL') }}/admin-dashboard/resource');"><button class="btn-warning" title="Unpublish"><i class="ace-icon fa 	fa-eye-slash  icon-only bigger-100"></i></button></a>
        @endif



        @if (Sentinel::getUser()->hasAccess(['Resource.Destroy']))
        <a href="javascript:del_rec('{{ env('APP_URL') }}/admin-dashboard/resource');"><button class="btn-danger" title="Delete"><i class="ace-icon fa fa-trash-o  icon-only bigger-100"></i></button></a>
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
                <th>ID</th>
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
                <td>{{ $article->id }}</td>
                <td>{{ $article->title }}</td>
                <td class="center">{{ MenuName($article->catid) }} </td>
                <td>{{ $article->ordering }} </td>
                <td class="center">{{ $article->created_at }}</td>
                <td class="center">
                  <input name="chkid[{{  $article->id }}]" id="chkid" type="checkbox" value="{{  $article->id }}" class="checkbtn" />

                  <!-- 1. UPDATED STATUS ICONS (Active / Draft / Inactive) -->
                  @if($article->status == 1)
                  @if (Sentinel::getUser()->hasAccess(['Resource.Activate']))
                  <a id="{{  $article->id }} active" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/resource/{{$article->id}}/deactivate" onclick="return confirm('Are you sure you want to Inactivate record!');"><img src="{{asset('backend/assets/images/tick-circle.gif')}}" width="16" height="16" border="0" title="Make Active" /></a>
                  @endif
                  @elseif($article->status == 2)
                  <!-- Draft Icon (Amber File Icon) -->
                  <i class="ace-icon fa fa-file-text" style="color: #f0ad4e; font-size: 16px; margin: 0 4px;" title="Draft Mode"></i>
                  @else
                  @if (Sentinel::getUser()->hasAccess(['Resource.Deactivate']))
                  <a id="{{  $article->id }} inactive" class="pub_unpub" href="{{ env('APP_URL') }}/admin-dashboard/resource/{{$article->id}}/activate" onclick="return confirm('Are you sure you want to Activate record!');"><img src="{{asset('backend/assets/images/unpublish.gif')}}" width="16" height="16" border="0" title="Make Inactive" /></a>
                  @endif
                  @endif

                  <!-- 2. EDIT BUTTON -->
                  @if (Sentinel::getUser()->hasAccess(['Resource.EditResource']))
                  <a href="{{ env('APP_URL') }}/admin-dashboard/resource/edit/{{ $article->id }}"><img src="{{asset('backend/assets/images/pencil.gif')}}" width="16" height="16" border="0" /></a>
                  @endif

                  <!-- 3. DELETE BUTTON -->
                  @if (Sentinel::getUser()->hasAccess(['Resource.Destroy']))
                  <a href="{{ env('APP_URL') }}/admin-dashboard/resource/{{ $article->id }}/destroy" onClick="return confirm('Are you sure you want to delete record!');"><i class="fa fa-trash-o fa-fw"></i></a>
                  @endif

                  <!-- 4. SECURE PREVIEW BUTTON (DRAFTS ONLY) -->
                  @if($article->status == 2)
                  @php
                  $previewToken = hash_hmac('sha256', $article->alias, env('APP_KEY'));

                  $categoryMap = [
                  43 => '360-degree-experience',
                  47 => 'interactives',
                  38 => 'stories',
                  39 => 'comics',
                  41 => 'nature-nuggets',
                  44 => 'biodiversity-maps',
                  46 => 'videos',
                  40 => 'podcasts',
                  45 => 'games',
                  42 => 'biodiversity-explorer',
                  48 => 'green-day-guides',
                  49 => 'whats-new',
                  ];

                  $catId = $article->catid;
                  $frontendSlug = $categoryMap[$catId] ?? null;

                  // Sub-Category Check: Lookup the DB directly since $acategorys isn't passed to the listing loop
                  if (!$frontendSlug) {
                  $catRecord = \Illuminate\Support\Facades\DB::table('article_categorys')->where('id', $catId)->first();
                  if ($catRecord && $catRecord->parent_id) {
                  $frontendSlug = $categoryMap[$catRecord->parent_id] ?? null;

                  // Check Grandparent Level (Level 3) just in case
                  if (!$frontendSlug) {
                  $parentRecord = \Illuminate\Support\Facades\DB::table('article_categorys')->where('id', $catRecord->parent_id)->first();
                  if ($parentRecord && $parentRecord->parent_id) {
                  $frontendSlug = $categoryMap[$parentRecord->parent_id] ?? null;
                  }
                  }
                  }
                  }

                  if (!$frontendSlug) {
                  $frontendSlug = 'resource';
                  }

                  // Exclude PDF-only categories
                  $noDetailPages = [
                  'biodiversity',
                  'biodiversity-maps',
                  'biodiversity-explorer',
                  'green-day-guides'
                  ];

                  $showPreview = !in_array($frontendSlug, $noDetailPages);

                  // Default URL generation
                  $previewUrl = env('APP_URL') . "/resource/" . $frontendSlug . "/" . $article->alias . "?preview_token=" . $previewToken;
                  $btnIcon = "fa-desktop";
                  $btnTitle = "Preview Draft";

                  // Interactive Override
                  if ($frontendSlug == 'interactives') {
                  $previewUrl = $article->url ?? '#';
                  $btnIcon = "fa-external-link";
                  $btnTitle = "Test Link";
                  if (empty($article->url)) {
                  $showPreview = false;
                  }
                  }
                  @endphp

                  @if($showPreview)
                  <a href="{{ $previewUrl }}" target="_blank" title="{{ $btnTitle }}">
                    <i class="ace-icon fa {{ $btnIcon }} icon-only bigger-110" style="margin-left: 8px; color: #5bc0de;"></i>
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