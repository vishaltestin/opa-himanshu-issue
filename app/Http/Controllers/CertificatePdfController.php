<?php



namespace App\Http\Controllers;

use App\Content;
use App\Enroll;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Cartalyst\Sentinel\Laravel\Facades\Sentinel;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Http\Request;

class CertificatePdfController extends Controller

{

    public function download(Request $request, $courseId)

    {

    set_time_limit(120);

        // ✅ Sentinel session user

        $user = Sentinel::getUser();



        if (!$user) {

            abort(401, 'Unauthorized');
        }

        $customName = $request->query('name', $user->first_name);

        // ✅ Fetch certificate directly from DB (NO MODEL)

        $certificate = DB::table('certificates')

            ->where('course_id', $courseId)

            ->where('status', 1)

            ->first();



        if (!$certificate || empty($certificate->html)) {

            abort(404, 'Certificate not found');
        }


        $art = Content::where('id', '=', $courseId)->where('status', '=', 1)->first();
        $courseName = $art ? $art->title : 'Course';

        $enrollment = Enroll::where('user_id', $user->id)->where('course_id', $courseId)->first();

        // ✅ 5. Determine the Certificate Date
        if ($enrollment && $enrollment->created_at) {
            // Parse the enrollment date and format it
            $certificateDate = Carbon::parse($enrollment->created_at)->format('d M Y');
        } else {
            // Safe fallback just in case the enrollment is missing
            $certificateDate = now()->format('d M Y');
        }

        // ✅ Prepare HTML

        $html = $certificate->html;



        $html = str_replace('http://localhost:8000/', public_path() . '/', $html);

        $html = str_replace('{{STUDENT_NAME}}', strip_tags($customName), $html);

        // $html = str_replace('{{COURSE_NAME}}', $certificate->title, $html);

        $html = str_replace('{{DATE}}', $certificateDate, $html);



        // ✅ Wrap HTML

        $finalHtml = view('pdf.certificate-wrapper', [

            'html' => $html,

        ])->render();


        if ($courseId == 87) {
            $paperSize = [0, 0, 842, 610.5];
            $orientation = 'portrait';
        } else {
            // Keep your original custom portrait sizing for everything else
            $paperSize = [0, 0, 635, 810.5];
            $orientation = 'portrait';
        }

        // ✅ Generate PDF

        $pdf = Pdf::loadHTML($finalHtml)

            ->setPaper($paperSize, $orientation)

            ->setOptions([

                'isRemoteEnabled' => true,
                'isHtml5ParserEnabled' => true,

            ]);

        $safeFileName = Str::slug($courseName);

        // ✅ Download PDF

        return $pdf->download("{$user->first_name}-{$safeFileName}-certificate.pdf");
    }
}
