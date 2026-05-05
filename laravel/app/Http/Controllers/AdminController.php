<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\JsonResponse;

class AdminController extends Controller
{
    public function dashboard(): JsonResponse
    {
        $user = Auth::user();

        return response()->json([
            'success' => true,
            'message' => 'Admin dashboard',
            'user' => $user,
            'stats' => [
                // Nanti isi dengan data barbershop
                'total_users' => 1,
                'total_bookings' => 0,
                'total_services' => 0,
            ]
        ]);
    }
}
