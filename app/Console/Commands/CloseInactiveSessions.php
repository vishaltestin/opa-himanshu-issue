<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\UserSession; // adjust namespace if needed

class CloseInactiveSessions extends Command
{
    protected $signature = 'sessions:close';

    protected $description = 'Close inactive user sessions';

    public function handle()
    {
        UserSession::whereNull('ended_at')
            ->where('last_activity_at', '<', now()->subMinutes(30))
            ->update([
                'ended_at' => now(),
            ]);

        $this->info('Inactive sessions closed');
    }
}