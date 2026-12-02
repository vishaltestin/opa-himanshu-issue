<?php

use App\Http\Controllers\Backend\ReportController;
use App\Http\Controllers\CertificatePdfController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['track.activity', 'track.session']), function () {
    Route::get('/', function () {
        return Inertia::render('ver2');
    })->name('home');
    // Route::get('/', [HomeController::class, 'getHome'])->name('home');


    Route::get('/ver2', function () {
        return Inertia::render('welcome');
    })->name('ver2');

    Route::get('/teacher', function () {
        return Inertia::render('teacher');
    })->name('teacher');

    Route::get('/events', function () {
        return Inertia::render('events');
    })->name('events');

    Route::get('/lessons', function () {
        return Inertia::render('lesson-plans');
    })->name('lesson-plans');

    Route::get('/worksheets', function () {
        return Inertia::render('worksheets');
    })->name('worksheets');

    Route::get('/ai-lesson-plan-generator', function () {
        return Inertia::render('ai-lesson-plan-generator');
    })->name('ai-lesson-plan-generator');

    Route::get('/ai-lesson-plan-generator-result/{lessonID}', function ($lessonID) {
        return Inertia::render('ai-lesson-plan-generator-result', [
            'lessonID' => $lessonID
        ]);
    });
    Route::get('/worksheet-generation', function () {
        return Inertia::render('worksheet-generation');
    })->name('worksheet-generation');

    Route::get('/learn-for-nature', function () {
        return Inertia::render('learn-for-nature');
    })->name('learn-for-nature');

    Route::get('/teach-for-nature', function () {
        return Inertia::render('teach-for-nature');
    })->name('teach-for-nature');

    Route::get('/resources', function () {
        return Inertia::render('resources');
    })->name('resources');

    Route::get('/carbon-footprint-tracker', function () {
        return Inertia::render('carbon-footprint-tracker');
    })->name('carbon-footprint-tracker');

    Route::get('/search', function () {
        return Inertia::render('search');
    })->name('search');

    Route::get('/carbon-footprint-tracker/pre-form', function () {
        return Inertia::render('cfc-pre-form');
    })->name('carbon-footprint-tracker/pre-form');

    Route::get('/carbon-footprint-tracker/post-form', function () {
        return Inertia::render('cfc-post-form');
    })->name('carbon-footprint-tracker/post-form');


    Route::get('/events/{alias}/{id}', function ($alias, $id) {
        return Inertia::render('events-detail', [
            'alias' => $alias,
            'id' => $id,
        ]);
    })->name('events.detail');


    Route::get('/resource/{type}', function ($type) {
        return Inertia::render($type, [
            'type' => $type,
        ]);
    })->name('resource.list');

    Route::get('/resource/podcast/{category}', function ($category) {
        return Inertia::render("podcasts-category", [
            'category' => $category,
        ]);
    })->name('resource.category');

    Route::get('/resource/{type}/{alias}', function ($type, $alias) {
        $component = strtolower($type) . '-details';

        return Inertia::render($component, [
            'type'  => $type,
            'alias' => $alias,
            'preview_token' => request()->query('preview_token'),
        ]);
    })->name('resource.detail');

    Route::get('/act-for-nature', function () {
        return Inertia::render('teach-for-nature');
    })->name('act-for-nature');

    Route::get('/about-us', function () {
        return Inertia::render('about-us');
    })->name('about-us');

    Route::get('/contact', function () {
        return Inertia::render('contact');
    })->name('contact');

    Route::get('/teacher-demo', function () {
        return Inertia::render('teacher-demo');
    })->name('teacher-demo');

    Route::get('/student-demo', function () {
        return Inertia::render('student-demo');
    })->name('student-demo');

    // Route::get('/mcop7', function () {
    //     return Inertia::render('mcop7/mcop7');
    // })->name('mcop7');
    // Route::get('/mcop7/mcop7-registration', function () {
    //     return Inertia::render('mcop7/mcop7-registration');
    // })->name('mcop7-registration');
    // Route::get('/mcop7/register', function () {
    //     return Inertia::render('mcop7/register');
    // })->name('mcop7-register');
    // Route::get('/mcop7/login', function () {
    //     return Inertia::render('mcop7/login');
    // })->name('mcop7-login');
});

Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['track.activity', 'track.session', 'sentinel.auth']), function () {

    Route::get('/my-saved-resources', function () {
        return Inertia::render('my-saved-resources');
    })->name('my-saved-resources');

    Route::get('/notifications', function () {
        return Inertia::render('notifications');
    })->name('notifications');

    Route::get('/certificate/{alias}', function ($alias) {
        return Inertia::render('certificate', [
            'alias' => $alias,
        ]);
    })->name('certificate');

    Route::get(
        '/topic/{topicAlias}',
        function ($topicAlias) {
            return Inertia::render('course-topic', [
                'topicAlias'  => $topicAlias,
            ]);
        }
    )->name('course.topic');

    Route::get(
        '/quiz/{topicAlias}',
        function ($lessonAlias) {
            return Inertia::render('course-quiz', [
                'lessonAlias'  => $lessonAlias,
            ]);
        }
    )->name('course.quiz');

    Route::get('/edit-profile', function () {
        return Inertia::render('edit-profile');
    })->name('edit-profile');
});

/**
 * Child page
 * /learn-for-nature/{alias}
 */

Route::middleware(['web'])->group(function () {
    Route::get(
        '/api/certificate/{courseId}/pdf',
        [CertificatePdfController::class, 'download']
    );
});


Route::get(
    '/dashboard/report/download-pdf',
    [ReportController::class, 'downloadPdf']
)->name('dashboard.report.downloadPdf');


// Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['track.activity', 'track.session']), function () {

//     Route::get('/login', function () {
//         return Inertia::render('login');
//     })->name('login');


