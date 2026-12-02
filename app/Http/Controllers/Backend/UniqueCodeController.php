<?php
namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Sentinel;
use App\UniqueCode;
use Illuminate\Support\Facades\Session;

class UniqueCodeController extends Controller
{
    public function listUniqueCode()
    {
        // withCount pulls the report of how many users registered with this code
        $list = UniqueCode::withCount('registrations')->get();
        return view('dashboard.unique-code', ['unique_codes' => $list]);
    }

    public function actionUniqueCode()
    {
        $list = UniqueCode::withCount('registrations')->get();
        return view('dashboard.unique-code', ['unique_codes' => $list]);
    }

    public function statusUniqueCode(Request $request)
    {
        if($request->action == "Active") {
            foreach ($request->chkid as $id) {
                $list = UniqueCode::find($id);
                $list->update(array('status' => '1'));
            }
            return redirect('admin-dashboard/unique-code')->with('success', 'Unique Code Status Updated Successfully');
        }

        if($request->action == "Inactive") {
            foreach ($request->chkid as $id) {
                $list = UniqueCode::find($id);
                $list->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/unique-code')->with('success', 'Unique Code Status Updated Successfully');
        }

        if($request->action == "Delete") {
            UniqueCode::whereIn('id', $request->chkid)->delete();
            return redirect('admin-dashboard/unique-code')->with('success', 'Unique Code Deleted Successfully');
        }
    }

    public function activate(Request $request, $id)
    {
        $list = UniqueCode::find($id);
        $list->update(array('status' => '1'));
        return redirect('admin-dashboard/unique-code')->with('success', 'Success! The Unique Code is activated successfully.');
    }

    public function deactivate(Request $request, $id)
    {
        $list = UniqueCode::find($id);
        $list->update(array('status' => '0'));
        return redirect('admin-dashboard/unique-code')->with('success', 'Success! The Unique Code is deactivated successfully.');
    }

    public function destroy(Request $request, $id)
    {
        $list = UniqueCode::findOrFail($id);
        $list->delete();
        return redirect('admin-dashboard/unique-code')->with('success', 'Success! Unique Code is deleted successfully.');
    }

    public function Add()
    {
        return view('dashboard.add-edit-unique-code');
    }

    public function AddUniqueCode(Request $request)
    {
        $validator = Validator::make($request->all(), [    
            'code' => 'required|string|max:255|unique:unique_codes',                       
            'status' => 'required',
        ]);

        if($validator->fails()) {
            return redirect('admin-dashboard/unique-code/add/new')
                ->withErrors($validator)
                ->withInput();
        }

        $input = $request->all();
        UniqueCode::create($input);

        return redirect('admin-dashboard/unique-code')->with('success', 'Unique Code Added Successfully');
    }

    public function viewEditUniqueCode(Request $request, $id)
    {
        $unique_code = UniqueCode::find($id);
        return view('dashboard.add-edit-unique-code', compact('unique_code'));
    }

    public function editUniqueCode(Request $request, $id)
    {
        $list = UniqueCode::find($id);

        $validator = Validator::make($request->all(), [
            'code' => 'required|string|max:255|unique:unique_codes,code,'.$id,                        
            'status' => 'required',
        ]);

        if($validator->fails()) {
            return redirect('admin-dashboard/unique-code/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }

        $input = $request->all();
        $list->update($input);

        return redirect('admin-dashboard/unique-code')->with('success', 'Unique Code Updated Successfully');
    }
}