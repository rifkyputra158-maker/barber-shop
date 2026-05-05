<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\User;
use App\Models\Appointment;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $totalCustomers = User::where('is_admin', false)->count();
        $totalServices = Service::count();
        $todayAppointments = Appointment::whereDate('booking_time', Carbon::today())->count();
        $recentAppointments = Appointment::with(['user', 'service'])->latest()->limit(5)->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'stats' => [
                    'total_customers' => $totalCustomers,
                    'total_services' => $totalServices,
                    'today_appointments' => $todayAppointments,
                ],
                'recent_appointments' => $recentAppointments
            ]
        ]);
    }
}