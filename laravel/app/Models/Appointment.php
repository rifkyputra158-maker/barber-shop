<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str; // Penting agar tidak error Str not found lagi

class Appointment extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_name', 
        'service_id', 
        'time', 
        'booking_code', 
        'status'
    ];

    // INI ADALAH BAGIAN YANG KURANG (RELATIONSHIP)
    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            // Membuat kode booking otomatis
            if (empty($model->booking_code)) {
                $model->booking_code = 'BPR-' . date('Ymd') . '-' . strtoupper(Str::random(4));
            }
            
            // Set status default jika kosong
            if (empty($model->status)) {
                $model->status = 'pending';
            }
        });
    }
}