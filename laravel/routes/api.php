<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\AppointmentController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// --- PUBLIC ROUTES (Bisa diakses User/Pelanggan tanpa login) ---

// Login Admin
Route::post('/login', [AuthController::class, 'login']);

// User melihat daftar layanan dan lookbook (Inspirasi Gaya)
Route::get('/public-services', [ServiceController::class, 'index']);
Route::get('/public-gallery', [GalleryController::class, 'index']); 

// User melakukan booking/janji temu
Route::post('/appointments', [AppointmentController::class, 'store']);


// --- PROTECTED ROUTES (Hanya untuk Admin yang sudah login/punya token) ---

Route::middleware('auth:sanctum')->group(function () {
    
    // Dashboard Stats
    Route::get('/dashboard-stats', [DashboardController::class, 'index']);
    
    // Manajemen Gallery (Admin bisa lihat, tambah, hapus)
    Route::get('/gallery', [GalleryController::class, 'index']);
    Route::post('/gallery', [GalleryController::class, 'store']);
    Route::delete('/gallery/{id}', [GalleryController::class, 'destroy']);

    // Manajemen Services (Admin bisa lihat, tambah, hapus)
    Route::get('/services', [ServiceController::class, 'index']);
    Route::post('/services', [ServiceController::class, 'store']);
    Route::delete('/services/{id}', [ServiceController::class, 'destroy']);

    // Manajemen Appointments (Sisi Admin)
    Route::get('/appointments', [AppointmentController::class, 'index']);
    Route::patch('/appointments/{id}/status', [AppointmentController::class, 'updateStatus']);
    Route::delete('/appointments/{id}', [AppointmentController::class, 'destroy']);

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);
});