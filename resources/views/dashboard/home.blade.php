@extends('dashboard/layouts.master')
@section('content')
<div class="">


    <!-- Main content -->
    <section class="content">
        <!-- Small boxes (Stat box) -->

        <!-- /.row -->

        <div class="dashboard-container">
            <!-- Header -->
            <div class="dashboard-header">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Welcome back! Here's your analytics overview.</p>
                </div>

                <div class="d-flex" style="align-items: start;">
                    <form action="" method="post" enctype="multipart/form-data" name="searchFltr" class="searchFltr">
                        {{ csrf_field() }}
                        <div class="filter-row">
                            <input type="date" name="start_date" id="start_date" value="{{ request('start_date') }}"
                                required placeholder="From Date">
                            <input type="date" name="end_date" id="end_date" value="{{ request('end_date') }}" required
                                placeholder="To Date">

                            <button type="submit">
                                <div class="excel-download-icon">
                                    <svg width="512" height="512" x="0" y="0" viewBox="0 0 24 24"
                                        style="enable-background:new 0 0 512 512" xml:space="preserve"
                                        class="h-100 w-100 object-fit-contain">
                                        <g>
                                            <path
                                                d="M18 13H6c-.6 0-1-.4-1-1s.4-1 1-1h12c.6 0 1 .4 1 1s-.4 1-1 1zM15 19H9c-.6 0-1-.4-1-1s.4-1 1-1h6c.6 0 1 .4 1 1s-.4 1-1 1zM21 7H3c-.6 0-1-.4-1-1s.4-1 1-1h18c.6 0 1 .4 1 1s-.4 1-1 1z"
                                                fill="#ffffff" opacity="1" data-original="#ffffff" class=""></path>
                                        </g>
                                    </svg>
                                </div>
                                Submit
                            </button>
                            <button type="button" class="secondary"
                                onclick="window.location.href='{{ url()->current() }}'">
                                <div class="excel-download-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                        class="h-100 w-100 object-fit-contain">
                                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                                        <path d="M3 3v5h5"></path>
                                    </svg>
                                </div>
                                Reset
                            </button>
                        </div>
                    </form>
                    <div class="filter-row">
                        <button type="button" class="secondary" id="btnDownloadPdf" onclick="generatePDF()">
                            Download PDF
                        </button>
                    </div>
                </div>
            </div>

            <div class="pdf-container">
                <!-- Analytics Overview -->
                <div class="row mb-4 dc-flex">
                    <div class="col-lg-12">
                        <div class="section-title mb-0">
                            Analytics
                        </div>
                        <div class="row g-4">
                            <div class="col-xl-4 col-sm-3 col-12 d-flex">
                                <div class="card stat-card flex-fill">
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="mt-3">
                                                <h4 class="mb-1 analytic-title">{{$user}}</h4>
                                                <p class="flex-align-center">
                                                    Total Registration
                                                    <span class="ms-2 text-muted" style="cursor: help;"
                                                        data-toggle="tooltip" data-placement="right"
                                                        title="Total number of users registered on the platform. This includes all user roles such as students, teachers, and parents.">
                                                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none"
                                                            stroke="currentColor" stroke-width="2"
                                                            stroke-linecap="round" stroke-linejoin="round">

                                                            <circle cx="10" cy="10" r="8"></circle>

                                                            <!-- vertical line -->
                                                            <line x1="10" y1="9" x2="10" y2="13"></line>

                                                            <!-- top dot -->
                                                            <line x1="10" y1="6" x2="10.01" y2="6"></line>
                                                        </svg>
                                                    </span>
                                                </p>
                                            </div>
                                            <div class="stat-icon cyan">
                                                <svg width="512" height="512" x="0" y="0" viewBox="0 0 512 512"
                                                    style="enable-background:new 0 0 512 512" xml:space="preserve"
                                                    class="">
                                                    <g>
                                                        <path
                                                            d="M437 268.152h-50.118c-6.821 0-13.425.932-19.71 2.646-12.398-24.372-37.71-41.118-66.877-41.118h-88.59c-29.167 0-54.479 16.746-66.877 41.118a74.798 74.798 0 0 0-19.71-2.646H75c-41.355 0-75 33.645-75 75v80.118c0 24.813 20.187 45 45 45h422c24.813 0 45-20.187 45-45v-80.118c0-41.355-33.645-75-75-75zm-300.295 36.53v133.589H45c-8.271 0-15-6.729-15-15v-80.118c0-24.813 20.187-45 45-45h50.118c4.072 0 8.015.553 11.769 1.572a75.372 75.372 0 0 0-.182 4.957zm208.59 133.589h-178.59v-133.59c0-24.813 20.187-45 45-45h88.59c24.813 0 45 20.187 45 45v133.59zm136.705-15c0 8.271-6.729 15-15 15h-91.705v-133.59a75.32 75.32 0 0 0-.182-4.957 44.899 44.899 0 0 1 11.769-1.572H437c24.813 0 45 20.187 45 45v80.119z"
                                                            opacity="1" data-original="#ed7c3a" class=""></path>
                                                        <path
                                                            d="M100.06 126.504c-36.749 0-66.646 29.897-66.646 66.646-.001 36.749 29.897 66.646 66.646 66.646 36.748 0 66.646-29.897 66.646-66.646s-29.897-66.646-66.646-66.646zm-.001 103.292c-20.207 0-36.646-16.439-36.646-36.646s16.439-36.646 36.646-36.646 36.646 16.439 36.646 36.646-16.439 36.646-36.646 36.646zM256 43.729c-49.096 0-89.038 39.942-89.038 89.038s39.942 89.038 89.038 89.038 89.038-39.942 89.038-89.038c0-49.095-39.942-89.038-89.038-89.038zm0 148.076c-32.554 0-59.038-26.484-59.038-59.038 0-32.553 26.484-59.038 59.038-59.038s59.038 26.484 59.038 59.038c0 32.554-26.484 59.038-59.038 59.038zM411.94 126.504c-36.748 0-66.646 29.897-66.646 66.646.001 36.749 29.898 66.646 66.646 66.646 36.749 0 66.646-29.897 66.646-66.646s-29.897-66.646-66.646-66.646zm0 103.292c-20.206 0-36.646-16.439-36.646-36.646.001-20.207 16.44-36.646 36.646-36.646 20.207 0 36.646 16.439 36.646 36.646s-16.439 36.646-36.646 36.646z"
                                                            opacity="1" data-original="#ed7c3a" class=""></path>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-4 col-sm-3 col-12 d-flex">
                                <div class="card stat-card flex-fill">
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="mt-3">
                                                <h4 class="mb-1 analytic-title">{{$UserCounts['student'] ?? 0}}</h4>
                                                <p class="flex-align-center">
                                                    Students
                                                    <span class="ms-2 text-muted" style="cursor: help;"
                                                        data-toggle="tooltip"
                                                        title="Total number of users with the 'student' role registered on the platform.">
                                                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none"
                                                            stroke="currentColor" stroke-width="2"
                                                            stroke-linecap="round" stroke-linejoin="round">

                                                            <circle cx="10" cy="10" r="8"></circle>

                                                            <!-- vertical line -->
                                                            <line x1="10" y1="9" x2="10" y2="13"></line>

                                                            <!-- top dot -->
                                                            <line x1="10" y1="6" x2="10.01" y2="6"></line>
                                                        </svg>
                                                    </span>

                                                </p>
                                            </div>
                                            <div class="stat-icon teal">
                                                <svg width="512" height="512" x="0" y="0" viewBox="0 0 32 32"
                                                    style="enable-background:new 0 0 512 512" xml:space="preserve"
                                                    class="">
                                                    <g>
                                                        <path
                                                            d="M29.299 22.706v-8.305l.237-.138c.503-.292.803-.813.803-1.394s-.3-1.103-.803-1.395L17.379 4.412a3.306 3.306 0 0 0-3.319 0L1.902 11.475c-.502.292-.802.813-.802 1.394s.3 1.102.802 1.395l3.686 2.142v4.979a3.25 3.25 0 0 0 1.622 2.808l5.074 2.925c1.059.61 2.247.916 3.435.916s2.375-.305 3.435-.916l5.073-2.925a3.248 3.248 0 0 0 1.623-2.808v-4.98l1.649-.958v7.259a1.601 1.601 0 1 0 1.8 0zm-5.248-1.322h-.001c0 .514-.275.992-.721 1.248l-5.073 2.925a5.097 5.097 0 0 1-5.072 0L8.11 22.632a1.443 1.443 0 0 1-.721-1.248v-3.933l6.671 3.876a3.308 3.308 0 0 0 3.32 0l6.671-3.876zm-7.576-1.613a1.506 1.506 0 0 1-1.511 0L3.085 12.869l11.878-6.902a1.506 1.506 0 0 1 1.511 0l11.879 6.901z"
                                                            opacity="1" data-original="#7b4bd9" class="">
                                                        </path>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-4 col-sm-3 col-12 d-flex">
                                <div class="card stat-card flex-fill">
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="mt-3">
                                                <h4 class="mb-1 analytic-title">{{$UserCounts['teacher'] ?? 0}}</h4>
                                                <p class="flex-align-center">
                                                    Teachers
                                                    <span class="ms-2 text-muted" style="cursor: help;"
                                                        data-toggle="tooltip"
                                                        title="Total number of users with the 'teacher' role registered on the platform.">
                                                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none"
                                                            stroke="currentColor" stroke-width="2"
                                                            stroke-linecap="round" stroke-linejoin="round">

                                                            <circle cx="10" cy="10" r="8"></circle>

                                                            <!-- vertical line -->
                                                            <line x1="10" y1="9" x2="10" y2="13"></line>

                                                            <!-- top dot -->
                                                            <line x1="10" y1="6" x2="10.01" y2="6"></line>
                                                        </svg>
                                                    </span>

                                                </p>
                                            </div>
                                            <div class="stat-icon orange">
                                                <svg width="512" height="512" x="0" y="0" viewBox="0 0 24 24"
                                                    style="enable-background:new 0 0 512 512" xml:space="preserve"
                                                    class="">
                                                    <g>
                                                        <g fill-rule="evenodd" clip-rule="evenodd">
                                                            <path
                                                                d="M13.268 14.3a.75.75 0 0 1 .433.968c-.639 1.672-1.611 2.594-2.791 3.056-1.092.426-2.302.426-3.345.426H7.5c-1.12 0-2.06.01-2.864.324-.739.288-1.428.866-1.935 2.194a.75.75 0 1 1-1.401-.536c.638-1.672 1.61-2.594 2.79-3.056 1.093-.426 2.303-.426 3.345-.426H7.5c1.12 0 2.06-.01 2.864-.324.74-.288 1.429-.866 1.936-2.194a.75.75 0 0 1 .968-.433zM12.948 2.25h4.107c1.133 0 2.059 0 2.79.098.764.103 1.426.325 1.955.854.528.529.75 1.19.853 1.955.098.73.098 1.656.098 2.79v2.107c0 1.133 0 2.058-.098 2.79-.102.763-.325 1.425-.853 1.954s-1.191.751-1.955.854c-.731.098-1.657.098-2.79.098H15.5a.75.75 0 0 1 0-1.5h1.501c1.2 0 2.025-.002 2.644-.085.597-.08.89-.224 1.094-.428.204-.203.347-.496.428-1.094.083-.619.085-1.443.085-2.643V8c0-1.2-.002-2.024-.085-2.643-.08-.598-.224-.89-.428-1.094-.204-.204-.497-.348-1.094-.428-.62-.083-1.444-.085-2.643-.085h-4c-1.2 0-2.025.002-2.644.085-.597.08-.89.224-1.094.428-.174.174-.302.411-.386.84-.088.45-.117 1.047-.124 1.903a.75.75 0 1 1-1.5-.012c.007-.851.034-1.577.152-2.18.122-.623.351-1.166.797-1.612.53-.529 1.191-.751 1.955-.854.731-.098 1.657-.098 2.79-.098z"
                                                                opacity="1" data-original="#1ec94b" class=""></path>
                                                            <path
                                                                d="M7.5 10.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5zM4.25 12.5a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0zM11.25 7a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1-.75-.75zm3 4a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1-.75-.75z"
                                                                opacity="1" data-original="#1ec94b" class=""></path>
                                                        </g>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-4 col-sm-3 col-12 d-flex">
                                <div class="card stat-card flex-fill">
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="mt-3">
                                                <h4 class="mb-1 analytic-title">{{$UserCounts['citizen'] ?? 0}}</h4>
                                                <p class="flex-align-center">
                                                    Parents
                                                    <span class="ms-2 text-muted" style="cursor: help;"
                                                        data-toggle="tooltip" data-placement="left"
                                                        title="Total number of users with the 'citizen/parent' role registered on the platform.">
                                                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none"
                                                            stroke="currentColor" stroke-width="2"
                                                            stroke-linecap="round" stroke-linejoin="round">

                                                            <circle cx="10" cy="10" r="8"></circle>

                                                            <!-- vertical line -->
                                                            <line x1="10" y1="9" x2="10" y2="13"></line>

                                                            <!-- top dot -->
                                                            <line x1="10" y1="6" x2="10.01" y2="6"></line>
                                                        </svg>

                                                </p>
                                            </div>
                                            <div class="stat-icon indigo">
                                                <svg width="512" height="512" x="0" y="0" viewBox="0 0 100 100"
                                                    style="enable-background:new 0 0 512 512" xml:space="preserve"
                                                    class="">
                                                    <g>
                                                        <path
                                                            d="M37.65 40.74c10.23 0 18.52-8.29 18.52-18.52S47.88 3.7 37.65 3.7s-18.52 8.29-18.52 18.52 8.3 18.52 18.52 18.52zm0-30.87C44.47 9.87 50 15.4 50 22.22s-5.53 12.35-12.35 12.35S25.3 29.04 25.3 22.22c.01-6.82 5.54-12.34 12.35-12.35zm37.04 49.39c6.82 0 12.35-5.53 12.35-12.35s-5.53-12.35-12.35-12.35-12.35 5.53-12.35 12.35 5.53 12.35 12.35 12.35zm0-18.52c3.41 0 6.17 2.76 6.17 6.17s-2.76 6.17-6.17 6.17-6.17-2.76-6.17-6.17c0-3.4 2.77-6.17 6.17-6.17zm12.35 24.69H62.35C55.53 65.43 50 70.96 50 77.78v6.17c.01 2.17.6 4.3 1.71 6.17H12.96c-3.41 0-6.17-2.77-6.17-6.17V65.43c.01-6.82 5.53-12.34 12.35-12.35h37.04v-6.17H19.13C8.9 46.91.61 55.2.61 65.43v18.52c0 6.82 5.53 12.35 12.35 12.35h74.08c6.82 0 12.35-5.53 12.35-12.35v-6.17c0-6.82-5.53-12.35-12.35-12.35zm6.17 18.52c0 3.41-2.77 6.17-6.17 6.17H62.35c-3.41 0-6.17-2.77-6.17-6.17v-6.17c0-3.41 2.77-6.17 6.17-6.17h24.69c3.41 0 6.17 2.77 6.17 6.17z"
                                                            opacity="1" data-original="#4653ef" class="">
                                                        </path>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-4 col-sm-3 col-12 d-flex">
                                <div class="card stat-card flex-fill">
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="mt-3">
                                                <h4 class="mb-1 analytic-title">{{$visitors}}</h4>
                                                <p class="flex-align-center">
                                                    Total Visitors
                                                    <span class="ms-2 text-muted" style="cursor: help;"
                                                        data-toggle="tooltip" data-placement="right"
                                                        title="Represents the total number of users who visited the website.">
                                                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none"
                                                            stroke="currentColor" stroke-width="2"
                                                            stroke-linecap="round" stroke-linejoin="round">

                                                            <circle cx="10" cy="10" r="8"></circle>

                                                            <!-- vertical line -->
                                                            <line x1="10" y1="9" x2="10" y2="13"></line>

                                                            <!-- top dot -->
                                                            <line x1="10" y1="6" x2="10.01" y2="6"></line>
                                                        </svg>
                                                    </span>

                                                </p>
                                            </div>
                                            <div class="stat-icon cyan">
                                                <svg width="512" height="512" x="0" y="0" viewBox="0 0 512 512"
                                                    style="enable-background:new 0 0 512 512" xml:space="preserve"
                                                    class="">
                                                    <g>
                                                        <path
                                                            d="M437 268.152h-50.118c-6.821 0-13.425.932-19.71 2.646-12.398-24.372-37.71-41.118-66.877-41.118h-88.59c-29.167 0-54.479 16.746-66.877 41.118a74.798 74.798 0 0 0-19.71-2.646H75c-41.355 0-75 33.645-75 75v80.118c0 24.813 20.187 45 45 45h422c24.813 0 45-20.187 45-45v-80.118c0-41.355-33.645-75-75-75zm-300.295 36.53v133.589H45c-8.271 0-15-6.729-15-15v-80.118c0-24.813 20.187-45 45-45h50.118c4.072 0 8.015.553 11.769 1.572a75.372 75.372 0 0 0-.182 4.957zm208.59 133.589h-178.59v-133.59c0-24.813 20.187-45 45-45h88.59c24.813 0 45 20.187 45 45v133.59zm136.705-15c0 8.271-6.729 15-15 15h-91.705v-133.59a75.32 75.32 0 0 0-.182-4.957 44.899 44.899 0 0 1 11.769-1.572H437c24.813 0 45 20.187 45 45v80.119z"
                                                            opacity="1" data-original="#ed7c3a" class=""></path>
                                                        <path
                                                            d="M100.06 126.504c-36.749 0-66.646 29.897-66.646 66.646-.001 36.749 29.897 66.646 66.646 66.646 36.748 0 66.646-29.897 66.646-66.646s-29.897-66.646-66.646-66.646zm-.001 103.292c-20.207 0-36.646-16.439-36.646-36.646s16.439-36.646 36.646-36.646 36.646 16.439 36.646 36.646-16.439 36.646-36.646 36.646zM256 43.729c-49.096 0-89.038 39.942-89.038 89.038s39.942 89.038 89.038 89.038 89.038-39.942 89.038-89.038c0-49.095-39.942-89.038-89.038-89.038zm0 148.076c-32.554 0-59.038-26.484-59.038-59.038 0-32.553 26.484-59.038 59.038-59.038s59.038 26.484 59.038 59.038c0 32.554-26.484 59.038-59.038 59.038zM411.94 126.504c-36.748 0-66.646 29.897-66.646 66.646.001 36.749 29.898 66.646 66.646 66.646 36.749 0 66.646-29.897 66.646-66.646s-29.897-66.646-66.646-66.646zm0 103.292c-20.206 0-36.646-16.439-36.646-36.646.001-20.207 16.44-36.646 36.646-36.646 20.207 0 36.646 16.439 36.646 36.646s-16.439 36.646-36.646 36.646z"
                                                            opacity="1" data-original="#ed7c3a" class=""></path>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-4 col-sm-3 col-12 d-flex">
                                <div class="card stat-card flex-fill">
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="mt-3">
                                                <h4 class="mb-1 analytic-title">{{$users}}</h4>
                                                <p class="flex-align-center">
                                                    Logged-in Users Count
                                                    <span class="ms-2 text-muted" style="cursor: help;"
                                                        data-toggle="tooltip"
                                                        title="Represents the number of users currently logged into the website. This count is based on active sessions.">
                                                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none"
                                                            stroke="currentColor" stroke-width="2"
                                                            stroke-linecap="round" stroke-linejoin="round">

                                                            <circle cx="10" cy="10" r="8"></circle>

                                                            <!-- vertical line -->
                                                            <line x1="10" y1="9" x2="10" y2="13"></line>

                                                            <!-- top dot -->
                                                            <line x1="10" y1="6" x2="10.01" y2="6"></line>
                                                        </svg>
                                                    </span>

                                                </p>
                                            </div>
                                            <div class="stat-icon teal">
                                                <svg width="512" height="512" x="0" y="0" viewBox="0 0 32 32"
                                                    style="enable-background:new 0 0 512 512" xml:space="preserve"
                                                    class="">
                                                    <g>
                                                        <path
                                                            d="M29.299 22.706v-8.305l.237-.138c.503-.292.803-.813.803-1.394s-.3-1.103-.803-1.395L17.379 4.412a3.306 3.306 0 0 0-3.319 0L1.902 11.475c-.502.292-.802.813-.802 1.394s.3 1.102.802 1.395l3.686 2.142v4.979a3.25 3.25 0 0 0 1.622 2.808l5.074 2.925c1.059.61 2.247.916 3.435.916s2.375-.305 3.435-.916l5.073-2.925a3.248 3.248 0 0 0 1.623-2.808v-4.98l1.649-.958v7.259a1.601 1.601 0 1 0 1.8 0zm-5.248-1.322h-.001c0 .514-.275.992-.721 1.248l-5.073 2.925a5.097 5.097 0 0 1-5.072 0L8.11 22.632a1.443 1.443 0 0 1-.721-1.248v-3.933l6.671 3.876a3.308 3.308 0 0 0 3.32 0l6.671-3.876zm-7.576-1.613a1.506 1.506 0 0 1-1.511 0L3.085 12.869l11.878-6.902a1.506 1.506 0 0 1 1.511 0l11.879 6.901z"
                                                            opacity="1" data-original="#7b4bd9" class="">
                                                        </path>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-4 col-sm-3 col-12 d-flex">
                                <div class="card stat-card flex-fill">
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="mt-3">
                                                <h4 class="mb-1 analytic-title">{{$pageViews}}</h4>
                                                <p class="flex-align-center">
                                                    Page View Counts
                                                    <span class="ms-2 text-muted" style="cursor: help;"
                                                        data-toggle="tooltip"
                                                        title="Represents the total number of page views on the website. This count includes all page loads or visits, regardless of user sessions or unique visitors.">
                                                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none"
                                                            stroke="currentColor" stroke-width="2"
                                                            stroke-linecap="round" stroke-linejoin="round">

                                                            <circle cx="10" cy="10" r="8"></circle>

                                                            <!-- vertical line -->
                                                            <line x1="10" y1="9" x2="10" y2="13"></line>

                                                            <!-- top dot -->
                                                            <line x1="10" y1="6" x2="10.01" y2="6"></line>
                                                        </svg>
                                                    </span>

                                                </p>
                                            </div>
                                            <div class="stat-icon orange">
                                                <svg width="512" height="512" x="0" y="0" viewBox="0 0 24 24"
                                                    style="enable-background:new 0 0 512 512" xml:space="preserve"
                                                    class="">
                                                    <g>
                                                        <g fill-rule="evenodd" clip-rule="evenodd">
                                                            <path
                                                                d="M13.268 14.3a.75.75 0 0 1 .433.968c-.639 1.672-1.611 2.594-2.791 3.056-1.092.426-2.302.426-3.345.426H7.5c-1.12 0-2.06.01-2.864.324-.739.288-1.428.866-1.935 2.194a.75.75 0 1 1-1.401-.536c.638-1.672 1.61-2.594 2.79-3.056 1.093-.426 2.303-.426 3.345-.426H7.5c1.12 0 2.06-.01 2.864-.324.74-.288 1.429-.866 1.936-2.194a.75.75 0 0 1 .968-.433zM12.948 2.25h4.107c1.133 0 2.059 0 2.79.098.764.103 1.426.325 1.955.854.528.529.75 1.19.853 1.955.098.73.098 1.656.098 2.79v2.107c0 1.133 0 2.058-.098 2.79-.102.763-.325 1.425-.853 1.954s-1.191.751-1.955.854c-.731.098-1.657.098-2.79.098H15.5a.75.75 0 0 1 0-1.5h1.501c1.2 0 2.025-.002 2.644-.085.597-.08.89-.224 1.094-.428.204-.203.347-.496.428-1.094.083-.619.085-1.443.085-2.643V8c0-1.2-.002-2.024-.085-2.643-.08-.598-.224-.89-.428-1.094-.204-.204-.497-.348-1.094-.428-.62-.083-1.444-.085-2.643-.085h-4c-1.2 0-2.025.002-2.644.085-.597.08-.89.224-1.094.428-.174.174-.302.411-.386.84-.088.45-.117 1.047-.124 1.903a.75.75 0 1 1-1.5-.012c.007-.851.034-1.577.152-2.18.122-.623.351-1.166.797-1.612.53-.529 1.191-.751 1.955-.854.731-.098 1.657-.098 2.79-.098z"
                                                                opacity="1" data-original="#1ec94b" class=""></path>
                                                            <path
                                                                d="M7.5 10.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5zM4.25 12.5a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0zM11.25 7a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1-.75-.75zm3 4a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1-.75-.75z"
                                                                opacity="1" data-original="#1ec94b" class=""></path>
                                                        </g>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-4 col-sm-3 col-12 d-flex">
                                <div class="card stat-card flex-fill">
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="mt-3">
                                                <h4 class="mb-1 analytic-title">{{$active_session}}</h4>
                                                <p class="flex-align-center">
                                                    Active Sessions
                                                    <span class="ms-2 text-muted" style="cursor: help;"
                                                        data-toggle="tooltip" data-placement="left"
                                                        title="Represents the number of active user sessions on the website. This count indicates how many users are currently engaged with the site, regardless of whether they are logged in or not.">
                                                        <svg width="14" height="14" viewBox="0 0 20 20" fill="none"
                                                            stroke="currentColor" stroke-width="2"
                                                            stroke-linecap="round" stroke-linejoin="round">

                                                            <circle cx="10" cy="10" r="8"></circle>

                                                            <!-- vertical line -->
                                                            <line x1="10" y1="9" x2="10" y2="13"></line>

                                                            <!-- top dot -->
                                                            <line x1="10" y1="6" x2="10.01" y2="6"></line>
                                                        </svg>
                                                    </span>

                                                </p>
                                            </div>
                                            <div class="stat-icon indigo">
                                                <svg width="512" height="512" x="0" y="0" viewBox="0 0 100 100"
                                                    style="enable-background:new 0 0 512 512" xml:space="preserve"
                                                    class="">
                                                    <g>
                                                        <path
                                                            d="M37.65 40.74c10.23 0 18.52-8.29 18.52-18.52S47.88 3.7 37.65 3.7s-18.52 8.29-18.52 18.52 8.3 18.52 18.52 18.52zm0-30.87C44.47 9.87 50 15.4 50 22.22s-5.53 12.35-12.35 12.35S25.3 29.04 25.3 22.22c.01-6.82 5.54-12.34 12.35-12.35zm37.04 49.39c6.82 0 12.35-5.53 12.35-12.35s-5.53-12.35-12.35-12.35-12.35 5.53-12.35 12.35 5.53 12.35 12.35 12.35zm0-18.52c3.41 0 6.17 2.76 6.17 6.17s-2.76 6.17-6.17 6.17-6.17-2.76-6.17-6.17c0-3.4 2.77-6.17 6.17-6.17zm12.35 24.69H62.35C55.53 65.43 50 70.96 50 77.78v6.17c.01 2.17.6 4.3 1.71 6.17H12.96c-3.41 0-6.17-2.77-6.17-6.17V65.43c.01-6.82 5.53-12.34 12.35-12.35h37.04v-6.17H19.13C8.9 46.91.61 55.2.61 65.43v18.52c0 6.82 5.53 12.35 12.35 12.35h74.08c6.82 0 12.35-5.53 12.35-12.35v-6.17c0-6.82-5.53-12.35-12.35-12.35zm6.17 18.52c0 3.41-2.77 6.17-6.17 6.17H62.35c-3.41 0-6.17-2.77-6.17-6.17v-6.17c0-3.41 2.77-6.17 6.17-6.17h24.69c3.41 0 6.17 2.77 6.17 6.17z"
                                                            opacity="1" data-original="#4653ef" class="">
                                                        </path>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <!-- Active Users Stat Cards -->

                <!-- <div class="row mb-4"> -->

                <!-- <div class="col-lg-7 mb-3">
                    <div class="dashboard-card">

                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <div class="section-title">Top Locations</div>

                            <select id="locationTableSelect" class="form-select w-auto time-dropdown">
                                <option value="cities" selected>Top Cities</option>
                                <option value="countries">Top Countries</option>
                            </select>
                        </div>

                        <div class="table-responsive" style="max-height:280px; overflow-y:auto;">
                            <table class="table table-sm">
                                <thead>
                                    <tr>
                                        <th id="locationLabelHeader">Country</th>
                                        <th class="text-right">Total Users</th>
                                    </tr>
                                </thead>
                                <tbody id="locationTableBody">
                                </tbody>
                            </table>
                        </div>

                    </div>
                </div> -->

                <!-- </div> -->



                <!-- Top Students & User by Course -->
                <div class="row mb-4 dc-flex">
                    <div class="col-12 col-lg-7 mb-3">
                        <div class="dashboard-card">
                            <div class="section-title">
                                Top 10 Students by Course Completion and Certificate Count
                                <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                    data-placement="top"
                                    title="This table displays student performance based on completed courses and certificates earned. It provides insights into the most active learners on the platform.">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="16" x2="12" y2="12"></line>
                                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                    </svg>
                                </span>
                            </div>
                            <!--<p style='margin-bottom: 1.5em'>This table displays student performance based on completed courses and certificates earned. It provides insights into the most active learners on the platform.</p>-->
                            <div class="section-content">
                                <div class="table-responsive">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Sr. No.</th>
                                                <th>Student Name</th>
                                                <th class="text-center">Course Completed</th>
                                                <th class="text-center">Certificate Count</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {{-- Use forelse to handle cases where there might be no data --}}
                                            @forelse($topCourseUsers as $index => $student)
                                            <tr>
                                                <td><span class="rank-badge">{{ $index + 1 }}</span></td>
                                                {{-- Handling null names with a fallback --}}
                                                <td>{{ $student->user_name ?? 'Anonymous User' }}</td>
                                                <td class="text-center">{{ $student->courses_completed ?? 0 }}</td>
                                                <td class="text-center">{{ $student->certificates_earned ?? 0 }}</td>
                                            </tr>
                                            @empty
                                            <tr>
                                                <td colspan="4" class="text-center">No student data available.</td>
                                            </tr>
                                            @endforelse
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-lg-5 mb-3">
                        <div class="dashboard-card">
                            <div class="section-title">Users by Gender
                                <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                    data-placement="left"
                                    title="This pie chart illustrates the distribution of users based on gender.">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="16" x2="12" y2="12"></line>
                                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                    </svg>
                                </span>
                            </div>

                            <div id="genderPieChart"></div>
                        </div>
                    </div>
                </div>

                <!-- Charts Row -->
                <div class="row mb-4 pdf-grid-fix">
                    <!-- <div class="col-12 col-lg-6 mb-3">
                    <div class="dashboard-card">
                        <div class="section-title">
                            User Chart - Month Wise
                        </div>
                        <div class="chart-container" style="height: 350px;">
                            <div id="monthWiseChart"></div>
                        </div>
                    </div>
                </div> -->

                    <div class="col-12 col-lg-6 mb-3">
                        <div class="dashboard-card">
                            <div class="section-title">
                                Top Users by Time Spent
                                <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                    data-placement="top"
                                    title="This table shows the top users based on the time they have spent. It helps identify the most engaged users on the platform.">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="16" x2="12" y2="12"></line>
                                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                    </svg>
                                </span>
                            </div>
                            <div class="section-content">
                                <div class="table-responsive">
                                    <table class="table table-hover align-middle">
                                        <thead>
                                            <tr>
                                                <th style="width: 80px;">Sr. No.</th>
                                                <th>User Name</th>
                                                <th class="text-right">Total Time (hours)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            @forelse($topUsersTimeSpent as $index => $entry)
                                            @php
                                            // Convert seconds to hours and handle negative values
                                            $hours = abs($entry['total_seconds']) / 3600;

                                            // Format Name
                                            $firstName = $entry['user']['first_name'] ?? 'Unknown';
                                            $lastName = $entry['user']['last_name'] ?? '';
                                            $fullName = trim($firstName . ' ' . $lastName);
                                            @endphp
                                            <tr>
                                                <td>
                                                    <span class="rank-badge">{{ $index + 1 }}</span>
                                                </td>
                                                <td>
                                                    <div class="d-flex flex-column">
                                                        <span class="fw-bold text-dark">{{ $fullName }}</span>
                                                    </div>
                                                </td>
                                                <td class="text-right fw-bold text-primary">
                                                    {{ number_format($hours, 1) }}
                                                </td>
                                            </tr>
                                            @empty
                                            <tr>
                                                <td colspan="3" class="text-center text-muted py-4">
                                                    No user activity recorded yet.
                                                </td>
                                            </tr>
                                            @endforelse
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-lg-6 mb-3">
                        <!-- <div class="dashboard-card">
                        <div class="section-title">
                            Course Distribution
                        </div>
                        <div class="chart-container" style="height: 350px;">
                            <div id="courseDistributionChart"></div>
                        </div>
                    </div> -->

                        <div class="dashboard-card">
                            <div class="section-title d-flex justify-content-between align-items-center">
                                <p class="mb-0 me-1">Course Enrollment Overview
                                    <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                        data-placement="top"
                                        title="This table shows the number of users enrolled in each course. It helps identify the most popular courses on the platform.">
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                            stroke-linejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <line x1="12" y1="16" x2="12" y2="12"></line>
                                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                        </svg>
                                    </span>
                                </p>
                                <div>
                                    <span
                                        style="background-color: #b3b3b352; border-radius: 10px; padding: 4px 20px;">Total
                                        Enrollments: {{ $totalEnrolledUsers ?? 0 }}</span>
                                    <span class="ms-3 text-muted" style="cursor: help;" data-toggle="tooltip"
                                        data-placement="left"
                                        title="This number represents the total count of users who have enrolled in at least one course on the platform. It provides an overall measure of user engagement with the courses offered.">
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                            stroke-linejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <line x1="12" y1="16" x2="12" y2="12"></line>
                                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                        </svg>
                                    </span>
                                </div>
                            </div>

                            <div class="section-content" style="max-height: 400px; overflow-y: auto;">
                                <div class="table-responsive">
                                    <table class="table table-hover">
                                        <thead>
                                            <tr>
                                                <th style="width: 80px;">Sr. No.</th>
                                                <th>Course Title</th>
                                                <th class="text-center">Enrolled Users</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            @forelse($courseWiseUsers as $index => $course)
                                            <tr>
                                                <td><span class="rank-badge">{{ $index + 1 }}</span></td>
                                                <td>
                                                    {{ data_get($course, 'title', 'Unknown Course') }}
                                                </td>
                                                <td class="text-center">
                                                    <span class="fw-bold">{{ data_get($course, 'total_users', 0)
                                                        }}</span>
                                                </td>
                                            </tr>
                                            @empty
                                            <tr>
                                                <td colspan="3" class="text-center">No course data available.</td>
                                            </tr>
                                            @endforelse
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Microsite Registration -->
                <div class="row mb-4 dc-flex">
                    <!-- <div class="col-lg-6 mb-3">
                    <div class="dashboard-card">
                        <div class="section-title">Sessions by Country</div>

                        <div id="sessionsByCountryChart"></div>
                    </div>
                </div> -->
                    <div class="col-12 col-lg-6 mb-3">
                        <div class="dashboard-card">
                            <div class="section-title gap-2" style="justify-content: start !important;">
                                Monthly User Distribution
                                <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                    data-placement="top"
                                    title="This chart shows the distribution of users across different months. It helps identify trends in user activity and engagement over time.">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="16" x2="12" y2="12"></line>
                                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                    </svg>
                                </span>
                            </div>
                            <div class="chart-container" style="height: 350px;">
                                <div id="monthWiseChart"></div>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 mb-3 col-lg-6">
                        <div class="dashboard-card" style="max-height: 455px; overflow-y: scroll;">
                            <div class="section-title">
                                Users by State
                                <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                    data-placement="left"
                                    title="This chart shows the distribution of users across different states. It helps identify regional trends in user engagement and participation.">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="16" x2="12" y2="12"></line>
                                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                    </svg>
                                </span>
                            </div>

                            {{-- Visible States (First 5) --}}
                            @foreach($stateWiseUsers as $index => $state)
                            @if($index < 7) <div class="state-item">
                                {{-- Use object syntax -> because DB::get() returns objects --}}
                                <div class="state-name">{{ $state->state }}</div>
                                <div class="state-bar">
                                    <div class="state-bar-fill" style="width: {{ $state->percentage ?? 0 }}%;"></div>
                                </div>
                                <div class="state-count">{{ number_format($state->total_users) }}</div>
                        </div>
                        @endif
                        @endforeach

                        {{-- Expandable States (Items from index 5 onwards) --}}
                        @if($stateWiseUsers->count() > 7)
                        <div class="expandable-content" id="stateExpandable">
                            @foreach($stateWiseUsers as $index => $state)
                            @if($index >= 7)
                            <div class="state-item">
                                <div class="state-name">{{ $state->state }}</div>
                                <div class="state-bar">
                                    <div class="state-bar-fill" style="width: {{ $state->percentage ?? 0 }}%;"></div>
                                </div>
                                <div class="state-count">{{ number_format($state->total_users) }}</div>
                            </div>
                            @endif
                            @endforeach
                        </div>

                        <button class="btn-more" id="stateBtn" onclick="toggleExpand('stateExpandable', this)">
                            More States
                        </button>
                        @endif
                    </div>

                </div>
            </div>
            <div class="row mb-4 dc-flex">
                <div class="col-12 col-lg-7">
                    <div class="dashboard-card">
                        <div class="section-title">Most Visited Pages
                            <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                data-placement="top"
                                title="The total number of users who have visited on the platform's pages.">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="16" x2="12" y2="12"></line>
                                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                </svg>
                            </span>
                        </div>
                        <div class="d-flex align-items-center justify-content-between mb-2 pr-1">
                            <div class="state-name flex-grow-1">Page URL</div>
                            <div class="state-name text-end" style="min-width: 60px;">Count</div>
                        </div>
                        <div class="site-list-container"
                            style="max-height: 250px; overflow-y: auto; padding-right: 10px">
                            @foreach($topPages as $index => $page)
                            <div class="site-item d-flex align-items-center mb-2">
                                <div class="site-dot segment-color-{{ $index % 5 }}"></div>

                                <a href="{{ $page['url'] }}" target="_blank"
                                    class="site-url text-truncate flex-grow-1 ms-2" title="{{ $page['url'] }}">
                                    {{ $page['url'] }}
                                </a>

                                <div class="site-count ms-3 fw-bold">
                                    {{ number_format($page['total']) }}
                                </div>
                            </div>
                            @endforeach
                        </div>
                    </div>
                </div>

                <div class="col-lg-5 mb-3">
                    <div class="section-title">
                        <!-- Video Engagement Metrics -->
                        CFC Form Submissions
                    </div>
                    <div class="">
                        <!--<div class="col-12 flex-fill">
                            <div class="active-stats">
                                <div class="active-stat-title">
                                    1 Day
                                </div>
                                <div class="active-stat-number">
                                    {{activeUsers(now()->startOfDay())}}
                                </div>
                            </div>
                        </div>
                        <div class="col-12 flex-fill">
                            <div class="active-stats">
                                <div class="active-stat-title">
                                    1 Week
                                </div>
                                <div class="active-stat-number">
                                    {{activeUsers(now()->subDays(7))}}
                                </div>
                            </div>
                        </div>
                        <div class="col-12 flex-fill">
                            <div class="active-stats">
                                <div class="active-stat-title">
                                    1 Month
                                </div>
                                <div class="active-stat-number">
                                    {{activeUsers(now()->subMonth())}}
                                </div>
                            </div>
                        </div>
                        <div class="col-12 flex-fill">
                            <div class="active-stats">
                                <div class="active-stat-title">
                                    6 Month
                                </div>
                                <div class="active-stat-number">
                                    {{activeUsers(now()->subMonths(6))}}
                                </div>
                            </div>
                        </div>
                        <div class="col-12 flex-fill">
                            <div class="active-stats">
                                <div class="active-stat-title">
                                    1 Year
                                </div>
                                <div class="active-stat-number">
                                    {{activeUsers(now()->subYear())}}
                                </div>
                            </div>
                        </div>-->
                        <div class="cfc-grid">
                            <div class="cfc-card">
                                <div class="cfc-card-body">
                                    <div class="cfc-icon cfc-icon-indigo">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-width="2"
                                            stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                            <polyline points="14 2 14 8 20 8"></polyline>
                                            <line x1="16" y1="13" x2="8" y2="13"></line>
                                            <line x1="16" y1="17" x2="8" y2="17"></line>
                                            <polyline points="10 9 9 9 8 9"></polyline>
                                        </svg>
                                    </div>
                                    <div class="cfc-name">Total Submissions</div>
                                    <div class="active-stat-number">{{ $totalFormCount }}</div>
                                </div>
                            </div>

                            <div class="cfc-card">
                                <div class="cfc-card-body">
                                    <div class="cfc-icon cfc-icon-orange">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-width="2"
                                            stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                        </svg>
                                    </div>
                                    <div class="cfc-name">Pre-Form Submissions</div>
                                    <div class="active-stat-number">{{ $preCount }}</div>
                                </div>
                            </div>

                            <div class="cfc-card">
                                <div class="cfc-card-body">
                                    <div class="cfc-icon cfc-icon-teal">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-width="2"
                                            stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                        </svg>
                                    </div>
                                    <div class="cfc-name">Post-Form Submissions</div>
                                    <div class="active-stat-number">{{ $postCount }}</div>
                                </div>
                            </div>
                        </div>
                        <!-- <div class="active-stats">
                            <div class="active-stat-title">
                                Total Video Views
                            </div>
                            <div class="active-stat-number">
                                {{ number_format($resourceCategoryCounts['Videos'] ?? 0) }}
                            </div>
                        </div>
                        <div class="active-stats">
                            <div class="active-stat-title">
                                Total Video Likes
                            </div>
                            <div class="active-stat-number">
                                {{ number_format($videoLikesCount ?? 0) }}
                            </div>
                        </div>
                        <div class="active-stats">
                            <div class="active-stat-title">
                                Total Video Bookmarks
                            </div>
                            <div class="active-stat-number">
                                {{ number_format($videoBookmarksCount ?? 0) }}
                            </div>
                        </div> -->
                    </div>
                </div>

            </div>
            <!-- <div class="row mt-4 mb-4 dc-flex">
                <div class="col-lg-12">
                    <div class="section-title mb-0">
                        CFC Form Submissions
                    </div>
                    <div class="row g-4 mt-1">

                        <div class="col-xl-4 col-sm-4 col-12 d-flex">
                            <div class="card stat-card flex-fill">
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="mt-3">
                                            <h4 class="mb-1 analytic-title">{{ $totalFormCount }}</h4>
                                            <p>Total Submissions</p>
                                        </div>
                                        <div class="stat-icon indigo">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4653ef" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                                <polyline points="14 2 14 8 20 8"></polyline>
                                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                                <polyline points="10 9 9 9 8 9"></polyline>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-xl-4 col-sm-4 col-12 d-flex">
                            <div class="card stat-card flex-fill">
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="mt-3">
                                            <h4 class="mb-1 analytic-title">{{ $preCount }}</h4>
                                            <p>Pre-Form Submissions</p>
                                        </div>
                                        <div class="stat-icon orange">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ed7c3a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-xl-4 col-sm-4 col-12 d-flex">
                            <div class="card stat-card flex-fill">
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="mt-3">
                                            <h4 class="mb-1 analytic-title">{{ $postCount }}</h4>
                                            <p>Post-Form Submissions</p>
                                        </div>
                                        <div class="stat-icon teal">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1ec94b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div> -->

            <div class="row mt-4 mb-4">
                <div class="col-lg-12">
                    <div class="dashboard-card">

                        <div class="section-title" style="margin-bottom: 15px;">
                            Resource Engagement
                            <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                data-placement="left"
                                title="Total visits across all pages within specific resource categories.">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="16" x2="12" y2="12"></line>
                                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                </svg>
                            </span>
                        </div>

                        <div class="row resource-box-row">
                            @php
                            $colorThemes = [
                            ['bg' => '#fff0e6', 'icon' => '#ed7c3a'], // Soft Orange
                            ['bg' => '#eef2ff', 'icon' => '#4653ef'], // Indigo Blue
                            ['bg' => '#fff0e6', 'icon' => '#ed7c3a'], // Soft Orange
                            ['bg' => '#eef2ff', 'icon' => '#4653ef'], // Indigo Blue
                            ['bg' => '#fff0e6', 'icon' => '#ed7c3a'], // Soft Orange
                            ['bg' => '#eef2ff', 'icon' => '#4653ef'], // Indigo Blue
                            ];
                            @endphp

                            @forelse($resourceCategoryCounts as $category => $count)
                            @php
                            $theme = $colorThemes[$loop->index % count($colorThemes)];
                            @endphp

                            <div class="col-lg-3 col-md-4 col-sm-6 col-xs-12 col-12">
                                <div class="resource-box-card" title="{{ $category }}">

                                    <div class="resource-box-icon" style="background-color: {{ $theme['bg'] }};">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                            stroke="{{ $theme['icon'] }}" stroke-width="2" stroke-linecap="round"
                                            stroke-linejoin="round">
                                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                                        </svg>
                                    </div>

                                    <div class="resource-box-content">
                                        <div class="resource-box-count">
                                            {{ number_format($count) }}
                                        </div>
                                        <div class="resource-box-title">
                                            {{ $category }}
                                        </div>
                                    </div>

                                </div>
                            </div>
                            @empty
                            <div class="col-xs-12 text-center" style="padding: 30px; color: #888;">
                                No resource visits found for this period.
                            </div>
                            @endforelse
                        </div>

                        <div class="section-title" style="margin-bottom: 15px; margin-top: 30px;">
                            Resource Video Engagement
                        </div>

                        <div class="row">
                            <div class="col-lg-4">
                                <div class="active-stats">
                                    <div class="active-stat-title">
                                        Total Views
                                    </div>
                                    <div class="active-stat-number">
                                        {{ number_format($resourceCategoryCounts['Videos'] ?? 0) }}
                                    </div>
                                </div>
                            </div>
                            <div class="col-lg-4">
                                <div class="active-stats">
                                    <div class="active-stat-title">
                                        Total Likes
                                    </div>
                                    <div class="active-stat-number">
                                        {{ number_format($videoLikesCount ?? 0) }}
                                    </div>
                                </div>
                            </div>
                            <div class="col-lg-4">
                                <div class="active-stats">
                                    <div class="active-stat-title">
                                        Total Bookmarks
                                    </div>
                                    <div class="active-stat-number">
                                        {{ number_format($videoBookmarksCount ?? 0) }}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div class="row mt-4 mb-4 dc-flex">
                <div class="col-12 col-lg-5 mb-3">
                    <div class="dashboard-card h-100">
                        <div class="section-title mb-4">Download Summary</div>
                        <div class="resource-box-card">

                            <div class="resource-box-icon" style="background-color: #f8f9fc;">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="7 10 12 15 17 10"></polyline>
                                    <line x1="12" y1="15" x2="12" y2="3"></line>
                                </svg>
                            </div>

                            <div class="resource-box-content">
                                <div class="resource-box-count">
                                    {{ number_format($totalDownloads) }}
                                </div>
                                <div class="resource-box-title">
                                    Total Files Downloaded
                                </div>
                            </div>

                        </div>

                        <div class="d-flex align-items-center justify-content-between mb-2 pr-1">
                            <div class="state-name flex-grow-1">Download Category</div>
                            <div class="state-name text-end" style="min-width: 60px;">Count</div>
                        </div>
                        <div class="site-list-container"
                            style="max-height: 250px; overflow-y: auto; padding-right: 10px">
                            @forelse($downloadsByType as $index => $typeData)
                            <div class="site-item d-flex align-items-center mb-2">
                                <div class="site-dot segment-color-{{ $index % 5 }}"></div>

                                <div class="text-truncate flex-grow-1 ms-2 fw-bold text-dark"
                                    style="font-size: 14px; flex: 1;">
                                    {{ str_replace('-', ' ', ucwords($typeData->type)) }}
                                </div>

                                <div class="site-count ms-3 fw-bold text-muted">
                                    {{ number_format($typeData->total) }}
                                </div>
                            </div>
                            @empty
                            <div class="text-center text-muted py-3">
                                No category data found.
                            </div>
                            @endforelse
                        </div>

                    </div>
                </div>
                <div class="col-12 col-lg-7 mb-3">
                    <div class="dashboard-card h-100">
                        <div class="section-title">
                            Top Downloaded Resources
                            <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                data-placement="top"
                                title="The most frequently downloaded individual files across the platform.">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="16" x2="12" y2="12"></line>
                                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                </svg>
                            </span>
                        </div>
                        <div class="section-content" style="max-height: 250px; overflow-y: auto; padding-right: 10px">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle">
                                    <thead>
                                        <tr>
                                            <th style="width: 80px;">Sr. No.</th>
                                            <th>Resource Title</th>
                                            <th>Category / Type</th>
                                            <th class="text-center">Total Downloads</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($topDownloadedItems as $index => $item)
                                        <tr>
                                            <td><span class="rank-badge">{{ $index + 1 }}</span></td>
                                            <td class="fw-bold text-dark">{{ $item->title }}</td>
                                            <td>
                                                <span
                                                    style="background-color: #f1f5f9; color: #475569; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600;">
                                                    {{ str_replace('-', ' ', ucwords($item->type)) }}
                                                </span>
                                            </td>
                                            <td class="text-center fw-bold" style="color: #4653ef;">
                                                {{ number_format($item->total) }}
                                            </td>
                                        </tr>
                                        @empty
                                        <tr>
                                            <td colspan="4" class="text-center text-muted py-4">No download data
                                                available yet.</td>
                                        </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row">
                <div class="col-12">
                    <div class="course-bento-section" id="courseBentoSection">

                        <div class="course-bento-filters">
                            <h3 class="course-bento-title">Advanced Course Analytics</h3>

                            <div class="course-bento-controls">
                                <select id="bentoCourseId" class="course-bento-input" style="min-width: 200px;">
                                    <option value="all">All Courses Overview</option>
                                    @foreach($coursesDropdown as $course)
                                    <option value="{{ $course->id }}">{{ $course->title }}</option>
                                    @endforeach
                                </select>

                                <input type="date" id="bentoStartDate" class="course-bento-input">
                                <input type="date" id="bentoEndDate" class="course-bento-input">

                                <button id="bentoFilterBtn" class="course-bento-btn">Apply Filter</button>
                            </div>
                        </div>

                        <div class="course-bento-grid">

                            <div class="course-bento-card">
                                <div class="course-bento-icon-wrapper" style="background-color: #e0f2fe;">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="8.5" cy="7" r="4"></circle>
                                        <polyline points="17 11 19 13 23 9"></polyline>
                                    </svg>
                                </div>
                                <div class="course-bento-stat" id="stat-enrollments">-</div>
                                <div class="course-bento-label">Total Enrollments</div>
                            </div>

                            <div class="course-bento-card">
                                <div class="course-bento-icon-wrapper" style="background-color: #dcfce7;">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                    </svg>
                                </div>
                                <div class="course-bento-stat" id="stat-completions">-</div>
                                <div class="course-bento-label">Courses Completed</div>
                            </div>

                            <div class="course-bento-card">
                                <div class="course-bento-icon-wrapper" style="background-color: #fef08a;">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ca8a04"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="8" r="7"></circle>
                                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                                    </svg>
                                </div>
                                <div class="course-bento-stat" id="stat-certificates">-</div>
                                <div class="course-bento-label">Certificates Downloaded</div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <div class="row mt-4 mb-4">
                <div class="col-xs-12 col-lg-12">
                    <div class="dashboard-card h-100" id="courseTableSection" style="padding-bottom: 24px;">

                        <div class="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                            <div class="section-title mb-0">
                                Detailed Course Report
                                <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                    data-placement="top"
                                    title="View detailed enrollments, completions, and certificate downloads across all courses.">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="16" x2="12" y2="12"></line>
                                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                    </svg>
                                </span>
                            </div>

                            <div class="course-table-controls">
                                <input type="date" id="courseStartDate" class="course-filter-input"
                                    placeholder="Start Date">
                                <input type="date" id="courseEndDate" class="course-filter-input"
                                    placeholder="End Date">
                                <button id="courseFilterBtn" class="course-filter-btn">Apply Filter</button>
                            </div>
                        </div>

                        <div class="section-content">
                            <div class="modern-ms-wrapper">
                                <table class="modern-ms-table">
                                    <thead>
                                        <tr>
                                            <th>Course Title</th>
                                            <th class="modern-ms-text-center">Data Range Displayed</th>
                                            <th class="modern-ms-text-center">Total Enrollments</th>
                                            <th class="modern-ms-text-center">Courses Completed</th>
                                            <th class="modern-ms-text-center">Certificates Downloaded</th>
                                        </tr>
                                    </thead>
                                    <tbody id="courseTableBody">
                                        <tr>
                                            <td colspan="5" class="text-center" style="color: #64748b; padding: 30px;">
                                                Loading data...</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div class="row mt-4 mb-4">
                <div class="col-xs-12 col-lg-12">
                    <div class="dashboard-card h-100" style="padding-bottom: 24px;">

                        <div class="section-title mb-4">
                            Other Programs
                            <span class="ms-2 text-muted" style="cursor: help;" data-toggle="tooltip"
                                data-placement="left"
                                title="This section provides an overview of other programs or initiatives, showing key metrics such as the number of registerations or participants.">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="16" x2="12" y2="12"></line>
                                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                </svg>
                            </span>
                        </div>

                        <div class="section-content">
                            <!-- Our Custom Wrapper creates the rounded outer border -->
                            <div class="modern-ms-wrapper">
                                <table class="modern-ms-table">
                                    <thead>
                                        <tr>
                                            <th style="width: 70px;">#</th>
                                            <th>Program Name</th>
                                            <th>Portal Link</th>
                                            <th class="modern-ms-text-center">Schools Registered</th>
                                            <th class="modern-ms-text-center">Expected Registrations</th>
                                            <th class="modern-ms-text-center">Registered Students (Quiz Platform)</th>
                                        </tr>
                                    </thead>
                                    <tbody>

                                        <!-- Row 1: Wild Wisdom Quiz -->
                                        <tr>
                                            <td>
                                                <div class="modern-ms-rank">1</div>
                                            </td>

                                            <td>
                                                <div style="display: flex; align-items: center;">
                                                    <!-- <div class="modern-ms-icon-box">
                                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                                        </svg>
                                                    </div> -->
                                                    <div style="display: flex; flex-direction: column;">
                                                        <span
                                                            style="font-weight: 600; color: #333333; font-size: 16px;">Wild
                                                            Wisdom Quiz 2026</span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>
                                                <a href="https://wildwisdom.wwfindia.org" target="_blank"
                                                    style="color: #3b82f6; text-decoration: none; font-weight: 500; font-size: 13px; display: inline-flex; align-items: center; gap: 4px;">
                                                    wildwisdom.wwfindia.org
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                                                        stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                                        stroke-linejoin="round">
                                                        <path
                                                            d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6">
                                                        </path>
                                                        <polyline points="15 3 21 3 21 9"></polyline>
                                                        <line x1="10" y1="14" x2="21" y2="3"></line>
                                                    </svg>
                                                </a>
                                            </td>

                                            <!-- Metric 1 -->
                                            <td class="modern-ms-text-center">
                                                <span style="font-weight: 600; color: #334155; font-size: 16px;">
                                                    {{ number_format($wildWisdomData['school_count'] ?? 0) }}
                                                </span>
                                            </td>

                                            <!-- Metric 2 -->
                                            <td class="modern-ms-text-center">
                                                <span style="font-weight: 600; color: #334155; font-size: 16px;">
                                                    {{ number_format($wildWisdomData['total_expected_students'] ?? 0) }}
                                                </span>
                                            </td>

                                            <!-- Metric 3 -->
                                            <td class="modern-ms-text-center">
                                                <!-- A subtle green pill background highlights the 'success' metric -->
                                                <span
                                                    style="font-weight: 600; color: #16a34a; font-size: 16px; padding: 4px 12px; border-radius: 20px;">
                                                    {{ number_format($wildWisdomData['total_registered_students'] ?? 0)
                                                    }}
                                                </span>
                                            </td>
                                        </tr>

                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </div>
            </div>


            <!-- <div class="row">

            
            <div class="col-lg-6 mb-3">
                <div class="dashboard-card">
                    <div class="section-title">Real-Time Users by Country</div>

                    @if(empty($liveUsers))
                    <p class="mt-3 text-muted">No live users right now.</p>
                    @else
                    <table class="table table-sm mt-3">
                        <thead>
                            <tr>
                                <th>Country</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($liveUsers as $row)
                            <tr>
                                <td>{{ data_get($row,'country') }}</td>
                                <td>{{ data_get($row,'total') }}</td>

                            </tr>
                            @endforeach
                        </tbody>
                    </table>
                    @endif

                </div>
            </div>

        </div> -->
        </div>

