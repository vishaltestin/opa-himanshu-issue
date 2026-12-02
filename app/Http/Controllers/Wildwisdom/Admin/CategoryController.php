<?php

namespace App\Http\Controllers\Wildwisdom\Admin;

use App\Http\Controllers\Controller;
use App\Models\WsCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = WsCategory::withCount('quizzes')->latest()->get();
        return view('dashboard.wildwisdom.category', compact('categories'));
    }

    public function create()
    {
        return view('dashboard.wildwisdom.add-edit-category');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:ws_categories,slug',
        ]);

        $slug = $request->slug ? Str::slug($request->slug) : Str::slug($request->name);

        if (WsCategory::where('slug', $slug)->exists()) {
            $slug .= '-' . time();
        }

        WsCategory::create([
            'name' => $request->name,
            'slug' => $slug,
        ]);

        return redirect()->route('Wildwisdom.Category.ListView')->with('success', 'Platform Category created successfully.');
    }

    public function edit($id)
    {
        $category = WsCategory::findOrFail($id);
        return view('dashboard.wildwisdom.add-edit-category', compact('category'));
    }

    public function update(Request $request, $id)
    {
        $category = WsCategory::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:ws_categories,slug,' . $category->id,
        ]);

        $category->update([
            'name' => $request->name,
            'slug' => Str::slug($request->slug),
        ]);

        return redirect()->route('Wildwisdom.Category.ListView')->with('success', 'Platform Category updated successfully.');
    }

    public function destroy($id)
    {
        $category = WsCategory::findOrFail($id);
        $category->delete();

        return redirect()->route('Wildwisdom.Category.ListView')->with('success', 'Category deleted. All associated quizzes were also removed.');
    }
}