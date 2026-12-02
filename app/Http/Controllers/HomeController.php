<?php


namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Banner;
use App\Menu;
use App\Content;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function getHome()
    {
        $banners = Banner::where('status', '1')
            ->where('type', 'Home')
            ->orderBy('id', 'DESC')
            ->get();

        $menus = Menu::select(
            "id",
            "title",
            "alias",
            "imgdata",
            "file",
            "url",
            "ordering"
        )
            ->where('status', 1)
            ->whereIn('id', [3, 4])
            ->get()
            ->keyBy('id');

        $courses = Menu::select(
            'menus.parent_id',
            'menus.alias as menu_alias',

            'contents.id',
            'contents.title',
            'contents.introtext',
            'contents.introtext1',
            'contents.video',
            'contents.sdg_goals',
            'contents.duration',
            'contents.grade',
            'contents.tags',
            'contents.img'
        )
            ->join('contents', 'contents.id', '=', 'menus.article_id')
            ->whereIn('menus.parent_id', $menus->keys())
            ->where('menus.status', 1)
            ->get()
            ->groupBy('parent_id');

        $coursesFormatted = $menus->map(function($menu) use ($courses){

            return [
                'menu_id' => $menu->id,
                'title' => $menu->title,
                'alias' => $menu->alias,

                'courses' => $courses->get($menu->id, collect())
                    ->map(function($course) use ($menu){

                        preg_match_all('/<li>(.*?)<\/li>/s',$course->introtext1,$matches);

                        $modules = array_map(
                            fn($item) => trim(strip_tags($item)),
                            $matches[1] ?? []
                        );

                        return [
                            'id'=>$course->id,
                            'title'=>$course->title,
                            'alias'=>$course->menu_alias,
                            'introtext'=>$course->introtext,
                            'modules_list'=>$modules,
                            'introtext1'=>$course->introtext1,
                            'video'=>$course->video,
                            'sdg_goals'=>$course->sdg_goals,
                            'duration'=>$course->duration,
                            'grade'=>$course->grade,
                            'tags'=>$course->tags,
                            'img'=>$course->img,
                            'parentTitle'=>$menu->title,
                            'parentAlias'=>$menu->alias
                        ];
                    })
            ];

        })->values();

        $resourceParentId = Menu::where('alias', 'resources')->value('id');

        $resources = collect();

        if ($resourceParentId) {
            $resources = Menu::select(
                'menus.id',
                'menus.title',
                'menus.alias',
                'contents.img as image',
                'contents.article_description as description'
            )
                ->join('contents', 'contents.id', '=', 'menus.article_id')
                ->where('menus.parent_id', $resourceParentId)
                ->where('menus.status', 1)
                ->where('menus.alias', '!=', '360-degree-experience')
                ->whereRaw("find_in_set('student', menus.type)")
                ->orderBy('menus.ordering')
                ->limit(9)
                ->get();
        }

        $aliases = [
            'one-planet-academy',
            'why-one-planet-academy-works',
            'learners-and-students',
            'teachers-and-educators',
            'model-conference-of-parties-7'
        ];

        $pageContent = Content::whereIn('alias', $aliases)
            ->where('status', 1)
            ->get()
            ->keyBy('alias');

        return [
            'banners'   => $banners,
            'courses'   => $coursesFormatted,
            'resources' => $resources,
            'content'   => $pageContent
        ];
    }
    // public function getHome()
    // {
    //     try {
    //         $data = Cache::remember('home_page_data', 3600, function () {

                
    //             $banners = Banner::where('status', '1')->where('type', 'Home')->orderBy('id', 'DESC')->get();

    //             $menus = Menu::select("id", "title", "alias", "imgdata", "file", "url", "ordering")
    //                 ->where('status', 1)->whereIn('id', [3, 4])->get()->keyBy('id');

    //             $courses = Menu::select('menus.parent_id', 'menus.alias as menu_alias', 'contents.id', 'contents.title', 'contents.introtext', 'contents.introtext1', 'contents.video', 'contents.sdg_goals', 'contents.duration', 'contents.grade', 'contents.tags', 'contents.img')
    //                 ->join('contents', 'contents.id', '=', 'menus.article_id')
    //                 ->whereIn('menus.parent_id', $menus->keys())
    //                 ->where('menus.status', 1)->get()->groupBy('parent_id');

    //             $coursesFormatted = $menus->map(function ($menu) use ($courses) {
    //                 return [
    //                     'menu_id' => $menu->id,
    //                     'title' => $menu->title,
    //                     'alias' => $menu->alias,
    //                     'courses' => $courses->get($menu->id, collect())->map(function ($course) use ($menu) {
    //                         preg_match_all('/<li>(.*?)<\/li>/s', $course->introtext1, $matches);
    //                         $modules = array_map(fn($item) => trim(strip_tags($item)), $matches[1] ?? []);

    //                         return [
    //                             'id' => $course->id,
    //                             'title' => $course->title,
    //                             'alias' => $course->menu_alias,
    //                             'introtext' => $course->introtext,
    //                             'modules_list' => $modules,
    //                             'introtext1' => $course->introtext1,
    //                             'video' => $course->video,
    //                             'sdg_goals' => $course->sdg_goals,
    //                             'duration' => $course->duration,
    //                             'grade' => $course->grade,
    //                             'tags' => $course->tags,
    //                             'img' => $course->img,
    //                             'parentTitle' => $menu->title,
    //                             'parentAlias' => $menu->alias
    //                         ];
    //                     })
    //                 ];
    //             })->values();

    //             $resourceParentId = Menu::where('alias', 'resources')->value('id');
    //             $resources = collect();
    //             if ($resourceParentId) {
    //                 $resources = Menu::select('menus.id', 'menus.title', 'menus.alias', 'contents.img as image', 'contents.article_description as description')
    //                     ->join('contents', 'contents.id', '=', 'menus.article_id')
    //                     ->where('menus.parent_id', $resourceParentId)->where('menus.status', 1)
    //                     ->whereRaw("find_in_set('student', menus.type)")->orderBy('menus.ordering')
    //                     ->limit(9)->get();
    //             }

    //             $aliases = ['one-planet-academy', 'why-one-planet-academy-works', 'learners-and-students', 'teachers-and-educators'];
    //             $pageContent = Content::whereIn('alias', $aliases)->where('status', 1)->get()->keyBy('alias');

    //             return [
    //                 'homeBanners'    => $banners,
    //                 'courseMenus'    => $coursesFormatted,
    //                 'expandingCards' => $resources,
    //                 'pageContent'    => $pageContent
    //             ];
    //         });
    //     } catch (\Exception $e) {
    //         Log::error('Home page DB failure: ' . $e->getMessage());

    //         $data = [
    //             'homeBanners'    => [],
    //             'courseMenus'    => [],
    //             'expandingCards' => [],
    //             'pageContent'    => []
    //         ];
    //     }

    //     return Inertia::render('ver2', $data);
    // }

    public function getNavigationMenu(Request $request)
    {
        $mode = $request->query('mode', 'student');

        // return Cache::remember("nav_menu_{$mode}", 3600, function () use ($mode) {

            $menuTree = Menu::with(['children' => function ($query) use ($mode) {
                $query->where('status', 1)
                    ->whereRaw("find_in_set(?, type)", [$mode])
                    ->orderBy('ordering', 'ASC');
            }])
                ->join("contents", "contents.id", "=", "menus.article_id")
                ->select("menus.*", "contents.img", "contents.introtext")
                ->whereNull('menus.parent_id') // Only top-level items
                ->where('menus.status', 1)
                ->where('menus.menutype', 2)
                ->whereRaw("find_in_set(?, menus.type)", [$mode])
                ->orderBy('menus.ordering', 'ASC')
                ->get();

            return response()->json([
                'status' => 1,
                'data' => $menuTree,
            ]);
        // });
    }
}

