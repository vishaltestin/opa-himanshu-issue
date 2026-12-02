<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">

    <style>
        /* same dompdf-safe css you already use */

        .report-container {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            color: #222;
        }

        .report-block {
            margin-bottom: 28px;
            border: 1px solid #cfcfcf;
            padding: 10px;
        }

        .page-break {
            page-break-after: always;
        }

        @page {
            margin-top: 70px;
            margin-left: 25px;
            margin-right: 25px;
            margin-bottom: 0px;
        }


        .pdf-header {
            position: fixed;
            top: -15px;
            left: 0;
            right: 0;
            text-align: center;
            font-size: 11px;
        }

        .pdf-footer {
            position: fixed;
            bottom: -15px;
            left: 0;
            right: 0;
            text-align: center;
            font-size: 11px;
        }

        thead {
            display: table-header-group;
        }

        .report-heading {
            font-size: 15px;
            font-weight: bold;
            margin-bottom: 8px;
            border-bottom: 1px solid #bbb;
            padding-bottom: 4px;
        }

        .report-table {
            width: 100%;
            border-collapse: collapse;
        }

        .report-table th {
            background: #f3f6f9;
            font-weight: 600;
        }

        .report-table th,
        .report-table td {
            border: 1px solid #cfcfcf;
            padding: 6px 8px;
            vertical-align: middle;
        }

        .text-center {
            text-align: center;
        }

        .text-right {
            text-align: right;
        }

        .pdf-title {
            text-align: center;
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 15px;
        }

        .pdf-meta {
            text-align: right;
            font-size: 11px;
            margin-bottom: 10px;
        }

        .pdf-header {
            position: fixed;
            top: -50px;
            left: 0;
            right: 0;
            text-align: center;
            font-size: 12px;
        }
    </style>
</head>

<body>
    <div class="pdf-header">
        One Planet Academy
    </div>

    @if(request('start_date') && request('end_date'))
    <div class="pdf-meta">
        Report period:
        {{ request('start_date') }} to {{ request('end_date') }}
    </div>
    @endif

    <div class="pdf-title">
        Analytics Report
    </div>

    <div class="pdf-meta">
        Generated on: {{ now()->format('d M Y, H:i') }}
    </div>

    <div class="report-container">

        {{-- ================= SUMMARY ================= --}}
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
        <div class="report-block page-break">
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
    </div>

</body>

</html>