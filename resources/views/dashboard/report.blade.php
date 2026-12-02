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
                    <h1>Report Analytics</h1>
                    <p>Welcome back! Here's your analytics overview.</p>
                </div>
                <div class="d-flex" style="align-items: start;">
                    <form action="" method="post" enctype="multipart/form-data" name="searchFltr" class="searchFltr" id="filterForm">
                        {{ csrf_field() }}
                        <div class="filter-row">
                            <input type="date" name="start_date" id="start_date" value="{{old('start_date')}}" required placeholder="From Date">
                            <input type="date" name="end_date" id="end_date" value="{{old('end_date')}}" required placeholder="To Date">
                            <button type="submit">
                                <div class="excel-download-icon">
                                    <svg width="512" height="512" x="0" y="0"
                                        viewBox="0 0 24 24" style="enable-background:new 0 0 512 512" xml:space="preserve"
                                        class="h-100 w-100 object-fit-contain">
                                        <g>
                                            <path
                                                d="M18 13H6c-.6 0-1-.4-1-1s.4-1 1-1h12c.6 0 1 .4 1 1s-.4 1-1 1zM15 19H9c-.6 0-1-.4-1-1s.4-1 1-1h6c.6 0 1 .4 1 1s-.4 1-1 1zM21 7H3c-.6 0-1-.4-1-1s.4-1 1-1h18c.6 0 1 .4 1 1s-.4 1-1 1z"
                                                fill="#ffffff" opacity="1" data-original="#ffffff" class=""></path>
                                        </g>
                                    </svg>
                                </div>
                                Filter
                            </button>
                        </div>
                    </form>
                    <div class="filter-row">
                        <button type="button" class="secondary" id="btnDownloadReport">
                            Download Report
                        </button>
                    </div>
                </div>
            </div>

            {{-- DO NOT remove your existing filter form above this line --}}

<style>
/* dompdf friendly css only */

.report-container{
    font-family: DejaVu Sans, sans-serif;
    font-size:12px;
    color:#222;
}

.report-block{
    margin-bottom:28px;
    border:1px solid #cfcfcf;
    padding:10px;
}

.report-heading{
    font-size:15px;
    font-weight:bold;
    margin-bottom:8px;
    border-bottom:1px solid #bbb;
    padding-bottom:4px;
}

.report-table{
    width:100%;
    border-collapse:collapse;
}

.report-table th{
    background:#f3f6f9;
    font-weight:600;
}

.report-table th,
.report-table td{
    border:1px solid #cfcfcf;
    padding:6px 8px;
    vertical-align:middle;
}

.text-center{ text-align:center; }
.text-right{ text-align:right; }

.small-note{
    font-size:11px;
    color:#666;
}
</style>


