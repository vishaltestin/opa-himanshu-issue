<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use App\Menu;
use Illuminate\Support\Facades\DB;
use App\Content;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
class MenuController extends Controller
{

    public function listMenu()
    {

        $ln=\Session::get('language');
        $menulist = DB::table('menus')
            ->join('positions', 'menus.menutype', '=', 'positions.id')
            ->select('menus.*', 'positions.name')
            ->where('menus.ln','=', $ln)
            ->get();

        return 	view('dashboard.menu',['menus'=>$menulist]);
    }

    public function actionMenu()
    {
$ln=\Session::get('language');
        $menulist = DB::table('menus')
            ->select('menus.*')
            ->where('menus.ln','=', $ln)
            ->get();
//dd($user);
        return 	view('dashboard.menu',['users'=>$menulist]);
    }


    public function statusMenu(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $menus = Menu::find($id);
                $menus->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/menu')->with('success', 'Menu Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $menus = Menu::find($id);
                $menus->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/menu')->with('success', 'Menu Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Menu::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/menu')->with('success', 'Menu Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $menus = Menu::find($id);
        $menus->update(array('status' => '1'));
        return redirect('admin-dashboard/menu')->with('success', 'Success! The Menu is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $menus = Menu::find($id);
        $menus->update(array('status' => '0'));
        return redirect('admin-dashboard/menu')->with('success', 'Success! The Menu is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $menus = Menu::findOrFail($id);
        $menus->delete();
        return redirect('admin-dashboard/menu')->with('success', 'Success! Menu is deleted successfully.');
    }


    public function Add()
    {

         $ln=\Session::get('language');

        $positions = DB::table('positions')->get();
        $articles = Content::select('title','id')->where('ln','=', $ln)->get();
        $banners = DB::table('banners')->where('ln','=', $ln)->get();

        $parents = Menu::with('children')->where('parent_id','=',NULL)->where('ln','=', $ln)->get();

        return view('dashboard.add-edit-menu', compact('parents','positions','articles','banners'));
    }

    public function AddMenu(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required|max:255',
            'menutype'=>'required',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/menu/add/new')
                ->withErrors($validator)
                ->withInput();
        }
        $ln=\Session::get('language');
        //dd($request->imgdata);
        $input = $request->all();
        $alias=str_slug($input['alias'],'-');

        $input['alias'] = $alias;
        $input['path'] = $alias;
        $input['ln'] = $ln;
if($request->type!='')
    {
        $rtype=implode(",",$request->type);
        $input['type'] = $rtype;
    }

        if($request->imgdata!=''){
            $ipath = $request->file('imgdata')->store('photos/shares/Image');
            $input['imgdata'] = $ipath;
        }
        else{
            $input['imgdata']='';
        }

        if($request->file!=''){
            $fpath = $request->file('file')->store('photos/shares/pdf');
            $input['file'] = $fpath;
        }
        else{
            $input['file']='';
        }



        if($request->ordering==''){
            $input['ordering']='0';
        }

        if($request->footer_ordering==''){
            $input['footer_ordering']='0';
        }

        $menudata=Menu::create($input);
        //dd($menudata->id);
        if($input['article_id']=='')
        {
            $ln=\Session::get('language');
            $data = Content::create(['title'=>$input['title'],'alias'=>$input['alias'],'ln'=>$ln,'metatitle'=>$input['title'],'metadescription'=>$input['title'],'metakeyword'=>$input['title']]);
            //dd($data->id);
            $art = Menu::find($menudata->id);
            $art->article_id = $data->id;
            $art->save();
        }
        else
        {
            $art = Menu::find($menudata->id);
            $art->article_id = $input['article_id'];
            $art->save();
        }
        return redirect('admin-dashboard/menu')->with('success', 'Menu Added Successfully');
    }

    public function viewEditMenu(Request $request , $id)
    {
        //dd($id);
        $menus = Menu::find($id);
$ln=\Session::get('language');
        $positions = DB::table('positions')->get();
        $articles = Content::select('title','id')->where('ln','=', $ln)->get();
        $banners = DB::table('banners')->where('ln','=', $ln)->get();
        $parents = Menu::with('children')->where('parent_id','=',NULL)->where('ln','=', $ln)->get();

        return 	view('dashboard.add-edit-menu',compact('parents','positions','articles','banners','menus'));
    }

    public function editMenu(Request $request , $id)
    {
        //dd($request->all());

        $menus = Menu::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required',
            'menutype'=>'required',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-menu/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();

        if($request->imgdata!=''){

            if($menus->imgdata!='') {
                $image_path = public_path() . '/' . $menus->imgdata;
                unlink($image_path);
            }

            $ipath = $request->file('imgdata')->store('photos/shares/image');
            $input['imgdata'] = $ipath;

        }



        if($request->file!=''){

            if($menus->file!='') {
                $file_path = public_path() . '/' . $menus->file;
                unlink($file_path);
            }

            $fpath = $request->file('file')->store('photos/shares/pdf');
            $input['file'] = $fpath;

        }
    if($request->type!='')
    {
        $rtype=implode(",",$request->type);
        $input['type'] = $rtype;
    }



        $menus->update($input);
        return redirect('admin-dashboard/menu')->with('success', 'Menu Update Successfully');
    }




}