<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Memanggil AdminSeeder agar akun admin otomatis dibuat
        $this->call([
            AdminSeeder::class,
        ]);

        // 2. Membuat user testing dengan aman menggunakan updateOrCreate
        // Ini mencegah error "Duplicate Entry" jika seeder dijalankan lagi
        User::updateOrCreate(
            ['email' => 'test@example.com'], // Cari berdasarkan email ini
            [
                'name' => 'Test User',
                'password' => bcrypt('password'), // Pastikan ada password default
                'email_verified_at' => now(),
            ]
        );
    }
}