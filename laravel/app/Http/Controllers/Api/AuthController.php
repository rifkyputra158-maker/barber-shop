<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        // 1. Validasi input
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // 2. Cari user berdasarkan email
        $user = User::where('email', $request->email)->first();

        // 3. Cek User, Password, dan Hak Akses Admin
        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Email atau Password salah.'
            ], 401);
        }

        // Cek jika kolom is_admin ada dan user tersebut adalah admin
        if (isset($user->is_admin) && !$user->is_admin) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak memiliki akses admin.'
            ], 403);
        }

        // 4. Hapus token lama agar tidak menumpuk
        $user->tokens()->delete();

        // 5. Buat Token Sanctum
        $token = $user->createToken('admin-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login Berhasil!',
            'token'   => $token,
            'user'    => [
                'name'  => $user->name,
                'email' => $user->email,
            ]
        ], 200);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['success' => true, 'message' => 'Logout Berhasil!']);
    }
}