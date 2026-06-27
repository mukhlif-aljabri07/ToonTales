<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CartItem extends Model
{
    protected $fillable = ['cart_id','story_id','quantity','customization','customization_hash'];

    protected $casts = [
        'customization' => 'array',
    ];

    public function story()
    {
        return $this->belongsTo(Story::class, 'story_id', 'story_id');
    }
}