@extends('dashboard/layouts.master')
@section('content')

  <link rel="stylesheet" href="{{ env('APP_URL') }}/bower_components/select2/dist/css/select2.min.css">
  <link rel="stylesheet" href="{{ env('APP_URL') }}/dist/css/AdminLTE.min.css">
  <link rel="stylesheet" href="{{ env('APP_URL') }}/dist/css/skins/_all-skins.min.css">

  <section class="content-header">
    <h1>Unique Code <small>Management</small></h1>
    <ol class="breadcrumb">
      <li><a href="{{ env('APP_URL') }}/admin-dashboard"><i class="fa fa-dashboard"></i> Home</a></li>
      <li><a href="{{ env('APP_URL') }}/admin-dashboard/unique-code">Unique Code Management</a></li>
      <li><a href="#">Unique Code Add / Edit</a></li>
    </ol>
  </section>

  <section class="content">
    <div class="box box-default">
      <div class="box-header with-border">
        <h3 class="box-title">Unique Code Add / Edit</h3>
        <div class="box-tools pull-right">
          <a href="{{ env('APP_URL') }}/admin-dashboard/unique-code" class="btn btn-danger btn-xs"><i class="fa fa-arrow-left"></i></a>
        </div>
      </div>

      @empty($unique_code)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/unique-code/add/new">
      @endempty
      @isset($unique_code)
        <form role="form" method="POST" action="{{ env('APP_URL') }}/admin-dashboard/unique-code/edit/{{$unique_code->id}}">
      @endisset

        {{ csrf_field() }}
      
      <div class="box-body">
        <div class="row">
          <div class="col-md-6">
            <div class="form-group {{ $errors->has('code') ? ' has-error' : '' }}">
              <label>Tracking Code</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-qrcode"></i></span>
                <input class="form-control" type="text" id="code" name="code" placeholder="Enter Unique Code *" value="{{ isset($unique_code->code) ? $unique_code->code : old('code') }}" required>
              </div>
              @if ($errors->has('code'))
                <span class="help-block"><strong>{{ $errors->first('code') }}</strong></span>
              @endif
            </div>

            <div class="form-group {{ $errors->has('description') ? ' has-error' : '' }}">
              <label>Description / Note (Optional)</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-file-text"></i></span>
                <input id="description" type="text" class="form-control" name="description" placeholder="e.g. Shared on Facebook campaign" value="{{ isset($unique_code->description) ? $unique_code->description : old('description') }}">
              </div>
              @if ($errors->has('description'))
                  <span class="help-block"><strong>{{ $errors->first('description') }}</strong></span>
              @endif
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-group {{ $errors->has('status') ? ' has-error' : '' }}">
              <label>Status</label>
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-power-off"></i></span>
                <select name="status" id="status" class="form-control" required>
                  <option value="">Select</option>
                  <option value="1" @isset($unique_code->status) @if($unique_code->status==1){{ 'selected' }} @endif @endisset>Active</option>
                  <option value="0" @isset($unique_code->status) @if($unique_code->status==0){{ 'selected' }} @endif @endisset>Inactive</option>
                </select>
              </div>
              @if ($errors->has('status'))
                <span class="help-block"><strong>{{ $errors->first('status') }}</strong></span>
              @endif
            </div>
          </div>
        </div>

        <div class="box-footer">
          @empty($unique_code)
            <button type="submit" class="btn btn-primary">Add Code</button>
          @endempty
          @isset($unique_code)
            <button type="submit" class="btn btn-primary">Update Code</button>
          @endisset
        </div>
      </div>
      </form>
    </div>
  </section>
@endsection