<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Event;
use Sentinel;
use App\User;
use App\Image;
use App\Eventcategory;
class EventController extends Controller
{

    public function listEvent()
    {
        $eventlist = Event::all();
        return 	view('dashboard.event',['events'=>$eventlist]);
    }

    public function actionEvent()
    {

        $artlist = Event::all();
//dd($user);
        return 	view('dashboard.event',['events'=>$artlist]);
    }


    public function statusEvent(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Event::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/event')->with('success', 'Event Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Event::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/event')->with('success', 'Event Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Event::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/event')->with('success', 'Event Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Event::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/event')->with('success', 'Success! The Event is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Event::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/event')->with('success', 'Success! The Event is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Event::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/event')->with('success', 'Success! Event is deleted successfully.');
    }








    public function Add()
    {      
$parents = Eventcategory::with('children')->where('parent_id','=',NULL)->get();
        return view('dashboard.add-edit-event',compact('parents'));

    }

    public function AddEvent(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required|max:255|unique:events',
            'status' => 'required',
            'show_on_event_page' => 'required|in:Yes,No',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/event/add/new')
                ->withErrors($validator)
                ->withInput();
        }


        $input = $request->all();
        $alias=str_slug($input['alias'],'-');
        $input['alias'] = $alias;
        

        if($request->ordering==''){
            $input['ordering']='0';
        }

        $menudata=Event::create($input);

        if(isset($request->img2)){
            foreach ($request->img2 as $photo) {
                $filename = $photo->store('photos');
                $photo = new Image();
                $photo->name = $menudata->title;
                $photo->category_id = $menudata->id;
                $photo->type = 'Event';
                $photo->status=1;
                $photo->alt = $menudata->title;
                $photo->filename = '/'.$filename;
                $photo->save();
            }
        }


        return redirect('admin-dashboard/event')->with('success', 'Event Added Successfully');
    }

    public function viewEditEvent(Request $request , $id)
    {
        //dd($id);
        $events = Event::find($id);

        $images=$events->images->all();
        $parents = Eventcategory::with('children')->where('parent_id','=',NULL)->get();
        return 	view('dashboard.add-edit-event',compact('events','images','parents'));
    }

    public function editEvent(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Event::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required',
            'status' => 'required',
            'show_on_event_page' => 'required|in:Yes,No',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-event/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        $alias = str_slug($input['alias'], '-');
        $input['alias'] = $alias;
        $artlist->update($input);


        if(isset($request->img2)){
            foreach ($request->img2 as $photo) {
                $filename = $photo->store('photos');
                $photo = new Image();
                $photo->name = $artlist->title;
                $photo->category_id = $artlist->id;
                $photo->type = 'Event';
                $photo->status=1;
                $photo->alt = $artlist->title;
                $photo->filename = '/'.$filename;
                $photo->save();
            }
        }







        return redirect('admin-dashboard/event')->with('success', 'Event Update Successfully');
    }

    
 
    public function ImageDestroy($id, $imgid)
    {
        //dd($imgid);
        $img = Image::findOrFail($imgid);
        //$image_path = public_path().'/'.$img->filename;
        //unlink($image_path);
        $img->delete();
        return redirect('admin-dashboard/event/edit/'.$id)->with('success', 'Image Delete Successfully');
    }


}
