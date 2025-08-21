<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    // Allow these fields to be mass-assigned
    protected $fillable = [
        'title',
        'description',
        'due_date',
        'completed',
    ];
}
