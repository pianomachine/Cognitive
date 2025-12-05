<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Quest extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'objective',
        'status',
        'parent_id',
        'definition_items',
        'collection_items',
        'hypothesis_items',
    ];

    protected function casts(): array
    {
        return [
            'definition_items' => 'array',
            'collection_items' => 'array',
            'hypothesis_items' => 'array',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(Quest::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(Quest::class, 'parent_id');
    }

    public function thoughtLogs(): HasMany
    {
        return $this->hasMany(ThoughtLog::class, 'linked_quest_id');
    }
}
