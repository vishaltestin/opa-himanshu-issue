<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\DB;
use Activation;
use App\Client;
use Session;
use Auth;
use Route;
use Hash;
use Mail;
use Carbon\Carbon;
use App\Register;
use Excel;
use App\EnquiryExport;
use App\UsersExport;
//use Maatwebsite\Excel\Facades\Excel;
use App\UsersImport;
use Yajra\Datatables\Datatables;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
class UserController extends Controller
{
    public function listUser()
    {
        $userlist = DB::table('users')
            ->join('role_users', 'users.id', '=', 'role_users.user_id')
            ->join('roles', 'roles.id', '=', 'role_users.role_id')
            ->join('registers', 'users.id', '=', 'registers.user_id')
            ->select('users.*', 'roles.name', 'registers.mobile', 'role_users.role_id')
            ->get();
//dd($userlist);
        return 	view('dashboard.user',['users'=>$userlist]);
    }

    public function listUserAjax(Request $request)
    {
      
        $columns = array(
            0 =>'first_name',
            1 =>'last_name',
            2 =>'email',
            3 =>'mobile',
            4 =>'name',
            5 =>'last_login',
            6 =>'created_at',
            7 =>'id',

        );

        $order = $columns[$request->input('order.0.column')];
        $dir = $request->input('order.0.dir');


        if(empty($request->input('search.value')))
        {
            $posts =DB::table('users')
                ->join('role_users', 'users.id', '=', 'role_users.user_id')
                ->join('roles', 'roles.id', '=', 'role_users.role_id')
                ->join('registers', 'users.id', '=', 'registers.user_id')
                ->select('users.*', 'roles.name', 'registers.mobile', 'role_users.role_id')->orderBy($order,$dir);

        }
        else
        {
            $search = $request->input('search.value');

           $posts =  User::select("users.*", "roles.name", 'registers.mobile', "role_users.role_id")
                ->join('role_users', 'users.id', '=', 'role_users.user_id')
                ->join('roles', 'roles.id', '=', 'role_users.role_id')
                ->join('registers', 'users.id', '=', 'registers.user_id')
                ->where('users.id','LIKE',"%{$search}%")
                ->orWhere('users.email', 'LIKE',"%{$search}%")
                ->orWhere('registers.mobile', 'LIKE',"%{$search}%")
                ->orWhere('users.first_name', 'LIKE',"%{$search}%")
                ->orWhere('users.last_name', 'LIKE',"%{$search}%")
                ->orWhere('users.last_login', 'LIKE',"%{$search}%")
                ->orWhere('roles.name', 'LIKE',"%{$search}%")
                ->orWhere('users.created_at', 'LIKE',"%{$search}%")
                ->orderBy($order,$dir);


        }


        return Datatables::of($posts)
            ->addColumn('action', function ($posts) {
                $del = '';
                $st = '';
                $ed = '';
                $pr='';
                if ($posts->status == 1) {
                    if (Sentinel::getUser()->hasAccess(['User.Activate'])) {
                        $st = '<img id="' . $posts->id . ' active" class="pub_unpub" src ="' . asset('backend/assets/images/tick-circle.gif') . '" width = "16" height = "16" border = "0" title = "Make Active" />';
                    }
                } else {
                    if (Sentinel::getUser()->hasAccess(['User.Deactivate'])) {
                        $st = '<img id="' . $posts->id . ' inactive" class="pub_unpub" src = "' . asset('backend/assets/images/unpublish.gif') . '" width = "16" height = "16" border = "0" title = "Make Inactive" />';
                    }
                }

                if (Sentinel::getUser()->hasAccess(['User.EditUser'])) {
                    $ed = ' <a href = "' . env('APP_URL') . '/admin-dashboard/user/edit/' . $posts->id . '" ><img src = "' . asset('backend/assets/images/pencil.gif') . '" width = "16" height = "16" border = "0" /></a >';
                }

               



                if (Sentinel::getUser()->hasAccess(['User.Destroy'])){
                    $del='<a href = "'.env('APP_URL') .'/admin-dashboard/user/'.$posts->id.'/destroy" onClick = "return confirm(\'Are you sure you want to delete record!\');" ><i class="fa fa-trash-o fa-fw" ></i ></a >';
                }
                return '<input name="chkid['.$posts->id .']" id="chkid" type="checkbox" value="'.$posts->id.'" class="checkbtn"  /> &nbsp;'.$st.$ed.$pr.$del;


            })
            ->make(true);


    }


    public function actionUser()
    {

        $userlist = DB::table('users')
            ->join('role_users', 'users.id', '=', 'role_users.user_id')
            ->join('roles', 'roles.id', '=', 'role_users.role_id')
            ->join('registers', 'users.id', '=', 'registers.user_id')
            ->select('users.*', 'roles.name', 'role_users.role_id')
            ->get();

//dd($user);
        return 	view('dashboard.user',['users'=>$userlist]);
    }


