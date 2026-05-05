<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\AuthController;

// Route untuk Login Admin
Route::post('/admin/login', [AuthController::class, 'login']);

// Route yang hanya bisa diakses jika sudah login (Dashboard)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/admin/stats', function () {
        return response()->json([
            'total_pelanggan' => 100,
            'total_pendapatan' => 'Rp 5.000.000'
        ]);
    });
});