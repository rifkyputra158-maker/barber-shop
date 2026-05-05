# TODO: Implementasi Login Admin Laravel Babershop

Status: ✅ Sedang dikerjakan oleh BLACKBOXAI

## Step 1: Buat TODO.md (Selesai)
- [x] Buat file TODO.md dengan daftar steps

## Step 2: Update Migration Users (is_admin field)
- [ ] Edit `laravel/database/migrations/0001_01_01_000000_create_users_table.php`
- [ ] Jalankan `cd laravel && php artisan migrate:fresh` (backup data jika ada)

## Step 3: Update User Model
- [ ] Edit `laravel/app/Models/User.php` (tambah is_admin di fillable)

## Step 4: Buat Middleware Admin
- [ ] Buat `laravel/app/Http/Middleware/AdminMiddleware.php`
- [ ] Register di `laravel/bootstrap/app.php`

## Step 5: Buat Controllers
- [ ] `laravel/app/Http/Controllers/Admin/AuthController.php`
- [ ] `laravel/app/Http/Controllers/AdminController.php`

## Step 6: Update Routes
- [ ] Edit `laravel/routes/web.php`

## Step 7: Buat Views & Layouts
- [ ] `laravel/resources/views/layouts/admin.blade.php`
- [ ] `laravel/resources/views/admin/login.blade.php`
- [ ] `laravel/resources/views/admin/dashboard.blade.php`

## Step 8: Buat Seeder Admin
- [ ] `laravel/database/seeders/AdminSeeder.php`
- [ ] Jalankan `php artisan db:seed --class=AdminSeeder`

## Step 9: Test
- [ ] Test login: http://localhost:8000/admin/login
- [ ] Test dashboard: /admin/dashboard (protected)
- [ ] Test logout

## Step 10: Complete
- [ ] Update TODO.md ✅ dan attempt_completion

Progress: 1/10 ✅

