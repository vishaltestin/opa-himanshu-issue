<?php

namespace App\Services;

use App\Banner;
use App\Content;
use App\Menu;
use Illuminate\Support\Facades\Cache;

class HomePageService
{
    public static function get()
    {
        return Cache::remember('homepage_data', 3600, function () {

            // Home Banners
            $homeBanners = Banner::where('status', '1')
                ->where('type', 'Home')
                ->orderBy('id', 'DESC')
                ->get();


            // Course Menus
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
                ->get();


            $courseData = [];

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
                    ->get();


                $courseData[] = [

                    'menu_id' => $menu->id,
                    'title' => $menu->title,
                    'alias' => $menu->alias,
                    'courses' => $articles

                ];
            }


            // Expanding Cards
            $resourceParent = Menu::where('alias', 'resources')->first();

            $expandingCards = [];

            if ($resourceParent) {

                $expandingCards = Menu::select(

                        "menus.id",
                        "menus.title",
                        "menus.alias",
                        "contents.img as image",
                        "contents.article_description as description"

                    )
                    ->join("contents", "contents.id", "=", "menus.article_id")
                    ->where('menus.parent_id', $resourceParent->id)
                    ->where('menus.status', 1)
                    ->whereRaw("find_in_set('student', menus.type)")
                    ->orderBy('menus.ordering', 'ASC')
                    ->take(9)
                    ->get();
            }


            // Page Content
            $contentAliases = [

                'one-planet-academy',
                'why-one-planet-academy-works',
                'learners-and-students',
                'teachers-and-educators'

            ];


            $contentData = Content::whereIn('alias', $contentAliases)
                ->where('status', 1)
                ->get()
                ->keyBy('alias');


            return [

                'homeBanners' => $homeBanners,
                'courseMenus' => $courseData,
                'expandingCards' => $expandingCards,
                'pageContent' => $contentData

            ];

        });
    }
}