</div>

<!-- <br>
course = {{$courseWiseUsers}}
<br>

<br>
Total course enrollment = {{$totalEnrolledUsers}}
<br> -->


</section>
<!-- /.content -->
</div>
@endsection

@section('javascript')

<script src="https://cdnjs.cloudflare.com/ajax/libs/apexcharts/3.45.0/apexcharts.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>

<script>
    function toggleExpand(contentId, button) {
        const content = document.getElementById(contentId);
        content.classList.toggle('show');

        // Update button text
        if (content.classList.contains('show')) {
            button.textContent = 'Show Less';
        } else {
            button.textContent = button.id === 'stateBtn' ? 'More States' : 'More Courses';
        }
    }

    // Close modal when clicking outside
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
        modal.addEventListener('click', function (e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });


    function generateDates(count) {
        const dates = [];
        const now = new Date();
        for (let i = count - 1; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            dates.push(date.toISOString().split('T')[0]);
        }
        return dates;
    }

    // Month Wise Chart
    function initMonthWiseChart() {
        // Extract real data from the PHP variable
        const monthlyData = @json($monthlyUsers);

        // Map the data for the chart
        const categories = monthlyData.map(item => item.month_name);
        const seriesData = monthlyData.map(item => item.total_users);

        const options = {
            chart: {
                type: 'bar',
                height: 350,
                toolbar: {
                    show: true,
                    tools: {
                        download: true,
                        selection: false,
                        zoom: false,
                        zoomin: false,
                        zoomout: false,
                        pan: false,
                        reset: false
                    },
                    position: 'top',
                    offsetX: 11,
                    offsetY: -57
                },
                redrawOnWindowResize: true,
                redrawOnParentResize: true,
                animations: {
                    enabled: false
                }
            },
            plotOptions: {
                bar: {
                    borderRadius: 3,
                    dataLabels: {
                        position: 'top',
                    },
                    columnWidth: '40%', // Increased width slightly for better visibility with smaller numbers
                }
            },
            dataLabels: {
                enabled: true,
                offsetY: -20,
                style: {
                    fontSize: '12px',
                    colors: ["#304758"]
                }
            },
            colors: ['#E04F16'],
            series: [{
                name: 'Registered Users',
                data: seriesData // Real data injected here
            }],
            xaxis: {
                categories: categories // Real month names injected here
            },
            yaxis: {
                title: {
                    text: 'Users'
                }
            },
            tooltip: {
                theme: 'light'
            }
        };

        const chart = new ApexCharts(document.querySelector("#monthWiseChart"), options);
        chart.render();
    }

    // Course Distribution Chart
    // function initCourseDistributionChart() {
    //     const courseData = @js($courseWiseUsers);

    //     const courseLabels = courseData.map(item => item.title);
    //     const courseSeries = courseData.map(item => item.total_users);

    //     const options = {
    //         chart: {
    //             type: 'donut',
    //             height: 350,
    //             toolbar: {
    //                 show: true,
    //                 tools: {
    //                     download: true,
    //                     selection: false,
    //                     zoom: false,
    //                     zoomin: false,
    //                     zoomout: false,
    //                     pan: false,
    //                     reset: false
    //                 },
    //                 position: 'top',
    //                 offsetX: 11,
    //                 offsetY: -57
    //             },
    //             redrawOnWindowResize: true,
    //             redrawOnParentResize: true,
    //             animations: {
    //                 enabled: false
    //             }
    //         },
    //         legend: {
    //             position: 'bottom',
    //             horizontalAlign: 'center',
    //         },
    //         colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#6366f1'],
    //         series: courseSeries,
    //         labels: courseLabels,
    //         tooltip: {
    //             y: {
    //                 formatter: function(val) {
    //                     return val + ' users';
    //                 }
    //             },
    //         },
    //         dataLabels: {
    //             enabled: true,
    //             formatter: function(val, opts) {
    //                 return opts.w.globals.series[opts.seriesIndex];
    //             },
    //         },
    //         responsive: [{
    //             breakpoint: 480,
    //             options: {
    //                 chart: {
    //                     width: 200,
    //                     redrawOnWindowResize: true,
    //                     redrawOnParentResize: true,
    //                     animations: {
    //                         enabled: false
    //                     }
    //                 },
    //                 legend: {
    //                     position: 'bottom'
    //                 }
    //             }
    //         }]
    //     };

    //     const chart = new ApexCharts(document.querySelector("#courseDistributionChart"), options);
    //     chart.render();
    // }

    /* ------------------------------
       Sessions by country chart
    -------------------------------*/

    const sessionsByCountryRaw = @json($sessionsByCountry);

    const sessionLabels = sessionsByCountryRaw.map(i => i.country);
    const sessionValues = sessionsByCountryRaw.map(i => i.total);

    const sessionChartOptions = {
        chart: {
            type: 'donut',
            height: 300,
            redrawOnWindowResize: true,
            redrawOnParentResize: true,
            animations: {
                enabled: false // Prevents capturing "half-drawn" charts during zoom shifts
            }
        },
        series: sessionValues,
        labels: sessionLabels,
        legend: {
            position: 'bottom'
        }
    };

    const sessionChart = new ApexCharts(
        document.querySelector("#sessionsByCountryChart"),
        sessionChartOptions
    );

    sessionChart.render();





    const topCountriesRaw = @json($topCountries ?? []);
    const topCitiesRaw = @json($topCities ?? []);
    const genderRaw = @json($genderWiseUsers ?? []);

    function normalizeCountries(data) {
        return (data || []).map(i => ({
            label: i.country ?? 'Unknown',
            total: Number(i.total ?? 0)
        }));
    }

    function normalizeCities(data) {
        return (data || []).map(i => ({
            label: i.city ?? 'Unknown',
            total: Number(i.total ?? 0)
        }));
    }


    const countriesData = normalizeCountries(topCountriesRaw);
    const citiesData = normalizeCities(topCitiesRaw);

    /* --------------------------------
       Horizontal bar chart
    -------------------------------- */

    function renderLocationTable(type) {

        const tbody = document.getElementById('locationTableBody');
        const header = document.getElementById('locationLabelHeader');

        if (!tbody || !header) return;

        const data = type === 'cities' ? citiesData : countriesData;

        header.innerText = type === 'cities' ? 'City' : 'Country';

        // sort by total desc
        const sorted = [...data].sort((a, b) => b.total - a.total);

        tbody.innerHTML = '';

        if (sorted.length === 0) {
            tbody.innerHTML =
                `<tr><td colspan="2" class="text-muted">No data</td></tr>`;
            return;
        }

        sorted.forEach(row => {

            const tr = document.createElement('tr');

            tr.innerHTML = `
            <td>${row.label}</td>
            <td class="text-right">${row.total}</td>
        `;

            tbody.appendChild(tr);
        });
    }


    /* -----------------------------
       dropdown toggle
    ----------------------------- */

    document.getElementById('locationTableSelect')
        ?.addEventListener('change', function () {

            renderLocationTable(this.value);

        });


    /* -----------------------------
       initial render
    ----------------------------- */

    renderLocationTable('cities');

    /* --------------------------------
       Gender pie chart
    -------------------------------- */

    const genderLabels = genderRaw.map(i => i.Gender ?? 'Unknown');
    const genderValues = genderRaw.map(i => Number(i.total_users ?? 0));

    if (document.querySelector('#genderPieChart')) {

        const genderChart = new ApexCharts(
            document.querySelector("#genderPieChart"), {
            chart: {
                type: 'pie',
                height: 400,
                redrawOnWindowResize: true,
                redrawOnParentResize: true,
                animations: {
                    enabled: false // Prevents capturing "half-drawn" charts during zoom shifts
                }
            },
            labels: genderLabels,
            series: genderValues,
            legend: {
                position: 'bottom'
            }
        }
        );

        genderChart.render();
    }

    async function generatePDF() {
        const element = document.querySelector(".pdf-container");
        const btn = document.querySelector("#btnDownloadPdf");

        // 1. Identify scrollable containers
        const scrollContainers = element.querySelectorAll('.site-list-container, .table-responsive, [style*="overflow-y: auto"]');

        // 2. Store original styles in an array of objects
        const originalStyles = [];

        scrollContainers.forEach(container => {
            originalStyles.push({
                el: container,
                maxHeight: container.style.maxHeight,
                overflow: container.style.overflow
            });

            // Expand for PDF
            container.style.maxHeight = 'none';
            container.style.overflow = 'visible';
        });

        const options = {
            margin: 10,
            filename: 'Dashboard.pdf',
            image: {
                type: 'jpeg',
                quality: 0.98
            },
            html2canvas: {
                scale: 2,
                useCORS: true,
                logging: false,
                scrollY: 0,
                windowWidth: document.documentElement.offsetWidth
            },
            jsPDF: {
                unit: 'mm',
                format: 'a4',
                orientation: 'landscape'
            }
        };

        try {
            btn.disabled = true;
            btn.innerText = "Generating...";

            await html2pdf().set(options).from(element).save();
        } catch (error) {
            console.error("PDF Generation Error:", error);
        } finally {
            // 3. Re-apply the EXACT original styles
            originalStyles.forEach(item => {
                item.el.style.maxHeight = item.maxHeight;
                item.el.style.overflow = item.overflow;
            });

            btn.disabled = false;
            btn.innerText = "Download PDF";
        }
    }

    // Initialize all charts on page load
    document.addEventListener('DOMContentLoaded', function () {
        // initTrafficChart();
        initMonthWiseChart();
        // initCourseDistributionChart();
    });
