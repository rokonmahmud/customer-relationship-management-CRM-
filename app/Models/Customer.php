<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    protected $fillable = [
        'name', 'phone', 'email', 'company_name', 'designation', 'city',
        'source', 'status', 'assigned_to', 'address', 'notes',
    ];
}
