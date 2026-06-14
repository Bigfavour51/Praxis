<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Lesson extends Model
{
    protected $fillable = [
        'module_id',
        'title',
        'slug',
        'content',
        'video_url',
        'order',
        'is_published',
    ];

    public function module(): BelongsTo
    {
        return $this->belongsTo(Module::class);
    }
}