</script>

<script>
    $(document).ready(function () {

        function fetchCourseAnalytics() {
            $('#courseBentoSection').addClass('course-bento-loader');

            const data = {
                _token: '{{ csrf_token() }}',
                start_date: $('#bentoStartDate').val(),
                end_date: $('#bentoEndDate').val(),
                course_id: $('#bentoCourseId').val()
            };

            $.ajax({
                url: "{{ route('admin.course.analytics') }}",
                type: "POST",
                data: data,
                success: function (response) {
                    $('#stat-enrollments').text(response.enrollments).hide().fadeIn(300);
                    $('#stat-completions').text(response.completions).hide().fadeIn(300);
                    $('#stat-certificates').text(response.certificates).hide().fadeIn(300);

                    $('#courseBentoSection').removeClass('course-bento-loader');
                },
                error: function (xhr) {
                    console.error("Failed to fetch course analytics");
                    $('#courseBentoSection').removeClass('course-bento-loader');
                }
            });
        }

        // Fetch initial data
        fetchCourseAnalytics();

        // Fetch on Button Click
        $('#bentoFilterBtn').on('click', function (e) {
            e.preventDefault();
            fetchCourseAnalytics();
        });

        // Fetch immediately when Dropdown changes
        $('#bentoCourseId').on('change', function () {
            fetchCourseAnalytics();
        });
    });
