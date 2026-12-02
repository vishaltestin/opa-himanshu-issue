<?php

namespace App\Mail;

use App\Models\School;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SchoolRegisteredMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public School $school) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Welcome! Your School Registration Code',
        );
    }

    public function content(): Content
    {
        // We will pass the school data directly to a markdown view
        return new Content(
            markdown: 'emails.school_registered',
           with: [
            'schoolName' => $this->school->school_name,
            'uniqueCode' => $this->school->unique_code,
            'school_address' => $this->school->school_address,
            'city' => $this->school->city,
            'state' => $this->school->state,
            'pincode' => $this->school->pincode,
            'education_board' => $this->school->education_board,
            'affiliation_number' => $this->school->affiliation_number,
            'principal_name' => $this->school->principal_name,
            'principal_email' => $this->school->principal_email,
            'school_email' => $this->school->school_email,
            'school_contact_number' => $this->school->school_contact_number,
        ],
        );
    }
}