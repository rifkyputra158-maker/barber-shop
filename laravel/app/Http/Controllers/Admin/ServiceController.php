<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    public function index() {
        // Mengambil data antrean beserta nama layanannya (Eager Loading)
        return response()->json(Appointment::with('service')->orderBy('created_at', 'desc')->get());
    }

    public function updateStatus(Request $request, $id) {
        $appointment = Appointment::findOrFail($id);
        $appointment->update(['status' => $request->status]);
        return response()->json(['message' => 'Status diperbarui']);
    }

    public function destroy($id) {
        Appointment::findOrFail($id)->delete();
        return response()->json(['message' => 'Antrean dihapus']);
    }
}       