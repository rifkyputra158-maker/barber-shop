<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class ServiceController extends Controller
{
    public function index()
    {
        $services = Service::latest()->get();
        
        $services->map(function($service) {
            // Memastikan URL gambar lengkap agar React bisa menampilkan foto
            $service->image_url = $service->image ? asset('storage/' . $service->image) : null;
            return $service;
        });

        return response()->json([
            'success' => true,
            'data'    => $services
        ]);
    }

   public function store(Request $request)
{
    // 1. Bersihkan harga dari titik atau karakter non-angka
    if ($request->has('price')) {
        $cleanPrice = preg_replace('/[^0-9]/', '', $request->price);
        $request->merge(['price' => $cleanPrice]);
    }

    // 2. Validasi
    $validator = Validator::make($request->all(), [
        'name'     => 'required|string|max:255',
        'price'    => 'required|numeric',
        'duration' => 'required|string',
        'image'    => 'required|image|mimes:jpeg,png,jpg|max:5120', // Max 5MB
    ]);

    if ($validator->fails()) {
        return response()->json([
            'success' => false,
            'message' => 'Validasi gagal',
            'errors'  => $validator->errors()
        ], 422);
    }

    try {
        $imagePath = null;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            // Gunakan nama file yang unik untuk menghindari konflik
            $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $path = $file->storeAs('services', $fileName, 'public');
            $imagePath = $path;
        }

        $service = Service::create([
            'name'     => $request->name,
            'price'    => $request->price,
            'duration' => $request->duration,
            'image'    => $imagePath,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Layanan Berhasil Ditambahkan',
            'data'    => $service
        ], 201);

    } catch (\Exception $e) {
        // Log error asli agar bisa dibaca di storage/logs/laravel.log
        \Log::error("Upload Service Error: " . $e->getMessage());
        
        return response()->json([
            'success' => false,
            'message' => 'Terjadi kesalahan pada server: ' . $e->getMessage()
        ], 500);
    }

    }

    public function destroy($id)
    {
        $service = Service::find($id);
        if ($service) {
            if ($service->image) {
                Storage::disk('public')->delete($service->image);
            }
            $service->delete();
        }

        return response()->json(['success' => true, 'message' => 'Layanan Berhasil Dihapus']);
    }
}