</script>

<script>
    $(document).ready(function () {

        // Helper to format dates nicely (e.g., "14 Jan 2025")
        function formatDate(dateString) {
            if (!dateString) return null;
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return null;
            const options = { day: '2-digit', month: 'short', year: 'numeric' };
            return date.toLocaleDateString('en-GB', options);
        }

        function fetchTableAnalytics() {
            $('#courseTableSection').addClass('table-loading');

            const startDateVal = $('#courseStartDate').val();
            const endDateVal = $('#courseEndDate').val();

            const data = {
                _token: '{{ csrf_token() }}',
                start_date: startDateVal,
                end_date: endDateVal
            };

            $.ajax({
                url: "{{ route('admin.course.table') }}",
                type: "POST",
                data: data,
                success: function (response) {

                    // Determine Date Range Text
                    let dateRangeText = "";

                    if (startDateVal && endDateVal) {
                        dateRangeText = `${formatDate(startDateVal)} - ${formatDate(endDateVal)}`;
                    } else if (startDateVal) {
                        dateRangeText = `Since ${formatDate(startDateVal)}`;
                    } else if (endDateVal) {
                        dateRangeText = `Until ${formatDate(endDateVal)}`;
                    } else {
                        const formattedStart = formatDate(response.actual_start) || 'N/A';
                        const formattedEnd = formatDate(response.actual_end) || 'N/A';
                        if (formattedStart !== 'N/A' && formattedEnd !== 'N/A') {
                            dateRangeText = `${formattedStart} - ${formattedEnd}`;
                        } else {
                            dateRangeText = "No Data Available";
                        }
                    }

                    // Inject Data into Table Rows
                    let tableHtml = '';

                    // Variables to track our Grand Totals
                    let grandTotalEnrollments = 0;
                    let grandTotalCompletions = 0;
                    let grandTotalCertificates = 0;

                    if (response.courses.length === 0) {
                        tableHtml = `<tr><td colspan="5" class="text-center" style="color: #64748b; padding: 30px;">No courses found.</td></tr>`;
                    } else {
                        // Loop through the courses
                        response.courses.forEach(function (course) {

                            // Add to our totals (We remove commas first so JS can do the math)
                            grandTotalEnrollments += parseInt(course.enrollments.replace(/,/g, '')) || 0;
                            grandTotalCompletions += parseInt(course.completions.replace(/,/g, '')) || 0;
                            grandTotalCertificates += parseInt(course.certificates.replace(/,/g, '')) || 0;

                            tableHtml += `
                            <tr>
                                <td style="font-weight: 600; color: #0f172a; font-size: 14px;">${course.title}</td>
                                <td class="modern-ms-text-center">
                                    <span style="background-color: #f1f5f9; color: #475569; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600;">
                                        ${dateRangeText}
                                    </span>
                                </td>
                                <td class="modern-ms-text-center">
                                    <span style="font-weight: 600; color: #3b82f6; font-size: 15px;">${course.enrollments}</span>
                                </td>
                                <td class="modern-ms-text-center">
                                    <span style="font-weight: 600; color: #10b981; font-size: 15px;">${course.completions}</span>
                                </td>
                                <td class="modern-ms-text-center">
                                    <span style="font-weight: 600; color: #f59e0b; font-size: 15px;">${course.certificates}</span>
                                </td>
                            </tr>
                        `;
                        });

                        // Add the bold Grand Total row at the very bottom
                        tableHtml += `
                        <tr style="background-color: #f8fafc; border-top: 2px solid #cbd5e1;">
                            <td style="font-weight: 700; color: #0f172a; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">
                                Grand Total
                            </td>
                            <td class="modern-ms-text-center">
                                <span style="color: #64748b; font-size: 12px; font-weight: 600;">
                                    All Displayed Courses
                                </span>
                            </td>
                            <td class="modern-ms-text-center">
                                <span style="font-weight: 700; color: #3b82f6; font-size: 16px;">
                                    ${grandTotalEnrollments.toLocaleString()}
                                </span>
                            </td>
                            <td class="modern-ms-text-center">
                                <span style="font-weight: 700; color: #10b981; font-size: 16px;">
                                    ${grandTotalCompletions.toLocaleString()}
                                </span>
                            </td>
                            <td class="modern-ms-text-center">
                                <span style="font-weight: 700; color: #f59e0b; font-size: 16px;">
                                    ${grandTotalCertificates.toLocaleString()}
                                </span>
                            </td>
                        </tr>
                    `;
                    }

                    $('#courseTableBody').html(tableHtml);
                    $('#courseTableSection').removeClass('table-loading');
                },
                error: function (xhr) {
                    console.error("Failed to fetch course analytics table");
                    $('#courseTableBody').html(`<tr><td colspan="5" class="text-center" style="color: #ef4444; padding: 30px;">Failed to load data. Please try again.</td></tr>`);
                    $('#courseTableSection').removeClass('table-loading');
                }
            });
        }

        // Fetch initial data on page load
        fetchTableAnalytics();

        // Fetch new data when the Apply Filter button is clicked
        $('#courseFilterBtn').on('click', function (e) {
            e.preventDefault();
            fetchTableAnalytics();
        });
    });
