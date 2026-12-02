<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Mail;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Sentinel;
use App\User;
use Excel;
use App\Subscribe;
use App\SubscribeExport;
class SubscribeController extends Controller
{


    public function viewSubscribe()
    {
        $subscribelist = Subscribe::orderBy("created_at",'DESC')->get();
        return 	view('dashboard.subscribe',['subscribe'=>$subscribelist]);
    }


    public function listSubscribeAjax(Request $request)
    {


        $columns = array(
            0 =>'name',
            1 =>'email',
            2 =>'mobile',
            3 =>'created_at'

        );


        $totalData = Subscribe::count();
        $totalFiltered = $totalData;
        $limit = $request->input('length');
        $start = $request->input('start');
        $order = $columns[$request->input('order.0.column')];
        $dir = $request->input('order.0.dir');


        if(empty($request->input('search.value')))
        {
            $posts = Subscribe::offset($start)->limit($limit)->orderBy($order,$dir)->get();

        }
        else
        {
            $search = $request->input('search.value');


            $posts =  Subscribe::select("subscribes.*")
                ->where('subscribes.id','LIKE',"%{$search}%")
                ->orWhere('subscribes.name', 'LIKE',"%{$search}%")
                ->orWhere('subscribes.email', 'LIKE',"%{$search}%")
                ->orWhere('subscribes.mobile', 'LIKE',"%{$search}%")
                ->orWhere('subscribes.created_at', 'LIKE',"%{$search}%")
                ->offset($start)
                ->limit($limit)
                ->orderBy($order,$dir)
                ->get();

            $totalFiltered_tot = Subscribe::select("subscribes.*")
                ->where('subscribes.id','LIKE',"%{$search}%")
                ->orWhere('subscribes.name', 'LIKE',"%{$search}%")
                ->orWhere('subscribes.email', 'LIKE',"%{$search}%")
                ->orWhere('subscribes.mobile', 'LIKE',"%{$search}%")
                ->orWhere('subscribes.created_at', 'LIKE',"%{$search}%")
                ->get();
            $totalFiltered=count($totalFiltered_tot);
        }



        $data = array();
           $i=1;
            foreach ($posts as $post) {




                $nestedData['name'] = $post->name;
                $nestedData['email'] =$post->email;
                $nestedData['mobile'] =$post->mobile;
                $nestedData['created_at']=date('Y-m-d h:m:s',strtotime($post->created_at));


                $data[] = $nestedData;
                $i++;
            }

        $json_data = array(
            "draw"            => $request->input('draw'),
            "recordsTotal"    => $totalData,
            "recordsFiltered" => $totalFiltered,
            "data"            => $data
        );

        echo json_encode($json_data);
    }



    public function ExportToExcel(Request $request)
    {
        $s=$request->start_date;
        $e=$request->end_date;

        return Excel::download(new SubscribeExport($s,$e), 'Subscribe_Export.xlsx');
    }


}