    public function statusUser(Request $request)
    {
        //dd(count($request->chkid));

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $user = Sentinel::findById($id);
                $user->update(array('status' => '1'));

                $user = Sentinel::findById($id);
                $activation = Activation::completed($user);
                $activation = Activation::create($user);
                $activation = Activation::complete($user, $activation->code);

                $rg = Register::where('user_id', $id)->count();


                if($rg>0) {
                    $customerlist = Register::where('user_id', $id)->first();
                    $customerlist->update(array('status' => '1'));
                }


            }

            return redirect('admin-dashboard/user')->with('success', 'User Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $user = Sentinel::findById($id);
                $user->update(array('status' => '0'));
                $users = Sentinel::findById($id);
                Activation::remove($users);

                $rg = Register::where('user_id', $id)->count();


                if($rg>0) {
                    $customerlist = Register::where('user_id', $id)->first();
                    $customerlist->update(array('status' => '0'));
                }




            }
            return redirect('admin-dashboard/user')->with('success', 'User Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = User::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            DB::table("role_users")->whereIn('user_id', $request->chkid)->delete();
            DB::table("activations")->whereIn('user_id', $request->chkid)->delete();
            $delete = Register::whereIn('user_id', $request->chkid)->delete();


            return redirect('admin-dashboard/user')->with('success', 'User Delete Successfully');
        }



    }


    public function permissions($id)
    {

        $user = Sentinel::findById($id);

        $routes = Route::getRoutes();
        $actions = [];
        foreach ($routes as $route) {
            if ($route->getName() != "" && !substr_count($route->getName(), 'payment')) {
                $actions[] = $route->getName();
            }
        }
        // dd (array_filter($actions));

        //remove store option
        $input = preg_quote("store", '~');
        $var = preg_grep('~' . $input . '~', $actions);
        $actions = array_values(array_diff($actions, $var));

        //remove update option
        $input = preg_quote("update", '~');
        $var = preg_grep('~' . $input . '~', $actions);
        $actions = array_values(array_diff($actions, $var));



        $var = [];
        $i = 0;
        foreach ($actions as $action) {

            $input = preg_quote(explode('.', $action )[0].".", '~');
            $var[$i] = preg_grep('~' . $input . '~', $actions);
            $actions = array_values(array_diff($actions, $var[$i]));
            $i += 1;
        }

        $actions = array_filter($var);

        //dd (array_filter($actions));

        return view('dashboard.permissions', compact('actions','user'));

    }





    public function save($id, Request $request)
    {
        //dd($request);
        //return $request->permissions;
        $user = Sentinel::findById($id);
        $user->permissions = [];
        if($request->permissions){
            foreach ($request->permissions as $permission) {
                if(explode('.', $permission)[1] == 'create'){
                    $user->addPermission($permission);
                    $user->addPermission(explode('.', $permission)[0].".store");
                }
                else if(explode('.', $permission)[1] == 'edit'){
                    $user->addPermission($permission);
                    $user->addPermission(explode('.', $permission)[0].".update");
                }
                else{
                    $user->addPermission($permission);
                }
            }
        }

        $user->save();

        return redirect('admin-dashboard/user')->with('success', 'Success! Permissions are stored successfully.');
    }



    public function activate(Request $request,$id)
    {

        //dd($id);

        $user = Sentinel::findById($id);

        //$activation = Activation::completed($user);

        /*if($activation)
        {
            return redirect('admin-dashboard/user')->with('error', 'Warning! The user is already activated.');
        }*/
        //$activation = Activation::create($user);
       // $activation = Activation::complete($user, $activation->code);
        //$role = $user->roles()->first()->name;

        $user->update(array('status' => '1'));

        $rg = Register::where('user_id', $id)->count();

        if ($rg >0) {
            $customerlist = Register::where('user_id', $id)->first();
            $customerlist->update(array('status' => '1'));
        }


        return redirect('admin-dashboard/user')->with('success', 'Success! The user is activated successfully.');
    }

    public function deactivate(Request $request,$id){

        $user = Sentinel::findById($id);
        //Activation::remove($user);
        $user->update(array('status' => '0'));

        $rg = Register::where('user_id', $id)->count();

        if ($rg >0) {
            $customerlist = Register::where('user_id', $id)->first();
            $customerlist->update(array('status' => '0'));
        }


        return redirect('admin-dashboard/user')->with('success', 'Success! The user is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $user = User::findOrFail($id);
        $user->delete();

        $rg = Register::where('user_id', $id)->count();


        if ($rg >0){
            $delete = Register::where('user_id', $id)->delete();
         }




        return redirect('admin-dashboard/user')->with('success', 'Success! User is deleted successfully.');
    }








    public function Add()
    {
        return 	view('dashboard.add-edit-user');
    }

    public function AddUser(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'mobile' => 'required|min:10|numeric|unique:registers',
            'password' => 'required|string|min:6|confirmed',           
            'role' => 'required',
            'status' => 'required',
        ]);



        if($validator->fails())
        {
            return redirect('admin-dashboard/user/add/new')
                ->withErrors($validator)
                ->withInput();
        }

