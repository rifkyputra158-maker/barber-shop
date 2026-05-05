<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\User; 
use App\Models\Appointment; // SUDAH DIAKTIFKAN
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        try {
            // Hitung data riil dari database
            // Jika kolom 'role' tidak ada di table users, hapus 'where' nya
            $totalPelanggan = User::count(); 
            $layananAktif = Service::count();
            
            // Mengambil data riil dari table appointments
            $janjiTemu = Appointment::count(); 

            return response()->json([
                'success' => true,
                'data' => [
                    'total_pelanggan' => $totalPelanggan,
                    'layanan_aktif'   => $layananAktif,
                    'janji_temu'      => $janjiTemu,
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Kesalahan Server: ' . $e->getMessage()
            ], 500);
        }
    }
}