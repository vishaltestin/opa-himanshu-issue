<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Content;
use Sentinel;
use App\User;
use App\Tag;
use Illuminate\Support\Facades\Session;

class ArticleController extends Controller
{

    public function listArticle()
    {
        $ln=\Session::get('language');

        $artlist = Content::where('ln','=', $ln)->get();
        return 	view('dashboard.article',['articles'=>$artlist]);
    }

    public function actionArticle()
    {
        $ln=\Session::get('language');
        $artlist = Content::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.article',['articles'=>$artlist]);
    }


    public function statusArticle(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Content::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/article')->with('success', 'Article Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Content::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/article')->with('success', 'Article Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Content::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/article')->with('success', 'Article Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Content::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/article')->with('success', 'Success! The Article is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Content::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/article')->with('success', 'Success! The Article is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Content::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/article')->with('success', 'Success! Article is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
        $acategorys = DB::table('article_categorys')->where('ln','=',$ln)->get();
        $tags = Tag::where('ln','=', $ln)->get();
        return view('dashboard.add-edit-article', compact('acategorys','tags'));

    }

    public function AddArticle(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/article/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();
        $alias=str_slug($input['alias'],'-');

        $input['alias'] = $alias;
        $input['path'] = $alias;

        if($request->ordering==''){
            $input['ordering']='0';
        }
        $input['ln'] = $ln;


         if($request->tag!='')
        {
            $input['tags'] = implode(',', $request->tag);
        }

         if($request->grade!='')
        {
            $input['grade'] = implode(',', $request->grade);
        }


        if($request->duration!='')
        {
            $input['duration'] = implode(',', $request->duration);
        }

        if($request->sdg_goals!='')
        {
            $input['sdg_goals'] = implode(',', $request->sdg_goals);
        }

        $menudata=Content::create($input);

        return redirect('admin-dashboard/article')->with('success', 'Article Added Successfully');
    }

    public function viewEditArticle(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Content::find($id);

        $acategorys = DB::table('article_categorys')->where('ln','=',$ln)->get();
$tags = Tag::where('ln','=', $ln)->get();
        return 	view('dashboard.add-edit-article',compact('acategorys','articles','tags'));
    }

    public function editArticle(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Content::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-article/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();


        if($request->tag!='')
        {
            $input['tags'] = implode(',', $request->tag);
        }

 if($request->grade!='')
        {
            $input['grade'] = implode(',', $request->grade);
        }


        if($request->duration!='')
        {
            $input['duration'] = implode(',', $request->duration);
        }

        if($request->sdg_goals!='')
        {
            $input['sdg_goals'] = implode(',', $request->sdg_goals);
        }
        $artlist->update($input);
        return redirect('admin-dashboard/article')->with('success', 'Article Update Successfully');
    }

    public function listArticleCategory()
    {
        $ln=\Session::get('language');
        $catlist = DB::table('article_categorys')
            ->select('article_categorys.*')
            ->where('ln','=',$ln)
            ->get();
//dd($userlist);
        return 	view('dashboard.article-category',['categorys'=>$catlist]);
    }

    public function AddCategory()
    {
        return view('dashboard.add-edit-article-category');
    }

    public function AddArticleCategory(Request $request)
    {
$ln=\Session::get('language');
        DB::table('article_categorys')->insert(['category_name' => $request->title,'ln' => $ln ,'status'=>1,'created_at'=>Now(),'updated_at'=>Now()]);

        return redirect('admin-dashboard/article/category/list')->with('success', 'Article Category Added Successfully');
    }



    public function viewEditArticleCategory(Request $request , $id)
    {
        $categorys = DB::table('article_categorys')->where('id','=', $id)->first();

        return 	view('dashboard.add-edit-article-category',compact('categorys'));
    }


    public function editArticleCategory(Request $request , $id)
    {
        DB::table('article_categorys')
            ->where('id', $id)
            ->update(['category_name' => $request->title,'updated_at'=>Now()]);

        return redirect('admin-dashboard/article/category/list')->with('success', 'Article Category Update Successfully');
    }


    public function CategoryDestroy(Request $request , $id)
    {
        $categorys = DB::table('article_categorys')->where('id','=', $id)->delete();

        return redirect('admin-dashboard/article/category/list')->with('success', 'Success! Article Category is deleted successfully.');
    }


}