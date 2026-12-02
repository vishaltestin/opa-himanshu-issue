@component('mail::message')
# 🎉 Welcome to Our Platform!

Dear {{ $schoolName }},

We’re excited to inform you that your school has been successfully registered with us.

---

## 🏫 School Details

- **School Name:** {{ $schoolName }}
- **Address:** {{ $school_address ?? 'N/A' }}
- **City:** {{ $city ?? 'N/A' }}
- **State:** {{ $state ?? 'N/A' }}
- **Pincode:** {{ $pincode ?? 'N/A' }}
- **Education Board:** {{ $education_board ?? 'N/A' }}
- **Affiliation Number:** {{ $affiliation_number ?? 'N/A' }}

---

## 👤 Principal Details

- **Name:** {{ $principal_name ?? 'N/A' }}
- **Email:** {{ $principal_email ?? 'N/A' }}

---

## 📞 Contact Information

- **School Email:** {{ $school_email ?? 'N/A' }}
- **Contact Number:** {{ $school_contact_number ?? 'N/A' }}

---

## 🔐 Your Unique Registration Code

@component('mail::panel')
{{ $uniqueCode }}
@endcomponent

Please keep this code safe. You may need it for future logins or verification.

---

@component('mail::button', ['url' => config('app.url')])
Visit Dashboard
@endcomponent

If you have any questions, feel free to contact our support team.

Thanks,  
**{{ config('app.name') }} Team**
@endcomponent