//dd($request->all());

        $user=Sentinel::registerAndActivate($request->all());

        $role=Sentinel::findRoleBySlug($request->role);
        $role->users()->attach($user);


        $register = $request->all();

        //dd($user->first_name);
        $register['status'] = 1;
        $register['user_id'] =$user->id;       
        $register['email'] =$request->email;
        $register['mobile'] =$request->mobile;
        $register['first_name'] =$user->first_name;
        $register['last_name'] =$user->last_name;
        $registers=Register::create($register);

        
      



        return redirect('admin-dashboard/user')->with('success', 'User Added Successfully');
    }

    public function viewEditUser(Request $request , $id)
    {
        //dd($id);
        //$user = User::find($id);

$user = DB::table('users')            
            ->join('registers', 'users.id', '=', 'registers.user_id')
            ->select('users.*', 'registers.mobile')
            ->where('users.id', $id)->first();


        $role= DB::table('role_users')->where('user_id', $user->id)->first();
        //dd($role->role_id);
        $role_name= DB::table('roles')->where('id', $role->role_id)->first();
        //dd($role_name->slug);
        //pass posts data to view and load list view
        return view('dashboard.add-edit-user', ['users' => $user], ['roles' => $role_name]);
        //return 	view('backend.add-edit-user');
    }
    public function editUser(Request $request , $id)
    {

        if($request->password!='')
        {
        $validator =Validator::make($request->all(), [
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|string|email',
            'mobile' => 'required|min:10|numeric',
            'password' => 'required|string|min:6|confirmed',           
            'role' => 'required',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/user/'.$id)
                ->withErrors($validator)
                ->withInput();
        }

       // dd($request->all());
        //update post data
        $user = User::find($id)->update($request->has('password') ? array_merge($request->except('password'), ['password' => bcrypt($request->input('password'))]) : $request->except('password'));
       

        $reg = Register::where('user_id', '=', $id)->first();
        $register['first_name'] =$request->first_name;
        $register['last_name'] =$request->last_name;
        $reg->update($register);

        
        $ur = Sentinel::findById($id);
         $credentials = [
        'first_name' => $request->first_name,
        'last_name' => $request->last_name,       
         ];
         $users = Sentinel::update($ur, $credentials);


        }else{

 $validator =Validator::make($request->all(), [
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|string|email',
            'mobile' => 'required|min:10|numeric',             
            'role' => 'required',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/user/'.$id)
                ->withErrors($validator)
                ->withInput();
        }



        }
       
        $results = DB::table('roles')->where('slug', $request->role)->first();
        DB::table('role_users')->where('user_id', $id)->update(array('role_id' => $results->id));




        $reg = Register::where('user_id', '=', $id)->first();
        $register['first_name'] =$request->first_name;
        $register['last_name'] =$request->last_name;
        $reg->update($register);


        $ur = Sentinel::findById($id);
         $credentials = [
        'first_name' => $request->first_name,
        'last_name' => $request->last_name,       
         ];
         $users = Sentinel::update($ur, $credentials);





        return redirect('admin-dashboard/user')->with('success', 'User Update Successfully');
    }


    public function importExport()
    {
        return view('dashboard.import');
    }


    public function importExcel(Request $request)
    {
        $request->validate([
            'import_file' => 'required'
        ]);

        Excel::import(new UsersImport,request()->file('import_file'));

        return back()->with('success', 'Insert Record successfully.');
    }

    public function ExportToExcel(Request $request)
{
    $s = $request->start_date;
    $e = $request->end_date;

    // 1. Define the anonymous class inline and assign it to a variable
    $export = new class($s, $e) implements FromCollection, WithHeadings, ShouldAutoSize {
        
        protected $s;
        protected $e;

        public function __construct($s, $e)
        {
            $this->s = $s;
            $this->e = $e;
        }

        public function collection()
        {
            return Register::select(
                "id", "first_name", "email", "country_code", "mobile", "state",
                "Gender", "age", "grade", "school_name", "unique_code", "code", "bio", "occupation", "created_at",
                "updated_at"
            )
            ->whereBetween('created_at', [$this->s, $this->e])
            ->orderBy('id', 'DESC')
            ->get();
        }

        public function headings(): array
        {
            return [
                "ID", "First Name", "Email", "Country Code", "Mobile", "State",
                "Gender", "Age", "Grade", "School Name", "Unique Code", "Code", "Bio", "Occupation", "Created At",
                "Updated At"
            ];
        }
    };

    // 2. Pass that anonymous class variable directly to the download function
    return Excel::download($export, 'Users.xlsx');
}
}