// namespace App\Http\Controllers;

// use App\Http\Controllers\Controller;
// use App\Banner;
// use App\Content;
// use App\Menu;
// use Inertia\Inertia;
// use Illuminate\Http\Request;

// class HomeController extends Controller
// {
//     public function index()
//     {
//         $homeBanners = Banner::where('status', '1')
//             ->where('type', 'Home')
//             ->orderBy('id', 'DESC')
//             ->get();

//         $menus = Menu::select("id", "title", "alias", "imgdata", "file", "url", "ordering")
//             ->where('status', 1)
//             ->whereIn('id', [3, 4])
//             ->get();

//         $courseData = [];
//         foreach ($menus as $menu) {
//             $articles = Menu::select("contents.*", "menus.title", "menus.alias", "menus.banner_id", "menus.imgdata", "menus.file", "menus.url", "menus.ordering")
//                 ->join("contents", "contents.id", "=", "menus.article_id")
//                 ->where('menus.parent_id', $menu->id)
//                 ->get();

//             $courseData[] = [
//                 'menu_id'  => $menu->id,
//                 'title'    => $menu->title,
//                 'alias'    => $menu->alias,
//                 'courses'  => $articles
//             ];
//         }

//         $resourceParent = Menu::where('alias', 'resources')->first();

//         $expandingCards = [];
//         if ($resourceParent) {
//             $expandingCards = Menu::select(
//                 "menus.id",
//                 "menus.title",
//                 "menus.alias",
//                 "contents.img as image",
//                 "contents.article_description as description"
//             )
//                 ->join("contents", "contents.id", "=", "menus.article_id")
//                 ->where('menus.parent_id', $resourceParent->id)
//                 ->where('menus.status', 1)
//                 ->whereRaw("find_in_set('student', menus.type)")
//                 ->orderBy('menus.ordering', 'ASC')
//                 ->take(9)
//                 ->get();
//         }

//         $contentAliases = [
//             'one-planet-academy',
//             'why-one-planet-academy-works',
//             'learners-and-students',
//             'teachers-and-educators'
//         ];

//         $contentData = Content::whereIn('alias', $contentAliases)
//             ->where('status', 1)
//             ->get()
//             ->keyBy('alias');

//         return Inertia::render('ver2', [
//             'homeBanners' => $homeBanners,
//             'courseMenus' => $courseData,
//             'expandingCards' => $expandingCards,
//             'pageContent'  => $contentData
//         ]);
//     }
// }
