<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Client;
use App\Moreabout;
use Sentinel;
use App\User;
use App\Brand;
use Activation;
use Session;
use Auth;
use Route;
use Hash;
use Mail;
use Carbon\Carbon;
use App\Product;
use App\Category;
use App\Review;
use App\Feedbackanswer;
use App\Order;
use App\Point;
class ClientController extends Controller
{
    public function listClient()
    {
        $clientlist = Client::all();
        return 	view('dashboard.client',['clients'=>$clientlist]);
    }



    public function actionClient()
    {

        $clientlist = Client::all();
//dd($user);
        return 	view('dashboard.client',['clients'=>$clientlist]);
    }


    public function statusClient(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $clientlist = Client::find($id);
                $clientlist->update(array('status' => '1'));



                $user = Sentinel::findById($clientlist->user_id);
                $user->update(array('status' => '1'));

                $user = Sentinel::findById($id);
                $activation = Activation::completed($user);
                $activation = Activation::create($user);
                $activation = Activation::complete($user, $activation->code);


            }

            return redirect('dashboard/client')->with('success', 'Client Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $clientlist = Client::find($id);
                $clientlist->update(array('status' => '0'));


                $user = Sentinel::findById($clientlist->user_id);
                $user->update(array('status' => '0'));
                $users = Sentinel::findById($id);
                Activation::remove($users);


            }
            return redirect('dashboard/client')->with('success', 'Client Status Updated Successfully');
        }

        if($request->action=="Delete")
        {

            foreach ($request->chkid as $id) {
                $clientlist = Client::find($id);
                $delete = User::where('id', $clientlist->user_id)->delete();
                //dd($dues);
                DB::table("role_users")->where('user_id', $clientlist->user_id)->delete();
                DB::table("activations")->where('user_id', $clientlist->user_id)->delete();
            }

            $delete = Client::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('dashboard/client')->with('success', 'Client Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $clientlist = Client::find($id);
        $clientlist->update(array('status' => '1'));



        $user = Sentinel::findById($clientlist->user_id);
        $activation = Activation::completed($user);
        if($activation)
        {
            return redirect('dashboard/client')->with('error', 'Warning! The user is already activated.');
        }

        $activation = Activation::create($user);
        $activation = Activation::complete($user, $activation->code);
        $role = $user->roles()->first()->name;
        $user->update(array('status' => '1'));

        return redirect('dashboard/client')->with('success', 'Success! The Client is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $clientlist = Client::find($id);
        $clientlist->update(array('status' => '0'));


        $users=User::where('id', '=', $clientlist->user_id)->first();
        $user = Sentinel::findById($users->id);
        Activation::remove($user);
        $user->update(array('status' => '0'));

        return redirect('dashboard/client')->with('success', 'Success! The Client is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $clientlist = Client::findOrFail($id);
        $user = User::where('id', '=', $clientlist->user_id)->first();

        DB::table("role_users")->where('user_id', $clientlist->user_id)->delete();
        DB::table("activations")->where('user_id', $clientlist->user_id)->delete();

        $clientlist->delete();
        $user->delete();
        return redirect('dashboard/client')->with('success', 'Success! Client is deleted successfully.');
    }








    public function Add()
    {
        $brand=Brand::where('status', 1)->where('parent_id','=',NULL)->get();
        return view('dashboard.add-edit-client',compact('brand'));

    }

    public function AddClient(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'contact_person_name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'mobile' => 'required|min:10|numeric|unique:registers',
            'password' => 'required|string|min:6',
            'password' => 'required|string|min:6|confirmed',
            'status'=> 'required|string|max:255',
            'brand'=> 'required|max:255',
        ]);


        if($validator->fails())
        {
            return redirect('dashboard/client/add/new')
                ->withErrors($validator)
                ->withInput();
        }


        $input = $request->all();
        $input['status'] = 1;
        $input['email'] =$request->email;
        $input['password'] =$request->password;
        $input['first_name'] =$request->name;
        $user=Sentinel::registerAndActivate($input);
        $role=Sentinel::findRoleBySlug('client');
        $role->users()->attach($user);

        $register = $request->all();
        $register['status'] = 1;
        $register['user_id'] =$user->id;
        $register['email'] =$request->email;

        if ($request->brand != '')
        {
            $register['brand'] = implode(",", $request->brand);
        }

        $registers=Client::create($register);

        return redirect('dashboard/client')->with('success', 'Client Added Successfully');
    }

    public function viewEditClient(Request $request , $id)
    {
        //dd($id);
        $clients = Client::find($id);
        $brand=Brand::where('status', 1)->where('parent_id','=',NULL)->get();
        return 	view('dashboard.add-edit-client',compact('clients','brand'));
    }

    public function editClient(Request $request , $id)
    {
        //dd($request->all());

        $clientlist = Client::find($id);

        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'contact_person_name' => 'required|string|max:255',
            'password' => 'required|string|min:6',
            'password' => 'required|string|min:6|confirmed',
            'status'=> 'required|string|max:255'
        ]);

        if($validator->fails())
        {
            return redirect('dashboard/client/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        if ($request->brand != '')
        {
            $input['brand'] = implode(",", $request->brand);
        }
        $clientlist->update($input);
        return redirect('dashboard/client')->with('success', 'Client Update Successfully');
    }




    public function viewEditClientProfile(Request $request , $id)
    {
        //dd($id);
        $clients = Client::where('user_id','=',$id)->first();
        $brand=Brand::where('status', 1)->where('parent_id','=',NULL)->get();
        return 	view('dashboard.add-edit-clients',compact('clients','brand'));
    }


    public function viewClientDetails($id)
    {

        $products = Product::find($id);

        $iu=Feedbackanswer::select("feedbackanswers.id", "feedbackanswers.answer", "registers.First_Name", "registers.Last_Name", "registers.Gender", "registers.Day", "registers.Month", "registers.Year","feedbackanswers.status","registers.Address","registers.City","registers.State","registers.Landmark","registers.PinCode","registers.Landmark","feedbackanswers.created_at","moreabouts.marital","products.delivery_charge","orders.order_status","orders.updated_at","reviews.status as rstatus")
            ->join("registers", "registers.user_id", "=", "feedbackanswers.user_id")
            ->join("moreabouts", "moreabouts.user_id", "=", "registers.user_id")
            ->join("products", "products.id", "=", "feedbackanswers.type_id")
            ->leftJoin("orders",function($join){
                $join->on("orders.user_id","=","feedbackanswers.user_id")
                    ->on("orders.type_id","=","feedbackanswers.type_id")
                    ->on("orders.type","=","feedbackanswers.type");
            })
            ->leftJoin("reviews",function($join){
                $join->on("reviews.user_id","=","feedbackanswers.user_id")
                    ->on("reviews.type_id","=","feedbackanswers.type_id")
                    ->on("reviews.type","=","feedbackanswers.type");
            })
            ->where('feedbackanswers.type_id','=',$id)->where('feedbackanswers.type','=','Product')->groupBy('feedbackanswers.user_id')->get();

        $us=Feedbackanswer::select("feedbackanswers.id", "feedbackanswers.answer", "registers.First_Name", "registers.Last_Name", "registers.Gender", "registers.Day", "registers.Month", "registers.Year","feedbackanswers.status","registers.Address","registers.City","registers.State","registers.Landmark","registers.PinCode","registers.Landmark","feedbackanswers.created_at","moreabouts.marital","products.delivery_charge","orders.order_status","orders.updated_at","reviews.status as rstatus")
            ->join("registers", "registers.user_id", "=", "feedbackanswers.user_id")
            ->join("moreabouts", "moreabouts.user_id", "=", "registers.user_id")
            ->join("products", "products.id", "=", "feedbackanswers.type_id")
            ->leftJoin("orders",function($join){
                $join->on("orders.user_id","=","feedbackanswers.user_id")
                    ->on("orders.type_id","=","feedbackanswers.type_id")
                    ->on("orders.type","=","feedbackanswers.type");
            })
            ->leftJoin("reviews",function($join){
                $join->on("reviews.user_id","=","feedbackanswers.user_id")
                    ->on("reviews.type_id","=","feedbackanswers.type_id")
                    ->on("reviews.type","=","feedbackanswers.type");
            })
            ->where('feedbackanswers.type_id','=',$id)->where('feedbackanswers.type','=','Product')->groupBy('feedbackanswers.user_id')->where('feedbackanswers.status','=',1)->get();

        $ap=Feedbackanswer::select("feedbackanswers.id", "feedbackanswers.answer", "registers.First_Name", "registers.Last_Name", "registers.Gender", "registers.Day", "registers.Month", "registers.Year","feedbackanswers.status","registers.Address","registers.City","registers.State","registers.Landmark","registers.PinCode","registers.Landmark","feedbackanswers.created_at","moreabouts.marital","products.delivery_charge","orders.order_status","orders.updated_at","reviews.status as rstatus")
            ->join("registers", "registers.user_id", "=", "feedbackanswers.user_id")
            ->join("moreabouts", "moreabouts.user_id", "=", "registers.user_id")
            ->join("products", "products.id", "=", "feedbackanswers.type_id")
            ->leftJoin("orders",function($join){
                $join->on("orders.user_id","=","feedbackanswers.user_id")
                    ->on("orders.type_id","=","feedbackanswers.type_id")
                    ->on("orders.type","=","feedbackanswers.type");
            })
            ->leftJoin("reviews",function($join){
                $join->on("reviews.user_id","=","feedbackanswers.user_id")
                    ->on("reviews.type_id","=","feedbackanswers.type_id")
                    ->on("reviews.type","=","feedbackanswers.type");
            })
            ->where('feedbackanswers.type_id','=',$id)->where('feedbackanswers.type','=','Product')->groupBy('feedbackanswers.user_id')->where('feedbackanswers.status','=',0)->get();

        $rvtp=Review::where('type_id','=',$id)->where('type','=','Product')->where('status','=',0)->get();
        $rvta=Review::where('type_id','=',$id)->where('type','=','Product')->where('status','=',1)->get();

        $disp=Order::where('type_id','=',$id)->where('type','=','Product')->where('order_status','=',1)->get();

        $delv=Order::where('type_id','=',$id)->where('type','=','Product')->where('order_status','=',5)->sum('quantity');
        $shr=Point::where('p_id','=',$id)->where('type','=','Product')->get();



        $activity=Feedbackanswer::select("feedbackanswers.id", "feedbackanswers.answer", "registers.First_Name", "registers.Last_Name", "registers.Gender", "registers.Day", "registers.Month", "registers.Year","feedbackanswers.status","registers.Address","registers.City","registers.State","registers.Landmark","registers.PinCode","registers.Landmark","feedbackanswers.created_at","moreabouts.marital","products.delivery_charge","orders.order_status","orders.updated_at","reviews.status as rstatus")
            ->join("registers", "registers.user_id", "=", "feedbackanswers.user_id")
            ->join("moreabouts", "moreabouts.user_id", "=", "registers.user_id")
            ->join("products", "products.id", "=", "feedbackanswers.type_id")
            ->leftJoin("orders",function($join){
                $join->on("orders.user_id","=","feedbackanswers.user_id")
                    ->on("orders.type_id","=","feedbackanswers.type_id")
                    ->on("orders.type","=","feedbackanswers.type");
            })
            ->leftJoin("reviews",function($join){
                $join->on("reviews.user_id","=","feedbackanswers.user_id")
                    ->on("reviews.type_id","=","feedbackanswers.type_id")
                    ->on("reviews.type","=","feedbackanswers.type");
            })
            ->where('feedbackanswers.type_id','=',$id)->where('feedbackanswers.type','=','Product')->groupBy('feedbackanswers.user_id')->get();

        $clients = Client::where('user_id','=',Sentinel::getUser()->id)->first();

        return 	view('dashboard.clients-details',compact('products','iu','us','ap','rvtp','rvta','disp','disp','delv','shr','activity','clients'));
    }


    public function viewClientAccounts()
    {
        $clientlist = Client::where('user_id','=',Sentinel::getUser()->id)->first();

        $campaignlist = Product::where('mfg_date', '<=', Carbon::now())->where('expiry_date', '>=', Carbon::now())->whereIn('brand', explode(',',$clientlist->brand))->get();

        $campaignlistup = Product::where('mfg_date', '>=', Carbon::now())->whereIn('brand', explode(',',$clientlist->brand))->get();

        $campaignlistpost = Product::where('expiry_date', '<=', Carbon::now())->whereIn('brand', explode(',',$clientlist->brand))->get();

        $brd=Brand::whereIn('brand', explode(',',$clientlist->brand))->get();

        return 	view('dashboard.clients-campaigns',['campaigns'=>$campaignlist,'up'=>$campaignlistup,'past'=>$campaignlistpost,'clients'=>$clientlist]);
    }





    public function editClientProfile(Request $request , $id)
    {


        $clientlist = Client::where('user_id','=',$id)->first();
       //dd($clientlist);
        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'contact_person_name' => 'required|string|max:255',
            'password' => 'required|string|min:6',
            'password' => 'required|string|min:6|confirmed',
            'status'=> 'required|string|max:255'
        ]);

        if($validator->fails())
        {
            return redirect('dashboard/clients/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        if ($request->brand != '')
        {
            $input['brand'] = implode(",", $request->brand);
        }
        $clientlist->update($input);


        return redirect('dashboard/clients/edit/'.$id)->with('success', 'Client Profile Update Successfully');
    }



}