//     Route::get('/register', function () {
//         return Inertia::render('register');
//     })->name('register');
//     Route::get('/reset/{email}/{resetCode}', array('uses' => 'ForgotPasswordController@resetPassword'));
//     Route::post('/reset/{email}/{resetCode}', array('uses' => 'ForgotPasswordController@postResetPassword'));
// });

Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['track.activity', 'track.session',  'sentinel.guest']), function () {

    Route::get('/login', function () {
        return Inertia::render('login');
    })->name('login');


    Route::get('/register', function () {
        return Inertia::render('register');
    })->name('register');

    Route::get('/register-child-safeguard', function () {
        return Inertia::render('register-child-safeguard');
    })->name('register-child-safeguard');
});

Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['track.activity', 'track.session']), function () {
    Route::get('/reset/{email}/{resetCode}', array('uses' => 'ForgotPasswordController@resetPassword'));
    Route::post('/reset/{email}/{resetCode}', array('uses' => 'ForgotPasswordController@postResetPassword'));
});



Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['student', 'track.activity', 'track.session']), function () {

    Route::get('/student-dashboard', function () {
        return Inertia::render('student-dashboard');
    })->name('student-dashboard');
});

Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['teacher', 'track.activity', 'track.session']), function () {
    Route::get('/teacher-dashboard', function () {
        return Inertia::render('teacher-dashboard');
    })->name('teacher-dashboard');

    Route::get('/create-lesson-plan', function () {
        return Inertia::render('create-lesson-plan');
    })->name('create-lesson-plan');
});


Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['citizen', 'track.activity', 'track.session']), function () {
    Route::get('/citizen-dashboard', function () {
        return Inertia::render('citizen-dashboard');
    })->name('citizen-dashboard');
});


// // ==========================================
// // WILDWISDOM V2 ADMIN MODULE
// // ==========================================
// Route::group([
//     'namespace' => 'App\Http\Controllers\Wildwisdom\Admin', // Make sure your controllers are here!
//     'prefix' => 'admin-dashboard/wildwisdom', 
//     'middleware' => ['admin', 'permission']
// ], function () {

//     // Dashboard
//     Route::get('/', ['uses' => 'DashboardController@index', 'as' => 'Wildwisdom.Dashboard']);

//     // Schools
//     Route::get('/schools', ['uses' => 'SchoolController@index', 'as' => 'Wildwisdom.School.ListView']);
//     Route::get('/schools/view/{id}', ['uses' => 'SchoolController@show', 'as' => 'Wildwisdom.School.View']);

//     // Quizzes
//     Route::get('/quizzes', ['uses' => 'QuizController@index', 'as' => 'Wildwisdom.Quiz.ListView']);
//     Route::get('/quizzes/create', ['uses' => 'QuizController@create', 'as' => 'Wildwisdom.Quiz.Create']);
//     Route::post('/quizzes/store', ['uses' => 'QuizController@store', 'as' => 'Wildwisdom.Quiz.Store']);
//     Route::get('/quizzes/edit/{id}', ['uses' => 'QuizController@edit', 'as' => 'Wildwisdom.Quiz.Edit']);
//     Route::post('/quizzes/update/{id}', ['uses' => 'QuizController@update', 'as' => 'Wildwisdom.Quiz.Update']);
//     Route::get('/quizzes/destroy/{id}', ['uses' => 'QuizController@destroy', 'as' => 'Wildwisdom.Quiz.Destroy']);

//     // Quiz Manager (Levels & Questions)
//     Route::get('/quizzes/manage/{id}', ['uses' => 'QuizController@manage', 'as' => 'Wildwisdom.Quiz.Manage']);
// });

Route::group(
    [
        'namespace' => 'App\Http\Controllers\Wildwisdom\Admin',
        'prefix' => 'admin-dashboard/wildwisdom',
        'middleware' => ['admin'],
    ],
    function () {
        Route::get(
            '/',
            ['uses' => 'DashboardController@index', 'as' => 'Wildwisdom.Dashboard'],
        );
        Route::get(
            '/schools',
            ['uses' => 'SchoolController@index', 'as' => 'Wildwisdom.School.ListView'],
        );
        Route::get(
            '/schools/view/{id}',
            ['uses' => 'SchoolController@show', 'as' => 'Wildwisdom.School.View'],
        );
        Route::get(
            '/quizzes',
            ['uses' => 'QuizController@index', 'as' => 'Wildwisdom.Quiz.ListView'],
        );
        Route::get(
            '/quizzes/create',
            ['uses' => 'QuizController@create', 'as' => 'Wildwisdom.Quiz.Create'],
        );
        Route::post(
            '/quizzes/store',
            ['uses' => 'QuizController@store', 'as' => 'Wildwisdom.Quiz.Store'],
        );
        Route::get(
            '/quizzes/edit/{id}',
            ['uses' => 'QuizController@edit', 'as' => 'Wildwisdom.Quiz.Edit'],
        );
        Route::put(
            '/quizzes/update/{id}',
            ['uses' => 'QuizController@update', 'as' => 'Wildwisdom.Quiz.Update'],
        );
        Route::get(
            '/quizzes/destroy/{id}',
            ['uses' => 'QuizController@destroy', 'as' => 'Wildwisdom.Quiz.Destroy'],
        );
        Route::get(
            '/quizzes/manage/{id}',
            ['uses' => 'QuizController@manage', 'as' => 'Wildwisdom.Quiz.Manage'],
        );
        Route::post(
            '/levels/store/{quiz_id}',
            ['uses' => 'LevelController@store', 'as' => 'Wildwisdom.Level.Store'],
        );
        Route::post(
            '/levels/update/{id}',
            ['uses' => 'LevelController@update', 'as' => 'Wildwisdom.Level.Update'],
        );
        Route::get(
            '/levels/destroy/{id}',
            ['uses' => 'LevelController@destroy', 'as' => 'Wildwisdom.Level.Destroy'],
        );
        Route::post(
            '/levels/{level_id}/questions/store',
            ['uses' => 'QuestionController@store', 'as' => 'Wildwisdom.Question.Store'],
        );
        Route::get(
            '/questions/destroy/{id}',
            [
                'uses' => 'QuestionController@destroy',
                'as' => 'Wildwisdom.Question.Destroy',
            ],
        );
        Route::get(
            '/leaderboard',
            ['uses' => 'LeaderboardController@index', 'as' => 'Wildwisdom.Leaderboard'],
        );
        Route::get(
            '/categories',
            [
                'uses' => 'CategoryController@index',
                'as' => 'Wildwisdom.Category.ListView',
            ],
        );
        Route::get(
            '/categories/create',
            [
                'uses' => 'CategoryController@create',
                'as' => 'Wildwisdom.Category.Create',
            ],
        );
        Route::post(
            '/categories/store',
            ['uses' => 'CategoryController@store', 'as' => 'Wildwisdom.Category.Store'],
        );
        Route::get(
            '/categories/edit/{id}',
            ['uses' => 'CategoryController@edit', 'as' => 'Wildwisdom.Category.Edit'],
        );
        Route::post(
            '/categories/update/{id}',
            [
                'uses' => 'CategoryController@update',
                'as' => 'Wildwisdom.Category.Update',
            ],
        );
        Route::get(
            '/categories/destroy/{id}',
            [
                'uses' => 'CategoryController@destroy',
                'as' => 'Wildwisdom.Category.Destroy',
            ],
        );
    },
);


