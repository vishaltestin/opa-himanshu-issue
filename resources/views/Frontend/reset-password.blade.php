<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Password | One Planet Academy</title>

    <style>
        /* Base & Reset */
        body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f9f9fc;
        }

        /* Layout Wrappers */
        .page-wrapper {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            box-sizing: border-box;
        }

        .container {
            width: 100%;
            max-width: 1140px;
            margin: 0 auto;
        }

        .row-center {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
        }

        .form-column {
            position: relative;
            width: 100%;
            max-width: 500px;
            padding-right: 15px;
            padding-left: 15px;
            margin: 0 auto;
            box-sizing: border-box;
        }

        /* Form Card Elements */
        .form-box {
            background-color: #fff;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border: 1px solid #e5e5e5;
        }

        .logo-container {
            text-align: center;
            margin-bottom: 20px;
        }

        .logo-container img {
            max-width: 150px;
            height: auto;
        }

        .form-heading {
            text-align: center;
            margin-top: 0;
            margin-bottom: 20px;
            color: #333;
            font-size: 24px;
            font-weight: 600;
        }

        /* Alerts & Errors */
        .alert-danger {
            color: #721c24;
            background-color: #f8d7da;
            border-color: #f5c6cb;
            padding: 12px 20px;
            margin-bottom: 20px;
            border: 1px solid transparent;
            border-radius: 4px;
        }

        .alert-danger ul {
            margin: 0;
            padding-left: 20px;
        }

        .error-text {
            display: block;
            margin-top: 5px;
            margin-bottom: 10px;
            color: #a94442;
            font-size: 13px;
        }

        /* Form Inputs & Labels */
        .form-group {
            margin-bottom: 15px;
            width: 100%;
        }

        .form-label {
            margin: 0 0 5px;
            font-weight: 500;
            font-size: 14px;
        }

        .required-asterisk {
            color: red;
            margin-left: 3px;
        }

        .form-control {
            display: block;
            width: 100%;
            height: 40px;
            padding: 6px 12px;
            font-size: 14px;
            line-height: 1.42857143;
            color: #555;
            background-color: #fff;
            border: 1px solid #ccc;
            border-radius: 4px;
            box-shadow: inset 0 1px 1px rgba(0, 0, 0, .075);
            box-sizing: border-box;
            transition: border-color ease-in-out .15s, box-shadow ease-in-out .15s;
        }

        .form-control:focus {
            border-color: #66afe9;
            outline: 0;
            box-shadow: inset 0 1px 1px rgba(0,0,0,.075), 0 0 8px rgba(102,175,233,.6);
        }

        /* Buttons */
        .btn-submit-wrapper {
            text-align: center;
            margin-top: 20px;
            margin-bottom: 15px;
        }

        .btn-primary {
            display: block;
            width: 100%;
            padding: 10px 16px;
            font-size: 18px;
            line-height: 1.3333333;
            border-radius: 6px;
            color: #fff;
            background-color: #88b540;
            border: none;
            cursor: pointer;
            font-weight: 400;
            text-align: center;
            white-space: nowrap;
            vertical-align: middle;
            touch-action: manipulation;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            transition: background-color 0.2s ease-in-out;
        }

        .btn-primary:hover {
            background-color: #6e9334;
        }

        /* =========================================
           Responsive Media Queries
           ========================================= */
        @media screen and (max-width: 600px) {
            .page-wrapper {
                padding: 10px; /* Reduces outer padding on small screens */
            }
            
            .form-box {
                padding: 20px 15px; /* Reduces inner card padding to save space */
            }

            .logo-container img {
                max-width: 120px; /* Slightly smaller logo for mobile */
            }

            .form-heading {
                font-size: 20px; /* Shrinks the heading text */
                margin-bottom: 15px;
            }

            .btn-primary {
                font-size: 16px; /* Adjusts button text size */
                padding: 12px 16px; /* Makes the button slightly taller for easier tapping */
            }
        }
    </style>

</head>
<body>

<!-- Page Content -->

