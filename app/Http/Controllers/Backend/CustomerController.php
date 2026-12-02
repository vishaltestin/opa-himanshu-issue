<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Register;
use Sentinel;
use App\User;
use Activation;
use Session;
use Auth;
use Route;
use Hash;
use Mail;
use Carbon\Carbon;
use Excel;
use App\UsersExport;
use Yajra\Datatables\Datatables;

class CustomerController extends Controller
{
    public function listCustomer()
    {
        $customerlist = Register::all();
        return 	view('dashboard.customer',['customers'=>$customerlist]);
    }

    public function listPointCustomer()
    {
        $customerlist = Register::all();
        return 	view('dashboard.customer-point',['customers'=>$customerlist]);
    }

    public function listCustomerAjax(Request $request)
    {
        $columns = array(
            0 =>'First_Name',
            1 =>'email',
            2 =>'Mobile',
            3 =>'State',
            4 =>'City',
            5 =>'user_type',
            6 =>'created_at',
            7 =>'id',

        );


        $totalData = Register::count();
        $totalFiltered = $totalData;

        $limit = $request->input('length');
        $start = $request->input('start');
        $order = $columns[$request->input('order.0.column')];
        $dir = $request->input('order.0.dir');


        if(empty($request->input('search.value')))
        {
            $posts = Register::orderBy($order,$dir);

        }
        else
        {
            $search = $request->input('search.value');

            $posts =  Register::select("registers.*")
                ->where('registers.id','LIKE',"%{$search}%")
                ->orWhere(DB::raw('concat(registers.First_Name," ",registers.Last_Name)') , 'LIKE' , "%{$search}%")
                ->orWhere('registers.email', 'LIKE',"%{$search}%")
                ->orWhere('registers.Mobile', 'LIKE',"%{$search}%")
                ->orWhere('registers.State', 'LIKE',"%{$search}%")
                ->orWhere('registers.City', 'LIKE',"%{$search}%")
                ->orWhere('registers.user_type', 'LIKE',"%{$search}%")
                ->orWhere('registers.created_at', 'LIKE',"%{$search}%")
                ->orderBy($order,$dir);

            $totalFiltered_tot = Register::select("registers.*")
                ->where('registers.id','LIKE',"%{$search}%")
                ->orWhere(DB::raw('concat(registers.First_Name," ",registers.Last_Name)') , 'LIKE' , "%{$search}%")
                ->orWhere('registers.email', 'LIKE',"%{$search}%")
                ->orWhere('registers.Mobile', 'LIKE',"%{$search}%")
                ->orWhere('registers.State', 'LIKE',"%{$search}%")
                ->orWhere('registers.City', 'LIKE',"%{$search}%")
                ->orWhere('registers.user_type', 'LIKE',"%{$search}%")
                ->orWhere('registers.created_at', 'LIKE',"%{$search}%")
                ->get();

            $totalFiltered=count($totalFiltered_tot);
        }


        //return datatables()->of($posts)->make(true);


        return Datatables::of($posts)
            ->addColumn('action', function ($posts) {
                $del='';
                $st='';
                $ed='';

               // return '<a href="'.env('APP_URL').'/dashboard/customer/edit/'.$posts->id.'"><img src = "'.asset('backend/assets/images/pencil.gif').'" width = "16" height = "16" border = "0" /></a>';

                if ($posts->status == 1)
                {
                    if (Sentinel::getUser()->hasAccess(['Customer.Activate']))
                    {
                        $st='<img id="'.$posts->id.' active" class="pub_unpub" src ="'.asset('backend/assets/images/tick-circle.gif').'" width = "16" height = "16" border = "0" title = "Make Active" />';
                    }
                }
                else
                {
                    if (Sentinel::getUser()->hasAccess(['Customer.Deactivate']))
                    {
                        $st='<img id="'.$posts->id.' inactive" class="pub_unpub" src = "'.asset('backend/assets/images/unpublish.gif').'" width = "16" height = "16" border = "0" title = "Make Inactive" />';
                    }
                }

                if (Sentinel::getUser()->hasAccess(['Customer.EditCustomer'])){
                    $ed=' <a href = "'.env('APP_URL').'/dashboard/customer/edit/'.$posts->id.'" ><img src = "'.asset('backend/assets/images/pencil.gif').'" width = "16" height = "16" border = "0" /></a >';
                }

                if (Sentinel::getUser()->hasAccess(['Customer.Destroy'])){
                    $del='<a href = "'.env('APP_URL') .'/dashboard/customer/'.$posts->id.'/destroy" onClick = "return confirm(\'Are you sure you want to delete record!\');" ><i class="fa fa-trash-o fa-fw" ></i ></a >';
                }
                return '<input name="chkid['.$posts->id .']" id="chkid" type="checkbox" value="'.$posts->id.'" class="checkbtn"  /> &nbsp;'.$st.$ed.$del;


            })
            ->make(true);


/*

        $data = array();
        $i=1;
        $del='';
        $st='';
        $ed='';
        foreach ($posts as $customer) {


            if ($customer->status == 1)
            {
                if (Sentinel::getUser()->hasAccess(['Customer.Activate']))
                {
                    $st='<img id="'.$customer->id.' active" class="pub_unpub" src ="'.asset('backend/assets/images/tick-circle.gif').'" width = "16" height = "16" border = "0" title = "Make Active" />';
                }
            }
            else
            {
                if (Sentinel::getUser()->hasAccess(['Customer.Deactivate']))
                {
                    $st='<img id="'.$customer->id.' inactive" class="pub_unpub" src = "'.asset('backend/assets/images/unpublish.gif').'" width = "16" height = "16" border = "0" title = "Make Inactive" />';
                }
            }

            if (Sentinel::getUser()->hasAccess(['Customer.EditCustomer'])){
                $ed=' <a href = "'.env('APP_URL').'/dashboard/customer/edit/'.$customer->id.'" ><img src = "'.asset('backend/assets/images/pencil.gif').'" width = "16" height = "16" border = "0" /></a >';
            }

            if (Sentinel::getUser()->hasAccess(['Customer.Destroy'])){
                $del='<a href = "'.env('APP_URL') .'/dashboard/customer/'.$customer->id.'/destroy" onClick = "return confirm(\'Are you sure you want to delete record!\');" ><i class="fa fa-trash-o fa-fw" ></i ></a >';
            }



            $nestedData['First_Name'] = $customer->First_Name.' '.$customer->Last_Name;
            $nestedData['email'] =$customer->email;
            $nestedData['Mobile'] =$customer->Mobile;
            $nestedData['State'] =$customer->State;
            $nestedData['City'] =$customer->City;
            $nestedData['user_type'] =$customer->user_type;
            $nestedData['created_at']=date('Y-m-d h:m:s',strtotime($customer->created_at));
            $nestedData['id'] ='<input name="chkid['.$customer->id .']" id="chkid" type="checkbox" value="'.$customer->id.'" class="checkbtn"  />' .$st.''.$ed.''.$del;

            $data[] = $nestedData;
            $i++;
        }

        $json_data = array(
            "draw"            => $request->input('draw'),
            "recordsTotal"    => $totalData,
            "recordsFiltered" => $totalFiltered,
            "data"            => $data
        );

        echo json_encode($json_data);  */
    }


