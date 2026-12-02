<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;

class ClearDailyCache extends Command
{
    protected $signature = 'cache:clear-daily';
    protected $description = 'Clear application caches daily';

    public function handle()
    {
        Artisan::call('cache:clear');
        Artisan::call('config:clear');
        Artisan::call('route:clear');
        Artisan::call('view:clear');

        $this->info('All caches cleared successfully.');
    }

}
