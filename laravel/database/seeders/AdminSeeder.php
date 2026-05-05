<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@gmail.com'], // Email untuk login
            [
                'name' => 'Administrator',
                'password' => Hash::make('admin123'), // PASSWORD ADALAH: admin123
                'is_admin' => true, // Pastikan kolom ini ada di migrasi users jika dipakai
            ]
        );
    }
}