    public function listPointCustomerAjax(Request $request)
    {

        $posts = Register::select([ "registers.user_id","registers.email","registers.First_Name", "registers.Last_Name","registers.Mobile","registers.created_at"]);

        return Datatables::of($posts)
            ->addColumn('point', function ($posts) {

                $pt = Point::where('points.status', '=', 1)->where('points.user_id', '=', $posts->user_id)->sum('points.value');

                return $pt;


            })
            ->rawColumns(['point'])
            ->make(true);


    }

    public function actionCustomer()
    {

        $customerlist = Register::all();
//dd($user);
        return 	view('dashboard.customer',['customers'=>$customerlist]);
    }


    public function statusCustomer(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $customerlist = Register::find($id);
                $customerlist->update(array('status' => '1'));

                $user = Sentinel::findById($customerlist->user_id);
                $user->update(array('status' => '1'));

                $user = Sentinel::findById($id);
                $activation = Activation::completed($user);
                $activation = Activation::create($user);
                $activation = Activation::complete($user, $activation->code);

            }

            return redirect('dashboard/customer')->with('success', 'Register Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $customerlist = Register::find($id);
                $customerlist->update(array('status' => '0'));


                $user = Sentinel::findById($customerlist->user_id);
                $user->update(array('status' => '0'));
                $users = Sentinel::findById($id);
                Activation::remove($users);
            }
            return redirect('dashboard/customer')->with('success', 'Register Status Updated Successfully');
        }

        if($request->action=="Delete")
        {

            foreach ($request->chkid as $id) {
                $customerlist = Register::find($id);
                $delete = User::where('id', $customerlist->user_id)->delete();
                //dd($dues);
                DB::table("role_users")->where('user_id', $customerlist->user_id)->delete();
                DB::table("activations")->where('user_id', $customerlist->user_id)->delete();

                DB::table("moreabouts")->where('user_id', $customerlist->user_id)->delete();
                DB::table("connects")->where('user_id', $customerlist->user_id)->delete();
            }



            $delete = Register::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('dashboard/customer')->with('success', 'Register Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $customerlist = Register::find($id);
        $customerlist->update(array('status' => '1'));


        $user = Sentinel::findById($customerlist->user_id);
        $activation = Activation::completed($user);
        if($activation)
        {
            return redirect('dashboard/customer')->with('error', 'Warning! The user is already activated.');
        }

        $activation = Activation::create($user);
        $activation = Activation::complete($user, $activation->code);
        $role = $user->roles()->first()->name;
        $user->update(array('status' => '1'));

        return redirect('dashboard/customer')->with('success', 'Success! The Register is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $customerlist = Register::find($id);
        $customerlist->update(array('status' => '0'));

        $users=User::where('id', '=', $customerlist->user_id)->first();
        $user = Sentinel::findById($users->id);
        Activation::remove($user);
        $user->update(array('status' => '0'));


        return redirect('dashboard/customer')->with('success', 'Success! The Register is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $customerlist = Register::findOrFail($id);
        $user = User::where('id', '=', $customerlist->user_id)->first();

        DB::table("role_users")->where('user_id', $customerlist->user_id)->delete();
        DB::table("activations")->where('user_id', $customerlist->user_id)->delete();
    

        $user->delete();
        $customerlist->delete();

        return redirect('dashboard/customer')->with('success', 'Success! Register is deleted successfully.');
    }




    public function Add()
    {
       
        return view('dashboard.add-edit-customer');

    }

    public function AddCustomer(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'First_Name' => 'required|string|max:255',
            'Last_Name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'Mobile' => 'required|min:10|numeric|unique:registers',
            'password' => 'required|string|min:6',
            'password' => 'required|string|min:6|confirmed',
            'Gender'=> 'required|string|max:255',
            'Day'=> 'required|min:1|numeric',
            'Month'=> 'required|string|max:255',
            'Year'=> 'required|min:4|numeric',
            'Address'=> 'required|string|max:255',
            'City'=> 'required|string|max:255',
            'State'=> 'required|string|max:255',
            'Landmark'=> 'required|string|max:255',
            'PinCode'=> 'required|min:6|numeric',           
            'TermsConditions'=> 'required|string|max:255',

        ]);


        if($validator->fails())
        {
            return redirect('dashboard/customer/add/new')
                ->withErrors($validator)
                ->withInput();
        }


        $input = $request->all();
        $input['status'] = 1;
        $input['email'] =$request->email;
        $input['password'] =$request->password;
        $input['first_name'] =$request->First_Name;
        $input['last_name'] =$request->Last_Name;
        $input['location'] =$request->State;

        $user=Sentinel::registerAndActivate($input);
        $role=Sentinel::findRoleBySlug('customer');
        $role->users()->attach($user);

        $register = $request->all();
        $register['status'] = 1;
        $register['user_id'] =$user->id;
        $register['email'] =$request->email;
        $register['term'] = $request->TermsConditions;
        $register['profile'] = 'Yes';
        $register['user_type'] = 'Website';


        $registers=Register::create($register);

        return redirect('dashboard/customer')->with('success', 'Register Added Successfully');
    }

    public function viewEditCustomer(Request $request , $id)
    {
        //dd($id);
        $customers = Register::find($id);       

        return 	view('dashboard.add-edit-customer',compact('customers'));
    }

    public function editCustomer(Request $request , $id)
    {

        $customerlist = Register::find($id);       

        $validator =Validator::make($request->all(), [
            'First_Name' => 'required|string|max:255',
            'Last_Name' => 'required|string|max:255',
            'Gender' => 'required|string|max:255',
            'Day' => 'required|min:1|numeric',
            'Month' => 'required|string|max:255',
            'Year' => 'required|min:4|numeric',
            'Address' => 'required|string|max:255',
            'City' => 'required|string|max:255',
            'State' => 'required|string|max:255',
            'Landmark' => 'required|string|max:255',
            'PinCode' => 'required|min:6|numeric',           
            'TermsConditions' => 'required|string|max:255',
            'password' => 'required|string|min:6',
            'password' => 'required|string|min:6|confirmed',
        ]);

        if($validator->fails())
        {
            return redirect('dashboard/customer/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $register = Register::where('id', '=', $id)->first();
        $register->First_Name =$request->First_Name;
        $register->Last_Name =$request->Last_Name;
        $register->Gender =$request->Gender;
        $register->Day =$request->Day;
        $register->Month =$request->Month;
        $register->Year =$request->Year;
        $register->Address =$request->Address;
        $register->City =$request->City;
        $register->State =$request->State;
        $register->Landmark =$request->Landmark;
        $register->PinCode =$request->PinCode;     
        $register->term =$request->TermsConditions;
        $register->save();





        $user=User::where('id', '=', $register->user_id)->first();
        //dd($user->id);

        $user = User::find($user->id)->update($request->has('password') ? array_merge($request->except('password'), ['password' => bcrypt($request->input('password'))]) : $request->except('password'));



        return redirect('dashboard/customer')->with('success', 'Register Update Successfully');
    }


    public function ExportToExcel(Request $request)
    {

        $s=$request->start_date;
        $e=$request->end_date;
      return Excel::download(new UsersExport($s,$e), 'Register.xlsx');

    }


}