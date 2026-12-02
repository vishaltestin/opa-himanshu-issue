<aside class="main-sidebar">
    <!-- sidebar: style can be found in sidebar.less -->
    <section class="sidebar">
        <!-- Sidebar user panel -->
        <div class="user-panel">
            <div class="pull-left image">
                <img src="{{ env('APP_URL') }}/images/WWF_Logo.jpg" class="img-circle" alt="User Image">
            </div>
            <div class="pull-left info">
                <p>@if (Sentinel::check())

                    {{Sentinel::getUser()->first_name}} {{Sentinel::getUser()->last_name}}
                    @else
                    Guest

                    @endif
                </p>
                <a href="#"><i class="fa fa-circle text-success"></i> Online</a>
            </div>
        </div>
        <!-- sidebar menu: : style can be found in sidebar.less -->
        <ul class="sidebar-menu" data-widget="tree">
            <li class="header">MAIN NAVIGATION</li>


            @if (Sentinel::getUser()->hasAccess(['Wildwisdom.Dashboard']) || Sentinel::getUser()->hasAccess(['Wildwisdom.School.ListView']) || Sentinel::getUser()->hasAccess(['Wildwisdom.Quiz.ListView']) || Sentinel::getUser()->hasAccess(['Wildwisdom.Leaderboard']) || Sentinel::getUser()->hasAccess(['Wildwisdom.Category.ListView']))

            <li>
                <a href="{{ env('APP_URL') }}/admin-dashboard/wildwisdom">
                    <i class="fa fa-dashboard"></i> <span>Dashboard</span>
                </a>


            </li>

            @else
            <li>
                <a href="{{ env('APP_URL') }}/admin-dashboard/welcome">
                    <i class="fa fa-dashboard"></i> <span>Dashboard</span>
                </a>

                <a href="{{ env('APP_URL') }}/admin-dashboard/report">
                    <i class="fa fa-bar-chart"></i> <span>Report Analytics</span></a>
            </li>
            @endif

            @if (Sentinel::getUser()->hasAccess(['User.ListView']) || Sentinel::getUser()->hasAccess(['Role.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-users"></i><span>Administartor</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>


                <ul class="treeview-menu">

                    @if (Sentinel::getUser()->hasAccess(['User.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/user"><i class="fa fa-list fa-fw"></i> User Listing</a></li>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Role.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/role"><i class="fa fa-list fa-fw"></i> Role Listing</a></li>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['User.importExport']))
                    <!--<li><a href="{{ env('APP_URL') }}/admin-dashboard/import"><i class="fa fa-list fa-fw"></i> Import User</a></li>-->
                    @endif


                </ul>
            </li>
            @endif


            @if (Sentinel::getUser()->hasAccess(['Language.listLanguage']))
            <li class="treeview">
                <a href="#"><i class="fa fa-language"></i> <span>Language Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/language"><i class="fa fa-list fa-fw"></i> Language Listing</a></li>
                </ul>
            </li>
            @endif

            @if (Sentinel::getUser()->hasAccess(['UniqueCode.listUniqueCode']))
            <li class="treeview">
                <a href="#"><i class="fa fa-qrcode"></i> <span>Unique Code Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/unique-code"><i class="fa fa-list fa-fw"></i> Unique Code Listing</a></li>
                </ul>
            </li>
            @endif

            @if (Sentinel::getUser()->hasAccess(['Menu.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-sitemap fa-fw"></i> <span>Menu Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>

                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/menu"><i class="fa fa-list fa-fw"></i> Menu Listing</a></li>
                </ul>
            </li>
            @endif

            @if (Sentinel::getUser()->hasAccess(['Article.CategoryListView']) || Sentinel::getUser()->hasAccess(['Article.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-file-text-o fa-fw"></i> <span>Article Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>

                <ul class="treeview-menu">
                    @if (Sentinel::getUser()->hasAccess(['Article.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/article"><i class="fa fa-list fa-fw"></i> Article Listing</a></li>
                    @endif
                    @if (Sentinel::getUser()->hasAccess(['Article.CategoryListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/article/category/list"><i class="fa fa-list fa-fw"></i> Article Category Listing</a></li>
                    @endif
                </ul>
            </li>
            @endif


            @if (Sentinel::getUser()->hasAccess(['Resource.ListView']) || Sentinel::getUser()->hasAccess(['Lessonplan.ListView']) || Sentinel::getUser()->hasAccess(['Worksheet.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-file-text-o fa-fw"></i> <span>Resource Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>

                <ul class="treeview-menu">
                    @if (Sentinel::getUser()->hasAccess(['Resource.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/resource"><i class="fa fa-list fa-fw"></i> Resource Listing</a></li>
                    @endif
                    @if (Sentinel::getUser()->hasAccess(['Worksheet.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/worksheet"><i class="fa fa-list fa-fw"></i> Worksheet Listing</a></li>
                    @endif
                    @if (Sentinel::getUser()->hasAccess(['Lessonplan.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/lessonplan"><i class="fa fa-list fa-fw"></i> Lesson Plans Listing</a></li>
                    @endif

                </ul>
            </li>
            @endif



            @if (Sentinel::getUser()->hasAccess(['Topic.ListView']) || Sentinel::getUser()->hasAccess(['Lesson.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-file-text-o fa-fw"></i> <span>Course Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>

                <ul class="treeview-menu">

                    @if (Sentinel::getUser()->hasAccess(['Badge.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/badge"><i class="fa fa-list fa-fw"></i> Badge Listing</a></li>
                    @endif


                    @if (Sentinel::getUser()->hasAccess(['Certificate.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/certificate"><i class="fa fa-list fa-fw"></i> Certificate Listing</a></li>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Lesson.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/lesson"><i class="fa fa-list fa-fw"></i> Lesson Listing</a></li>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Topic.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/topic"><i class="fa fa-list fa-fw"></i> Topic Listing</a></li>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Quiz.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/quiz"><i class="fa fa-list fa-fw"></i> Quiz Listing</a></li>
                    @endif


                    @if (Sentinel::getUser()->hasAccess(['Assignment.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/assignment"><i class="fa fa-list fa-fw"></i> Assignment Listing</a></li>
                    @endif

                </ul>
            </li>
            @endif




            @if (Sentinel::getUser()->hasAccess(['Banner.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-image fa-fw"></i> <span>Banner Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/banner"><i class="fa fa-list fa-fw"></i> Banner Listing</a></li>
                </ul>
            </li>
            @endif


            @if (Sentinel::getUser()->hasAccess(['BlogCategory.ListView']))
            <li class="treeview"><a href="#"><i class="fa fa-file-text fa-fw"></i> <span>Post Management</span> <span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/blog-category"><i class="fa fa-file-text fa-fw"></i> Post Category</a></li>

                    @if (Sentinel::getUser()->hasAccess(['Tag.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/tag"><i class="fa fa-tags fa-fw"></i> Tags</a></li>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['Post.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/post"><i class="fa fa-sitemap fa-fw"></i>Post</a></li>
                    @endif
                </ul>
            </li>
            @endif



            @if (Sentinel::getUser()->hasAccess(['Testimonial.ListView']))
            <li class="treeview">
                <a href="#"><i class="fa fa-bookmark-o fa-fw"></i> <span>Testimonial Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/testimonial"><i class="fa fa-list fa-fw"></i> Testimonial Listing</a></li>
                </ul>
            </li>
            @endif



            @if (Sentinel::getUser()->hasAccess(['Otp.ListView']))
            <li class="treeview"><a href="#"><i class="fa fa-file-text fa-fw"></i> <span>Otp Management</span> <span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/otp"><i class="fa fa-file-text fa-fw"></i>Otp Listing</a></li>
                </ul>
            </li>
            @endif




            @if (Sentinel::getUser()->hasAccess(['Subscribe.ViewSubscribe']))
            <li class="treeview">
                <a href="#"><i class="fa fa-user fa-fw"></i> <span>Subscribe</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/subscribe"><i class="fa fa-list fa-fw"></i> Subscribe</a></li>
                </ul>
            </li>
            @endif



            @if (Sentinel::getUser()->hasAccess(['Gallery.ListView']) || Sentinel::getUser()->hasAccess(['GalleryCategory.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-image fa-fw"></i><span>Gallery</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>

                <ul class="treeview-menu">

                    @if (Sentinel::getUser()->hasAccess(['Gallery.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/gallery"><i class="fa fa-list fa-fw"></i> Gallery Listing</a></li>
                    @endif

                    @if (Sentinel::getUser()->hasAccess(['GalleryCategory.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/gallerycategory"><i class="fa fa-list fa-fw"></i> Gallery Category Listing</a></li>
                    @endif

                </ul>
            </li>
            @endif



            @if (Sentinel::getUser()->hasAccess(['Event.ListView']) || Sentinel::getUser()->hasAccess(['EventCategory.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-bookmark-o fa-fw"></i><span>Event Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>

                <ul class="treeview-menu">

                    @if (Sentinel::getUser()->hasAccess(['Event.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/event"><i class="fa fa-list fa-fw"></i> Event Listing</a></li>
                    @endif


                    @if (Sentinel::getUser()->hasAccess(['EventCategory.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/eventcategory"><i class="fa fa-list fa-fw"></i> Event Category Listing</a></li>
                    @endif

                </ul>
            </li>
            @endif


            @if (Sentinel::getUser()->hasAccess(['Partner.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-image fa-fw"></i> <span>Partner Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/partner"><i class="fa fa-list fa-fw"></i> Partner Listing</a></li>
                </ul>
            </li>
            @endif



            @if (Sentinel::getUser()->hasAccess(['Enquiry.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-user fa-fw"></i> <span>Enquiry Management</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>
                <ul class="treeview-menu">
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/enquiry"><i class="fa fa-list fa-fw"></i> Enquiry Listing</a></li>
                </ul>
            </li>
            @endif








            @if (Sentinel::getUser()->hasAccess(['Preform.ListView']) || Sentinel::getUser()->hasAccess(['Postform.ListView']))
            <li class="treeview">

                <a href="#"><i class="fa fa-bookmark-o fa-fw"></i><span>CFC Event</span><span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span></a>

                <ul class="treeview-menu">

                    @if (Sentinel::getUser()->hasAccess(['Preform.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/preform"><i class="fa fa-list fa-fw"></i> Preform Listing</a></li>
                    @endif


                    @if (Sentinel::getUser()->hasAccess(['Postform.ListView']))
                    <li><a href="{{ env('APP_URL') }}/admin-dashboard/postform"><i class="fa fa-list fa-fw"></i> Postform Listing</a></li>
                    @endif

                </ul>
            </li>
            @endif



            @if (Sentinel::getUser()->hasAccess(['Wildwisdom.Dashboard']) || Sentinel::getUser()->hasAccess(['Wildwisdom.School.ListView']) || Sentinel::getUser()->hasAccess(['Wildwisdom.Quiz.ListView']) || Sentinel::getUser()->hasAccess(['Wildwisdom.Leaderboard']) || Sentinel::getUser()->hasAccess(['Wildwisdom.Category.ListView']))
            <li class="treeview">
                <a href="#">
                    <i class="fa fa-gamepad fa-fw text-success"></i>
                    <span>WildWisdom V2</span>
                    <span class="pull-right-container"><i class="fa fa-angle-left pull-right"></i></span>
                </a>

                <ul class="treeview-menu">
                    {{-- Dashboard --}}
                    <li>
                        <a href="{{ route('Wildwisdom.Dashboard') }}">
                            <i class="fa fa-dashboard fa-fw"></i> Overview
                        </a>
                    </li>

                    {{-- Schools --}}
                    <li>
                        <a href="{{ route('Wildwisdom.School.ListView') }}">
                            <i class="fa fa-institution fa-fw"></i> Schools Registry
                        </a>
                    </li>

                    {{-- Quizzes / Modules --}}
                    <li>
                        <a href="{{ route('Wildwisdom.Quiz.ListView') }}">
                            <i class="fa fa-book fa-fw"></i> Curriculum Modules
                        </a>
                    </li>
                    <li>
                        <a href="{{ route('Wildwisdom.Leaderboard') }}">
                            <i class="fa fa-trophy fa-fw"></i> Global Rankings
                        </a>
                    </li>
                    <li>
                        <a href="{{ route('Wildwisdom.Category.ListView') }}">
                            <i class="fa fa-folder"></i> <span>Categories</span>
                        </a>
                    </li>
                </ul>
            </li>

            @endif



        </ul>
    </section>
    <!-- /.sidebar -->
</aside>

<script>
    $(document).ready(function() {
        var url = window.location;
        // for sidebar menu but not for treeview submenu
        $('ul.sidebar-menu a').filter(function() {
            return this.href == url;
        }).parent().siblings().removeClass('active').end().addClass('active');
        // for treeview which is like a submenu
        $('ul.treeview-menu a').filter(function() {
            return this.href == url;
        }).parentsUntil(".sidebar-menu > .treeview-menu").siblings().removeClass('active').end().addClass('active');
    });
</script>