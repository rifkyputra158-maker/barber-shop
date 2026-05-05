<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AppointmentController extends Controller
{
    /**
     * index
     * Mengambil semua data janji temu untuk ditampilkan di tabel Admin.
     */
    public function index()
    {
        // Mengambil data beserta relasi service agar nama layanan muncul
        $appointments = Appointment::with('service')->latest()->get();
        
        return response()->json([
            'success' => true,
            'message' => 'Daftar antrean berhasil diambil',
            'data'    => $appointments
        ], 200);
    }

    /**
     * store
     * Menyimpan booking baru dari halaman depan (User).
     */
    public function store(Request $request)
    {
        // 1. Validasi input
        $validator = Validator::make($request->all(), [
            'customer_name' => 'required|string|max:255',
            'service_id'    => 'required|exists:services,id',
            'time'          => 'required', 
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors'  => $validator->errors()
            ], 422);
        }

        // 2. Simpan ke database
        $appointment = Appointment::create([
            'customer_name' => $request->customer_name,
            'service_id'    => $request->service_id,
            'time'          => $request->time,
            'status'        => 'pending', 
        ]);

        // 3. Respon ke Frontend
        return response()->json([
            'success' => true,
            'message' => 'Layanan berhasil dipesan!',
            'data'    => $appointment->load('service')
        ], 201);
    }

    /**
     * updateStatus
     * MENAMBAHKAN FUNGSI INI AGAR TOMBOL DI REACT JALAN (Fix Error 405)
     */
    public function updateStatus(Request $request, $id)
    {
        $appointment = Appointment::find($id);

        if (!$appointment) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan'
            ], 404);
        }

        $appointment->update([
            'status' => $request->status
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Status berhasil diperbarui',
            'data'    => $appointment
        ]);
    }

    /**
     * destroy
     * Menghapus data antrean berdasarkan ID agar tidak menumpuk.
     */
    public function destroy($id)
    {
        $appointment = Appointment::find($id);

        if (!$appointment) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan'
            ], 404);
        }

        $appointment->delete();

        return response()->json([
            'success' => true,
            'message' => 'Antrean berhasil dihapus'
        ], 200);
    }
}