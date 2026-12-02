<?php

namespace App\Http\Controllers\Frontend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\User;
use Reminder;
use Mail;
use Sentinel;
use App\Language;
use Illuminate\Support\Facades\Session;
use App\Menu;
use App\Content;
use App\Banner;
use App\Subscribe;
use App\Blogcategory;
use App\Post;
use App\Tag;
use App\Testimonial;
use App\Resource;
use App\Lesson;
use App\Event;
use App\Eventcategory;
use App\Topic;
use App\Quiz;
use App\Image;
use App\Lessonplan;
use App\Worksheet;
use App\Enroll;
use App\Answer;
use App\Marksasread;
use App\Score;
use App\Assignment;
use App\Badge;
use App\Certificate;
use App\Enquiry;
use App\Resourcebookmark;
use App\Resourcelike;
use App\Preform;
use App\Postform;
use App\Download;
use Jenssegers\Agent\Agent;
use App\ActivityLog;
use Torann\GeoIP\Facades\GeoIP;
use App\UserSession;
use Illuminate\Support\Facades\Cache;
use Carbon\Carbon;
use App\Register;
use App\Olduser;


class FrontendapiController extends Controller
{
    
    
    
    
public function importUserData(Request $request)
{
    /*set_time_limit(0);

    Olduser::orderBy('id')->chunk(200, function ($users) {

        foreach ($users as $reg) {

            try {

                // Skip if email already imported
                if (Sentinel::findByCredentials([
                    'login' => trim($reg->user_email)
                ])) {
                    continue;
                }

                $user = Sentinel::registerAndActivate([
                    'email'      => trim($reg->user_email),
                    'password'   => rand(100000,999999),
                    'first_name' => $reg->first_name,
                    'last_name'  => $reg->last_name,
                    'status'     => 1,
                ]);

                if ($reg->iam == 'School Student') {
                    $roleSlug = 'student';
                } elseif ($reg->iam == 'YouthCitizen') {
                    $roleSlug = 'citizen';
                } elseif ($reg->iam == 'TeachersEducators') {
                    $roleSlug = 'teacher';
                } else {
                    $roleSlug = 'student';
                }

                $role = Sentinel::findRoleBySlug($roleSlug);

                if ($role) {
                    $role->users()->attach($user);
                }

                Register::create([
                    'status'       => 1,
                    'user_id'      => $user->id,
                    'email'        => trim($reg->user_email),
                    'mobile'       => trim($reg->phone_number),
                    'first_name'   => $reg->first_name,
                    'last_name'    => $reg->last_name,
                    'country_code' => $reg->digt_countrycode ?? '',
                    'age'          => substr((string)$reg->age, 0, 50),
                    'grade'        => substr((string)$reg->Grad, 0, 50),
                    'State'        => $reg->State,
                    'created_at'   => $reg->created_at,
                    'updated_at'   => $reg->created_at,
                ]);

            } catch (\Exception $e) {

                \Log::error([
                    'old_user_id' => $reg->id,
                    'email'       => $reg->user_email,
                    'error'       => $e->getMessage()
                ]);

                continue;
            }
        }
    });

    return "Import Completed";
    */
}
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    

    public function Menu(Request $request)
    {   


if(Session::get('role')!='')
{
    $role=Session::get('role');
        $MenuList = Menu::select("menus.*","contents.img","contents.introtext")
        ->join("contents","contents.id","=","menus.article_id")
        ->where('menus.parent_id', '=',NULL)
        ->where('menus.status', '=',1)
        ->where('menus.menutype', '=',2)
        ->whereRaw("find_in_set('$role',menus.type)")
        ->orderBy('menus.ordering', 'ASC')
        ->get();
}else{
     $MenuList = Menu::select("menus.*","contents.img","contents.introtext")
        ->join("contents","contents.id","=","menus.article_id")
        ->where('menus.parent_id', '=',NULL)
        ->where('menus.status', '=',1)
        ->where('menus.menutype', '=',2)
        ->whereRaw("find_in_set('student',menus.type)")
        ->orderBy('menus.ordering', 'ASC')
        ->get();
}
        $menues = [];
        if(count($MenuList)>0){   

            foreach ($MenuList as $ct) 
            {           
                $menues[] = $ct;
                if(count($ct->children)){
                    foreach ($ct->children as $submn){
                        if(count($submn->children))
                        {
                          foreach ($submn->children as $sub2mn)
                            {
    
                            }
                        }  
                    }
                }
            }
        } 
        $menu = count($menues)>0 ? $menues:[];
        $ret = [
            'status'=>1,
            "error"=>null,
            'data' => $menu,
        ];
        return response()->json($ret);       
    }



