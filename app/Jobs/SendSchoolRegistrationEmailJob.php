<?php

namespace App\Jobs;

use App\Mail\SchoolRegisteredMail;
use App\Models\School;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

class SendSchoolRegistrationEmailJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(public School $school) {}

    public function handle(): void
    {
        // Sends the email to both the school email and principal email
        Mail::to($this->school->school_email)
            ->cc($this->school->principal_email)
            ->send(new SchoolRegisteredMail($this->school));
    }
}