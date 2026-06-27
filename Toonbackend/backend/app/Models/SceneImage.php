<?php

// app/Models/SceneImage.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SceneImage extends Model
{
    protected $primaryKey = 'image_id';

    protected $fillable = [
        'scene_id',
        'image_url',
        'style',
    ];

    public function scene()
    {
        return $this->belongsTo(Scene::class, 'scene_id');
    }
}