Route::group(array('namespace' => 'App\Http\Controllers\Backend', 'prefix' => 'admin-dashboard'), function () {
    Route::get('/', array('uses' => 'LoginController@index'));
    Route::get('/login', array('uses' => 'LoginController@index'));
    Route::post('/', array('uses' => 'LoginController@postLogin'));
    Route::post('/login', array('uses' => 'LoginController@postLogin'));
    Route::get('/forgot-password', array('uses' => 'ForgotPasswordController@forgotPassword'));
    Route::post('/forgot-password', array('uses' => 'ForgotPasswordController@postForgotPassword'));
    Route::get('/reset/{email}/{resetCode}', array('uses' => 'ForgotPasswordController@resetPassword'));
    Route::post('/reset/{email}/{resetCode}', array('uses' => 'ForgotPasswordController@postResetPassword'));

    Route::get('/verify-otp', array('uses' => 'LoginController@getOtp'));
    Route::post('/verify-otp', array('uses' => 'LoginController@postOtp'));
});




Route::group(array('namespace' => 'App\Http\Controllers\Backend', 'prefix' => 'admin-dashboard', 'middleware' => 'admin', 'permission'), function () {

    Route::get('/welcome', array('uses' => 'DashboardController@index'));
    Route::post('/welcome', array('uses' => 'DashboardController@indexPost'));

    Route::get('/report', array('uses' => 'ReportController@index'));
    Route::post('/report', array('uses' => 'ReportController@indexPost'));



    Route::post('/logout', array('uses' => 'LoginController@logout'));
    Route::post('/userAjax', array('uses' => 'UserController@listUserAjax'));
    Route::get('/user/add/new', array('uses' => 'UserController@Add'));
    Route::post('/user/add/new', array('uses' => 'UserController@AddUser', 'as' => 'User.AddUser'));
    Route::get('/user/edit/{id}', array('uses' => 'UserController@viewEditUser'));
    Route::post('/user/edit/{id}', array('uses' => 'UserController@editUser', 'as' => 'User.EditUser'));
    Route::get('/user', array('uses' => 'UserController@listUser', 'as' => 'User.ListView'));
    Route::get('user/{user}/activate', ['uses' => 'UserController@activate', 'as' => 'User.Activate']);
    Route::get('user/{user}/deactivate', ['uses' => 'UserController@deactivate', 'as' => 'User.Deactivate']);
    Route::get('user/{user}/destroy', ['uses' => 'UserController@destroy', 'as' => 'User.Destroy']);
    Route::get('user/{user}/permissions', ['uses' => 'UserController@permissions', 'as' => 'User.Permissions']);
    Route::post('user/{user}/save', ['uses' => 'UserController@save']);
    Route::get('/user/{action}', array('uses' => 'UserController@actionUser'));
    Route::post('/user/{action}', array('uses' => 'UserController@statusUser'));
    Route::post('/user', array('uses' => 'UserController@ExportToExcel', 'as' => 'User.ExportToExcel'));

    Route::get('/import', array('uses' => 'UserController@importExport', 'as' => 'User.importExport'));
    Route::post('/import', array('uses' => 'UserController@importExcel'));

    Route::get('/role/add/new', array('uses' => 'RoleController@role'));
    Route::post('/role/add/new', array('uses' => 'RoleController@postRole', 'as' => 'Role.AddRole'));
    Route::post('/role/edit/{id}', array('uses' => 'RoleController@editRole', 'as' => 'Role.EditRole'));
    Route::get('/role/edit/{id}', array('uses' => 'RoleController@viewRole'));
    Route::get('/role', array('uses' => 'RoleController@listRole', 'as' => 'Role.ListView'));
    Route::get('role/{user}/rolepermission', ['uses' => 'RoleController@rolepermission', 'as' => 'Role.Permission']);
    Route::post('role/{user}/save', ['uses' => 'RoleController@save']);


    Route::get('/menu/add/new', array('uses' => 'MenuController@Add'));
    Route::post('/menu/add/new', array('uses' => 'MenuController@AddMenu', 'as' => 'Menu.AddMenu'));
    Route::get('/menu/edit/{id}', array('uses' => 'MenuController@viewEditMenu'));
    Route::post('/menu/edit/{id}', array('uses' => 'MenuController@editMenu', 'as' => 'Menu.EditMenu'));
    Route::get('/menu', array('uses' => 'MenuController@listMenu', 'as' => 'Menu.ListView'));
    Route::get('menu/{id}/activate', ['uses' => 'MenuController@activate', 'as' => 'Menu.Activate']);
    Route::get('menu/{id}/deactivate', ['uses' => 'MenuController@deactivate', 'as' => 'Menu.Deactivate']);
    Route::get('menu/{id}/destroy', ['uses' => 'MenuController@destroy', 'as' => 'Menu.Destroy']);
    Route::get('/menu/{action}', array('uses' => 'MenuController@actionMenu'));
    Route::post('/menu/{action}', array('uses' => 'MenuController@statusMenu'));

    Route::get('/article/add/new', array('uses' => 'ArticleController@Add'));
    Route::post('/article/add/new', array('uses' => 'ArticleController@AddArticle', 'as' => 'Article.AddArticle'));
    Route::get('/article/edit/{id}', array('uses' => 'ArticleController@viewEditArticle'));
    Route::post('/article/edit/{id}', array('uses' => 'ArticleController@editArticle', 'as' => 'Article.EditArticle'));
    Route::get('/article', array('uses' => 'ArticleController@listArticle', 'as' => 'Article.ListView'));
    Route::get('article/{id}/activate', ['uses' => 'ArticleController@activate', 'as' => 'Article.Activate']);
    Route::get('article/{id}/deactivate', ['uses' => 'ArticleController@deactivate', 'as' => 'Article.Deactivate']);
    Route::get('article/{id}/destroy', ['uses' => 'ArticleController@destroy', 'as' => 'Article.Destroy']);
    Route::get('/article/{action}', array('uses' => 'ArticleController@actionArticle'));
    Route::post('/article/{action}', array('uses' => 'ArticleController@statusArticle'));

    Route::get('/article/category/list', array('uses' => 'ArticleController@listArticleCategory', 'as' => 'Article.CategoryListView'));
    Route::get('/article/category/add', array('uses' => 'ArticleController@AddCategory'));
    Route::post('/article/category/add', array('uses' => 'ArticleController@AddArticleCategory', 'as' => 'Article.AddArticleCategory'));
    Route::get('/article/category/edit/{id}', array('uses' => 'ArticleController@viewEditArticleCategory'));
    Route::post('/article/category/edit/{id}', array('uses' => 'ArticleController@editArticleCategory', 'as' => 'Article.EditArticleCategory'));
    Route::get('article/category/{id}/destroy', ['uses' => 'ArticleController@CategoryDestroy', 'as' => 'Article.CategoryDestroy']);

    Route::get('/banner/add/new', array('uses' => 'BannerController@Add'));
    Route::post('/banner/add/new', array('uses' => 'BannerController@AddBanner', 'as' => 'Banner.AddBanner'));
    Route::get('/banner/edit/{id}', array('uses' => 'BannerController@viewEditBanner'));
    Route::post('/banner/edit/{id}', array('uses' => 'BannerController@editBanner', 'as' => 'Banner.EditBanner'));
    Route::get('/banner', array('uses' => 'BannerController@listBanner', 'as' => 'Banner.ListView'));
    Route::get('banner/{id}/activate', ['uses' => 'BannerController@activate', 'as' => 'Banner.Activate']);
    Route::get('banner/{id}/deactivate', ['uses' => 'BannerController@deactivate', 'as' => 'Banner.Deactivate']);
    Route::get('banner/{id}/destroy', ['uses' => 'BannerController@destroy', 'as' => 'Banner.Destroy']);
    Route::get('/banner/{action}', array('uses' => 'BannerController@actionBanner'));
    Route::post('/banner/{action}', array('uses' => 'BannerController@statusBanner'));


    Route::get('/blog-category/add/new', array('uses' => 'BlogcategoryController@Add'));
    Route::post('/blog-category/add/new', array('uses' => 'BlogcategoryController@AddBlogCategory', 'as' => 'BlogCategory.AddBlogCategory'));
    Route::get('/blog-category/edit/{id}', array('uses' => 'BlogcategoryController@viewEditBlogCategory'));
    Route::post('/blog-category/edit/{id}', array('uses' => 'BlogcategoryController@editBlogCategory', 'as' => 'BlogCategory.EditBlogCategory'));
    Route::get('/blog-category', array('uses' => 'BlogcategoryController@listBlogCategory', 'as' => 'BlogCategory.ListView'));
    Route::get('blog-category/{id}/activate', ['uses' => 'BlogcategoryController@activate', 'as' => 'BlogCategory.Activate']);
    Route::get('blog-category/{id}/deactivate', ['uses' => 'BlogcategoryController@deactivate', 'as' => 'BlogCategory.Deactivate']);
    Route::get('blog-category/{id}/destroy', ['uses' => 'BlogcategoryController@destroy', 'as' => 'BlogCategory.Destroy']);
    Route::get('/blog-category/{action}', array('uses' => 'BlogcategoryController@actionBlogCategory'));
    Route::post('/blog-category/{action}', array('uses' => 'BlogcategoryController@statusBlogCategory'));

    Route::get('/tag/add/new', array('uses' => 'TagController@Add'));
    Route::post('/tag/add/new', array('uses' => 'TagController@AddTag', 'as' => 'Tag.AddTag'));
    Route::get('/tag/edit/{id}', array('uses' => 'TagController@viewEditTag'));
    Route::post('/tag/edit/{id}', array('uses' => 'TagController@editTag', 'as' => 'Tag.EditTag'));
    Route::get('/tag', array('uses' => 'TagController@listTag', 'as' => 'Tag.ListView'));
    Route::get('tag/{id}/activate', ['uses' => 'TagController@activate', 'as' => 'Tag.Activate']);
    Route::get('tag/{id}/deactivate', ['uses' => 'TagController@deactivate', 'as' => 'Tag.Deactivate']);
    Route::get('tag/{id}/destroy', ['uses' => 'TagController@destroy', 'as' => 'Tag.Destroy']);
    Route::get('/tag/{action}', array('uses' => 'TagController@actionTag'));
    Route::post('/tag/{action}', array('uses' => 'TagController@statusTag'));

    Route::get('/post/add/new', array('uses' => 'PostController@Add'));
    Route::post('/post/add/new', array('uses' => 'PostController@AddPost', 'as' => 'Post.AddPost'));
    Route::get('/post/edit/{id}', array('uses' => 'PostController@viewEditPost'));
    Route::post('/post/edit/{id}', array('uses' => 'PostController@editPost', 'as' => 'Post.EditPost'));
    Route::get('/post', array('uses' => 'PostController@listPost', 'as' => 'Post.ListView'));
    Route::get('post/{id}/activate', ['uses' => 'PostController@activate', 'as' => 'Post.Activate']);
    Route::get('post/{id}/deactivate', ['uses' => 'PostController@deactivate', 'as' => 'Post.Deactivate']);
    Route::get('post/{id}/destroy', ['uses' => 'PostController@destroy', 'as' => 'Post.Destroy']);
    Route::get('/post/{action}', array('uses' => 'PostController@actionPost'));
    Route::post('/post/{action}', array('uses' => 'PostController@statusPost'));



    Route::get('/testimonial/add/new', array('uses' => 'TestimonialController@Add'));
    Route::post('/testimonial/add/new', array('uses' => 'TestimonialController@AddTestimonial', 'as' => 'Testimonial.AddTestimonial'));
    Route::get('/testimonial/edit/{id}', array('uses' => 'TestimonialController@viewEditTestimonial'));
    Route::post('/testimonial/edit/{id}', array('uses' => 'TestimonialController@editTestimonial', 'as' => 'Testimonial.EditTestimonial'));
    Route::get('/testimonial', array('uses' => 'TestimonialController@listTestimonial', 'as' => 'Testimonial.ListView'));
    Route::get('testimonial/{id}/activate', ['uses' => 'TestimonialController@activate', 'as' => 'Testimonial.Activate']);
    Route::get('testimonial/{id}/deactivate', ['uses' => 'TestimonialController@deactivate', 'as' => 'Testimonial.Deactivate']);
    Route::get('testimonial/{id}/destroy', ['uses' => 'TestimonialController@destroy', 'as' => 'Testimonial.Destroy']);
    Route::get('/testimonial/{action}', array('uses' => 'TestimonialController@actionTestimonial'));
    Route::post('/testimonial/{action}', array('uses' => 'TestimonialController@statusTestimonial'));





    Route::get('/language/add/new', array('uses' => 'LanguageController@Add'));
    Route::post('/language/add/new', array('uses' => 'LanguageController@AddLanguage', 'as' => 'Language.AddLanguage'));
    Route::get('/language/edit/{id}', array('uses' => 'LanguageController@viewEditLanguage'));
    Route::post('/language/edit/{id}', array('uses' => 'LanguageController@editLanguage', 'as' => 'Language.EditLanguage'));
    Route::get('/language', array('uses' => 'LanguageController@listLanguage', 'as' => 'Language.listLanguage'));
    Route::get('language/{id}/activate', ['uses' => 'LanguageController@activate', 'as' => 'Language.Activate']);
    Route::get('language/{id}/deactivate', ['uses' => 'LanguageController@deactivate', 'as' => 'Language.Deactivate']);
    Route::get('language/{id}/destroy', ['uses' => 'LanguageController@destroy', 'as' => 'Language.Destroy']);
    Route::get('/language/{action}', array('uses' => 'LanguageController@actionLanguage'));
    Route::post('/language/{action}', array('uses' => 'LanguageController@statusLanguage'));
    Route::post('/changelanguage', array('uses' => 'LanguageController@ChangeLanguage', 'as' => 'Language.ChangeLanguage'));




    Route::get('/otp', array('uses' => 'OtpController@listotp', 'as' => 'Otp.ListView'));

    Route::post('/subscribeAjax', array('uses' => 'SubscribeController@listSubscribeAjax'));
    Route::get('/subscribe', array('uses' => 'SubscribeController@viewSubscribe', 'as' => 'Subscribe.ViewSubscribe'));
    Route::post('/subscribe/export', array('uses' => 'SubscribeController@ExportToExcel', 'as' => 'Subscribe.ExportToExcel'));






    Route::get('/gallerycategory/add/new', array('uses' => 'GallerycategoryController@Add'));
    Route::post('/gallerycategory/add/new', array('uses' => 'GallerycategoryController@AddGalleryCategory', 'as' => 'GalleryCategory.AddGalleryCategory'));
    Route::get('/gallerycategory/edit/{id}', array('uses' => 'GallerycategoryController@viewEditGalleryCategory'));
    Route::post('/gallerycategory/edit/{id}', array('uses' => 'GallerycategoryController@editGalleryCategory', 'as' => 'GalleryCategory.EditGalleryCategory'));
    Route::get('/gallerycategory', array('uses' => 'GallerycategoryController@listGalleryCategory', 'as' => 'GalleryCategory.ListView'));
    Route::get('gallerycategory/{id}/activate', ['uses' => 'GallerycategoryController@activate', 'as' => 'GalleryCategory.Activate']);
    Route::get('gallerycategory/{id}/deactivate', ['uses' => 'GallerycategoryController@deactivate', 'as' => 'GalleryCategory.Deactivate']);
    Route::get('gallerycategory/{id}/destroy', ['uses' => 'GallerycategoryController@destroy', 'as' => 'GalleryCategory.Destroy']);
    Route::get('/gallerycategory/{action}', array('uses' => 'GallerycategoryController@actionGalleryCategory'));
    Route::post('/gallerycategory/{action}', array('uses' => 'GallerycategoryController@statusGalleryCategory'));

    Route::get('/gallery/add/new', array('uses' => 'GalleryController@Add'));
    Route::post('/gallery/add/new', array('uses' => 'GalleryController@AddGallery', 'as' => 'Gallery.AddGallery'));
    Route::get('/gallery/edit/{id}', array('uses' => 'GalleryController@viewEditGallery'));
    Route::post('/gallery/edit/{id}', array('uses' => 'GalleryController@editGallery', 'as' => 'Gallery.EditGallery'));
    Route::get('/gallery', array('uses' => 'GalleryController@listGallery', 'as' => 'Gallery.ListView'));
    Route::get('gallery/{id}/activate', ['uses' => 'GalleryController@activate', 'as' => 'Gallery.Activate']);
    Route::get('gallery/{id}/deactivate', ['uses' => 'GalleryController@deactivate', 'as' => 'Gallery.Deactivate']);
    Route::get('gallery/{id}/destroy', ['uses' => 'GalleryController@destroy', 'as' => 'Gallery.Destroy']);
    Route::get('/gallery/{action}', array('uses' => 'GalleryController@actionGallery'));
    Route::post('/gallery/{action}', array('uses' => 'GalleryController@statusGallery'));




    Route::get('/eventcategory/add/new', array('uses' => 'EventcategoryController@Add'));
    Route::post('/eventcategory/add/new', array('uses' => 'EventcategoryController@AddEventCategory', 'as' => 'EventCategory.AddEventCategory'));
    Route::get('/eventcategory/edit/{id}', array('uses' => 'EventcategoryController@viewEditEventCategory'));
    Route::post('/eventcategory/edit/{id}', array('uses' => 'EventcategoryController@editEventCategory', 'as' => 'EventCategory.EditEventCategory'));
    Route::get('/eventcategory', array('uses' => 'EventcategoryController@listEventCategory', 'as' => 'EventCategory.ListView'));
    Route::get('eventcategory/{id}/activate', ['uses' => 'EventcategoryController@activate', 'as' => 'EventCategory.Activate']);
    Route::get('eventcategory/{id}/deactivate', ['uses' => 'EventcategoryController@deactivate', 'as' => 'EventCategory.Deactivate']);
    Route::get('eventcategory/{id}/destroy', ['uses' => 'EventcategoryController@destroy', 'as' => 'EventCategory.Destroy']);
    Route::get('/eventcategory/{action}', array('uses' => 'EventcategoryController@actionEventCategory'));
    Route::post('/eventcategory/{action}', array('uses' => 'EventcategoryController@statusEventCategory'));




    Route::get('/event/add/new', array('uses' => 'EventController@Add'));
    Route::post('/event/add/new', array('uses' => 'EventController@AddEvent', 'as' => 'Event.AddEvent'));
    Route::get('/event/edit/{id}', array('uses' => 'EventController@viewEditEvent'));
    Route::post('/event/edit/{id}', array('uses' => 'EventController@editEvent', 'as' => 'Event.EditEvent'));
    Route::get('/event', array('uses' => 'EventController@listEvent', 'as' => 'Event.ListView'));
    Route::get('event/{id}/activate', ['uses' => 'EventController@activate', 'as' => 'Event.Activate']);
    Route::get('event/{id}/deactivate', ['uses' => 'EventController@deactivate', 'as' => 'Event.Deactivate']);
    Route::get('event/{id}/destroy', ['uses' => 'EventController@destroy', 'as' => 'Event.Destroy']);
    Route::get('/event/{action}', array('uses' => 'EventController@actionEvent'));
    Route::post('/event/{action}', array('uses' => 'EventController@statusEvent'));
    Route::get('/event/edit/{id}/imagedestroy/{imgid}', array('uses' => 'EventController@ImageDestroy', 'as' => 'Event.ImageDestroy'));


    Route::get('/partner/add/new', array('uses' => 'PartnerController@Add'));
    Route::post('/partner/add/new', array('uses' => 'PartnerController@AddPartner', 'as' => 'Partner.AddPartner'));
    Route::get('/partner/edit/{id}', array('uses' => 'PartnerController@viewEditPartner'));
    Route::post('/partner/edit/{id}', array('uses' => 'PartnerController@editPartner', 'as' => 'Partner.EditPartner'));
    Route::get('/partner', array('uses' => 'PartnerController@listPartner', 'as' => 'Partner.ListView'));
    Route::get('partner/{id}/activate', ['uses' => 'PartnerController@activate', 'as' => 'Partner.Activate']);
    Route::get('partner/{id}/deactivate', ['uses' => 'PartnerController@deactivate', 'as' => 'Partner.Deactivate']);
    Route::get('partner/{id}/destroy', ['uses' => 'PartnerController@destroy', 'as' => 'Partner.Destroy']);
    Route::get('/partner/{action}', array('uses' => 'PartnerController@actionPartner'));
    Route::post('/partner/{action}', array('uses' => 'PartnerController@statusPartner'));


    Route::get('/enquiry', array('uses' => 'EnquiryController@listEnquiry', 'as' => 'Enquiry.ListView'));
    Route::get('enquiry/{id}/destroy', ['uses' => 'EnquiryController@destroy', 'as' => 'Enquiry.Destroy']);
    Route::post('/enquiry', array('uses' => 'EnquiryController@ExportToExcel', 'as' => 'Enquiry.ExportToExcel'));


    Route::get('/resource/add/new', array('uses' => 'ResourceController@Add'));
    Route::post('/resource/add/new', array('uses' => 'ResourceController@AddResource', 'as' => 'Resource.AddResource'));
    Route::get('/resource/edit/{id}', array('uses' => 'ResourceController@viewEditResource'));
    Route::post('/resource/edit/{id}', array('uses' => 'ResourceController@editResource', 'as' => 'Resource.EditResource'));
    Route::get('/resource', array('uses' => 'ResourceController@listResource', 'as' => 'Resource.ListView'));
    Route::get('resource/{id}/activate', ['uses' => 'ResourceController@activate', 'as' => 'Resource.Activate']);
    Route::get('resource/{id}/deactivate', ['uses' => 'ResourceController@deactivate', 'as' => 'Resource.Deactivate']);
    Route::get('resource/{id}/destroy', ['uses' => 'ResourceController@destroy', 'as' => 'Resource.Destroy']);
    Route::get('/resource/{action}', array('uses' => 'ResourceController@actionResource'));
    Route::post('/resource/{action}', array('uses' => 'ResourceController@statusResource'));

    Route::get('/badge/add/new', array('uses' => 'BadgeController@Add'));
    Route::post('/badge/add/new', array('uses' => 'BadgeController@AddBadge', 'as' => 'Badge.AddBadge'));
    Route::get('/badge/edit/{id}', array('uses' => 'BadgeController@viewEditBadge'));
    Route::post('/badge/edit/{id}', array('uses' => 'BadgeController@editBadge', 'as' => 'Badge.EditBadge'));
    Route::get('/badge', array('uses' => 'BadgeController@listBadge', 'as' => 'Badge.ListView'));
    Route::get('badge/{id}/activate', ['uses' => 'BadgeController@activate', 'as' => 'Badge.Activate']);
    Route::get('badge/{id}/deactivate', ['uses' => 'BadgeController@deactivate', 'as' => 'Badge.Deactivate']);
    Route::get('badge/{id}/destroy', ['uses' => 'BadgeController@destroy', 'as' => 'Badge.Destroy']);
    Route::get('/badge/{action}', array('uses' => 'BadgeController@actionBadge'));
    Route::post('/badge/{action}', array('uses' => 'BadgeController@statusBadge'));



    Route::get('/certificate/add/new', array('uses' => 'CertificateController@Add'));
    Route::post('/certificate/add/new', array('uses' => 'CertificateController@AddCertificate', 'as' => 'Certificate.AddCertificate'));
    Route::get('/certificate/edit/{id}', array('uses' => 'CertificateController@viewEditCertificate'));
    Route::post('/certificate/edit/{id}', array('uses' => 'CertificateController@editCertificate', 'as' => 'Certificate.EditCertificate'));
    Route::get('/certificate', array('uses' => 'CertificateController@listCertificate', 'as' => 'Certificate.ListView'));
    Route::get('certificate/{id}/activate', ['uses' => 'CertificateController@activate', 'as' => 'Certificate.Activate']);
    Route::get('certificate/{id}/deactivate', ['uses' => 'CertificateController@deactivate', 'as' => 'Certificate.Deactivate']);
    Route::get('certificate/{id}/destroy', ['uses' => 'CertificateController@destroy', 'as' => 'Certificate.Destroy']);
    Route::get('/certificate/{action}', array('uses' => 'CertificateController@actionCertificate'));
    Route::post('/certificate/{action}', array('uses' => 'CertificateController@statusCertificate'));


    Route::get('/lesson/add/new', array('uses' => 'LessonController@Add'));
    Route::post('/lesson/add/new', array('uses' => 'LessonController@AddLesson', 'as' => 'Lesson.AddLesson'));
    Route::get('/lesson/edit/{id}', array('uses' => 'LessonController@viewEditLesson'));
    Route::post('/lesson/edit/{id}', array('uses' => 'LessonController@editLesson', 'as' => 'Lesson.EditLesson'));
    Route::get('/lesson', array('uses' => 'LessonController@listLesson', 'as' => 'Lesson.ListView'));
    Route::get('lesson/{id}/activate', ['uses' => 'LessonController@activate', 'as' => 'Lesson.Activate']);
    Route::get('lesson/{id}/deactivate', ['uses' => 'LessonController@deactivate', 'as' => 'Lesson.Deactivate']);
    Route::get('lesson/{id}/destroy', ['uses' => 'LessonController@destroy', 'as' => 'Lesson.Destroy']);
    Route::get('/lesson/{action}', array('uses' => 'LessonController@actionLesson'));
    Route::post('/lesson/{action}', array('uses' => 'LessonController@statusLesson'));


    Route::get('/topic/add/new', array('uses' => 'TopicController@Add'));
    Route::post('/topic/add/new', array('uses' => 'TopicController@AddTopic', 'as' => 'Topic.AddTopic'));
    Route::get('/topic/edit/{id}', array('uses' => 'TopicController@viewEditTopic'));
    Route::post('/topic/edit/{id}', array('uses' => 'TopicController@editTopic', 'as' => 'Topic.EditTopic'));
    Route::get('/topic', array('uses' => 'TopicController@listTopic', 'as' => 'Topic.ListView'));
    Route::get('topic/{id}/activate', ['uses' => 'TopicController@activate', 'as' => 'Topic.Activate']);
    Route::get('topic/{id}/deactivate', ['uses' => 'TopicController@deactivate', 'as' => 'Topic.Deactivate']);
    Route::get('topic/{id}/destroy', ['uses' => 'TopicController@destroy', 'as' => 'Topic.Destroy']);
    Route::get('/topic/{action}', array('uses' => 'TopicController@actionTopic'));
    Route::post('/topic/{action}', array('uses' => 'TopicController@statusTopic'));



    Route::get('/quiz/add/new', array('uses' => 'QuizController@Add'));
    Route::post('/quiz/add/new', array('uses' => 'QuizController@AddQuiz', 'as' => 'Quiz.AddQuiz'));
    Route::get('/quiz/edit/{id}', array('uses' => 'QuizController@viewEditQuiz'));
    Route::post('/quiz/edit/{id}', array('uses' => 'QuizController@editQuiz', 'as' => 'Quiz.EditQuiz'));
    Route::get('/quiz', array('uses' => 'QuizController@listQuiz', 'as' => 'Quiz.ListView'));
    Route::get('quiz/{id}/activate', ['uses' => 'QuizController@activate', 'as' => 'Quiz.Activate']);
    Route::get('quiz/{id}/deactivate', ['uses' => 'QuizController@deactivate', 'as' => 'Quiz.Deactivate']);
    Route::get('quiz/{id}/destroy', ['uses' => 'QuizController@destroy', 'as' => 'Quiz.Destroy']);
    Route::get('/quiz/{action}', array('uses' => 'QuizController@actionQuiz'));
    Route::post('/quiz/{action}', array('uses' => 'QuizController@statusQuiz'));







    Route::get('/assignment', array('uses' => 'AssignmentController@listAssignment', 'as' => 'Assignment.ListView'));
    Route::get('assignment/{id}/activate', ['uses' => 'AssignmentController@activate', 'as' => 'Assignment.Activate']);
    Route::get('assignment/{id}/deactivate', ['uses' => 'AssignmentController@deactivate', 'as' => 'Assignment.Deactivate']);
    Route::get('assignment/{id}/reject', ['uses' => 'AssignmentController@Reject', 'as' => 'Assignment.Reject']);
    Route::get('assignment/{id}/destroy', ['uses' => 'AssignmentController@destroy', 'as' => 'Assignment.Destroy']);
    Route::get('/assignment/{action}', array('uses' => 'AssignmentController@actionAssignment'));
    Route::post('/assignment/{action}', array('uses' => 'AssignmentController@statusAssignment'));








    Route::get('/lessonplan/add/new', array('uses' => 'LessonplanController@Add'));
    Route::post('/lessonplan/add/new', array('uses' => 'LessonplanController@AddLessonplan', 'as' => 'Lessonplan.AddLessonplan'));
    Route::get('/lessonplan/edit/{id}', array('uses' => 'LessonplanController@viewEditLessonplan'));
    Route::post('/lessonplan/edit/{id}', array('uses' => 'LessonplanController@editLessonplan', 'as' => 'Lessonplan.EditLessonplan'));
    Route::get('/lessonplan', array('uses' => 'LessonplanController@listLessonplan', 'as' => 'Lessonplan.ListView'));
    Route::get('lessonplan/{id}/activate', ['uses' => 'LessonplanController@activate', 'as' => 'Lessonplan.Activate']);
    Route::get('lessonplan/{id}/deactivate', ['uses' => 'LessonplanController@deactivate', 'as' => 'Lessonplan.Deactivate']);
    Route::get('lessonplan/{id}/destroy', ['uses' => 'LessonplanController@destroy', 'as' => 'Lessonplan.Destroy']);
    Route::get('/lessonplan/{action}', array('uses' => 'LessonplanController@actionLessonplan'));
    Route::post('/lessonplan/{action}', array('uses' => 'LessonplanController@statusLessonplan'));


    Route::get('/worksheet/add/new', array('uses' => 'WorksheetController@Add'));
    Route::post('/worksheet/add/new', array('uses' => 'WorksheetController@AddWorksheet', 'as' => 'Worksheet.AddWorksheet'));
    Route::get('/worksheet/edit/{id}', array('uses' => 'WorksheetController@viewEditWorksheet'));
    Route::post('/worksheet/edit/{id}', array('uses' => 'WorksheetController@editWorksheet', 'as' => 'Worksheet.EditWorksheet'));
    Route::get('/worksheet', array('uses' => 'WorksheetController@listWorksheet', 'as' => 'Worksheet.ListView'));
    Route::get('worksheet/{id}/activate', ['uses' => 'WorksheetController@activate', 'as' => 'Worksheet.Activate']);
    Route::get('worksheet/{id}/deactivate', ['uses' => 'WorksheetController@deactivate', 'as' => 'Worksheet.Deactivate']);
    Route::get('worksheet/{id}/destroy', ['uses' => 'WorksheetController@destroy', 'as' => 'Worksheet.Destroy']);
    Route::get('/worksheet/{action}', array('uses' => 'WorksheetController@actionWorksheet'));
    Route::post('/worksheet/{action}', array('uses' => 'WorksheetController@statusWorksheet'));








    Route::get('/preform', array('uses' => 'PreformController@listPreform', 'as' => 'Preform.ListView'));
    Route::get('preform/{id}/destroy', ['uses' => 'PreformController@destroy', 'as' => 'Preform.Destroy']);
    Route::post('/preform', array('uses' => 'PreformController@ExportToExcel', 'as' => 'Preform.ExportToExcel'));



    Route::get('/postform', array('uses' => 'PostformController@listPostform', 'as' => 'Postform.ListView'));
    Route::get('postform/{id}/destroy', ['uses' => 'PostformController@destroy', 'as' => 'Postform.Destroy']);
    Route::post('/postform', array('uses' => 'PostformController@ExportToExcel', 'as' => 'Postform.ExportToExcel'));



    Route::get('/unique-code/add/new', array('uses' => 'UniqueCodeController@Add'));
    Route::post('/unique-code/add/new', array('uses' => 'UniqueCodeController@AddUniqueCode', 'as' => 'UniqueCode.AddUniqueCode'));
    Route::get('/unique-code/edit/{id}', array('uses' => 'UniqueCodeController@viewEditUniqueCode'));
    Route::post('/unique-code/edit/{id}', array('uses' => 'UniqueCodeController@editUniqueCode', 'as' => 'UniqueCode.EditUniqueCode'));
    Route::get('/unique-code', array('uses' => 'UniqueCodeController@listUniqueCode', 'as' => 'UniqueCode.listUniqueCode'));
    Route::get('unique-code/{id}/activate', ['uses' => 'UniqueCodeController@activate', 'as' => 'UniqueCode.Activate']);
    Route::get('unique-code/{id}/deactivate', ['uses' => 'UniqueCodeController@deactivate', 'as' => 'UniqueCode.Deactivate']);
    Route::get('unique-code/{id}/destroy', ['uses' => 'UniqueCodeController@destroy', 'as' => 'UniqueCode.Destroy']);
    Route::get('/unique-code/{action}', array('uses' => 'UniqueCodeController@actionUniqueCode'));
    Route::post('/unique-code/{action}', array('uses' => 'UniqueCodeController@statusUniqueCode'));


    Route::post('/dashboard/course-analytics', 'DashboardController@getCourseAnalytics')->name('admin.course.analytics');
    Route::post('/dashboard/course-analytics-table', 'DashboardController@getTableAnalytics')->name('admin.course.table');
});



Route::group(['prefix' => 'laravel-filemanager', 'middleware' => 'admin', 'permission'], function () {
    \UniSharp\LaravelFilemanager\Lfm::routes();
});




Route::group(array('namespace' => 'App\Http\Controllers\Frontend', 'middleware' => ['track.activity', 'track.session']), function () {

    Route::get('/{section}/{alias}', function (string $section, string $alias) {
        if (!in_array($section, [
            'learn-for-nature',
            'teach-for-nature',
            'act-for-nature',
        ])) {
            abort(404);
        }

        return Inertia::render('course-detail', [
            'section' => $section,
            'alias'   => $alias,
        ]);
    })->where('alias', '[a-z0-9\-]+')
        ->name('content.child');
});
