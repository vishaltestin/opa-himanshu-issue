<?php
/**
 * change date subscript
 *
 * @param $number
 */

use App\User;
use Illuminate\Pagination\Paginator;
new \Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;
use App\Register;
use App\Image;
use App\Businessverification;
use App\Language;
use App\Menu;
use App\Lesson;
use App\UserSession;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;


function ordinal($number) {
    $ends = array('th','st','nd','rd','th','th','th','th','th','th');
    if ((($number % 100) >= 11) && (($number%100) <= 13))
        return 'th';
    else
        return $ends[$number % 10];
}
function xssafe($data,$encoding='UTF-8')
{
    return htmlspecialchars($data,ENT_QUOTES | ENT_HTML401,$encoding);
}

function paginate($items, $perPage = 15, $page = null, $options = [])
{

    $page = $page ?: (Paginator::resolveCurrentPage() ?: 1);
    //$items = $items instanceof Collection ? $items : Collection::make($items);
    return new LengthAwarePaginator($items->forPage($page, $perPage), $items->count(), $perPage, $page, $options);
}

function month_date_convert($date){
    $date_year=substr($date,0,4);
    $date_month=substr($date,5,2);
    $date_day=substr($date,8,2);
    $date=date("jS M", mktime(0,0,0,$date_month,$date_day,$date_year));
    return $date;
}

function day($date){
    $date_year=substr($date,0,4);
    $date_month=substr($date,5,2);
    $date_day=substr($date,8,2);
    $date=date("d", mktime(0,0,0,$date_month,$date_day,$date_year));
    return $date;
}

function month($date){
    $date_year=substr($date,0,4);
    $date_month=substr($date,5,2);
    $date_day=substr($date,8,2);
    $date=date("M", mktime(0,0,0,$date_month,$date_day,$date_year));
    return $date;
}
function year($date){
    $date_year=substr($date,0,4);
    $date_month=substr($date,5,2);
    $date_day=substr($date,8,2);
    $date=date("Y", mktime(0,0,0,$date_month,$date_day,$date_year));
    return $date;
}

function date_day_convert($date){
    $date_year=substr($date,0,4);
    $date_month=substr($date,5,2);
    $date_day=substr($date,8,2);
    $date=date("jS F, l", mktime(0,0,0,$date_month,$date_day,$date_year));
    return $date;
}

function date_convert($date){
    $date_year=substr($date,0,4);
    $date_month=substr($date,5,2);
    $date_day=substr($date,8,2);
    $date=date("F jS, Y", mktime(0,0,0,$date_month,$date_day,$date_year));
    return $date;
}

function datetime_convert($date){
    $date_year=substr($date,0,4);
    $date_month=substr($date,5,2);
    $date_day=substr($date,8,2);
    $date_hour = substr($date,11,2);
    $date_min = substr($date,14,2);
    $date_seconds = substr($date,17,2);

    $date=date("jS F Y  h:i:s A", mktime($date_hour,$date_min,$date_seconds,$date_month,$date_day,$date_year));
    return $date;
}


function random_password( $length = 8 ) {
    $chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_-=+;:,.?";
    $password = substr( str_shuffle( $chars ), 0, $length );
    return $password;
}


function registeruser($id)
{
    $reg=Register::where('status', '=',1)->where('user_id','=', $id)->whereRaw('DATEDIFF(now(),created_at) < 10')->first();

    //dd($reg);
    return $reg;
}


function UserName($id)
{
    //dd($id);
    $uname=Register::where('user_id','=',$id)->first(['First_Name','Last_Name']);
    return $uname;
}




function UserDetail($id)
{
    //dd($id);
    $uname=Register::where('user_id','=',$id)->first();
    return $uname;
}


function LanguageName()
{
$uname=Language::where('code','=',\Session::get('language'))->first();

if($uname!='')
{
 return $uname->name;
}
else{
   return ''; 
}
   
}


function LanguageList()
{
    $uname=Language::where('status','=',1)->get();
    return $uname;
}


function MenuName($id)
{
    $menu=Menu::where('id','=', $id)->first();

    //dd($menu);
    return $menu->title;
}


function LessonName($id)
{


    $menu=Lesson::where('id','=', $id)->first();
    //dd($menu);
    if($menu)
    {
    return $menu->title;
    }
    else{
        return '';
    }

}




function activeUsers($from)
{
    return UserSession::where('started_at', '>=', $from)
        ->select(DB::raw('COUNT(DISTINCT COALESCE(user_id, session_id)) as total'))
        ->value('total');
}

function safeCacheRemember($key, $ttl, $callback)
{
    $store = cache()->getStore();

    if (method_exists($store, 'tags')) {
        return cache()->tags(['default'])->remember($key, $ttl, $callback);
    }

    return cache()->remember($key, $ttl, $callback);
}


function getIPinfo($ip)
{
    $token = env('IPINFO_TOKEN');

    $response = Http::get("https://ipinfo.io/{$ip}?token={$token}");

    if ($response->successful()) {
        return $response->json();
    }

    return null;
}