<div class="page-wrapper">
    <div class="container">
        <div style="width: 100%;">
            <div class="row-center">
                <div class="form-column">
                    <div>
                        <div class="form-box">

                            <div class="logo-container">
                                <img src="https://academy.wwfindia.org/public/images/WWF_Logo.webp" alt="Company Logo">
                            </div>

                            <h2 class="form-heading">
                                Reset Password
                            </h2>

                            <form id="reset-password-form" method="POST" action="" role="form">

                                @if(count($errors)>0)
                                <div class="alert-danger">
                                    <ul>
                                        @foreach($errors->all() as $error)
                                        <li>{{$error}}</li>
                                        @endforeach
                                    </ul>
                                </div>
                                @endif

                                {{ csrf_field() }}

                                <div style="width: 100%;">

                                    <div class="form-group">
                                        <p class="form-label">
                                            Password<span class="required-asterisk">*</span>
                                        </p>
                                        <input id="password" autocomplete="off" type="password" name="password" required class="form-control">

                                        @if ($errors->has('password'))
                                        <span class="error-text">
                                            <strong>{{ $errors->first('password') }}</strong>
                                        </span>
                                        @endif
                                    </div>

                                    <div class="form-group">
                                        <p class="form-label">
                                            Password Confirm<span class="required-asterisk">*</span>
                                        </p>
                                        <input id="password-confirm" autocomplete="off" type="password" name="password_confirmation" required class="form-control">

                                        @if ($errors->has('password-confirm'))
                                        <span class="error-text">
                                            <strong>{{ $errors->first('password-confirm') }}</strong>
                                        </span>
                                        @endif
                                    </div>

                                    <div class="btn-submit-wrapper">
                                        <button type="submit" class="btn-primary">
                                            Update Password
                                        </button>
                                    </div>

                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>



<script src="https://www.google.com/recaptcha/api.js?render={{ config('services.recaptcha.sitekey') }}" nonce="{{ csp_nonce() }}"></script>

<script nonce="{{ csp_nonce() }}">
    // 2. Define the native Web Crypto function for Vanilla JS
    async function encryptPayload(plainText, rawPublicKey) {
        try {
            // Strip out headers and newlines so the scanner sees nothing
            const b64 = rawPublicKey
                .replace(/-----.*?-----/g, '') 
                .replace(/\s/g, '');           

            // Convert Base64 to binary buffer
            const binaryDerString = window.atob(b64);
            const binaryDer = new Uint8Array(binaryDerString.length);
            for (let i = 0; i < binaryDerString.length; i++) {
                binaryDer[i] = binaryDerString.charCodeAt(i);
            }

            // Import key into native crypto engine
            const publicKey = await window.crypto.subtle.importKey(
                "spki",
                binaryDer.buffer,
                { name: "RSA-OAEP", hash: "SHA-1" }, // Using SHA-1 so it matches PHP's default expectation
                true,
                ["encrypt"]
            );

            // Encrypt and return Base64
            const encoded = new TextEncoder().encode(plainText);
            const encryptedBuffer = await window.crypto.subtle.encrypt(
                { name: "RSA-OAEP" },
                publicKey,
                encoded
            );

            const encryptedBytes = new Uint8Array(encryptedBuffer);
            return window.btoa(String.fromCharCode(...encryptedBytes));

        } catch (error) {
            console.error("Encryption failed", error);
            throw new Error("Failed to secure payload");
        }
    }

    document.addEventListener('DOMContentLoaded', function() {
        
        // Safely inject Laravel environment variables
        const rawPublicKey = {!! json_encode(config('services.rsa.public_key', '')) !!};
        const siteKey = {!! json_encode(config('services.recaptcha.sitekey', '')) !!};

        const form = document.getElementById('reset-password-form');
        
        const recaptchaInput = document.createElement('input');
        recaptchaInput.type = 'hidden';
        recaptchaInput.name = 'g-recaptcha-response';
        recaptchaInput.id = 'g-recaptcha-response';
        form.appendChild(recaptchaInput);

        form.addEventListener('submit', function(e) {
            e.preventDefault(); 

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Processing...';
            submitBtn.disabled = true;

            grecaptcha.ready(function() {
                
                // Note the 'async' keyword added before function(token)
                grecaptcha.execute(siteKey, {action: 'reset_password'}).then(async function(token) {
                    
                    try {
                        document.getElementById('g-recaptcha-response').value = token;

                        const passField = document.getElementById('password');
                        const confField = document.getElementById('password-confirm');

                        const plainPass = passField.value;
                        const plainConf = confField.value;

                        // 3. Await the native encryption
                        passField.value = await encryptPayload(plainPass, rawPublicKey);
                        confField.value = await encryptPayload(plainConf, rawPublicKey);

                        // Submit safely
                        form.submit();
                    } catch (cryptoError) {
                        console.error("Encryption Error:", cryptoError);
                        alert("Security encryption failed. Please try again.");
                        submitBtn.innerText = originalBtnText;
                        submitBtn.disabled = false;
                    }
                    
                }).catch(function(error) {
                    console.error("reCAPTCHA Error:", error);
                    alert("Security check failed. Please check your internet connection and try again.");
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                });
            });
        });
    });
</script>

</body>
</html>