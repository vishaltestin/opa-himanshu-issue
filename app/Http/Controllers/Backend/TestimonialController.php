<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Testimonial;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
use App\Menu;

class TestimonialController extends Controller
{
    public function listTestimonial()
    {
        $ln=\Session::get('language');
        $testimonialslist = Testimonial::where('ln','=', $ln)->get();
        return 	view('dashboard.testimonial',['testimonials'=>$testimonialslist]);
    }



    public function actionTestimonial()
    {
$ln=\Session::get('language');
        $bannerlist = Testimonial::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.testimonial',['testimonials'=>$bannerlist]);
    }


    public function statusTestimonial(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $bannerlist = Testimonial::find($id);
                $bannerlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/testimonial')->with('success', 'Testimonial Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $bannerlist = Testimonial::find($id);
                $bannerlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/testimonial')->with('success', 'Testimonial Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Testimonial::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/testimonial')->with('success', 'Testimonial Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $bannerlist = Testimonial::find($id);
        $bannerlist->update(array('status' => '1'));
        return redirect('admin-dashboard/testimonial')->with('success', 'Success! The Testimonial is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $bannerlist = Testimonial::find($id);
        $bannerlist->update(array('status' => '0'));
        return redirect('admin-dashboard/testimonial')->with('success', 'Success! The Testimonial is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $bannerlist = Testimonial::findOrFail($id);
        $bannerlist->delete();
        return redirect('admin-dashboard/testimonial')->with('success', 'Success! Testimonial is deleted successfully.');
    }








    public function Add()
    {
$ln=\Session::get('language');
$parents = Menu::with('children')->where('parent_id','=',NULL)->where('ln','=', $ln)->get();

        return view('dashboard.add-edit-testimonial', compact('parents'));

    }

    public function AddTestimonial(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'test_title' => 'required|string|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/testimonial/add/new')
                ->withErrors($validator)
                ->withInput();
        }

$ln=\Session::get('language');
        $input = $request->all();
$input['ln'] = $ln;
        $bannerdata=Testimonial::create($input);

        return redirect('admin-dashboard/testimonial')->with('success', 'Testimonial Added Successfully');
    }

    public function viewEditTestimonial(Request $request , $id)
    {
        //dd($id);
        $ln=\Session::get('language');
        $testimonials = Testimonial::find($id);
$parents = Menu::with('children')->where('parent_id','=',NULL)->where('ln','=', $ln)->get();
        return 	view('dashboard.add-edit-testimonial',compact('testimonials','parents'));
    }

    public function editTestimonial(Request $request , $id)
    {
        //dd($request->all());

        $bannerlist = Testimonial::find($id);

        $validator =Validator::make($request->all(), [
            'test_title' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/testimonial/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        $bannerlist->update($input);
        return redirect('admin-dashboard/testimonial')->with('success', 'Testimonial Update Successfully');
    }


}
