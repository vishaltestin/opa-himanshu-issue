<div class="box box-default" style="background: #f9fafc; border-top-color: #d2d6de; margin-bottom: 20px;">
    <div class="box-body">
        <form action="{{ url()->current() }}" method="GET" class="form-inline">
            <div class="form-group">
                <label style="margin-right: 10px;"><i class="fa fa-filter text-muted"></i> Filter by Platform:</label>
                <select name="category_id" class="form-control" onchange="this.form.submit()" style="min-width: 250px;">
                    <option value="">-- All Platforms (Global View) --</option>
                    @foreach($categories as $category)
                        <option value="{{ $category->id }}" {{ (isset($categoryId) && $categoryId == $category->id) ? 'selected' : '' }}>
                            {{ $category->name }}
                        </option>
                    @endforeach
                </select>
            </div>
            
            @if(request()->has('category_id') && request('category_id') != '')
                <a href="{{ url()->current() }}" class="btn btn-default btn-sm" style="margin-left: 10px;">
                    <i class="fa fa-times text-danger"></i> Clear Filter
                </a>
            @endif
        </form>
    </div>
</div>