<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Exception;

class GalleryController extends Controller
{
    public function index() {
        return response()->json([
            'success' => true, 
            'data' => Gallery::orderBy('created_at', 'desc')->get()
        ]);
    }

    public function store(Request $request) {
        $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:10240'
        ]);

        try {
            if ($request->hasFile('image')) {
                // Simpan file
                $path = $request->file('image')->store('gallery', 'public');
                
                // Simpan data (Gunakan asset() agar otomatis mengambil APP_URL dari .env)
                $gallery = Gallery::create([
                    'name' => $request->name,
                    'image_url' => asset('storage/' . $path) 
                ]);
                
                return response()->json(['success' => true, 'data' => $gallery], 201);
            }
        } catch (Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function destroy($id) {
        $gallery = Gallery::findOrFail($id);
        
        // Ambil nama file asli dari URL untuk dihapus
        $fileName = basename($gallery->image_url);
        Storage::disk('public')->delete('gallery/' . $fileName);

        $gallery->delete();
        return response()->json(['success' => true]);
    }
}