<div class=" report-container">

                            {{-- ================= SUMMARY ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Summary</div>

                                <table class="report-table">
                                    <tr>
                                        <th>Metric</th>
                                        <th class="text-right">Value</th>
                                    </tr>
                                    <tr>
                                        <td>Total Registered Users</td>
                                        <td class="text-right">{{ $user }}</td>
                                    </tr>
                                    <tr>
                                        <td>Today Registered Users</td>
                                        <td class="text-right">{{ $todayuser }}</td>
                                    </tr>
                                    <tr>
                                        <td>Total Visitors</td>
                                        <td class="text-right">{{ $visitors }}</td>
                                    </tr>
                                    <tr>
                                        <td>Logged In Users</td>
                                        <td class="text-right">{{ $users }}</td>
                                    </tr>
                                    <tr>
                                        <td>Total Page Views</td>
                                        <td class="text-right">{{ $pageViews }}</td>
                                    </tr>
                                    <tr>
                                        <td>Active Users (last 5 min)</td>
                                        <td class="text-right">{{ $activeUsers }}</td>
                                    </tr>
                                    <tr>
                                        <td>Active Sessions</td>
                                        <td class="text-right">{{ $active_session }}</td>
                                    </tr>
                                    <tr>
                                        <td>Total Enrolled Users</td>
                                        <td class="text-right">{{ $totalEnrolledUsers }}</td>
                                    </tr>
                                </table>
                            </div>


                            {{-- ================= TOP PAGES ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Top Pages</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>URL</th>
                                        <th width="12%" class="text-right">Views</th>
                                    </tr>
                                    @forelse($topPages as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>{{ $row->url }}</td>
                                        <td class="text-right">{{ $row->total }}</td>
                                    </tr>
                                    @empty
                                    <tr>
                                        <td colspan="3">No data</td>
                                    </tr>
                                    @endforelse
                                </table>
                            </div>


                            {{-- ================= TOP COUNTRIES ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Top Countries</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>Country</th>
                                        <th width="15%" class="text-right">Users</th>
                                    </tr>
                                    @forelse($topCountries as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>{{ $row->country ?: 'Unknown' }}</td>
                                        <td class="text-right">{{ $row->total }}</td>
                                    </tr>
                                    @empty
                                    <tr>
                                        <td colspan="3">No data</td>
                                    </tr>
                                    @endforelse
                                </table>
                            </div>


                            {{-- ================= TOP CITIES ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Top Cities</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>City</th>
                                        <th width="15%" class="text-right">Users</th>
                                    </tr>
                                    @forelse($topCities as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>{{ $row->city ?: 'Unknown' }}</td>
                                        <td class="text-right">{{ $row->total }}</td>
                                    </tr>
                                    @empty
                                    <tr>
                                        <td colspan="3">No data</td>
                                    </tr>
                                    @endforelse
                                </table>
                            </div>


                            {{-- ================= LIVE USERS ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Live Users by Country (last 5 minutes)</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>Country</th>
                                        <th width="20%" class="text-right">Active Sessions</th>
                                    </tr>
                                    @forelse($liveUsers as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>{{ $row->country ?: 'Unknown' }}</td>
                                        <td class="text-right">{{ $row->total }}</td>
                                    </tr>
                                    @empty
                                    <tr>
                                        <td colspan="3">No data</td>
                                    </tr>
                                    @endforelse
                                </table>
                            </div>


                            {{-- ================= SESSIONS BY COUNTRY ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Sessions by Country</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>Country</th>
                                        <th width="20%" class="text-right">Total Sessions</th>
                                    </tr>
                                    @foreach($sessionsByCountry as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>{{ $row->country ?: 'Unknown' }}</td>
                                        <td class="text-right">{{ $row->total }}</td>
                                    </tr>
                                    @endforeach
                                </table>
                            </div>


                            {{-- ================= AVG SESSION ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Average Session Duration</div>

                                <table class="report-table">
                                    <tr>
                                        <th>Average Duration (seconds)</th>
                                    </tr>
                                    <tr>
                                        <td class="text-right">
                                            {{ (int) $avgSessionDuration->avg_duration }}
                                        </td>
                                    </tr>
                                </table>
                            </div>


                            {{-- ================= TOP USERS BY TIME ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Top Users by Time Spent</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>User</th>
                                        <th width="25%" class="text-right">Total Seconds</th>
                                    </tr>
                                    @foreach($topUsersTimeSpent as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>
                                            {{ optional($row->user)->first_name }}
                                            {{ optional($row->user)->last_name }}
                                        </td>
                                        <td class="text-right">{{ $row->total_seconds }}</td>
                                    </tr>
                                    @endforeach
                                </table>
                            </div>


                            {{-- ================= USERS BY ROLE ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Users by Role</div>

                                <table class="report-table">
                                    <tr>
                                        <th>Role</th>
                                        <th width="25%" class="text-right">Total Users</th>
                                    </tr>
                                    @foreach($UserCounts as $role=>$count)
                                    <tr>
                                        <td>{{ ucfirst($role) }}</td>
                                        <td class="text-right">{{ $count }}</td>
                                    </tr>
                                    @endforeach
                                </table>
                            </div>


                            {{-- ================= STATE WISE ================= --}}
                            <div class="report-block">
                                <div class="report-heading">State Wise Users</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>State</th>
                                        <th width="18%" class="text-right">Users</th>
                                        <th width="18%" class="text-right">Percentage</th>
                                    </tr>
                                    @foreach($stateWiseUsers as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>{{ $row->state }}</td>
                                        <td class="text-right">{{ $row->total_users }}</td>
                                        <td class="text-right">{{ $row->percentage }}%</td>
                                    </tr>
                                    @endforeach
                                </table>
                            </div>


                            {{-- ================= MONTHLY USERS ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Monthly Registered Users</div>

                                <table class="report-table">
                                    <tr>
                                        <th>Month</th>
                                        <th width="25%" class="text-right">Users</th>
                                    </tr>
                                    @foreach($monthlyUsers as $row)
                                    <tr>
                                        <td>{{ $row['month_name'] }}</td>
                                        <td class="text-right">{{ $row['total_users'] }}</td>
                                    </tr>
                                    @endforeach
                                </table>
                            </div>


                            {{-- ================= COURSE WISE ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Course Wise Users</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>Course</th>
                                        <th>Alias</th>
                                        <th width="15%" class="text-right">Users</th>
                                    </tr>
                                    @foreach($courseWiseUsers as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>{{ $row->title }}</td>
                                        <td>{{ $row->alias }}</td>
                                        <td class="text-right">{{ $row->total_users }}</td>
                                    </tr>
                                    @endforeach
                                </table>
                            </div>


                            {{-- ================= TOP COURSE USERS ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Top Course Completed Users</div>

                                <table class="report-table">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th>User</th>
                                        <th>Role</th>
                                        <th width="15%" class="text-right">Courses</th>
                                        <th width="15%" class="text-right">Certificates</th>
                                    </tr>
                                    @foreach($topCourseUsers as $i=>$row)
                                    <tr>
                                        <td class="text-center">{{ $i+1 }}</td>
                                        <td>{{ $row->user_name }}</td>
                                        <td>{{ $row->role_name }}</td>
                                        <td class="text-right">{{ $row->courses_completed }}</td>
                                        <td class="text-right">{{ $row->certificates_earned }}</td>
                                    </tr>
                                    @endforeach
                                </table>
                            </div>


                            {{-- ================= GENDER ================= --}}
                            <div class="report-block">
                                <div class="report-heading">Gender Wise Users</div>

                                <table class="report-table">
                                    <tr>
                                        <th>Gender</th>
                                        <th width="25%" class="text-right">Users</th>
                                    </tr>
                                    @foreach($genderWiseUsers as $row)
                                    <tr>
                                        <td>{{ $row->Gender }}</td>
                                        <td class="text-right">{{ $row->total_users }}</td>
                                    </tr>
                                    @endforeach
                                </table>
                            </div>

                            <div class="report-block">
                                <div class="report-heading">CFC Form Submissions</div>

                                <table class="report-table">
                                    <tr>
                                        <td>Total Form Submissions</td>
                                        <td class="text-right">{{ $totalFormCount }}</td>
                                    </tr>
                                    <tr>
                                        <td>Pre-Form Submissions</td>
                                        <td class="text-right">{{ $preCount }}</td>
                                    </tr>
                                    <tr>
                                        <td>Post-Form Submissions</td>
                                        <td class="text-right">{{ $postCount }}</td>
                                    </tr>
                                </table>
                            </div>

                            <div class="report-block">
                                <div class="report-heading">Unique Code Usage</div>

                                <table class="report-table">
                                    <thead>
                                        <tr>
                                            <th style="text-align: left; padding-bottom: 8px;">Code & Campaign</th>
                                            <th class="text-right" style="padding-bottom: 8px;">Registered Users</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        @forelse($uniqueCodeUsage as $usage)
                                        <tr>
                                            <td>
                                                <strong>{{ $usage->code }}</strong>
                                                @if($usage->description)
                                                <br><span style="font-size: 0.85em; color: #666;">{{ $usage->description }}</span>
                                                @endif
                                            </td>
                                            <td class="text-right">
                                                <span class="badge bg-primary">{{ $usage->total_users }}</span>
                                            </td>
                                        </tr>
                                        @empty
                                        <tr>
                                            <td colspan="2" style="text-align: center; color: #999; padding-top: 10px;">
                                                No unique codes have been used yet.
                                            </td>
                                        </tr>
                                        @endforelse
                                    </tbody>
                                </table>
                            </div>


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

<script>
    document.getElementById('btnDownloadReport').addEventListener('click', function() {

        const form = document.getElementById('filterForm');

        const params = new URLSearchParams(new FormData(form)).toString();

        const url = "{{ route('dashboard.report.downloadPdf') }}?" + params;

        // direct download (same page)
        window.location.href = url;
    });
</script>


@endsection