    public function RightMenu(Request $request)
    {   


if(Session::get('role')!='')
{
    $role=Session::get('role');
        $MenuList = Menu::select("menus.*","contents.img","contents.introtext")
        ->join("contents","contents.id","=","menus.article_id")
        ->where('menus.parent_id', '=',NULL)
        ->where('menus.status', '=',1)
        ->where('menus.menutype', '=',4)
        ->whereRaw("find_in_set('$role',menus.type)")        
        ->orderByRaw('COALESCE(menus.ordering, 9999) ASC')
        ->get();
}else{
     $MenuList = Menu::select("menus.*","contents.img","contents.introtext")
        ->join("contents","contents.id","=","menus.article_id")
        ->where('menus.parent_id', '=',NULL)
        ->where('menus.status', '=',1)
        ->where('menus.menutype', '=',4)
        ->whereRaw("find_in_set('student',menus.type)")
        ->orderByRaw('COALESCE(menus.ordering, 9999) ASC')
        ->get();
}
        $menues = [];
        if(count($MenuList)>0){   

            foreach ($MenuList as $ct) 
            {           
                $menues[] = $ct;
                if(count($ct->children)){
                    foreach ($ct->children as $submn){
                        if(count($submn->children))
                        {
                          foreach ($submn->children as $sub2mn)
                            {
    
                            }
                        }  
                    }
                }
            }
        } 
        $menu = count($menues)>0 ? $menues:[];
        
        $gameCategoryId = 45; 
    
        $latestGameResource = Resource::where('catid', $gameCategoryId)
            ->where('status', 1)
            ->orderBy('id', 'DESC')
            ->first();
        
        
        $ret = [
            'status'=>1,
            "error"=>null,
            'data' => $menu,
            'latest_game_resource' => $latestGameResource
        ];
        return response()->json($ret);       
    }



public function FooterMenu(Request $request)
    {   


if(Session::get('role')!='')
{
    $role=Session::get('role');
        $MenuList = Menu::select("menus.*","contents.img","contents.introtext")
        ->join("contents","contents.id","=","menus.article_id")
        ->where('menus.parent_id', '=',NULL)
        ->where('menus.status', '=',1)
        ->where('menus.menutype', '=',5)
        ->whereRaw("find_in_set('$role',menus.type)")
        ->orderBy('menus.ordering', 'ASC')
        ->get();
}else{
     $MenuList = Menu::select("menus.*","contents.img","contents.introtext")
        ->join("contents","contents.id","=","menus.article_id")
        ->where('menus.parent_id', '=',NULL)
        ->where('menus.status', '=',1)
        ->where('menus.menutype', '=',5)
        ->whereRaw("find_in_set('student',menus.type)")
        ->orderBy('menus.ordering', 'ASC')
        ->get();
}
        $menues = [];
        if(count($MenuList)>0){   

            foreach ($MenuList as $ct) 
            {           
                $menues[] = $ct;
                if(count($ct->children)){
                    foreach ($ct->children as $submn){
                        if(count($submn->children))
                        {
                          foreach ($submn->children as $sub2mn)
                            {
    
                            }
                        }  
                    }
                }
            }
        } 
        $menu = count($menues)>0 ? $menues:[];
        $ret = [
            'status'=>1,
            "error"=>null,
            'data' => $menu,
        ];
        return response()->json($ret);       
    }





public function SumMenu(Request $request)
    {   

        $validator = Validator::make($request->all(), [
             'id' => 'required|integer|exists:menus,id',
        ], [
            'id.exists' => 'The selected menu id does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }


     $MenuList = Menu::select("menus.*","contents.img","contents.introtext")
        ->join("contents","contents.id","=","menus.article_id")
        ->where('menus.parent_id', '=',$request->id)
        ->where('menus.status', '=',1)       
        ->orderBy('menus.ordering', 'ASC')
        ->get();

        $menues = [];
        if(count($MenuList)>0){   

            foreach ($MenuList as $ct) 
            {           
                $menues[] = $ct;
                if(count($ct->children)){
                    foreach ($ct->children as $submn){
                        if(count($submn->children))
                        {
                          foreach ($submn->children as $sub2mn)
                            {
    
                            }
                        }  
                    }
                }
            }
        } 
        $menu = count($menues)>0 ? $menues:[];
        $ret = [
            'status'=>1,
            "error"=>null,
            'data' => $menu,
        ];
        return response()->json($ret);       
    }


    
public function Courses(Request $request)
{
    $menus = Menu::select(
            "menus.id",
            "menus.title",
            "menus.alias",
            "menus.imgdata",
            "menus.file",
            "menus.url",
            "menus.ordering"
        )
        ->where('menus.status', 1)
        ->whereIn('menus.id', [3, 4])
        ->get();

    $data = [];

    foreach ($menus as $menu) {

        $articles = Menu::select(
                "contents.*",
                "menus.title",
                "menus.alias",
                "menus.banner_id",
                "menus.imgdata",
                "menus.file",
                "menus.url",
                "menus.ordering"
            )
            ->join("contents", "contents.id", "=", "menus.article_id")
            ->where('menus.parent_id', $menu->id)
            ->where('menus.status', 1)
            ->where('contents.status', 1)
            ->get()
            ->map(function ($course) {

                // extract modules
                preg_match_all('/<li>(.*?)<\/li>/s', $course->introtext1, $matches);

                $modules = array_map(
                    fn($item) => trim(strip_tags($item)),
                    $matches[1] ?? []
                );

                // append modules_list without removing other fields
                $course->modules_list = $modules;

                return $course;
            });

        $data[] = [
            'menu_id'   => $menu->id,
            'title'     => $menu->title,
            'alias'     => $menu->alias,
            'imgdata'   => $menu->imgdata,
            'file'      => $menu->file,
            'url'       => $menu->url,
            'ordering'  => $menu->ordering,
            'courses'   => $articles
        ];
    }

    return response()->json([
        'status'  => 1,
        'error'   => null,
        'Data'    => $data,
        'message' => 'Get Course Details'
    ]);
}


    public function Subscribe(Request $request)
    {

        $validator = Validator::make($request->all(), [
             'email' => 'required|string|email|max:255|unique:subscribes',
             'g-recaptcha-response' => 'required|recaptchav3:newsletter,0.5'
        ], [
            'email.unique' => 'This email id has already been subscribed',           
            'mobile.required' => 'Email field is required.'
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }

        $register['status'] = 1;       
        $register['email'] = $request->email;       
        $subscribes = Subscribe::create($register);

       return response()->json(['success' => true, 'message' => 'Subscribed Successfully']);
       
    }


    // public function GetContent(Request $request)
    // {

    //     $validator = Validator::make($request->all(), [
    //          'alias' => 'required|string|exists:menus,alias',
    //     ], [
    //         'alias.exists' => 'The selected menu alias does not exist',           
    //     ]);

    //     if ($validator->fails()) {
    //         return response()->json(['error' => $validator->errors()->all()]);
    //     }


    //     $art = Menu::select("contents.*","menus.title as mtitle","menus.id as mid","menus.alias  as malias","menus.banner_id")
    //         ->join("contents","contents.id","=","menus.article_id")->where('menus.alias', '=', $request->alias)->first();
    //     $banner=Banner::where('id','=',$art['banner_id'])->where('status', '=', 1)->get();
    //     $ret = [
    //         'status'=>1,
    //         "error"=>null,
    //         'ContentData' => $art,
    //         'BannerData' => $banner,
    //         'message' => "Get Content Details",
    //     ];
    //     return response()->json($ret);
    // }

    public function GetContent(Request $request)
{
    // 1. Existing Validation
    $validator = Validator::make($request->all(), [
         'alias' => 'required|string|exists:menus,alias',
    ], [
        'alias.exists' => 'The selected menu alias does not exist',           
    ]);

    if ($validator->fails()) {
        return response()->json(['error' => $validator->errors()->all()]);
    }

    // 2. Grab and hash the token
    $providedToken = $request->input('preview_token');
    $expectedToken = hash_hmac('sha256', $request->alias, env('APP_KEY'));

    // 3. Build the base query with the join
    $query = Menu::select("contents.*","menus.title as mtitle","menus.id as mid","menus.alias as malias","menus.banner_id")
        ->join("contents","contents.id","=","menus.article_id")
        ->where('menus.alias', '=', $request->alias);

    // 4. Check the token and apply the proper status filter to the joined contents table
    if ($providedToken && hash_equals($expectedToken, $providedToken)) {
        // Token is valid! Allow Active (1) and Draft (2)
        $query->whereIn('contents.status', [1, 2]);
    } else {
        // No token. Strictly Active (1) only
        $query->where('contents.status', '=', 1);
    }

    $art = $query->first();

    // 5. Handle if it's not found or still a draft without a token
    if (!$art) {
         return response()->json([
             'status' => 0,
             'error' => ['Content not found or is not published yet.'],
             'ContentData' => null
         ]);
    }

    // 6. Fetch banner and return
    $banner = Banner::where('id', '=', $art['banner_id'])->where('status', '=', 1)->get();
    
    $ret = [
        'status' => 1,
        "error" => null,
        'ContentData' => $art,
        'BannerData' => $banner,
        'message' => "Get Content Details",
    ];
    
    return response()->json($ret);
}




    public function GetContentByCategory(Request $request)
    {

$validator = Validator::make($request->all(), [
             'category_id' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }



        $art = Content::where('catid', '=', $request->category_id)->where('status', '=', 1)->get();
      
        $ret = [
            'status'=>1,
            "error"=>null,
            'ContentData' => $art,          
            'message' => "Get Content Details",
        ];
        return response()->json($ret);
    }


    public function GetContentById(Request $request)
    {

$validator = Validator::make($request->all(), [
             'id' => 'required|integer|exists:contents,id',
        ], [
            'id.exists' => 'The selected content id does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }


        $art = Content::where('id', '=', $request->id)->where('status', '=', 1)->first();      
        $ret = [
            'status'=>1,
            "error"=>null,
            'ContentData' => $art,          
            'message' => "Get Content Details",
        ];
        return response()->json($ret);
    }


    public function GetContentByAlias(Request $request)
    {

$validator = Validator::make($request->all(), [
             'alias' => 'required|string|exists:contents,alias',
        ], [
            'alias.exists' => 'The selected content alias does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }


        $art = Content::where('alias', '=', $request->alias)->where('status', '=', 1)->first();      
        $ret = [
            'status'=>1,
            "error"=>null,
            'ContentData' => $art,          
            'message' => "Get Content Details",
        ];
        return response()->json($ret);
    }
    
    public function GetResource(Request $request)
   {


$validator = Validator::make($request->all(), [
             'category_id' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }







    $perPage = $request->get('per_page', 12); // default 10 items per page

    $art = Resource::where('catid', $request->category_id)
        ->where('status', 1)
        ->orderBy('id', 'DESC')
        ->paginate($perPage);

    return response()->json([
        'status' => 1,
        'error' => null,
        'ContentData' => $art->items(),
        'pagination' => [
            'current_page' => $art->currentPage(),
            'last_page' => $art->lastPage(),
            'per_page' => $art->perPage(),
            'total' => $art->total(),
            'has_more' => $art->hasMorePages(),
        ],
        'message' => 'Get Resource Content Details'
    ]);
    }   

     public function ResourceById(Request $request)
    {

$validator = Validator::make($request->all(), [
             'id' => 'required|integer|exists:resources,id',
        ], [
            'id.exists' => 'The selected resource id does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }



        $art = Resource::where('id', '=', $request->id)->where('status', '=', 1)->first();      
        $ret = [
            'status'=>1,
            "error"=>null,
            'ContentData' => $art,          
            'message' => "Get Resource Content Details",
        ];
        return response()->json($ret);
    }

    
         public function ResourceByAlias(Request $request)
{
    // 1. Keep your existing validation
    $validator = Validator::make($request->all(), [
        'alias' => 'required|string|exists:resources,alias',
    ], [
        'alias.exists' => 'The selected resource alias does not exist',           
    ]);

    if ($validator->fails()) {
        return response()->json(['error' => $validator->errors()->all()]);
    }

    // 2. Grab the token from the React POST payload
    $providedToken = $request->input('preview_token');
    
    // 3. Calculate what the token SHOULD be to ensure it's authentic
    $expectedToken = hash_hmac('sha256', $request->alias, env('APP_KEY'));

    // 4. Start the database query
    $query = Resource::where('alias', '=', $request->alias);

    // 5. Verify the token securely
    if ($providedToken && hash_equals($expectedToken, $providedToken)) {
        // Token is valid: Allow viewing Active (1) AND Draft (2)
        $query->whereIn('status', [1, 2]);
    } else {
        // No token or invalid token: Strictly allow Active (1) only
        $query->where('status', '=', 1);
    }

    $art = $query->first();      

    // 6. Handle the case where someone tries to view a draft without a token
    if (!$art) {
        return response()->json([
            'status' => 0,
            'error' => ['Resource not found or is not published yet.'],
            'ContentData' => null
        ]);
    }

    // 7. Return the data exactly as your frontend expects
    $ret = [
        'status' => 1,
        "error" => null,
        'ContentData' => $art,          
        'message' => "Get Resource Content Details",
    ];
    
    return response()->json($ret);
}

    public function Testimonial(Request $request)
    {


$validator = Validator::make($request->all(), [
             'type' => 'required|string|exists:testimonials,type',
        ], [
            'type.exists' => 'The selected testimonial type does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }





        $test=Testimonial::where('status','=','1')->where('type','=',$request->type)->where('category','=',null)->orderBy('test_position', 'ASC')->get();
        $ret = [
            'status'=>1,
            "error"=>null,           
            'TestimonialData' => $test,
            'message' => "Get Testimonial Details",
        ];
        return response()->json($ret);
    }


    public function TestimonialByCategory(Request $request)
    {

$validator = Validator::make($request->all(), [
             'type' => 'required|string|exists:testimonials,type',
             'category' => 'required|integer',
        ], [
            'type.exists' => 'The selected testimonial type does not exist', 
            'category.required' => 'The testimonial category field is required',          
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }





        $test=Testimonial::where('status','=','1')->where('type','=',$request->type)->where('category','=',$request->category)->orderBy('test_position', 'ASC')->get();
        $ret = [
            'status'=>1,
            "error"=>null,           
            'TestimonialData' => $test,
            'message' => "Get Testimonial Details",
        ];
        return response()->json($ret);
    }


    public function BannerByType(Request $request)
    {



$validator = Validator::make($request->all(), [
             'type' => 'required|string|exists:banners,type',
        ], [
            'type.exists' => 'The selected banner type does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }


       
        $Banner=Banner::where('status','=','1')->where('type','=',$request->type)->orderBy('id', 'DESC')->get();
        $ret = [
            'status'=>1,
            "error"=>null,           
            'BannerData' => $Banner,
            'message' => "Get Banner Details",
        ];
        return response()->json($ret);
    }

        public function Blog(Request $request)
    {       
       

        $blogcat=Blogcategory::where('status','=','1')->orderBy('ordering', 'ASC')->get();
        $tags=Tag::where('status','=','1')->orderBy('name', 'ASC')->get();

        $post=Post::select("posts.*", "blogcategory_post.blogcategory_id","blogcategories.name")->join("blogcategory_post", "blogcategory_post.post_id", "=", "posts.id")->join("blogcategories", "blogcategory_post.blogcategory_id", "=", "blogcategories.id")->where('posts.status','=','1')->orderBy('posts.postdate', 'DESC')->get();

        $lpost=Post::where('status','=','1')->orderBy('postdate', 'DESC')->limit(10)->get();
        
        $total=Post::where('status','=','1')->count();

        $ret = [
            'status'=>1,
            "error"=>null,           
            'Blog_Category' => $blogcat,
            'Blog_Tags' => $tags,
            'Total_Blogs' => $total,
            'Blogs' => $post,
            'Latest_Blogs' => $lpost,
            'message' => "Get Blog Details",
        ];
        return response()->json($ret);

    }


    public function BlogDetails(Request $request)
    {

$validator = Validator::make($request->all(), [
             'id' => 'required|integer|exists:posts,id',
        ], [
            'id.exists' => 'The selected blog post does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }


        
        $art = Post::where('id', '=', $request->id)->get();
        $blogcat=Blogcategory::where('status','=','1')->orderBy('ordering', 'ASC')->get();
        $tags=Tag::where('status','=','1')->orderBy('name', 'ASC')->get();
       
        $lpost=Post::where('status','=','1')->orderBy('postdate', 'DESC')->limit(10)->get();
      

        //Post::where('id', $request->id)->update(['view_count'=> DB::raw('view_count+1')]);


        $ret = [
            'status'=>1,
            "error"=>null,          
            'Blog_Category' => $blogcat,
            'Blog_Tags' => $tags,                     
            'Latest_Blogs' => $lpost,
            'message' => "Get Blog Details",
        ];
        return response()->json($ret);


    }

    public function BlogDetailsBySlug(Request $request)
    {      
        
    $validator = Validator::make($request->all(), [
             'slug' => 'required|string|exists:posts,slug',
        ], [
            'slug.exists' => 'The selected blog post does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }




        $art = Post::where('slug', '=', $request->slug)->get();
        $blogcat=Blogcategory::where('status','=','1')->orderBy('ordering', 'ASC')->get();
        $tags=Tag::where('status','=','1')->orderBy('name', 'ASC')->get();       
        $lpost=Post::where('status','=','1')->orderBy('postdate', 'DESC')->limit(10)->get();      
        //Post::where('slug', $request->slug)->update(['view_count'=> DB::raw('view_count+1')]);
        $ret = [
            'status'=>1,
            "error"=>null,           
            'Blog_Category' => $blogcat,
            'Blog_Tags' => $tags,                     
            'Latest_Blogs' => $lpost,
            'message' => "Get Blog Details",
        ];
        return response()->json($ret);
    }




    public function GetLesson(Request $request)
    {


        $validator = Validator::make($request->all(), [
             'catid' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }
      
        $catid = $request->catid;
        $lessons = Lesson::where('catid','=',$catid)->get();
        //return response()->json($lessons);
        $html='<select name="lesson_id" id="lesson_id" class="form-control" required autofocus>
                     <option value="">Select Lesson</option>';
        foreach($lessons as $lesson)
        {
            $html.='<option value="'.$lesson->id.'">'.$lesson->title.'</option>';
        }

        $html.='</select>';
        echo $html;
    }



    public function GetEventCategory(Request $request)
    {
        $art = Eventcategory::where('status', '=', 1)->get();
      
        $ret = [
            'status'=>1,
            "error"=>null,
            'Data' => $art,          
            'message' => "Get Event Category Details",
        ];
        return response()->json($ret);
    }


      public function GetEventByCategory(Request $request)
{




$validator = Validator::make($request->all(), [
             'category' => 'required|integer|exists:events,category',
        ], [
            'category.exists' => 'The selected category does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }






    $perPage = $request->get('per_page', 10); // items per load

    $art = Event::where('category', $request->category)
        ->where('status', 1)
        ->orderBy('id', 'DESC')
        ->paginate($perPage);

    return response()->json([
        'status' => 1,
        'error' => null,
        'Data' => $art->items(),
        'pagination' => [
            'current_page' => $art->currentPage(),
            'last_page' => $art->lastPage(),
            'per_page' => $art->perPage(),
            'total' => $art->total(),
            'has_more' => $art->hasMorePages(),
        ],
        'message' => 'Get Event Details by Category'
    ]);
}

        
        public function GetEvent(Request $request)
{
    $perPage = $request->get('per_page', 10); // items per load

    $art = Event::where('status', 1)
        ->orderBy('id', 'DESC')
        ->paginate($perPage);

    return response()->json([
        'status' => 1,
        'error' => null,
        'Data' => $art->items(),
        'pagination' => [
            'current_page' => $art->currentPage(),
            'last_page' => $art->lastPage(),
            'per_page' => $art->perPage(),
            'total' => $art->total(),
            'has_more' => $art->hasMorePages(),
        ],
        'message' => 'Get Event Details'
    ]);
}



        public function GetEventDetails(Request $request)
        {

        $validator = Validator::make($request->all(), [
             'id' => 'required|integer|exists:events,id',
        ], [
            'id.exists' => 'The selected event does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }





            $art = Event::where('id', '=', $request->id)->where('status', '=', 1)->first(); 
            $img=Image::where('category_id','=',$request->id)->where('type','=','Event')->where('status', '=', 1)->get();
            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,     
                 'img' => $img,          
                'message' => "Get Event Details",
            ];
            return response()->json($ret);
        }

      


        public function GetEventDetailsByAlias(Request $request)
        {



        $validator = Validator::make($request->all(), [
             'alias' => 'required|string|exists:events,alias',
        ], [
            'alias.exists' => 'The selected event does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }

            $art = Event::where('alias', '=', $request->alias)->where('status', '=', 1)->first(); 
            $img=Image::where('category_id','=',$art->id)->where('type','=','Event')->where('status', '=', 1)->get();
            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,     
                 'img' => $img,          
                'message' => "Get Event Details",
            ];
            return response()->json($ret);
        }




        public function GetLessons(Request $request)
        {
            /*$art = Lesson::where('catid', '=', $request->category)->where('status', '=', 1)->get();  */
     
            
             $validator = Validator::make($request->all(), [
             'category' => 'required|integer|exists:lessons,catid',
        ], [
            'category.exists' => 'The selected category does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }

            
$art = Lesson::where('lessons.catid', $request->category)
    ->where('lessons.status', 1)
    ->withExists([
        'quizzes as has_quiz' => function ($q) use ($request) {
            $q->whereColumn('quizzes.lesson_id', 'lessons.id')
              ->where('quizzes.catid', $request->category)
              ->where('quizzes.status', 1);
        }
    ])
    ->get();







            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,          
                'message' => "Get Lesson Details",
            ];
            return response()->json($ret);
        }

        public function GetTopic(Request $request)
        {


  $validator = Validator::make($request->all(), [
             'lesson_id' => 'required|integer|exists:topics,lesson_id',
        ], [
            'lesson_id.exists' => 'The selected lesson does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }






            $art = Topic::where('lesson_id', '=', $request->lesson_id)->where('catid', '=', $request->category)->where('status', '=', 1)->orderBy('ordering', 'ASC')->get();      
            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,          
                'message' => "Get Topic Details",
            ];
            return response()->json($ret);
        }


public function GetAllTopicsForCourse(Request $request)
{
    $validator = Validator::make($request->all(), [
        'category' => 'required|integer', // Validate the course ID
    ]);

    if ($validator->fails()) {
        return response()->json(['error' => $validator->errors()->all()]);
    }

    // Fetch ALL active topics for this course at once
    $topics = Topic::where('catid', '=', $request->category)
        ->where('status', '=', 1)
        ->orderBy('ordering', 'ASC')
        ->get();

    // Group the topics by their lesson_id so the frontend gets an object map
    // Output format: { "12": [{topic1}, {topic2}], "13": [{topic3}] }
    $groupedTopics = $topics->groupBy('lesson_id');

    $ret = [
        'status' => 1,
        "error" => null,
        'Data' => $groupedTopics,          
        'message' => "Get All Topics Grouped By Lesson",
    ];
    
    return response()->json($ret);
}


          public function GetQuiz(Request $request)
        {



  $validator = Validator::make($request->all(), [
             'lesson_id' => 'required|integer|exists:quizzes,lesson_id',
        ], [
            'lesson_id.exists' => 'The selected Quiz does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }






            //$art = Quiz::where('lesson_id', '=', $request->lesson_id)->where('catid', '=', $request->category)->where('status', '=', 1)->get();      
            
            
            
            
            $art = Quiz::select(
        'quizzes.*',
        'menus.title as course_title'
    )
    ->leftJoin('menus', 'menus.id', '=', 'quizzes.catid')
    ->where('quizzes.lesson_id', $request->lesson_id)
    ->where('quizzes.catid', $request->category)
    ->where('quizzes.status', 1)
    ->get();
            
            
            
            
            
            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,          
                'message' => "Get Quiz Details",
            ];
            return response()->json($ret);
        }


         public function GetTopicDetails(Request $request)
        {


  $validator = Validator::make($request->all(), [
             'alias' => 'required|string|exists:topics,alias',
        ], [
            'alias.exists' => 'The selected Topic does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }


            //$art = Topic::where('alias', '=', $request->alias)->where('status', '=', 1)->first();      

            $art = Topic::select(
        'topics.*',
        'menus.title as course_title',
        'lessons.title as lesson_title'
    )
    ->leftJoin('menus', 'menus.id', '=', 'topics.catid')
    ->leftJoin('lessons', 'lessons.id', '=', 'topics.lesson_id')
    ->where('topics.alias', $request->alias)
    ->where('topics.status', 1)
    ->first();


            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,          
                'message' => "Get Topic Details",
            ];
            return response()->json($ret);
        }

           public function GetLessonsDetails(Request $request)
        {

  $validator = Validator::make($request->all(), [
             'alias' => 'required|string|exists:lessons,alias',
        ], [
            'alias.exists' => 'The selected Lesson does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }




            // $art = Lesson::where('alias', '=', $request->alias)->where('status', '=', 1)->first();   
            
            $art = Lesson::select(
        'lessons.*',
        'menus.title as course_title'
    )
    ->leftJoin('menus', 'menus.id', '=', 'lessons.catid')
    ->where('lessons.alias', $request->alias)
    ->where('lessons.status', 1)
    ->first();
            
            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,          
                'message' => "Get Lesson Details",
            ];
            return response()->json($ret);
        }

        public function BackToCourseTopic(Request $request)
        {

        $validator = Validator::make($request->all(), [
             'alias' => 'required|string|exists:topics,alias',
        ], [
            'alias.exists' => 'The selected Topic does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }


            $topic = Topic::where('alias', '=', $request->alias)->where('status', '=', 1)->first();
            $lesson = Lesson::where('id', '=', $topic->lesson_id)->where('status', '=', 1)->first();
            $course = Menu::where('menus.id', '=', $topic->catid)->first();
            $menu = Menu::where('menus.id', '=', $course->parent_id)->first();
            $ret = [
                'status'=>1,
                "error"=>null,
                'Lesson' => $lesson, 
                'Topic' => $topic, 
                'Course' => $course,
                'Menu' => $menu,
                'message' => "Get Data",
            ];
            return response()->json($ret);
        }


        public function BackToCourseQuize(Request $request)
        {           


 $validator = Validator::make($request->all(), [
             'lesson_id' => 'required|integer|exists:quizzes,lesson_id',
        ], [
            'lesson_id.exists' => 'The selected Quiz does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }







            $quiz = Quiz::where('lesson_id', '=', $request->lesson_id)->where('status', '=', 1)->first();
            $lesson = Lesson::where('id', '=', $quiz->lesson_id)->where('status', '=', 1)->first();
            $course = Menu::where('menus.id', '=', $quiz->catid)->first();
            $menu = Menu::where('menus.id', '=', $course->parent_id)->first();

            $ret = [
                'status'=>1,
                "error"=>null,
                'Lesson' => $lesson, 
                'Quiz' => $quiz, 
                'Course' => $course,
                'Menu' => $menu,
                'message' => "Get Data",
            ];
            return response()->json($ret);
        }






       public function GetWorksheet(Request $request)
        {
            $art = Worksheet::where('status', '=', 1)->get();      
            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,          
                'message' => "Get Worksheet Details",
            ];
            return response()->json($ret);
        }

        public function GetLessonplan(Request $request)
        {
            $art = Lessonplan::where('status', '=', 1)->get();      
            $ret = [
                'status'=>1,
                "error"=>null,
                'Data' => $art,          
                'message' => "Get Lessonplan Details",
            ];
            return response()->json($ret);
        }







        public function EnrollCourse(Request $request)
        {


            $validator = Validator::make($request->all(), [
                 'user_id' => 'required|integer',  
                 'course_id' => 'required|integer',  
            ], [
                'user_id.required' => 'User ID is required',           
                'course_id.required' => 'Course ID is required.'
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->errors()->all()]);
            }

            $enroll_check =Enroll::where('user_id','=',$request->user_id)->where('course_id','=',$request->course_id)->first();
            if($enroll_check)
            {
               return response()->json(['error' => ['You are already enrolled in this course.']]); 
            }

            $enroll['user_id'] = $request->user_id;       
            $enroll['course_id'] = $request->course_id;       
            $enroll['status'] = 1;       
            $enrolls = Enroll::create($enroll);

           return response()->json(['success' => true, 'message' => 'Enrolled Successfully']);
        }

        
public function TotalEnrollCourse(Request $request)
{


 $validator = Validator::make($request->all(), [
             'user_id' => 'required|integer|exists:users,id',
        ], [
            'user_id.exists' => 'The selected User does not exist',           
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }



    // $total_enroll = Enroll::where('user_id', $request->user_id)->count();

    $menus = DB::table('enrolls')
        ->select('menus.*', 'enrolls.created_at as enroll_date')
        ->join('menus', 'enrolls.course_id', '=', 'menus.id')
        ->where('enrolls.user_id', $request->user_id)
        ->where('menus.status', 1)
        ->get();

    $total_enroll = $menus->count();

    $data = [];

    foreach ($menus as $menu) {

        $lessons = Lesson::where('catid', $menu->id)->where('status', 1)->get();

        $parent_menu = Menu::where('menus.id', $menu->parent_id)->first();

        $lessonData = [];

        foreach ($lessons as $lesson) {

            /* ================= QUIZ STATS ================= */

            $answered_questions = DB::table('answers')
                ->join('quizzes', 'answers.question_id', '=', 'quizzes.id')
                ->where('answers.user_id', $request->user_id)
                ->where('answers.status',1)
                ->where('answers.lesson_id', $lesson->id)
                ->get();

            $correct_answers = DB::table('answers')
                ->join('quizzes', 'answers.question_id', '=', 'quizzes.id')
                ->where('answers.user_id', $request->user_id)
                ->where('answers.lesson_id', $lesson->id)
                ->where('answers.status',1)
                ->whereColumn('answers.ans', 'quizzes.answer')
                ->count();

            $total_questions = $answered_questions->count();
            $wrong_answers = $total_questions - $correct_answers;
            $percentage = $total_questions > 0
                ? round(($correct_answers / $total_questions) * 100)
                : 0;

            $quizData = [
                'percentage' => $percentage,
                'total_question' => $total_questions,
                'total_correct_answers' => $correct_answers,
                'total_wrong_answers' => $wrong_answers,
                'total_points' => $correct_answers * 5,
                'answered_question' => $answered_questions
            ];

            /* ================= TOPICS ================= */

            $topics = Topic::where('lesson_id', $lesson->id)
                ->where('catid', $lesson->catid)
                ->get();

            $total_topics = $topics->count();

            $read_topics_count = Marksasread::where('user_id', $request->user_id)
                ->where('lesson_id', $lesson->id)
                ->count();

            $progress = $total_topics > 0
                ? round(($read_topics_count / $total_topics) * 100)
                : 0;

            $topicData = [];

            foreach ($topics as $topic) {

                $read = Marksasread::where('user_id', $request->user_id)
                    ->where('topic_id', $topic->id)
                    ->exists();

                $assignment = Assignment::where('user_id', $request->user_id)
                    ->where('topic_id', $topic->id)
                    ->first();

                $topicData[] = [
                    'id' => $topic->id,
                    'title' => $topic->title,
                    'alias' => $topic->alias,
                    'read_status' => $read,
                    'assignment_submitted' => (bool) $assignment,
                    'assignment' => $assignment
                ];
            }

            $lessonData[] = [
                'lesson_id' => $lesson->id,
                'title' => $lesson->title,
                'alias' => $lesson->alias,
                'total_topics' => $total_topics,
                'progress_percentage' => $progress,
                'quiz' => $quizData,
                'topics' => $topicData,
                'Course' => $parent_menu
            ];
        }

        $data[] = [
            'menu_id' => $menu->id,
            'title' => $menu->title,
            'alias' => $menu->alias,
            'imgdata' => $menu->imgdata,
            'file' => $menu->file,
            'url' => $menu->url,
            'ordering' => $menu->ordering,
            'enroll_date' => $menu->enroll_date,
            'total_lessons' => count($lessonData),
            'parented_menu' => $parent_menu,
            'lessons' => $lessonData
        ];
    }

    return response()->json([
        'status' => 1,
        'error' => null,
        'course' => $data,
        'total_enroll' => $total_enroll,
        'message' => 'Get Course Details'
    ]);
}



public function EnrollCourseDetails(Request $request)
{


           $validator = Validator::make($request->all(), [
                 'user_id' => 'required|integer',  
                 'course_id' => 'required|integer',  
            ], [
                'user_id.required' => 'User ID is required',           
                'course_id.required' => 'Course ID is required.'
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->errors()->all()]);
            }



    $total_enroll = Enroll::where('user_id', $request->user_id)->where('course_id', $request->course_id)->count();

    $menus = DB::table('enrolls')
        ->select('menus.*', 'enrolls.created_at as enroll_date')
        ->join('menus', 'enrolls.course_id', '=', 'menus.id')
        ->where('enrolls.user_id', $request->user_id)
        ->where('enrolls.course_id', $request->course_id)
        ->get();

    $data = [];

    foreach ($menus as $menu) {

        $lessons = Lesson::where('catid', $menu->id)->get();

        $parent_menu = Menu::where('menus.id', $menu->parent_id)->first();

        $lessonData = [];

        foreach ($lessons as $lesson) {

            /* ================= QUIZ STATS ================= */

            $answered_questions = DB::table('answers')
                ->join('quizzes', 'answers.question_id', '=', 'quizzes.id')
                ->where('answers.user_id', $request->user_id)
                ->where('answers.status',1)
                ->where('answers.lesson_id', $lesson->id)
                ->get();

            $correct_answers = DB::table('answers')
                ->join('quizzes', 'answers.question_id', '=', 'quizzes.id')
                ->where('answers.user_id', $request->user_id)
                ->where('answers.lesson_id', $lesson->id)
                ->where('answers.status',1)
                ->whereColumn('answers.ans', 'quizzes.answer')
                ->count();

            $total_questions = $answered_questions->count();
            $wrong_answers = $total_questions - $correct_answers;
            $percentage = $total_questions > 0
                ? round(($correct_answers / $total_questions) * 100)
                : 0;

            $quizData = [
                'percentage' => $percentage,
                'total_question' => $total_questions,
                'total_correct_answers' => $correct_answers,
                'total_wrong_answers' => $wrong_answers,
                'total_points' => $correct_answers * 5,
                'answered_question' => $answered_questions
            ];

            /* ================= TOPICS ================= */

            $topics = Topic::where('lesson_id', $lesson->id)
                ->where('catid', $lesson->catid)
                ->get();

            $total_topics = $topics->count();

            $read_topics_count = Marksasread::where('user_id', $request->user_id)
                ->where('lesson_id', $lesson->id)
                ->count();

            $progress = $total_topics > 0
                ? round(($read_topics_count / $total_topics) * 100)
                : 0;

            $topicData = [];

            foreach ($topics as $topic) {

                $read = Marksasread::where('user_id', $request->user_id)
                    ->where('topic_id', $topic->id)
                    ->exists();

                $assignment = Assignment::where('user_id', $request->user_id)
                    ->where('topic_id', $topic->id)
                    ->first();

                $topicData[] = [
                    'id' => $topic->id,
                    'title' => $topic->title,
                    'read_status' => $read,
                    'assignment_submitted' => (bool) $assignment,
                    'assignment' => $assignment
                ];
            }

            $lessonData[] = [
                'lesson_id' => $lesson->id,
                'title' => $lesson->title,
                'alias' => $lesson->alias,
                'total_topics' => $total_topics,
                'progress_percentage' => $progress,
                'quiz' => $quizData,
                'topics' => $topicData,
                'Course' => $parent_menu
            ];
        }

        $data[] = [
            'menu_id' => $menu->id,
            'title' => $menu->title,
            'alias' => $menu->alias,
            'imgdata' => $menu->imgdata,
            'file' => $menu->file,
            'url' => $menu->url,
            'ordering' => $menu->ordering,
            'enroll_date' => $menu->enroll_date,
            'total_lessons' => count($lessonData),
            'parented_menu' => $parent_menu,
            'lessons' => $lessonData
        ];
    }

    return response()->json([
        'status' => 1,
        'error' => null,
        'course' => $data,
        'total_enroll' => $total_enroll,
        'message' => 'Get Course Details'
    ]);
}



         public function CheckEnrollCourse(Request $request)
         {




         $validator = Validator::make($request->all(), [    
                 'user_id' => 'required|integer',  
                 'course_id' => 'required|integer',  
            ], [
                'user_id.required' => 'User ID is required',           
                'course_id.required' => 'Course ID is required.'
            ]);
            if ($validator->fails()) {
                return response()->json(['error' => $validator->errors()->all()]);
            }

            
            $enroll_check =Enroll::where('user_id','=',$request->user_id)->where('course_id','=',$request->course_id)->first();


            if($enroll_check)
            {
               return response()->json(['enrolled' => true,'status'=>1, 'message' => 'User is enrolled in this course.']); 
            }
            else
            {
               return response()->json(['enrolled' => false,'status'=>0, 'message' => 'User is not enrolled in this course.']); 
            }

        }



         public function SubmitQuiz(Request $request)
         {
  
            $validator = Validator::make($request->all(), [
                 'user_id' => 'required|integer',  
                 'course_id' => 'required|integer', 
                 'lesson_id' => 'required|integer',
                 'question_id' => 'required|integer',
                 'ans' => 'required|string',
                 'point' => 'required|integer',
                 'totaltime' => 'required|integer'
            ], [
                'user_id.required' => 'User ID is required',           
                'course_id.required' => 'Course ID is required.',
                'lesson_id.required' => 'Lesson ID is required.',
                'question_id.required' => 'Question ID is required.',
                'ans.required' => 'Answer is required.',
                'point.required' => 'Point is required.',
                'totaltime.required' => 'Total time is required.'
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->errors()->all()]);
            }

           /* $ans_check =Answer::where('user_id','=',$request->user_id)->where('lesson_id','=',$request->lesson_id)->where('status','=',1)->first();
            if($ans_check)
            {
               return response()->json(['error' => ['This Answer is already submitted.']]);
            }  */


            $answer['user_id'] = $request->user_id;
            $answer['course_id'] = $request->course_id;
            $answer['lesson_id'] = $request->lesson_id;
            $answer['question_id'] = $request->question_id;  
            $answer['ans'] = $request->ans;
            $answer['point'] = $request->point;       
            $answer['totaltime'] = $request->totaltime;  
            $answer['status'] = 1;     
            $answers = Answer::create($answer);

           return response()->json(['success' => true, 'message' => 'Quiz Submitted Successfully']);

         }


         

         public function SubmitAssignment(Request $request)
         {
            $validator = Validator::make($request->all(), [
                 'user_id' => 'required|integer',  
                 'topic_id' => 'required|integer', 
                 'assignment_file' => 'required|file|mimes:pdf,doc,docx,excel,xls|max:2048',   
                 'g-recaptcha-response' => 'required|recaptchav3:submit_assignment,0.5'             
            ], [
                'user_id.required' => 'User ID is required',           
                'topic_id.required' => 'Topic ID is required.',
                'assignment_file.required' => 'Assignment File is required.',               
                'assignment_file.file' => 'The selected file is not a valid file.',
                'assignment_file.mimes' => 'Only PDF, DOC, DOCX, Excel, and XLS files are allowed.',               
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->errors()->all()]);
            }


   $file = $request->file('assignment_file');

    // 🔒 MIME validation
    $allowedMimeTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
         'application/vnd.ms-excel', // .xls
         'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' // .xlsx
    ];

    if (!in_array($file->getMimeType(), $allowedMimeTypes)) {
        return response()->json([
            'success' => false,
            'message' => 'Invalid file type'
        ], 422);
    }




      if($request->assignment_file!=''){
           // $fpath = $request->file('assignment_file')->store('photos/shares/assignment');

           // Generate secure filename
$filename = uniqid() . '_' . time() . '.' . $file->getClientOriginalExtension();

// Store file with custom name
$fpath = $file->storeAs('photos/shares/assignment', $filename);


        }
        else{
            $fpath ='';
        }


            $assignment['user_id'] = $request->user_id;
            $assignment['topic_id'] = $request->topic_id;           
            $assignment['assignment_file'] = $fpath;       
            $assignment['status'] = $request->status;
            $assignments = Assignment::create($assignment);

           return response()->json(['success' => true, 'message' => 'Assignment Submitted Successfully']);
         }
        


         
           public function MarkAsRead(Request $request)
         {
            $validator = Validator::make($request->all(), [
                 'user_id' => 'required|integer',  
                 'topic_id' => 'required|integer',  
                 'lesson_id' => 'required|integer',                
            ], [
                'user_id.required' => 'User ID is required',           
                'topic_id.required' => 'Topic ID is required.', 
                'lesson_id.required' => 'Lesson ID is required.',              
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->errors()->all()]);
            }

            $markasread_check =Marksasread::where('user_id','=',$request->user_id)->where('topic_id','=',$request->topic_id)->first();
            if($markasread_check)
            {
               return response()->json(['error' => ['This topic is already marked as read.']]); 
            }       
            $markasread['user_id'] = $request->user_id;
            $markasread['topic_id'] = $request->topic_id;
            $markasread['read'] = $request->read;            
            $markasread['lesson_id'] = $request->lesson_id;
            $markasread['total_time'] = $request->total_time;
            $markasread['status'] = 1;       
            $markasreads = Marksasread::create($markasread);    

              return response()->json(['success' => true, 'message' => 'Topic marked as read successfully']);

         }


            public function CheckMarkedAsRead(Request $request) 
            {
                $markasread_check =Marksasread::where('user_id','=',$request->user_id)->where('topic_id','=',$request->topic_id)->first();
                if($markasread_check)
                {
                   return response()->json(['marked' => true,'status'=>1, 'message' => 'This topic is marked as read.']); 
                }
                else
                {
                   return response()->json(['marked' => false,'status'=>0, 'message' => 'This topic is not marked as read.']); 
                }
            }

         
            public function postScore(Request $request)
            {
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',  
                    'score_type' => 'required|string', 
                    'score' => 'required|integer',                
                ], [
                    'user_id.required' => 'User ID is required',           
                    'score_type.required' => 'Score Type is required.',
                    'score.required' => 'Score is required.',               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }


            $Score_check =Score::where('user_id','=',$request->user_id)->where('score_type','=',$request->score_type)->first();
            if($Score_check)
            {
               return response()->json(['error' => ['This score is already submitted.']]); 
            }    


                $score = new Score();
                $score->user_id = $request->user_id;
                $score->score_type = $request->score_type;
                $score->score = $request->score;
                $score->status=1;
                $score->save();
                return response()->json(['success' => true, 'message' => 'Score submitted successfully']);
            }



            
            public function getTotalScore(Request $request)
            {

                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',                  
                ], [
                    'user_id.required' => 'User ID is required'           
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
                $total_score = Score::where('user_id', '=', $request->user_id)->sum('score');
                return response()->json(['success' => true, 'total_score' => $total_score]);
            }



            
            public function LessonComplete(Request $request)
            {
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',  
                    'lesson_id' => 'required|integer'                
                ], [
                    'user_id.required' => 'User ID is required',           
                    'lesson_id.required' => 'Lesson ID is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }


          $total_topic =Topic::where('lesson_id','=',$request->lesson_id)->count();
      
          $read_topic =Marksasread::where('user_id','=',$request->user_id)->where('lesson_id','=',$request->lesson_id)->count();

          $readtopic =Marksasread::where('user_id','=',$request->user_id)->where('lesson_id','=',$request->lesson_id)->get();
            
          $vlll=($read_topic / $total_topic) * 100;
          
          return response()->json(['success' => true, 'readtopic' =>$readtopic, 'percentage' => round($vlll)]);
            }



            public function CheckQuize(Request $request)
            {
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',  
                    'lesson_id' => 'required|integer'                
                ], [
                    'user_id.required' => 'User ID is required',           
                    'lesson_id.required' => 'Lesson ID is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }

            //$points=Answer::where('user_id','=',$request->user_id)->where('lesson_id','=',$request->lesson_id)->sum('point');

    $answered_question = DB::table('answers')->select('quizzes.*', 'answers.ans')
    ->join('quizzes', 'answers.question_id', '=', 'quizzes.id')    
    ->where('answers.user_id', '=', $request->user_id)
    ->where('answers.lesson_id', '=', $request->lesson_id)
    ->where('answers.status', '=', 1)
    ->get();


    $total = DB::table('answers')
    ->join('quizzes', 'answers.question_id', '=', 'quizzes.id') // Join on IDs, compare values in where
    ->where('answers.user_id', $request->user_id)
    ->where('answers.lesson_id', $request->lesson_id)
    ->where('answers.status', '=', 1)
    ->whereColumn('answers.ans', 'quizzes.answer') // Cleaner syntax for comparing two columns
    ->count();

    $points = $total*5;

  $total_question=count($answered_question);
  $total_correct_answers=$total;
  $total_wrong_answers=$total_question - $total_correct_answers;


  $percentage=($total_correct_answers / $total_question) * 100;

    return response()->json(['success' => true, 'percentage' => round($percentage),'total_question' => $total_question,'total_correct_answers' => $total_correct_answers,'total_wrong_answers' => $total_wrong_answers, 'total_points' => $points,'answered_question' => $answered_question]);

    }



           public function RecommendedForYou(Request $request)
{
    
    $excludedAliases = ['biodiversity-explorer', '360-degree-experience', 'podcasts', 'green-day-guides'];
    
    $menus = Menu::select(
            'menus.id',
            'menus.title',
            'menus.alias',
            'menus.imgdata',
            'menus.file',
            'menus.url',
            'menus.ordering'
        )
        ->where('menus.status', 1)
        ->where('menus.parent_id', 6)
        ->whereNotIn('menus.alias', $excludedAliases)
        ->whereExists(function ($q) {
            $q->select(DB::raw(1))
              ->from('resources')
              ->whereColumn('resources.catid', 'menus.id')
              ->where('resources.status', 1);
        })
        ->get();

    $resources = Resource::where('status', 1)
        ->whereIn('catid', $menus->pluck('id'))
        ->get()
        ->groupBy('catid');

    $data = [];

    foreach ($menus as $menu) {
        $data[] = [
            'menu_id'  => $menu->id,
            'title'    => $menu->title,
            'alias'    => $menu->alias,
            'imgdata'  => $menu->imgdata,
            'file'     => $menu->file,
            'url'      => $menu->url,
            'ordering' => $menu->ordering,
            'resources'=> $resources[$menu->id]->first() ?? null
        ];
    }

    return response()->json([
        'status'  => 1,
        'error'   => null,
        'Data'    => $data,
        'message' => 'Get Resources Details'
    ]);
}




    public function Badge(Request $request)
{
    $validator = Validator::make($request->all(), [
        'user_id' => 'required|integer',  
    ], [
        'user_id.required' => 'User ID is required',            
    ]);

    if ($validator->fails()) {
        return response()->json(['error' => $validator->errors()->all()]);
    }

    $enrolls = Enroll::where('user_id', $request->user_id)->get();

    if ($enrolls->isEmpty()) {
        return response()->json([
            'status' => 1,
            'error' => null,
            'Data' => [],
            'message' => 'No enrollments found'
        ]);
    }

    // Initialize an empty collection to hold the awarded badges
    $awarded_badges = collect();

    // Loop through EACH enrollment to check progress per course
    foreach ($enrolls as $enroll) {
        $courseId = $enroll->course_id;

        // Get lessons for THIS specific course
        $lessons = Lesson::where('catid', $courseId)->get();
        $lessonIds = $lessons->pluck('id');

        // Skip to the next course if there are no lessons
        if ($lessonIds->isEmpty()) {
            continue;
        }

        /* ================= TOPIC COMPLETION (PER COURSE) ================= */
        $total_topics = Topic::whereIn('lesson_id', $lessonIds)->count();

        $read_topics = Marksasread::where('user_id', $request->user_id)
            ->whereIn('lesson_id', $lessonIds)
            ->count();

        /* ================= QUIZ PERFORMANCE (PER COURSE) ================= */
        $total_questions = DB::table('answers')
            ->where('user_id', $request->user_id)
            ->whereIn('lesson_id', $lessonIds)
            ->count();

        $correct_answers = DB::table('answers')
            ->join('quizzes', 'answers.question_id', '=', 'quizzes.id')
            ->where('answers.user_id', $request->user_id)
            ->whereIn('answers.lesson_id', $lessonIds)
            ->whereColumn('answers.ans', 'quizzes.answer')
            ->count();

        $percentage = $total_questions > 0
            ? round(($correct_answers / $total_questions) * 100)
            : 0;

        /* ================= BADGE LOGIC (PER COURSE) ================= */
        
        // If the user completed THIS specific course, fetch its badge
        if ($total_topics > 0 && $read_topics === $total_topics && $percentage >= 50) {
            
            $course_badges = DB::table('badges')
                ->join('menus', 'badges.course_id', '=', 'menus.id')
                ->where('badges.status', 1)
                ->where('badges.course_id', $courseId)
                ->select(
                    'badges.*',               // Get ALL columns from the badges table
                    'menus.title',            // Specifically select the extra columns you want from menus
                    'menus.alias',
                    'menus.path',
                    'menus.menutype'
                    // Add any other specific 'menus' columns you need here
                )
                ->get();
            
            // Merge this course's badge(s) into our main collection
            $awarded_badges = $awarded_badges->merge($course_badges);
        }
    }

    return response()->json([
        'status' => 1,
        'error' => null,
        'Data' => $awarded_badges,
        'message' => 'Get Badge Details'
    ]);
}






    public function Certificates(Request $request)
{
    try {
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()], 400);
        }

        $enrolls = Enroll::where('user_id', $request->user_id)->get();

        if ($enrolls->isEmpty()) {
            return response()->json([
                'status' => 1,
                'error' => null,
                'Data' => [],
                'message' => 'No enrollments found'
            ]);
        }

        $earnedCertificates = [];

        foreach ($enrolls as $enroll) {
            $courseId = $enroll->course_id;

            // 1. Get Lesson IDs for this specific course
            $lessonIds = Lesson::where('catid', $courseId)->pluck('id')->toArray();
            
            if (empty($lessonIds)) continue;

            // 2. Calculate completion for THIS course
            $total_topics = Topic::whereIn('lesson_id', $lessonIds)->count();
            $read_topics = Marksasread::where('user_id', $request->user_id)
                ->whereIn('lesson_id', $lessonIds)
                ->count();

            // 3. Calculate Quiz Performance for THIS course
            
            // NEW: Check if this specific course actually has quizzes attached
            $total_course_quizzes = DB::table('quizzes')
                ->whereIn('lesson_id', $lessonIds)
                ->count();

            $total_questions = DB::table('answers')
                ->where('user_id', $request->user_id)
                ->whereIn('lesson_id', $lessonIds)
                ->count();

            $correct_answers = DB::table('answers')
                ->join('quizzes', 'answers.question_id', '=', 'quizzes.id')
                ->where('answers.user_id', $request->user_id)
                ->whereIn('answers.lesson_id', $lessonIds)
                ->whereColumn('answers.ans', 'quizzes.answer')
                ->count();

            $percentage = $total_questions > 0 ? round(($correct_answers / $total_questions) * 100) : 0;

            // NEW: User passes if there are no quizzes OR they scored 50%+
            $passed_quiz = ($total_course_quizzes === 0) || ($percentage >= 50);

            // 4. Check if requirements met for this specific course using $passed_quiz
            if ($total_topics > 0 && $read_topics === $total_topics && $passed_quiz) {
                
                $certificate = DB::table('certificates')
                    ->join('menus', 'certificates.course_id', '=', 'menus.id')
                    ->where('certificates.status', 1)
                    ->where('certificates.course_id', $courseId)
                    ->select('certificates.*') 
                    ->first();

                if ($certificate) {
                    $earnedCertificates[] = $certificate;
                }
            }
        }

        return response()->json([
            'status' => 1,
            'error' => null,
            'Data' => $earnedCertificates,
            'message' => 'Get Certificates Details'
        ]);

    } catch (\Exception $e) {
        return response()->json([
            'status' => 0,
            'error' => $e->getMessage(),
            'message' => 'A server error occurred'
        ], 500);
    }
}


 public function CertificatesByCourse(Request $request)
{

 $validator = Validator::make($request->all(), [
                 'user_id' => 'required|integer',  
                 'alias'   => 'required|string|exists:menus,alias',  
            ], [
                'user_id.required' => 'User ID is required',           
                'alias.required'   => 'Course alias is required.',
                'alias.exists'     => 'The selected course alias does not exist.'
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->errors()->all()]);
            }


    $course = DB::table('menus')->where('alias', $request->alias)->first();
    $courseId = $course->id;

    $enrolls = Enroll::where('user_id', $request->user_id)->where('course_id', $courseId)->get();

    if ($enrolls->isEmpty()) {
        return response()->json([
            'status' => 1,
            'error' => null,
            'Data' => [],
            'message' => 'No enrollments found'
        ]);
    }

    $courseIds = $enrolls->pluck('course_id');

    $lessons = Lesson::whereIn('catid', $courseIds)->get();
    $lessonIds = $lessons->pluck('id');

    /* ================= TOPIC COMPLETION ================= */

    $total_topics = Topic::whereIn('lesson_id', $lessonIds)->count();

    $read_topics = Marksasread::where('user_id', $request->user_id)
        ->whereIn('lesson_id', $lessonIds)
        ->count();

   /* ================= QUIZ PERFORMANCE ================= */

// 1. Check if the course actually has any quizzes attached to its lessons
$total_course_quizzes = DB::table('quizzes')
    ->whereIn('lesson_id', $lessonIds)
    ->count();

$total_questions = DB::table('answers')
    ->where('user_id', $request->user_id)
    ->whereIn('lesson_id', $lessonIds)
    ->count();

$correct_answers = DB::table('answers')
    ->join('quizzes', 'answers.question_id', '=', 'quizzes.id')
    ->where('answers.user_id', $request->user_id)
    ->whereIn('answers.lesson_id', $lessonIds)
    ->whereColumn('answers.ans', 'quizzes.answer')
    ->count();

$percentage = $total_questions > 0
    ? round(($correct_answers / $total_questions) * 100)
    : 0;

/* ================= Certificate LOGIC ================= */

$certificates = collect();

// 2. Determine if the user passed the quiz requirement
// They pass if there are no quizzes in the course OR if their score is 50%+
$passed_quiz = ($total_course_quizzes === 0) || ($percentage >= 50);

// 3. Update the if condition to use $passed_quiz
if ($total_topics > 0 && $read_topics === $total_topics && $passed_quiz) {

    $certificates = DB::table('certificates')
        ->join('menus', 'certificates.course_id', '=', 'menus.id')
        ->where('certificates.status', 1)
        ->whereIn('certificates.course_id', $courseIds)
        ->get();
}

    return response()->json([
        'status' => 1,
        'error' => null,
        'Data' => $certificates,
        'Enrolls' => $enrolls,
        'message' => 'Get Certificates Details'
    ]);
}







//     public function HoursLearned(Request $request)
// {


//     $validator = Validator::make($request->all(), [
//                   'user_id' => 'required|integer|exists:users,id'             
//             ], [
//                 'user_id.required' => 'User ID is required', 
//                 'user_id.exists' => 'User ID does not exist.'         
                         
//             ]);

//             if ($validator->fails()) {
//                 return response()->json(['error' => $validator->errors()->all()]);
//             }

//     $contentSeconds = Marksasread::where('user_id', $request->user_id)
//         ->sum('total_time');

//     $quizSeconds = Answer::where('user_id', $request->user_id)
//         ->sum('totaltime');

//     $totalSeconds = $contentSeconds + $quizSeconds;

//     $hoursLearned = round($totalSeconds / 3600, 2);

//     $roundedValue = number_format($hoursLearned, 2, '.', '');

//     return response()->json([
//         'status' => 1,
//         'error' => null,
//         'hours_learned' => $roundedValue,
//         'message' => 'Get Hours Learned'
//     ]);
// }

public function HoursLearned(Request $request)
{
    $validator = Validator::make($request->all(), [
        'user_id' => 'required|integer|exists:users,id'             
    ], [
        'user_id.required' => 'User ID is required', 
        'user_id.exists' => 'User ID does not exist.'         
    ]);

    if ($validator->fails()) {
        return response()->json(['error' => $validator->errors()->all()]);
    }

    // 1. Get seconds from content and quizzes
    $contentSeconds = Marksasread::where('user_id', $request->user_id)->sum('total_time');
    $quizSeconds = Answer::where('user_id', $request->user_id)->sum('totaltime');
    $learningSeconds = $contentSeconds + $quizSeconds;

    // 2. Get seconds from site activity/sessions
    $sessionSeconds = UserSession::where('user_id', $request->user_id)
        ->whereNotNull('ended_at')
        ->whereColumn('ended_at', '>=', 'started_at')
        ->sum(DB::raw('TIMESTAMPDIFF(SECOND, started_at, ended_at)'));

    // 3. COMBINE BOTH for the final "Time Spent on Site"
    $combinedTotalSeconds = $learningSeconds + $sessionSeconds;

    // 4. Calculate display string (e.g., "1h 32min") for the combined time
    $totalMinutes = round($combinedTotalSeconds / 60);
    $h = floor($totalMinutes / 60);
    $m = $totalMinutes % 60;

    if ($h < 1) {
        $displayTime = $m . "min";
    } else {
        $displayTime = $h . "h" . ($m > 0 ? " " . $m . "min" : "");
    }

    // 5. Format the H:i:s string
    $totalTimeFormatted = gmdate("H:i:s", $combinedTotalSeconds);

    return response()->json([
        'status' => 1,
        'error' => null,
        'hours_learned' => $displayTime, 
        // raw_hours now includes both learning and session time
        'raw_hours' => number_format($combinedTotalSeconds / 3600, 2, '.', ''), 
        'total_time_spent' => $totalTimeFormatted, 
        'message' => 'Get Total Hours Spent on Site'
    ]);
}

  public function ReattamptQuize(Request $request)
         {
  
            $validator = Validator::make($request->all(), [
                 'user_id' => 'required|integer',  
                 'lesson_id' => 'required|integer'                
            ], [
                'user_id.required' => 'User ID is required',                          
                'lesson_id.required' => 'Lesson ID is required.'               
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->errors()->all()]);
            }

            // Delete previous answers for the user and lesson
           $ans_check =Answer::where('user_id','=',$request->user_id)->where('lesson_id','=',$request->lesson_id)->first();
            if($ans_check)
            {
               //return response()->json(['error' => ['This Answer is already submitted.']]);          
   $updated = Answer::where('status', 1)
    ->where('user_id', $request->user_id)
    ->where('lesson_id', $request->lesson_id)
    ->update(['status' => 0]);

            }  

           return response()->json(['success' => true, 'message' => 'You can reattempt the quiz now.']);

         }




         
            public function PostEnquiry(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'name' => 'required|string|max:255|regex:/^[a-zA-Z\s]+$/',
                    'email' => 'required|email',  
                    'message' => 'required|string',
                    'mobile' => 'required|numeric|digits_between:10,12',
                    'enquiry_type' => 'required|string',
                    'state' => 'required|string',
                    'g-recaptcha-response' => 'required|recaptchav3:enquiry,0.5',                 
                ], [
                    'name.required' => 'Name is required',           
                    'email.required' => 'Email is required.',
                    'email.email' => 'Email must be a valid email address.',
                    'message.required' => 'Message is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
    
                $enquiry['name'] = $request->name;       
                $enquiry['email'] = $request->email;       
                $enquiry['message'] = $request->message;  
                $enquiry['mobile'] = $request->mobile;
                $enquiry['enquiry_type'] = $request->enquiry_type;
                $enquiry['state'] = $request->state;     
                $enquiry['status'] = 1;
                $enquirys = Enquiry::create($enquiry);
    
            return response()->json(['success' => true, 'message' => 'Enquiry Submitted Successfully']);
            
            }


            
            public function SaveForLaterResource(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',  
                    'resource_id' => 'required|integer',
                    'first_alias' => 'nullable|string',
                    'second_alias' => 'nullable|string',
                    'third_alias' => 'nullable|string'
                ], [
                    'user_id.required' => 'User ID is required',           
                    'resource_id.required' => 'Resource ID is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $bookmark_check =Resourcebookmark::where('user_id','=',$request->user_id)->where('resource_id','=',$request->resource_id)->first();
            if($bookmark_check)
            {
               return response()->json(['error' => ['This resource is already bookmarked.']]); 
            }       
                $bookmark['user_id'] = $request->user_id;       
                $bookmark['resource_id'] = $request->resource_id;
                $bookmark['first_alias'] = $request->first_alias;
                $bookmark['second_alias'] = $request->second_alias;
                $bookmark['third_alias'] = $request->third_alias;                 
                $bookmark['status'] = 1;     
                $bookmarks = Resourcebookmark::create($bookmark);       
            return response()->json(['success' => true, 'message' => 'Resource bookmarked successfully']);
            }


            
            public function GetMySavedResource(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer'                    
                ], [
                    'user_id.required' => 'User ID is required'                   
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $bookmarks =Resourcebookmark::where('user_id','=',$request->user_id)->get();

$bookmarks =DB::table('resourcebookmarks')->select('resourcebookmarks.*', 'resources.title as resource_title', 'resources.alias as resource_alias', 'resources.img', 'resources.img1', 'resources.file', 'resources.url', 'resources.video')
->join('resources', 'resourcebookmarks.resource_id', '=', 'resources.id')
            ->where('resourcebookmarks.user_id', $request->user_id)
            ->get();


            return response()->json(['success' => true, 'Data' => $bookmarks, 'message' => 'Get Bookmarked Resources']);
            }


            
            public function DeleteMySavedResource(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',  
                    'resource_id' => 'required|integer'                 
                ], [
                    'user_id.required' => 'User ID is required',           
                    'resource_id.required' => 'Resource ID is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $bookmark_check =Resourcebookmark::where('user_id','=',$request->user_id)->where('resource_id','=',$request->resource_id)->first();
            if(!$bookmark_check)
            {
               return response()->json(['error' => ['This resource bookmark does not exist.']]); 
            }
           Resourcebookmark::where('user_id', $request->user_id)->where('resource_id', $request->resource_id)->delete();
            return response()->json(['success' => true, 'message' => 'Resource deleted successfully']);
        }

            
            public function SaveLike(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',  
                    'resource_id' => 'required|integer',
                    'first_alias' => 'nullable|string',
                    'second_alias' => 'nullable|string',
                    'third_alias' => 'nullable|string'
                ], [
                    'user_id.required' => 'User ID is required',           
                    'resource_id.required' => 'Resource ID is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $bookmark_check =Resourcelike::where('user_id','=',$request->user_id)->where('resource_id','=',$request->resource_id)->first();
            if($bookmark_check)
            {
               return response()->json(['error' => ['This resource is already liked.']]); 
            }       
                $bookmark['user_id'] = $request->user_id;       
                $bookmark['resource_id'] = $request->resource_id;
                $bookmark['first_alias'] = $request->first_alias;
                $bookmark['second_alias'] = $request->second_alias;
                $bookmark['third_alias'] = $request->third_alias;                 
                $bookmark['status'] = 1;     
                $bookmarks = Resourcelike::create($bookmark);       
            return response()->json(['success' => true, 'message' => 'Like successfully']);
            }


            
            public function GetLikebyUserId(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer'                    
                ], [
                    'user_id.required' => 'User ID is required'
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $bookmarks =Resourcelike::where('user_id','=',$request->user_id)->get();

$bookmarks =DB::table('resourcelikes')->select('resourcelikes.*', 'resources.title as resource_title', 'resources.alias as resource_alias', 'resources.img', 'resources.img1', 'resources.file', 'resources.url')
->join('resources', 'resourcelikes.resource_id', '=', 'resources.id')
            ->where('resourcelikes.user_id', $request->user_id)
            ->get();


            return response()->json(['success' => true, 'Data' => $bookmarks, 'message' => 'Get Like Resources']);
            }







 public function GetLikebyResourceId(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'resource_id' => 'required|integer'                    
                ], [
                    'resource_id.required' => 'Resource ID is required'                   
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $bookmarks =Resourcelike::where('resource_id','=',$request->resource_id)->get();

$bookmarks =DB::table('resourcelikes')->select('resourcelikes.*', 'resources.title as resource_title', 'resources.alias as resource_alias', 'resources.img', 'resources.img1', 'resources.file', 'resources.url')
->join('resources', 'resourcelikes.resource_id', '=', 'resources.id')->where('resourcelikes.resource_id', $request->resource_id)->get();


            return response()->json(['success' => true, 'Data' => $bookmarks, 'message' => 'Get Like Resources']);
            }



            public function SavePostform(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'schoolName' => 'required|string',  
                    'eventName' => 'required|string', 
                    'eventStage' => 'required|string', 
                    'contactName' => 'required|string',
                    'contactEmail' => 'required|email',
                    'contactMobile' => 'required|numeric|digits_between:10,12',
                    'eventDate' => 'required|date',
                    'eventDuration' => 'required|string',
                    'participantsCount' => 'required|integer',
                    'electricityType' => 'required|string',
                    'electricityUnits' => 'required|integer',
                    'generatorType' => 'required|string',
                    'generatorLiters' => 'required|integer',
                    'dieselUsage' => 'required|integer',
                    'petrolUsage' => 'required|integer',
                    'cngUsage' => 'required|integer',
                    'publicTransportUsers' => 'required|integer',
                    'carpoolUsers' => 'required|integer',
                    'privateVehicleUsers' => 'required|integer',
                    'cycleWalkUsers' => 'required|integer',
                    'wasteSegregation' => 'required|string',
                    'wasteComposting' => 'required|string',
                    'landfillWaste' => 'required|string',
                    'otherEfforts' => 'required|string',        
                    'g-recaptcha-response' => 'required|recaptchav3:cfc,0.5'           
                ], [
                    'schoolName.required' => 'School Name is required',           
                    'eventName.required' => 'Event Name is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $postform['schoolName'] = $request->schoolName;       
            $postform['eventName'] = $request->eventName;   
            $postform['eventStage'] = $request->eventStage;
            $postform['contactName'] = $request->contactName;
            $postform['contactEmail'] = $request->contactEmail;
            $postform['contactMobile'] = $request->contactMobile; 
            $postform['eventDate'] = $request->eventDate;   
            $postform['eventDuration'] = $request->eventDuration;
            $postform['participantsCount'] = $request->participantsCount;
            $postform['electricityType'] = $request->electricityType;
            $postform['electricityUnits'] = $request->electricityUnits;
            $postform['generatorType'] = $request->generatorType;
            $postform['generatorLiters'] = $request->generatorLiters;
            $postform['dieselUsage'] = $request->dieselUsage;
            $postform['petrolUsage'] = $request->petrolUsage;
            $postform['cngUsage'] = $request->cngUsage;
            $postform['publicTransportUsers'] = $request->publicTransportUsers;
            $postform['carpoolUsers'] = $request->carpoolUsers;
            $postform['privateVehicleUsers'] = $request->privateVehicleUsers;
            $postform['cycleWalkUsers'] = $request->cycleWalkUsers;
            $postform['wasteSegregation'] = $request->wasteSegregation;
            $postform['wasteComposting'] = $request->wasteComposting;
            $postform['landfillWaste'] = $request->landfillWaste;
            $postform['otherEfforts'] = $request->otherEfforts;
            $postform['status'] = 1;
            $postforms = Postform::create($postform);       
            return response()->json(['success' => true, 'message' => 'Postform submitted  successfully']);
                }



            public function SavePreform(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'schoolName' => 'required|string',  
                    'eventName' => 'required|string', 
                    'eventStage' => 'required|string', 
                    'contactName' => 'required|string',
                    'contactEmail' => 'required|email',
                    'contactMobile' => 'required|numeric|digits_between:10,12',
                    'eventDate' => 'required|date',
                    'eventDuration' => 'required|string',
                    'participantsCount' => 'required|integer',
                    'electricityType' => 'required|string',
                    'electricityUnits' => 'required|integer',
                    'generatorType' => 'required|string',
                    'generatorLiters' => 'required|integer',
                    'dieselUsage' => 'required|integer',
                    'petrolUsage' => 'required|integer',
                    'cngUsage' => 'required|integer',
                    'publicTransportUsers' => 'required|integer',
                    'carpoolUsers' => 'required|integer',
                    'privateVehicleUsers' => 'required|integer',
                    'cycleWalkUsers' => 'required|integer',
                    'wasteSegregation' => 'required|string',
                    'wasteComposting' => 'required|string',
                    'landfillWaste' => 'required|string',
                    'otherEfforts' => 'required|string', 
                    'g-recaptcha-response' => 'required|recaptchav3:cfc,0.5',
                ], [
                    'schoolName.required' => 'School Name is required',           
                    'eventName.required' => 'Event Name is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $preform['schoolName'] = $request->schoolName;       
            $preform['eventName'] = $request->eventName;   
            $preform['eventStage'] = $request->eventStage;
            $preform['contactName'] = $request->contactName;
            $preform['contactEmail'] = $request->contactEmail;
            $preform['contactMobile'] = $request->contactMobile; 
            $preform['eventDate'] = $request->eventDate;   
            $preform['eventDuration'] = $request->eventDuration;
            $preform['participantsCount'] = $request->participantsCount;
            $preform['electricityType'] = $request->electricityType;
            $preform['electricityUnits'] = $request->electricityUnits;
            $preform['generatorType'] = $request->generatorType;
            $preform['generatorLiters'] = $request->generatorLiters;
            $preform['dieselUsage'] = $request->dieselUsage;
            $preform['petrolUsage'] = $request->petrolUsage;
            $preform['cngUsage'] = $request->cngUsage;
            $preform['publicTransportUsers'] = $request->publicTransportUsers;
            $preform['carpoolUsers'] = $request->carpoolUsers;
            $preform['privateVehicleUsers'] = $request->privateVehicleUsers;
            $preform['cycleWalkUsers'] = $request->cycleWalkUsers;
            $preform['wasteSegregation'] = $request->wasteSegregation;
            $preform['wasteComposting'] = $request->wasteComposting;
            $preform['landfillWaste'] = $request->landfillWaste;
            $preform['otherEfforts'] = $request->otherEfforts;
            $preform['status'] = 1;
            $preforms = Preform::create($preform);
            return response()->json(['success' => true, 'message' => 'Preform submitted  successfully']);
                }


public function getCarbonSchools()
{
    $schools = Preform::select('schoolName')
        ->distinct()
        ->orderBy('schoolName')
        ->get();

    return response()->json($schools);
}

public function getCarbonSchoolEvents(Request $request)
{
    $request->validate([
        'schoolName' => 'required|string'
    ]);

    $events = Preform::where('schoolName', $request->schoolName)
        ->select('eventName')
        ->distinct()
        ->orderBy('eventName')
        ->get();

    return response()->json($events);
}



public function getFormCounts()
{
    try {
        // Count all records in the Postform table
        $postCount = Postform::count();
        
        // Count all records in the Preform table
        $preCount = Preform::count();
        
        // Calculate the total
        $totalCount = $postCount + $preCount;

        return response()->json([
            'success' => true,
            'data' => [
                'pre_count'   => $preCount,
                'post_count'  => $postCount,
                'total_count' => $totalCount
            ]
        ]);

    } catch (\Exception $e) {
        // Return a clean JSON error if something fails
        return response()->json([
            'success' => false,
            'message' => 'Failed to fetch form counts',
            'error'   => $e->getMessage()
        ], 500);
    }
}

                

            public function postDownload(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',  
                    'type' => 'required|string', 
                    'title' => 'required|string', 
                    'topic_id' => 'required|integer'                
                ], [
                    'user_id.required' => 'User ID is required',           
                    'type.required' => 'Type is required.',
                    'title.required' => 'Title is required.',
                    'topic_id.required' => 'Topic ID is required.'               
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }

            $download['user_id'] = $request->user_id;       
            $download['type'] = $request->type; 
            $download['title'] = $request->title;
            $download['topic_id'] = $request->topic_id;
            $download['status'] = 1;
            $downloads = Download::create($download);
            return response()->json(['success' => true, 'message' => 'Download recorded successfully']);
              
            }



            public function GetDownloadByUserId(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer',
                    'type' => 'required|string'                    
                ], [
                    'user_id.required' => 'User ID is required',
                    'type.required' => 'Type is required'                   
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $downloads =Download::where('user_id','=',$request->user_id)->where('type','=',$request->type)->get();
            return response()->json(['success' => true, 'Data' => $downloads, 'message' => 'Get Downloads by User ID']);
            }


            
            public function GetDownloadByTopicId(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'topic_id' => 'required|integer',
                    'type' => 'required|string'                    
                ], [
                    'topic_id.required' => 'Topic ID is required',
                    'type.required' => 'Type is required'                   
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }

                $downloads = Download::where('topic_id','=',$request->topic_id)->where('type','=',$request->type)->get();
                return response()->json(['success' => true, 'Data' => $downloads, 'message' => 'Get Downloads by Topic ID']);
            }









            public function SubmitLessonplan(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                   'title' => 'required|string|max:255',
                   'user_id' => 'required|integer|exists:users,id',
                   'class' => 'required|string|max:50',
                   'subject' => 'required|string|max:100',
                   'duration_time' => 'required|string|max:50',
                   'goal' => 'required|string|max:1000',
                   'file' => 'required|file|mimes:pdf,doc,docx|max:2048'
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }



                $file = $request->file('file');

    // 🔒 MIME validation
    $allowedMimeTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!in_array($file->getMimeType(), $allowedMimeTypes)) {
        return response()->json([
            'success' => false,
            'message' => 'Invalid file type'
        ], 422);
    }





            $lessonplan['title'] = $request->title; 
            $lessonplan['class'] = $request->class;
            $lessonplan['subject'] = $request->subject;
            $lessonplan['duration_time'] = $request->duration_time;
            $lessonplan['goal'] = $request->goal;    
            $lessonplan['user_id'] = $request->user_id;                    
            $lessonplan['status'] = 0;
            $input['ln'] = 'en';
            $input['type'] = 'LessonPlan';

        // if($request->file!=''){
        //     $fpath = $request->file('file')->store('photos/shares/lessonplan');
        //     $input['file'] = $fpath;
        // }


    // Secure filename
    //$filename = uniqid() . '_' . time() . '.' . $file->getClientOriginalExtension();

        //$fpath = $request->file('file')->store('photos/shares/lessonplan');


$file = $request->file('file');

// Generate secure filename
$filename = uniqid() . '_' . time() . '.' . $file->getClientOriginalExtension();

// Store file with custom name
$fpath = $file->storeAs('photos/shares/lessonplan', $filename);

        $lessonplan['file'] = $fpath;
       

            $lessonplans = Lessonplan::create($lessonplan);
            return response()->json(['success' => true, 'message' => 'Lessonplan submitted successfully']);
              
            }




            public function GetLessonplanByUserId(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'user_id' => 'required|integer'                    
                ], [
                    'user_id.required' => 'User ID is required'                   
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
            $lessonplans = Lessonplan::where('user_id','=',$request->user_id)->get();
            return response()->json(['success' => true, 'Data' => $lessonplans, 'message' => 'Get Lessonplans by User ID']);
            }



            public function DeleteLessonplan(Request $request)
            {
    
                $validator = Validator::make($request->all(), [
                    'lessonplan_id' => 'required|integer',
                    'user_id' => 'required|integer'                     
                ], [
                    'lessonplan_id.required' => 'Lessonplan ID is required',
                    'user_id.required' => 'User ID is required'                   
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }
           Lessonplan::where('id', $request->lessonplan_id)->where('user_id', $request->user_id)->delete();
            return response()->json(['success' => true, 'message' => 'Lessonplan deleted successfully']);
            }




           public function exportCSV(Request $request)
           {
           $data = Menu::select('contents.*')
    ->join('contents', 'contents.id', '=', 'menus.article_id')
    ->where('menus.parent_id', 4)
    ->get();

$fp = fopen('contents.csv', 'w');
fputcsv($fp, array_keys($data->first()->toArray()));

foreach ($data as $row) {
    fputcsv($fp, $row->toArray());
}
fclose($fp);

           }



              public function PostSearch(Request $request)
              {
     
                 $validator = Validator::make($request->all(), [
                      'search' => 'required|string'                    
                 ], [
                      'search.required' => 'Search query is required'                   
                 ]);
     
                 if ($validator->fails()) {
                      return response()->json(['error' => $validator->errors()->all()]);
                 }
    
                $keyword = $request->search;

$resources = DB::table('resources')
    ->join('menus', 'menus.id', '=', 'resources.catid')
    ->leftJoin('menus as parent_menus', function ($join) {
        $join->on('parent_menus.id', '=', 'menus.parent_id')
             ->whereNotNull('menus.parent_id')
             ->where('menus.parent_id', '!=', 0);
    })
    ->select(
        'resources.id',
        'resources.title',
        'resources.alias as item_alias',
        'resources.introtext',
        'resources.metakeyword',
        'resources.metadescription',
        'resources.img',
        'resources.img1',
        'menus.alias as menu_alias',
        'menus.url as external_url',
        'parent_menus.alias as parent_alias',
        DB::raw("CASE WHEN menus.url IS NOT NULL AND menus.url != '' THEN 1 ELSE 0 END as has_external_url"),
        DB::raw("'resource' as source")
    )
    ->where(function ($q) use ($keyword) {
        $q->where('resources.title', 'LIKE', "%{$keyword}%")
          ->orWhere('resources.introtext', 'LIKE', "%{$keyword}%")
          ->orWhere('resources.metakeyword', 'LIKE', "%{$keyword}%")
          ->orWhere('resources.metadescription', 'LIKE', "%{$keyword}%");
    });

$contents = DB::table('contents')
    ->leftJoin('menus', 'menus.article_id', '=', 'contents.id')
    ->leftJoin('menus as parent_menus', function ($join) {
        $join->on('parent_menus.id', '=', 'menus.parent_id')
             ->whereNotNull('menus.parent_id')
             ->where('menus.parent_id', '!=', 0);
    })
    ->select(
        'contents.id',
        'contents.title',
        'contents.alias as item_alias',
        'contents.introtext',
        'contents.metakeyword',
        'contents.metadescription',
        'contents.img',
        'contents.img1',
        'menus.alias as menu_alias',
        'menus.url as external_url',
        'parent_menus.alias as parent_alias',
        DB::raw("CASE WHEN menus.url IS NOT NULL AND menus.url != '' THEN 1 ELSE 0 END as has_external_url"),
        DB::raw("'content' as source")
    )
    ->where(function ($q) use ($keyword) {
        $q->where('contents.title', 'LIKE', "%{$keyword}%")
          ->orWhere('contents.introtext', 'LIKE', "%{$keyword}%")
          ->orWhere('contents.metakeyword', 'LIKE', "%{$keyword}%")
          ->orWhere('contents.metadescription', 'LIKE', "%{$keyword}%");
    });


$results = DB::query()
    ->fromSub($resources->unionAll($contents), 'search_results')
    ->orderBy('id', 'desc')
    ->get();

    
                return response()->json(['success' => true, 'Data' => $results, 'message' => 'Search Results']);
              }






              public function TrackEvent(Request $request)
              {  
     
                 /*$validator = Validator::make($request->all(), [
                      'url' => 'required'                    
                 ], [
                      'url.required' => 'URL is required'                   
                 ]);
     
                 if ($validator->fails()) {
                      return response()->json(['error' => $validator->errors()->all()]);
                 }*/

        $start = microtime(true);      
        $agent = new Agent();
        $ip = $request->ip();

    /*   if (in_array($ip, ['127.0.0.1', '::1'])) {
    $location = (object)[
        'country' => 'Local',
        'city' => 'Local',
        'state' => null,       
    ];
} else {
    $location = safeCacheRemember(
    'geoip_'.$ip,
    now()->addDay(),
    fn () => GeoIP::getLocation($ip)
);
}*/


$data = getIPinfo($ip);

$country = $data['country'] ?? 'Unknown';
$city    = $data['city'] ?? 'Unknown';
$region  = $data['region'] ?? null;
$timezone = $data['timezone'] ?? 'UTC';

        ActivityLog::create([
            'user_id'    => Sentinel::getUser()->id ?? null,
            'session_id' => session()->getId(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'url'        => $request->fullUrl(),
            'method'     => $request->method(),
            'referrer'   => $request->headers->get('referer'),
            'device'     => $agent->device(),
            'browser'    => $agent->browser(),
            'platform'   => $agent->platform(),
            'country'    =>  $country,
            'city'       => $city,
            'region'     => $region,
            'timezone'   => $timezone,
            'response_time' => (microtime(true) - $start) * 1000,
        ]);

         UserSession::updateOrCreate(
            ['session_id' => session()->getId()],
            [
                'user_id'          => Sentinel::getUser()->id ?? null,
                'ip_address'       => $request->ip(),
                'country'          => $country,
                'city'             => $city,
                'last_activity_at' => now(),
                'started_at'       => now(),
            ]
        );  

    return response()->json(['status' => 'ok']);

              }



          public function Leaderboard(Request $request)
{
    /*
    |--------------------------------------------------------------------------
    | TIME SPENT
    |--------------------------------------------------------------------------
    */
    $timeSpentSub = DB::table('user_sessions')
        ->select(
            'user_id',
            DB::raw('SUM(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as total_seconds')
        )
        ->whereNotNull('ended_at')
        ->whereColumn('ended_at', '>=', 'started_at')
        ->groupBy('user_id');


    /*
    |--------------------------------------------------------------------------
    | TOTAL SCORE
    |--------------------------------------------------------------------------
    */
    $scoreSub = DB::table('scores')
        ->select(
            'user_id',
            DB::raw('SUM(score) as total_score')
        )
        ->groupBy('user_id');


    /*
    |--------------------------------------------------------------------------
    | TOTAL ENROLLMENTS (UNIQUE COURSES)
    |--------------------------------------------------------------------------
    */
    $enrollStats = DB::table('enrolls')
        ->select(
            'user_id',
            DB::raw('COUNT(DISTINCT course_id) as total_enrolled_courses')
        )
        ->where('status', 1)
        ->groupBy('user_id');


    /*
    |--------------------------------------------------------------------------
    | COURSE COMPLETION CHECK
    |--------------------------------------------------------------------------
    */
    $courseCompletion = DB::table('enrolls')
        ->join('lessons', 'lessons.catid', '=', 'enrolls.course_id')
        ->join('topics', 'topics.lesson_id', '=', 'lessons.id')

        ->leftJoin('marksasreads', function ($join) {
            $join->on('marksasreads.topic_id', '=', 'topics.id')
                 ->on('marksasreads.user_id', '=', 'enrolls.user_id')
                 ->where('marksasreads.read', 1);
        })

        ->leftJoin('quizzes', function ($join) {
            $join->on('quizzes.catid', '=', 'enrolls.course_id')
                 ->where('quizzes.status', 1);
        })

        ->leftJoin('answers', function ($join) {
            $join->on('answers.question_id', '=', 'quizzes.id')
                 ->on('answers.user_id', '=', 'enrolls.user_id')
                 ->where('answers.status', 1);
        })

        ->leftJoin('certificates', function ($join) {
            $join->on('certificates.course_id', '=', 'enrolls.course_id')
                 ->where('certificates.status', 1);
        })

        ->where('enrolls.status', 1)

        ->groupBy('enrolls.user_id', 'enrolls.course_id')

        ->havingRaw('COUNT(DISTINCT topics.id) = COUNT(DISTINCT marksasreads.topic_id)')
        ->havingRaw('COUNT(DISTINCT quizzes.id) = COUNT(DISTINCT answers.question_id)')

        ->select(
            'enrolls.user_id',
            'enrolls.course_id',
            DB::raw('COUNT(DISTINCT certificates.course_id) as certificates_earned')
        );


    /*
    |--------------------------------------------------------------------------
    | FINAL LEADERBOARD
    |--------------------------------------------------------------------------
    */
    $report = DB::table('users')

        ->joinSub($courseCompletion, 'course_stats', function ($join) {
            $join->on('course_stats.user_id', '=', 'users.id');
        })

        ->leftJoin('registers', 'registers.user_id', '=', 'users.id')
        ->leftJoin('role_users', 'role_users.user_id', '=', 'users.id')
        ->leftJoin('roles', 'roles.id', '=', 'role_users.role_id')

        ->leftJoinSub($enrollStats, 'enroll_stats', function ($join) {
            $join->on('enroll_stats.user_id', '=', 'users.id');
        })

        ->leftJoinSub($timeSpentSub, 'time_spent', function ($join) {
            $join->on('time_spent.user_id', '=', 'users.id');
        })

        ->leftJoinSub($scoreSub, 'score_total', function ($join) {
            $join->on('score_total.user_id', '=', 'users.id');
        })

        ->groupBy(
            'users.id',
            'users.first_name',
            // 'users.last_name',
            'roles.name',
            'registers.State',
            'registers.avatar'
        )

        ->select(
            'users.id as user_id',
            // DB::raw("TRIM(CONCAT(users.first_name,' ',users.last_name)) as user_name"),
            'users.first_name as user_name',
            DB::raw('COALESCE(roles.name,"No Role") as role_name'),
            DB::raw('COALESCE(registers.State,"N/A") as state'),
            DB::raw('COALESCE(registers.avatar,"N/A") as avatar'),

            DB::raw('COUNT(DISTINCT course_stats.course_id) as courses_completed'),
            DB::raw('SUM(course_stats.certificates_earned) as certificates_earned'),

            DB::raw('COALESCE(MAX(enroll_stats.total_enrolled_courses),0) as total_enrolled_courses'),

            DB::raw('COALESCE(MAX(score_total.total_score),0) as total_score'),
            DB::raw('COALESCE(MAX(time_spent.total_seconds),0) as total_seconds')
        )

        ->orderByDesc('courses_completed')
        ->orderByDesc('total_seconds')
        ->limit(10)
        ->get();

    return response()->json([
        'success' => true,
        'Data' => $report,
        'message' => 'Leaderboard Results'
    ]);
}



              

              public function LeaderboardByRole(Request $request)
              {

/*
    |--------------------------------------------------------------------------
    | TIME SPENT
    |--------------------------------------------------------------------------
    */
    $timeSpentSub = DB::table('user_sessions')
        ->select(
            'user_id',
            DB::raw('SUM(TIMESTAMPDIFF(SECOND, started_at, ended_at)) as total_seconds')
        )
        ->whereNotNull('ended_at')
        ->whereColumn('ended_at', '>=', 'started_at')
        ->groupBy('user_id');

    /*
    |--------------------------------------------------------------------------
    | SCORE TOTAL
    |--------------------------------------------------------------------------
    */
    $scoreSub = DB::table('scores')
        ->select('user_id', DB::raw('SUM(score) as total_score'))
        ->groupBy('user_id');

    /*
    |--------------------------------------------------------------------------
    | COURSE COMPLETION
    |--------------------------------------------------------------------------
    */
    $courseCompletion = DB::table('enrolls')
        ->join('lessons','lessons.catid','=','enrolls.course_id')
        ->join('topics','topics.lesson_id','=','lessons.id')

        ->leftJoin('marksasreads', function ($join) {
            $join->on('marksasreads.topic_id','=','topics.id')
                 ->on('marksasreads.user_id','=','enrolls.user_id')
                 ->where('marksasreads.read',1);
        })

        ->leftJoin('quizzes', function ($join) {
            $join->on('quizzes.catid','=','enrolls.course_id')
                 ->where('quizzes.status',1);
        })

        ->leftJoin('answers', function ($join) {
            $join->on('answers.question_id','=','quizzes.id')
                 ->on('answers.user_id','=','enrolls.user_id')
                 ->where('answers.status',1);
        })

        ->leftJoin('certificates', function ($join) {
            $join->on('certificates.course_id','=','enrolls.course_id')
                 ->where('certificates.status',1);
        })

        ->where('enrolls.status',1)
        ->groupBy('enrolls.user_id','enrolls.course_id')

        ->havingRaw('COUNT(DISTINCT topics.id) = COUNT(DISTINCT marksasreads.topic_id)')
        ->havingRaw('COUNT(DISTINCT quizzes.id) = COUNT(DISTINCT answers.question_id)')

        ->select(
            'enrolls.user_id',
            'enrolls.course_id',
            DB::raw('COUNT(DISTINCT certificates.course_id) as certificates_earned')
        );

    /*
    |--------------------------------------------------------------------------
    | FINAL QUERY
    |--------------------------------------------------------------------------
    */
    $users = DB::table('users')

        ->joinSub($courseCompletion,'course_stats',function($join){
            $join->on('course_stats.user_id','=','users.id');
        })

        ->leftJoin('registers','registers.user_id','=','users.id')

        ->leftJoin('role_users','role_users.user_id','=','users.id')
        ->leftJoin('roles','roles.id','=','role_users.role_id')

        ->leftJoinSub($timeSpentSub,'time_spent',fn($j)=>
            $j->on('time_spent.user_id','=','users.id')
        )

        ->leftJoinSub($scoreSub,'score_total',fn($j)=>
            $j->on('score_total.user_id','=','users.id')
        )

        ->select(
            DB::raw('COALESCE(roles.name,"No Role") as role_name'),
            'users.id',
            // DB::raw("CONCAT(users.first_name,' ',users.last_name) as user_name"),
            'users.first_name as user_name',
            DB::raw('COALESCE(registers.State,"N/A") as state'),
            DB::raw('COALESCE(registers.avatar,"N/A") as avatar'),
            DB::raw('COUNT(DISTINCT course_stats.course_id) as courses_completed'),
            DB::raw('SUM(course_stats.certificates_earned) as certificates_earned'),

            DB::raw('COALESCE(MAX(score_total.total_score),0) as total_score'),
            DB::raw('COALESCE(MAX(time_spent.total_seconds),0) as total_seconds')
        )

        ->groupBy(
            'roles.name',
            'users.id',
            'users.first_name',
            // 'users.last_name',
            'registers.State',
            'registers.avatar'
        )

        ->orderBy('roles.name')
        ->orderByDesc('courses_completed')
        ->get();

    /*
    |--------------------------------------------------------------------------
    | GROUP RESULTS ROLE-WISE
    |--------------------------------------------------------------------------
    */
    $grouped = $users->groupBy('role_name');

    return response()->json($grouped);

              }












public function OpaNotification(Request $request)
{
    $daysAgo = Carbon::now()->subDays(100);

    // Courses Menus
    $menus = Menu::select(
            'menus.id',
            'menus.title',
            'menus.alias',
            'menus.imgdata',
            'menus.file',
            'menus.url',
            'menus.ordering'
        )
        ->where('menus.status', 1)
        ->whereIn('menus.id', [3, 4])
        ->get();

    $data = [];

    foreach ($menus as $menu) {
        $articles = Menu::select(
                'contents.*',
                'menus.title',
                'menus.alias',
                'menus.banner_id',
                'menus.imgdata',
                'menus.file',
                'menus.url',
                'menus.ordering'
            )
            ->join('contents', 'contents.id', '=', 'menus.article_id')
            ->where('menus.parent_id', $menu->id)
            ->where('contents.status', 1)
            ->where('contents.created_at', '>=', $daysAgo)
            ->orderByDesc('contents.created_at')
            ->get()
            ->map(function ($course) {
                preg_match_all('/<li>(.*?)<\/li>/s', $course->introtext1 ?? '', $matches);

                $modules = array_map(
                    fn($item) => trim(strip_tags($item)),
                    $matches[1] ?? []
                );

                $course->modules_list = $modules;

                return $course;
            });

        $data[] = [
            'menu_id'  => $menu->id,
            'title'    => $menu->title,
            'alias'    => $menu->alias,
            'imgdata'  => $menu->imgdata,
            'file'     => $menu->file,
            'url'      => $menu->url,
            'ordering' => $menu->ordering,
            'courses'  => $articles,
        ];
    }

    // Resource Menus
    $menus1 = Menu::select(
            'menus.id',
            'menus.title',
            'menus.alias',
            'menus.imgdata',
            'menus.file',
            'menus.url',
            'menus.ordering'
        )
        ->where('menus.status', 1)
        ->where('menus.parent_id', 6)
        ->whereExists(function ($q) use ($daysAgo) {
            $q->select(DB::raw(1))
                ->from('resources')
                ->whereColumn('resources.catid', 'menus.id')
                ->where('resources.status', 1)
                ->where('resources.created_at', '>=', $daysAgo);
        })
        ->get();

    $resources = Resource::where('status', 1)
        ->whereIn('catid', $menus1->pluck('id'))
        ->where('created_at', '>=', $daysAgo)
        ->orderByDesc('created_at')
        ->get()
        ->groupBy('catid');

    $rdata = [];

    foreach ($menus1 as $menu1) {
        $rdata[] = [
            'menu_id'   => $menu1->id,
            'title'     => $menu1->title,
            'alias'     => $menu1->alias,
            'imgdata'   => $menu1->imgdata,
            'file'      => $menu1->file,
            'url'       => $menu1->url,
            'ordering'  => $menu1->ordering,
            'resources' => $resources[$menu1->id]->first() ?? null,
        ];
    }

    return response()->json([
        'status'    => 1,
        'error'     => null,
        'Courses'   => $data,
        'Resources' => $rdata,
        'message'   => 'Get Details',
    ]);
}




}