</script>

<script src="{{ env('APP_URL') }}/bower_components/select2/dist/js/select2.full.min.js"></script>
<!-- InputMask -->
<script src="{{ env('APP_URL') }}/plugins/input-mask/jquery.inputmask.js"></script>
<script src="{{ env('APP_URL') }}/plugins/input-mask/jquery.inputmask.date.extensions.js"></script>
<script src="{{ env('APP_URL') }}/plugins/input-mask/jquery.inputmask.extensions.js"></script>
<!-- date-range-picker -->
<script src="{{ env('APP_URL') }}/bower_components/moment/min/moment.min.js"></script>
<script src="{{ env('APP_URL') }}/bower_components/bootstrap-daterangepicker/daterangepicker.js"></script>
<!-- bootstrap datepicker -->
<script src="{{ env('APP_URL') }}/bower_components/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
<!-- bootstrap color picker -->
<script src="{{ env('APP_URL') }}/bower_components/bootstrap-colorpicker/dist/js/bootstrap-colorpicker.min.js"></script>
<!-- bootstrap time picker -->
<script src="{{ env('APP_URL') }}/plugins/timepicker/bootstrap-timepicker.min.js"></script>
<!-- SlimScroll -->
<script src="{{ env('APP_URL') }}/bower_components/jquery-slimscroll/jquery.slimscroll.min.js"></script>
<!-- iCheck 1.0.1 -->
<script src="{{ env('APP_URL') }}/plugins/iCheck/icheck.min.js"></script>
<script>
    $(function () {
        //Initialize Select2 Elements
        $('.select2').select2()

        //Datemask dd/mm/yyyy
        $('#datemask').inputmask('dd/mm/yyyy', {
            'placeholder': 'dd/mm/yyyy'
        })
        //Datemask2 mm/dd/yyyy
        $('#datemask2').inputmask('mm/dd/yyyy', {
            'placeholder': 'mm/dd/yyyy'
        })
        //Money Euro
        $('[data-mask]').inputmask()

        //Date range picker
        $('#reservation').daterangepicker()
        //Date range picker with time picker
        $('#reservationtime').daterangepicker({
            timePicker: true,
            timePickerIncrement: 30,
            format: 'MM/DD/YYYY h:mm A'
        })
        //Date range as a button
        $('#daterange-btn').daterangepicker({
            ranges: {
                'Today': [moment(), moment()],
                'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
                'Last 7 Days': [moment().subtract(6, 'days'), moment()],
                'Last 30 Days': [moment().subtract(29, 'days'), moment()],
                'This Month': [moment().startOf('month'), moment().endOf('month')],
                'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
            },
            startDate: moment().subtract(29, 'days'),
            endDate: moment()
        },
            function (start, end) {
                $('#daterange-btn span').html(start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY'))
            }
        )

        //Date picker
        $('#datepicker').datepicker({
            autoclose: true,
            format: 'dd-mm-yyyy'
        })

        //iCheck for checkbox and radio inputs
        $('input[type="checkbox"].minimal, input[type="radio"].minimal').iCheck({
            checkboxClass: 'icheckbox_minimal-blue',
            radioClass: 'iradio_minimal-blue'
        })
        //Red color scheme for iCheck
        $('input[type="checkbox"].minimal-red, input[type="radio"].minimal-red').iCheck({
            checkboxClass: 'icheckbox_minimal-red',
            radioClass: 'iradio_minimal-red'
        })
        //Flat red color scheme for iCheck
        $('input[type="checkbox"].flat-red, input[type="radio"].flat-red').iCheck({
            checkboxClass: 'icheckbox_flat-green',
            radioClass: 'iradio_flat-green'
        })

        //Colorpicker
        $('.my-colorpicker1').colorpicker()
        //color picker with addon
        $('.my-colorpicker2').colorpicker()

        //Timepicker
        $('.timepicker').timepicker({
            showInputs: false
        })
    })
</script>
@endsection